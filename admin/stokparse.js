// Mencocokkan baris export NiPOS (Barcode, Nama Produk, Qty, Harga) dengan produk katalog.
// Nama NiPOS: <SERIES> <JENIS> <WARNA> <UKURAN>, contoh "CANDIA KOKO PANJANG BLACK XL".
// Dipakai di admin/index.html (HP) dan bisa juga dijalankan dengan Node.
(function(root){
const JENIS=[ // urutan penting: yang lebih panjang dulu
  ['KOKO ANAK PANJANG','KA','P'],['KOKO ANAK PENDEK','KA',''],['KOKO ANAK','KA',''],
  ['KOKO PANJANG','KD','P'],['KOKO PENDEK','KD',''],['KOKO','KD',''],
  ['GAMIS ANAK','GA',''],['GAMIS DEWASA','GD',''],['GAMIS','GD',''],
  ['BLOUSE SKIRT','BS',''],['BLOUSE','BS',''],['TUNIK','TUNIK',''],['COUPLE','COUPLE',''],
];
const rata=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9+]+/g,' ').trim();

// Kode produk GON dari barcode NiPOS: BCG10216A05 -> BCG102, B2401AA71301202 -> BAA713, K15AE08003300 -> KAE080
function pidDari(b){b=String(b||'').trim().toUpperCase();let m=b.match(/^([A-Z]{3}\d{3})/);if(m)return m[1];m=b.match(/^([A-Z])\d{2,4}([A-Z]{2}\d{3})/);return m?m[1]+m[2]:''}
const slug=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const UKURAN=/^(XXS|XS|S|M|L|XL|XXL|[2-9]XL|[LP]\d{1,2}\+?|\d{1,2})$/;
// Barang reguler: nama NiPOS = <nama produk GON> <WARNA> <UKURAN>
function pecahReguler(nama,gNama){
  let w=nama.split(' '),size='ALL SIZE';
  if(w.slice(-2).join(' ')==='ALL SIZE')w=w.slice(0,-2);
  else if(w.length>1&&UKURAN.test(w[w.length-1]))size=w.pop();
  else if(w.length>3&&w[w.length-3]==='UMUR'&&/^\d+$/.test(w[w.length-1])){const b=w.pop(),x=w.pop();w.pop();size='UMUR '+x+'-'+b}
  else if(w.length>2&&w[w.length-2]==='UMUR'){size='UMUR '+w.pop();w.pop()}
  // kata pertama = nama seri; kata berikutnya yang juga ada di nama produk GON dilewati, sisanya = warna
  const g=new Set([...rata(gNama).split(' '),'GAMIS','KOKO','ANAK','DEWASA','PANJANG','PENDEK','KHIMAR','SCARF','SCARVES','SQUARE','PASHMINA','BERGO','TUNIK','SERIES']);let i=1;while(i<w.length-1&&g.has(w[i]))i++;
  const warna=w.slice(i).join(' ')||'-';
  return {warna,size};
}
const keyReg=(pid,warna)=>'reg-'+pid.toLowerCase()+'-'+slug(warna);

function bacaStok(rows,SERIES,GON){
  const out={stok:{},harga:{},cocok:0,qty:0,tanpaFoto:{},tidakCocok:{},bukanKatalog:0,reguler:{},regCocok:0,regQty:0,tanpaGon:{}};
  const ser=Object.fromEntries(SERIES.map(s=>[s.nama,s]));
  for(const r of rows){
    const nama=rata(r.nama),qty=Math.max(0,Math.round(+r.qty||0));
    if(!nama||!qty)continue;
    const w=nama.split(' '),s=ser[w[0]];
    if(!s){
      const pid=pidDari(r.barcode),g=GON&&GON[pid];
      if(!g){out.bukanKatalog++;const k=nama.split(' ').slice(0,3).join(' ');out.tanpaGon[k]=(out.tanpaGon[k]||0)+qty;continue}
      const {warna,size}=pecahReguler(nama,g.n);
      const p=out.reguler[pid]||(out.reguler[pid]={n:g.n,w:{}});
      const hw=p.w[warna]||(p.w[warna]={});if(+r.harga)hw[size]=+r.harga;else if(!(size in hw))hw[size]=0;
      const key=keyReg(pid,warna)+'|'+size;out.stok[key]=(out.stok[key]||0)+qty;
      out.regCocok++;out.regQty+=qty;continue}
    const size=w[w.length-1];let rest=w.slice(1,-1).join(' ');
    const j=JENIS.find(([t])=>rest===t||rest.startsWith(t+' '));
    if(!j){out.tidakCocok[nama]=(out.tidakCocok[nama]||0)+qty;continue}
    rest=rest.slice(j[0].length).trim();
    const warna=s.warna.find(x=>x.kode===rest.replace(/ /g,'')||rata(x.nama)===rest);
    let c=j[1];const pr=s.produk;
    if(j[2]==='P'&&pr[c+'-P'])c+='-P';
    else if(!pr[c]&&pr[c+'-P'])c+='-P';
    if(!warna||!pr[c]){out.tidakCocok[nama]=(out.tidakCocok[nama]||0)+qty;continue}
    const id=(s.nama+'-'+warna.kode+'-'+c).toLowerCase();
    if(warna.ada&&!warna.ada.includes(c)){const k=s.nama+' '+warna.nama+' '+c;out.tanpaFoto[k]=(out.tanpaFoto[k]||0)+qty}
    const key=id+'|'+size;
    out.stok[key]=(out.stok[key]||0)+qty;
    if(+r.harga)out.harga[key]=+r.harga;
    out.cocok++;out.qty+=qty;
  }
  return out;
}

// Baris dari lembar Excel (array of arrays). Cari kolom lewat judulnya.
function barisDariSheet(aoa){
  const h=(aoa[0]||[]).map(x=>rata(x));
  const ci=(...n)=>h.findIndex(x=>n.includes(x));
  const iN=ci('NAMA PRODUK','NAMA BARANG','NAMA'),iQ=ci('QTY','STOK','JUMLAH'),iH=ci('HARGA','HARGA JUAL'),iB=ci('BARCODE','KODE');
  if(iN<0||iQ<0)throw new Error('Kolom "Nama Produk" dan "Qty" tidak ditemukan di baris pertama.');
  return aoa.slice(1).map(r=>({barcode:r[iB],nama:r[iN],qty:r[iQ],harga:iH<0?0:r[iH]}));
}

// reguler: {pid:{n,w:{WARNA:{UKURAN:harga}}}}, foto: {'PID|WARNA': nama file foto GON pilihan admin}
function tulisStokJs(toko,waktu,reguler,foto){
  return '// Dibuat otomatis dari export NiPOS lewat halaman admin. Jangan diubah manual.\n'+
    'const STOK = '+JSON.stringify({diperbarui:waktu,toko,reguler:reguler||{},foto:foto||{}})+';\n';
}

const api={bacaStok,barisDariSheet,tulisStokJs,pidDari,pecahReguler,keyReg};
if(typeof module!=='undefined')module.exports=api;else root.StokParse=api;
})(this);
