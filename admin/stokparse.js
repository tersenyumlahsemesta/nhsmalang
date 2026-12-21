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

function bacaStok(rows,SERIES){
  const out={stok:{},harga:{},cocok:0,qty:0,tanpaFoto:{},tidakCocok:{},bukanKatalog:0};
  const ser=Object.fromEntries(SERIES.map(s=>[s.nama,s]));
  for(const r of rows){
    const nama=rata(r.nama),qty=Math.max(0,Math.round(+r.qty||0));
    if(!nama||!qty)continue;
    const w=nama.split(' '),s=ser[w[0]];
    if(!s){out.bukanKatalog++;continue}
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

function tulisStokJs(toko,waktu){
  return '// Dibuat otomatis dari export NiPOS lewat halaman admin. Jangan diubah manual.\n'+
    'const STOK = '+JSON.stringify({diperbarui:waktu,toko})+';\n';
}

const api={bacaStok,barisDariSheet,tulisStokJs};
if(typeof module!=='undefined')module.exports=api;else root.StokParse=api;
})(this);
