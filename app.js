{
const WA_ICON='<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.1Z"/></svg>';
const BAG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/></svg>';
const rp=n=>'Rp'+n.toLocaleString('id-ID');
const rk=n=>Math.round(n/1000)+'K';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const waLink=(t,m)=>'https://wa.me/'+t.wa+'?text='+encodeURIComponent(m);
const $=id=>document.getElementById(id);
const cap=s=>s.charAt(0)+s.slice(1).toLowerCase();
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage[k]||'null');localStorage[k]=JSON.stringify(v)}catch(e){return null}};
const lini=s=>(s.koleksi||'').includes('Prive')?'pr':'es';
// Rentang size anak dipecah sesuai size chart (0, 0+, 1, 3, 5, 7, 9, 11 dan 0, 0+, 2, 4 ... 12)
// Promo launching (PROMO di data.js): harga dipotong otomatis, +member% kalau dicentang
// ?promo di akhir link = lihat promo sebelum tanggal mulai (untuk cek tampilan)
const PRM=typeof PROMO!=='undefined'&&PROMO&&(Date.parse(PROMO.mulai)<=Date.now()||/[?&]promo\b/.test(location.search))&&Date.now()<Date.parse(PROMO.sampai)?PROMO:null;
let mem=!!ls('member'),mno=ls('mno')||'';
const pct=()=>PRM?PRM.diskon+(mem&&PRM.member||0):0;
const net=n=>Math.round(n*(100-pct())/100);
const was=n=>pct()&&n?`<s class="was">${rp(n)}</s> `:'';
const mbr=()=>PRM&&PRM.member?`<div class="mbrw"><label class="mbr"><input type="checkbox" data-mbr${mem?' checked':''}><span>Saya punya <b>kartu member</b> Nibras House <em>+${PRM.member}% lagi</em></span></label>${mem?`<input class="mno" data-mno inputmode="numeric" autocomplete="off" placeholder="No. kartu member (wajib diisi)" aria-label="Nomor kartu member" value="${esc(mno)}">`:''}<p class="mbr-n">*Diskon member berlaku setelah dicek admin.</p></div>`:'';
// Centang member wajib isi nomor kartu sebelum kirim ke WA
const okMem=root=>{if(!(pct()&&mem&&PRM.member)||mno.trim())return true;const i=root.querySelector('[data-mno]');if(i){i.classList.add('err');i.placeholder='Isi no. kartu member dulu ya';i.scrollIntoView({block:'center',behavior:'smooth'});i.focus({preventScroll:true})}return false};
document.addEventListener('input',e=>{if(e.target.matches('[data-mno]')){mno=e.target.value;ls('mno',mno);e.target.classList.remove('err')}});
if(typeof PROMO!=='undefined'&&PROMO&&typeof CAMPAIGN!=='undefined')CAMPAIGN.unshift({jenis:'rilis',judul:PROMO.judul+(PROMO.member?' · Member +'+PROMO.member+'%':''),sub:'Harga katalog sudah dipotong otomatis.',mulai:PROMO.mulai,sampai:PROMO.sampai,seri:''});
const PECAH={'P0-P1':['P0','P0+','P1'],'P3-P5':['P3','P5'],'P7-P11':['P7','P9','P11'],'L0-L2':['L0','L0+','L2'],'L4-L6':['L4','L6'],'L8-L12':['L8','L10','L12']};
const ROLE={GD:'Ibu',KD:'Ayah',GA:'Anak perempuan',KA:'Anak laki-laki'};

const P=[];
for(const s of SERIES)for(const w of s.warna)for(let [c,d] of [['',{kat:''}],...Object.entries(s.produk)]){
  if(w.ada&&!w.ada.includes(c))continue;
  if(w.ubah?.[c])d={...d,...w.ubah[c]};
  if(d.harga)d={...d,harga:d.harga.flatMap(([u,h])=>(PECAH[u]||[u]).map(v=>[v,h]))};
  const kk=d.kat??c,k=KATEGORI.find(x=>x.kode===kk);
  if(!k)continue;
  const file=s.nama+'-'+w.kode+(c?'-'+c:'');
  P.push({id:file.toLowerCase(),c,s,w,k,d,l:lini(s),
    nama:cap(s.nama)+' '+(d.nama||k.nama),
    img:'img/'+s.nama+'/'+w.kode+'/'+file+'.jpg',
    sc:k.kode?'img/'+s.nama+'/'+(d.sc||'SC-'+k.kode)+'.jpg':'',
    min:d.harga?Math.min(...d.harga.map(h=>h[1])):0});
}
// Produk reguler: satu "s" per produk, warna sebagai pilihan. Tanpa foto = gambar sementara.
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const tmp=(n,w)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${w.hex}"/><stop offset="1" stop-color="#1d1219"/></linearGradient></defs><rect width="600" height="750" fill="url(#g)"/><text x="300" y="360" fill="#fff" font-family="Georgia,serif" font-size="44" text-anchor="middle">${n.replace(/[<&]/g,'')}</text><text x="300" y="410" fill="#ffffffaa" font-family="sans-serif" font-size="22" text-anchor="middle">${w.nama} · foto menyusul</text></svg>`);
const KREG=(typeof KATEGORI_REG!=='undefined'?KATEGORI_REG:[]).map(k=>({...k,kode:'R'}));
// Barang reguler otomatis dari stok NiPOS (stok.js) + foto Gudang Online Nibras (dipilih di halaman admin)
if(typeof STOK!=='undefined'&&STOK&&STOK.reguler&&typeof REGULER!=='undefined'){
  const GIMG='https://nibras-web.sgp1.digitaloceanspaces.com/gudang-online-nibras-web/products/';
  const HEX={BLACK:'#1f1d1d',HITAM:'#1f1d1d',ASWAD:'#1f1d1d',WHITE:'#f1ede6',PUTIH:'#f1ede6',IVORY:'#efe6d2',CREAM:'#eadcc0',VANILLA:'#efe2c4',BEIGE:'#d6c3a5',LATTE:'#c8ad8d',NUDE:'#d9b9a0',SAND:'#d8c3a0',KHAKI:'#b9a77f',TAUPE:'#9b8a7c',MOCHA:'#7b5e4f',COFFEE:'#5e4332',BROWN:'#7a5236',COKLAT:'#7a5236',CHOCOLATE:'#5a3a2a',TAN:'#b48a68',CAMEL:'#b0875a',TERRACOTTA:'#b5604a',RUST:'#a4513a',MAROON:'#6e2433',BURGUNDY:'#6d2234',WINE:'#6a2238',MERAH:'#b3261e',RED:'#b3261e',ROSE:'#c98a93',PINK:'#e3a5b5',BLUSH:'#e5b9b5',PEACH:'#f0bfa0',CORAL:'#e9806e',ORANGE:'#e08a3c',MUSTARD:'#c99a2e',KUNING:'#e6c34a',YELLOW:'#e6c34a',BUTTER:'#efdf9c',GOLD:'#c9a24a',OLIVE:'#7d7a4f',ARMY:'#5b5e3c',SAGE:'#9caf94',MINT:'#a8d5c2',GREEN:'#3f7a55',HIJAU:'#3f7a55',EMERALD:'#1f6b55',TOSCA:'#2b9a8f',TEAL:'#2a7a7a',TURQUOISE:'#3aa6a0',BLUE:'#4a6fa5',BIRU:'#4a6fa5',NAVY:'#22304f',DENIM:'#4f6b8a',COBALT:'#2f4f9e',INDIGO:'#3c3f7a',SKY:'#9ec4e0',LILAC:'#b7a3c9',LAVENDER:'#b3a3cf',PURPLE:'#6f4b8b',UNGU:'#6f4b8b',VIOLET:'#7a4fa0',PLUM:'#6e3a55',MAUVE:'#a88895',ORCHID:'#b07aa8',GREY:'#8c8c90',GRAY:'#8c8c90',ABU:'#8c8c90',SILVER:'#b9b9be',CHARCOAL:'#3e3f44',MISTY:'#b9b4c4',DUSTY:'#b59aa0',HAZELNUT:'#9b7653',ANTLER:'#a58b73',MAHOGANY:'#6b3428',GRAPE:'#5e3a6e',TARO:'#a99bc0'};
  const hexOf=w=>{const t=String(w).toUpperCase().split(/[^A-Z]+/).filter(Boolean);for(let i=t.length-1;i>=0;i--)if(HEX[t[i]])return HEX[t[i]];return '#9c8f95'};
  const tc=t=>String(t).toLowerCase().replace(/(^|[\s(-])(\S)/g,(m,x,y)=>x+y.toUpperCase());
  const SZ=['XXS','XS','S','M','L','XL','XXL','3XL','4XL','5XL'];
  const rank=s=>{const i=SZ.indexOf(s);if(i>=0)return i;const m=s.match(/^([LP])(\d+)(\+?)$/);if(m)return 20+(+m[2])*2+(m[3]?1:0);const u=s.match(/UMUR (\d+)/);return u?60+ +u[1]:90};
  const katOf=(n,pid,k)=>{n=n.toUpperCase();k=k||'';
    if(k==='atasan'||k==='bawahan')return 'r-atasan';if(k==='ibadah'||/MUKENA|PRAYER/.test(n))return 'r-ibadah';if(k==='aksesoris')return 'r-lain';
    if(k==='hijab'||/SCARF|SCARVES|SQUARE|PASHMINA|KHIMAR|HIJAB|BERGO|CIPUT|MANSET/.test(n))return 'r-hijab';
    if(/COUPLE/.test(n))return 'r-couple';if(/ANAK|\bKIDS?\b/.test(n)||k==='anak')return 'r-anak';
    if(/KOKO|THOBE|SARUNG|SAROENG|KURTA|KEMEJA/.test(n)||k==='koko')return 'r-koko';if(/GAMIS|TUNIK|DRESS|ABAYA/.test(n)||k==='gamis')return 'r-gamis';
    if(/ROK|CELANA|KULOT|PANTS|JOGGER|ATASAN|BLOUSE|OUTER/.test(n))return 'r-atasan';if(/^K/.test(pid))return 'r-hijab';return 'r-lain'};
  if(!KREG.some(k=>k.id==='r-lain'))KREG.push({id:'r-lain',nama:'Lainnya',kode:'R'});
  for(const [pid,g] of Object.entries(STOK.reguler)){
    const warna=Object.keys(g.w).filter(w=>STOK.foto&&STOK.foto[pid+'|'+w]);if(!warna.length)continue;
    const hm={};for(const w of warna)for(const [u,h] of Object.entries(g.w[w]))hm[u]=Math.max(hm[u]||0,h);
    const harga=Object.entries(hm).sort((x,y)=>rank(x[0])-rank(y[0]));if(!harga.some(h=>h[1]))continue;
    for(const h of harga)if(!h[1])h[1]=Math.max(...harga.map(x=>x[1]));
    REGULER.push({id:pid,nama:tc(g.n),kat:katOf(g.n,pid,g.k),lite:/\bLITE\b/i.test(g.n),bahan:g.b||'',detail:'',harga,
      warna:warna.map(w=>({nama:w==='-'?'Satu warna':tc(w),kode:w,hex:hexOf(w),foto:GIMG+pid+'/'+encodeURIComponent(STOK.foto[pid+'|'+w])}))});
  }
}
for(const r of (typeof REGULER!=='undefined'?REGULER:[])){
  const s={nama:'REG-'+slug(r.id||r.nama),koleksi:r.lite?'Reguler · Lite':'Reguler'},k=KREG.find(x=>x.id===r.kat);if(!k)continue;
  for(const w of r.warna)P.push({id:'reg-'+slug(r.id||r.nama)+'-'+slug(w.kode||w.nama),r:true,c:'R',s,w,k,l:r.lite?'lt':'rg',
    d:{nama:r.nama,harga:r.harga,bahan:r.bahan,detail:r.detail||''},nama:r.nama,img:w.foto||tmp(r.nama,w),sc:'',min:Math.min(...r.harga.map(h=>h[1]))});
}
// Ready di Gudang: seluruh produk Gudang Online Nibras yang ada stoknya (gudang.js). Harga = harga tag.
if(typeof GUDANG!=='undefined'&&GUDANG&&GUDANG.p){
  const GIMG='https://nibras-web.sgp1.digitaloceanspaces.com/gudang-online-nibras-web/products/';
  const tc=t=>String(t).toLowerCase().replace(/(^|[\s(-])(\S)/g,(m,x,y)=>x+y.toUpperCase());
  const SZ=['XXS','XS','S','M','L','XL','XXL','3XL','4XL','5XL'];
  const rank=s=>{const i=SZ.indexOf(s);if(i>=0)return i;const m=s.match(/^([LP])(\d+)(\+?)$/);if(m)return 20+(+m[2])*2+(m[3]?1:0);return 90};
  const KMAP={gamis:'r-gamis',koko:'r-koko',hijab:'r-hijab',anak:'r-anak',atasan:'r-atasan',bawahan:'r-atasan',ibadah:'r-ibadah',aksesoris:'r-lain',sarimbit:'r-couple',lain:'r-lain'};
  for(const [pid,g] of Object.entries(GUDANG.p)){
    const k=KREG.find(x=>x.id===(KMAP[g.k]||'r-lain'))||KREG[KREG.length-1];if(!k)continue;
    const s={nama:'GDG-'+pid,koleksi:'Ready di Gudang · dikirim dari gudang'};
    for(const [wn,w] of Object.entries(g.w)){if(!w.f)continue;
      const hs=Object.entries(w.s).sort((x,y)=>rank(x[0])-rank(y[0]));const harga=hs.map(([u,v])=>[u,v[1]]);if(!harga.length)continue;
      const wo={nama:wn==='-'?'Satu warna':tc(wn),kode:wn,hex:'#9c8f95'};
      P.push({id:'gdg-'+pid.toLowerCase()+'-'+slug(wn),r:true,gd:true,gs:Object.fromEntries(hs.map(([u,v])=>[u,v[0]])),c:'G',s,w:wo,k,l:'gd',
        d:{nama:tc(g.n),harga,bahan:g.b||'',detail:''},nama:tc(g.n),img:GIMG+pid+'/'+encodeURIComponent(w.f),sc:'',min:Math.min(...harga.map(h=>h[1]))});
    }
  }
}
const byId=Object.fromEntries(P.map(p=>[p.id,p]));
const same=p=>P.filter(x=>x.s===p.s&&x.c===p.c&&(x===p||tampil(x)));
const badge=p=>p.gd?'<span class="badge gd">GUDANG</span>':p.r?(p.l==='lt'?'<span class="badge lt">LITE</span>':'<span class="badge rg">REGULER</span>'):p.l==='pr'?'<span class="badge pr">PRIVE</span>':'<span class="badge es">ESSENTIALS</span>';
const ph=(p,extra='')=>`<div class="ph" style="--c:${p.w.hex}" data-t="${esc(p.nama+' · '+p.w.nama)}"><img src="${esc(p.img)}" alt="${esc(p.nama+' '+p.w.nama)}" loading="lazy">${extra}</div>`;
const dots=p=>{const o=same(p);return `<div class="dots">${o.length>1?o.map(x=>`<button data-cs="${x.id}" aria-label="Warna ${esc(x.w.nama)}" aria-pressed="${x===p}"><i style="background:${x.w.hex}"></i></button>`).join(''):`<i class="one" style="background:${p.w.hex}"></i>`}<span>${esc(p.w.nama)}</span></div>`};
const card=p=>`<div class="card"><button class="hit" data-id="${p.id}">${ph(p,`${ada(p)?'':'<span class="habis">Stok habis</span>'}<span class="price">${p.min?(pct()?`<s>${rk(p.min)}</s> `:'')+rk(net(p.min)):'Set keluarga'}</span>`+(pct()?`<span class="off">-${pct()}%</span>`:'')+badge(p))}<h3>${esc(p.nama)}</h3></button>${dots(p)}</div>`;

let ti=0;try{ti=+localStorage.toko||0}catch(e){}
if(!TOKO[ti])ti=0;

/* ---------- Stok gabungan semua toko (stok.js, dibuat dari export NiPOS lewat admin/) ---------- */
const STK=typeof STOK!=='undefined'&&STOK&&STOK.toko&&Object.keys(STOK.toko).length?STOK:null;
const HABIS_TAMPIL=typeof STOK_TAMPIL_HABIS!=='undefined'&&STOK_TAMPIL_HABIS;
const perToko=(p,u)=>TOKO.map(t=>[t,(STK.toko[t.kode]||{})[p.id+'|'+u]||0]).filter(x=>x[1]>0); // [[toko, qty]]
const sisa=(p,u)=>p.gd?(p.gs[u]||0):!STK||(p.r&&!STK.reguler)?99:perToko(p,u).reduce((a,x)=>a+x[1],0);
const famOf=p=>P.filter(x=>x.s===p.s&&x.w===p.w&&x.k.kode&&(!p.d.isi||p.d.isi.includes(x.k.kode)));
const ada=p=>p.gd?Object.values(p.gs).some(n=>n>0):!STK||(p.r&&!STK.reguler)||(p.k.kode?(p.d.harga||[]).some(h=>sisa(p,h[0])>0):famOf(p).some(ada));
const tampil=p=>HABIS_TAMPIL||ada(p);
const tn=t=>t.nama.replace(MERK,'').trim();
const tgl=s=>{try{return new Date(s).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Jakarta'})}catch(e){return ''}};
// Toko yang punya stok: untuk satu ukuran, atau untuk produk (semua ukuran / anggota keluarga)
const readyDi=(p,u)=>{if(p.gd)return 'Gudang Online Nibras'+(u?' '+(p.gs[u]||0)+' pcs':'')+' · dikirim dari gudang';if(!STK||(p.r&&!STK.reguler))return '';const m=new Map;
  for(const x of p.k.kode?[p]:famOf(p))for(const h of (u?[[u]]:x.d.harga||[]))for(const [t,n] of perToko(x,h[0]))m.set(t,(m.get(t)||0)+n);
  return [...m].map(([t,n])=>u?tn(t)+' '+n+' pcs':tn(t)).join(' · ')};
const tel=w=>'+'+w.slice(0,2)+' '+w.slice(2,5)+'-'+w.slice(5,9)+'-'+w.slice(9);
$('stores').innerHTML=TOKO.map((t,i)=>`<div class="store"><b class="sno">0${i+1}</b><div class="sbd"><span class="stag">${i?'Cabang':'Toko utama'}</span><small>${esc(MERK.toUpperCase())}</small><h3>${esc(t.nama.replace(MERK,'').trim())}</h3><p>${esc(t.alamat)}</p><a class="tel" target="_blank" rel="noopener" href="${esc(waLink(t,'Halo '+t.nama+', saya mau tanya katalog.'))}">WA ${tel(t.wa)}</a><div class="row"><a class="pill wa" target="_blank" rel="noopener" href="${esc(waLink(t,'Halo '+t.nama+', saya mau tanya katalog.'))}">${WA_ICON}Chat ${esc(t.nama.replace(MERK,'').trim())}</a><a class="pill gold" target="_blank" rel="noopener" href="${esc(t.peta)}">Rute ke toko</a><button class="pill ghost" data-cp="${i}">Salin alamat</button></div></div></div>`).join('');
$('stores').addEventListener('click',e=>{const c=e.target.closest('[data-cp]');if(!c)return;const t=TOKO[c.dataset.cp];navigator.clipboard?.writeText(t.nama+', '+t.alamat).then(()=>{c.textContent='Tersalin'},()=>{c.textContent='Gagal menyalin'})});

/* ---------- Keranjang ---------- */
let cart=(ls('cart')||[]).filter(l=>byId[l.id]&&l.n>0);
const total=L=>L.reduce((a,l)=>a+(l.harga||0)*l.n,0);
function save(){
  ls('cart',cart);
  const n=cart.reduce((a,l)=>a+l.n,0);
  $('cartn').textContent=n;$('cartn').hidden=!n;
  $('fab').innerHTML=n?BAG+'Keranjang · '+n:WA_ICON+'Pesan';
  $('fab').classList.toggle('cartf',!!n);
  $('fab').setAttribute('aria-label',n?'Buka keranjang':'Chat WhatsApp');
}
function addCart(L){
  for(const l of L){const o=cart.find(x=>x.id===l.id&&x.size===l.size);if(o)o.n+=l.n;else cart.push({...l})}
  save();
  for(const id of ['fab','cartb'])$(id).animate?.([{scale:1},{scale:1.18},{scale:1}],{duration:450,easing:'ease-out'});
}
const fmt=(t,L,link)=>{const tt=total(L);return `Halo ${t.nama}, saya mau pesan:\n`+L.map((l,i)=>{const p=byId[l.id];return `${i+1}. ${p.nama} - ${p.w.nama}`+(l.size?`, ukuran ${l.size}`:'')+` x${l.n}`+(l.harga?` = ${rp(l.harga*l.n)}`:'')}).join('\n')+(tt?(pct()?`\n\nSubtotal: ${rp(tt)}\nDiskon launching ${PRM.diskon}%: -${rp(tt*PRM.diskon/100)}`+(mem&&PRM.member?`\nDiskon member ${PRM.member}%: -${rp(tt*PRM.member/100)}`:''):'')+`\n\nTotal: ${rp(net(tt))}`:'')+(pct()&&mem&&PRM.member?`\n\nNo. kartu member: ${mno.trim()} (mohon dicek)`:'')+(link?`\n\n${link}`:'')+`\n\nMohon info ketersediaannya. Terima kasih.`};
function openCart(){
  const tt=total(cart);
  $('cart').innerHTML=`<button class="x" aria-label="Tutup" id="cx">×</button><div class="cartw"><h2>Keranjang</h2>${cart.length?`<div class="cl2">${cart.map((l,i)=>{const p=byId[l.id];return `<div class="ci"><button class="hit" data-id="${p.id}" aria-label="Lihat ${esc(p.nama)}">${ph(p)}</button><div><h4>${esc(p.nama)}</h4><div class="mu">${esc(p.w.nama)}${l.size?' · Ukuran '+esc(l.size):''}</div><div class="mu b">${l.harga?was(l.harga*l.n)+rp(net(l.harga*l.n)):'Harga dikonfirmasi toko'}</div><div class="qr"><span class="qty"><button data-q="${i}" data-d="-1" aria-label="Kurangi">−</button><b>${l.n}</b><button data-q="${i}" data-d="1" aria-label="Tambah">+</button></span><button class="lnk" data-rm="${i}">Hapus</button></div></div></div>`}).join('')}</div>${mbr()}<div class="tot"><span>Total${pct()?` <small>hemat ${rp(tt-net(tt))}</small>`:''}</span><b>${rp(net(tt))}</b></div><button class="pill wa big2" id="cgo">${WA_ICON}Kirim pesanan via WhatsApp</button><button class="lnk" id="cclr">Kosongkan keranjang</button>`:'<p class="empty">Keranjang masih kosong. Pilih produk, pilih ukuran, lalu ketuk "Tambah ke keranjang".</p>'}</div>`;
  if(!$('cart').open)$('cart').showModal();
}
$('cart').addEventListener('click',e=>{
  const t=e.target;
  if(t===$('cart')||t.closest('#cx'))return $('cart').close();
  const q=t.closest('[data-q]');if(q){const l=cart[q.dataset.q];l.n=Math.min(50,l.n+ +q.dataset.d);if(l.n<1)cart.splice(q.dataset.q,1);save();return openCart()}
  const r=t.closest('[data-rm]');if(r){cart.splice(r.dataset.rm,1);save();return openCart()}
  if(t.closest('#cclr')){cart=[];save();return openCart()}
  if(t.closest('[data-mbr]')){setMem(t.checked);return openCart()}
  if(t.closest('#cgo')&&!okMem($('cart')))return;
  if(t.closest('#cgo'))return toko(tk=>fmt(tk,cart),'Kirim pesanan ke toko mana?',cart.reduce((a,l)=>a+l.n,0)+' produk · Total '+rp(net(total(cart))));
  if(t.closest('[data-id]'))$('cart').close();
});

function setMem(v){mem=v;ls('member',v);render()}
if(PRM&&$('lp')){const h=n=>new Date(n).toLocaleDateString('id-ID',{day:'numeric',month:'long',timeZone:'Asia/Jakarta'});
  $('lp').innerHTML=`<span class="lp-k">Launching katalog · s.d. ${h(Date.parse(PRM.sampai))}</span><div class="lp-r"><b class="lp-n">${PRM.diskon}%</b><div><strong>Diskon semua koleksi</strong>${PRM.member?`<span class="lp-m">+${PRM.member}% pemegang kartu member</span>`:''}</div></div><p>Harga di katalog sudah dipotong otomatis. ${PRM.member?'Punya kartu member? Centang di keranjang, total jadi diskon '+(PRM.diskon+PRM.member)+'%.':''}</p>`;
  $('lp').hidden=false}

/* ---------- Galeri sinema ---------- */
const fam=P.filter(p=>p.c==='');
const pick=SERIES.map(s=>fam.find(p=>p.s===s)).filter(Boolean);
$('bento').innerHTML=pick.map(p=>`<button class="card" data-cid="${p.id}" tabindex="-1">${ph(p,`<span class="tag">${esc(cap(p.s.nama)+' · '+p.w.nama)}</span>`)}</button>`).join('');
{
  const cine=$('cine'),els=[...$('bento').children],N=els.length,step=360/N;
  let off=0,R=1000,F=150,vel=0,drag=null,moved=0,hover=false,last=performance.now();
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fit(){const w=cine.clientWidth,pw=Math.max(120,Math.min(240,w/5.2)),ph=pw*1.25;cine.style.setProperty('--pw',pw+'px');cine.style.setProperty('--ph',ph+'px');cine.style.setProperty('--ch',(ph*1.22)+'px');R=(pw+16)/2/Math.tan(Math.PI/N);F=R*0.55;cine.style.perspective=(R*0.62)+'px'}
  function draw(){els.forEach((el,i)=>{let a=((i*step+off)%360+540)%360-180;if(Math.abs(a)>75){el.style.visibility='hidden';return}el.style.visibility='';el.style.transform=`translateZ(${R-F}px) rotateY(${a}deg) translateZ(${-R}px)`;el.style.filter=`brightness(${1-Math.abs(a)/120})`})}
  function tick(t){const dt=Math.min(50,t-last);last=t;if(!drag){if(!hover&&!still)off-=dt*0.004;off+=vel;vel*=0.93}draw();requestAnimationFrame(tick)}
  cine.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});cine.addEventListener('pointerleave',()=>{hover=false});
  cine.addEventListener('pointerdown',e=>{drag={x:e.clientX,o:off};moved=0;vel=0});
  addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;moved=Math.max(moved,Math.abs(dx));const n=drag.o+dx*0.1;vel=n-off;off=n});
  addEventListener('pointerup',()=>{drag=null});addEventListener('pointercancel',()=>{drag=null});
  cine.addEventListener('click',e=>{const b=e.target.closest('[data-cid]');if(b&&moved<6)location.hash=b.dataset.cid});
  addEventListener('resize',fit);fit();draw();requestAnimationFrame(tick);
}
const grp=ps=>{const m=new Map;for(const p of ps){const k=p.s.nama+'|'+p.c;if(!m.has(k))m.set(k,p)}return[...m.values()]};
const PR=P.filter(p=>!p.r);
$('stats').innerHTML=[[SERIES.length,'series'],[grp(PR).length,'produk'],[rk(Math.min(...PR.filter(p=>p.min).map(p=>p.min))),'harga mulai']].map(([n,l])=>`<div><b>${n}</b>${l}</div>`).join('');

/* ---------- Daftar produk ---------- */
const cats=[{id:'semua',nama:'Semua'},...KATEGORI];
const catsR=[{id:'reguler',nama:'Semua'},{id:'r-lite',nama:'Lite · Hemat'},...KREG];
const catsG=[{id:'gudang',nama:'Semua'},...KREG.map(k=>({...k,id:'g'+k.id.slice(1)}))];
let cur='semua',curS='',q='',mode='rayya';

const toList=()=>$('nav').scrollIntoView({behavior:'smooth'});
function render(){
  document.body.dataset.mode=mode;$('mode').querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mode));
  if(mode==='reguler')return renderR();
  if(mode==='gudang')return renderG();
  const G=q?(ps=>ps):grp; // saat mencari: tampilkan semua varian warna
  const ok=p=>!p.r&&(tampil(p)||(curS&&p.s.nama===curS))&&(!curS||p.s.nama===curS)&&(!q||(p.nama+' '+p.w.nama+' '+(p.l==='pr'?'prive':'essentials')).toLowerCase().includes(q));
  $('stories').innerHTML=[['','Semua',fam[0]],...SERIES.map(s=>[s.nama,cap(s.nama),fam.find(p=>p.s===s)])].map(([v,n,p])=>`<button class="st" data-s="${esc(v)}" aria-pressed="${v===curS}"><span class="ring"><div>${p?`<img src="${esc(p.img)}" alt="" loading="lazy">`:''}</div></span>${esc(n)}</button>`).join('');
  $('chips').innerHTML=cats.map(c=>{const n=G(P.filter(p=>ok(p)&&(c.id==='semua'||p.k.id===c.id))).length;return `<a class="chip" href="#${c.id==='semua'&&curS?'seri-'+curS.toLowerCase():c.id}" aria-current="${c.id===cur}">${esc(c.nama)} <small>${n}</small></a>`}).join('');
  const show=cur==='semua'?KATEGORI:KATEGORI.filter(k=>k.id===cur);
  const look=curS&&cur==='semua'?G(P.filter(ok)).sort((a,b)=>KATEGORI.indexOf(a.k)-KATEGORI.indexOf(b.k)):null;
  let html=look?(look.length?`<div class="grid look">${look.map((p,i)=>card(p).replace('<div class="card">',`<div class="card${i===0&&!p.k.kode?' feat':''}">`).replace('<h3>',`<span class="role">${p.k.kode?(ROLE[p.k.kode]||p.k.nama):'Sekeluarga'}</span><h3>`)).join('')}</div>`:''):show.map(k=>{const ps=G(P.filter(p=>p.k===k&&ok(p)));return ps.length?`<section class="sec"><div class="head"><h2>${esc(k.nama)}</h2><span>${ps.length} pilihan</span></div><div class="grid">${ps.map(card).join('')}</div></section>`:''}).join('');
  if(q&&!look){const ps=P.filter(p=>ok(p)&&(cur==='semua'||p.k.id===cur)).sort((a,b)=>KATEGORI.indexOf(a.k)-KATEGORI.indexOf(b.k));
    html=ps.length?`<section class="sec"><div class="head"><h2>Hasil “${esc(q)}”</h2><span>${ps.length} pilihan</span></div><div class="grid">${ps.map(card).join('')}</div></section>`:'';}
  const S=SERIES.find(s=>s.nama===curS),f=S&&fam.find(p=>p.s===S);
  const ban=S?`<div class="sban">${f?`<img src="${esc(f.img)}" alt="">`:''}<div><div class="lbl">${lini(S)==='pr'?'<span class="badge pr">PRIVE</span>':'<span class="badge es">ESSENTIALS</span>'} ${esc(S.koleksi)}</div><h2>${esc(cap(S.nama))}</h2><p>${G(P.filter(p=>p.s===S)).length} produk · ${S.warna.map(w=>esc(w.nama)).join(', ')}</p></div><a class="pill ol" href="#semua" data-all>Semua series</a></div>`:'';
  $('list').innerHTML=ban+(html||'<p class="empty">Produk tidak ditemukan. Coba kata lain atau pilih Semua.</p>');
}

function renderR(){
  const ok=p=>p.r&&!p.gd&&tampil(p)&&(!q||(p.nama+' '+p.w.nama+' '+p.k.nama+(p.l==='lt'?' lite hemat':'')).toLowerCase().includes(q));
  const inC=(p,c)=>c.id==='reguler'||(c.id==='r-lite'?p.l==='lt':p.k.id===c.id);
  $('stories').innerHTML='';
  $('chips').innerHTML=catsR.map(c=>{const n=(q?(ps=>ps):grp)(P.filter(p=>ok(p)&&inC(p,c))).length;return n||c.id==='reguler'||c.id===cur?`<a class="chip" href="#${c.id}" aria-current="${c.id===cur}">${esc(c.nama)} <small>${n}</small></a>`:''}).join('');
  const c=catsR.find(x=>x.id===cur)||catsR[0];
  const ps=(q?(ps=>ps):grp)(P.filter(p=>ok(p)&&inC(p,c))).sort((a,b)=>a.min-b.min);
  $('list').innerHTML=`<div class="rban"><div><span class="badge lt">REGULER</span><h2>Belanja harian, <em>harga bersahabat</em></h2><p>Gamis, koko, hijab dan baju anak, termasuk seri Lite. Urut dari harga termurah.</p></div><small>${STK&&STK.reguler?'Stok gabungan semua toko · update '+esc(tgl(STK.diperbarui)):'Produk di bawah masih contoh. Data asli toko menyusul.'}</small></div>`+(ps.length?`<div class="grid">${ps.map(card).join('')}</div>`:'<p class="empty">Produk tidak ditemukan. Coba kata lain atau pilih Semua.</p>');
}

function renderG(){
  const ok=p=>p.gd&&ada(p)&&(!q||(p.nama+' '+p.w.nama+' '+p.k.nama).toLowerCase().includes(q));
  const inC=(p,c)=>c.id==='gudang'||'g'+p.k.id.slice(1)===c.id;
  const G=q?(ps=>ps):grp;
  $('stories').innerHTML='';
  $('chips').innerHTML=catsG.map(c=>{const n=G(P.filter(p=>ok(p)&&inC(p,c))).length;return n||c.id==='gudang'||c.id===cur?`<a class="chip" href="#${c.id}" aria-current="${c.id===cur}">${esc(c.nama)} <small>${n}</small></a>`:''}).join('');
  const c=catsG.find(x=>x.id===cur)||catsG[0];
  const ps=G(P.filter(p=>ok(p)&&inC(p,c))).sort((a,b)=>a.nama.localeCompare(b.nama));
  $('list').innerHTML=`<div class="rban"><div><span class="badge gd">GUDANG</span><h2>Ready di <em>gudang Nibras</em></h2><p>Semua produk yang stoknya ada di Gudang Online Nibras. Pesan lewat toko, barang dikirim dari gudang.</p></div><small>${GUDANG&&GUDANG.diambil?'Stok gudang · update '+esc(tgl(GUDANG.diambil)):''}</small></div>`+(ps.length?`<div class="grid">${ps.map(card).join('')}</div>`:'<p class="empty">Produk tidak ditemukan. Coba kata lain atau pilih Semua.</p>');
}

/* ---------- Detail produk ---------- */
let ds=null;
function open(p){
  const key=p.s.nama+'|'+p.c,keep=ds&&ds.key===key&&$('dlg').open?ds:null;
  const sizes=p.d.harga||[];
  const set=!p.k.kode?P.filter(x=>x.s===p.s&&x.w===p.w&&x.k.kode&&(!p.d.isi||p.d.isi.includes(x.k.kode))):[];
  const st=ds={key,n:keep?.n||1,sel:keep?.sel&&sizes.find(h=>h[0]===keep.sel[0]&&sisa(p,h[0])>0)||null,
    fam:set.map(x=>{const o=keep?.fam.find(f=>f.c===x.c),h=o?.sel&&(x.d.harga||[]).find(h=>h[0]===o.sel[0]&&sisa(x,h[0])>0);return{x,c:x.c,sel:h||null,n:h?o.n:0}})};
  const scs=[...new Set((set.length?set:[p]).map(x=>x.sc).filter(Boolean))];
  const szb=(hs,on,x)=>hs.map((h,j)=>{const n=sisa(x,h[0]);return `<button data-j="${j}" aria-pressed="${h===on&&n>0}"${n>0?'':' disabled title="Habis"'}>${esc(h[0])}${!x.gd&&(!STK||(x.r&&!STK.reguler))?'':n<=0?'<small>habis</small>':`<small>stok ${n}</small>`}</button>`}).join('');
  const famRow=(f,i)=>{const x=f.x;return `<div class="fr"><button class="hit" data-id="${x.id}" aria-label="Lihat ${esc(x.nama)}">${ph(x)}</button><div><h4>${esc(x.d.nama||x.k.nama)}${ROLE[x.k.kode]?` <small>· ${ROLE[x.k.kode]}</small>`:''}</h4><div class="sz" data-f="${i}">${szb(x.d.harga||[],f.sel,x)}</div><div class="frb"><span class="qty"><button data-fq="${i}" data-d="-1" aria-label="Kurangi">−</button><b id="fn${i}">${f.n}</b><button data-fq="${i}" data-d="1" aria-label="Tambah">+</button></span><span class="mu b" id="fp${i}"></span></div><div class="frr" id="fr${i}"></div></div></div>`};
  $('dlg').innerHTML=`<button class="x" aria-label="Tutup" id="cls">×</button><div class="dt">${ph(p)}<div class="info">
    <div><div class="lbl">${badge(p)} ${p.r?esc(p.k.nama)+' · '+esc(p.s.koleksi):esc(cap(p.s.nama))+' · '+esc(p.s.koleksi)}</div><h2>${(n=>{const w=n.split(" ");return w.length>1?esc(w.slice(0,-1).join(" "))+" <em>"+esc(w.at(-1))+"</em>":"<em>"+esc(n)+"</em>"})(p.d.nama||p.k.nama)}</h2></div>
    ${p.min?`<div class="big">${was(p.min)}<span id="harga">${(sizes.some(h=>h[1]!==p.min)?'Mulai ':'')+rp(net(p.min))}</span></div>${mbr()}`:''}
    ${p.gd||STK&&(!p.r||STK.reguler)?`<div class="stk${ada(p)?'':' no'}" id="stk">${ada(p)?'Ready di '+esc(readyDi(p)):'Stok sedang habis. Chat toko untuk pesan.'}</div>`:''}
    <div><div class="lbl">Warna · ${esc(p.w.nama)}</div><div class="sw">${same(p).map(x=>`<button data-sw="${x.id}" aria-pressed="${x===p}"><i style="background:${x.w.hex}"></i>${esc(x.w.nama)}</button>`).join('')}</div></div>
    ${set.length?`<div><div class="lbl">Pilih ukuran tiap anggota keluarga. Yang tidak dipilih tidak ikut dipesan.</div><div class="fam">${st.fam.map(famRow).join('')}</div></div>${mbr()}<div class="tot"><span>Total sekeluarga</span><b id="tot">Rp0</b></div>`
      :sizes.length?`<div><div class="lbl">Pilih ukuran</div><div class="sz" id="sz">${szb(sizes,st.sel,p)}</div></div><div><div class="lbl">Jumlah</div><span class="qty"><button data-n="-1" aria-label="Kurangi">−</button><b id="n0">1</b><button data-n="1" aria-label="Tambah">+</button></span></div>`:''}
    ${p.d.bahan?`<div class="spec"><b>Bahan</b>${esc(p.d.bahan)}<br><br><b>Detail</b>${esc(p.d.detail)}</div>`:''}
    ${scs.length?`<details><summary>Lihat size chart</summary>${scs.map(u=>`<img src="${esc(u)}" alt="Size chart" loading="lazy">`).join('')}</details>`:''}
    <div class="cta"><p class="hint" id="hint" role="status"></p><button class="pill ol" id="add">${BAG}Keranjang</button><button class="pill wa" id="wa2">${WA_ICON}${set.length?'Pesan sekeluarga':'Pesan sekarang'}</button></div>
  </div></div>`;
  const lines=()=>set.length?st.fam.filter(f=>f.sel&&f.n).map(f=>({id:f.x.id,size:f.sel[0],harga:f.sel[1],n:f.n})):[{id:p.id,size:st.sel?.[0]||'',harga:st.sel?.[1]||0,n:st.n}];
  const upd=()=>{
    if(set.length){st.fam.forEach((f,i)=>{$('fn'+i).textContent=f.n;$('fp'+i).textContent=f.sel?(f.n?rp(net(f.sel[1]))+(f.n>1?' × '+f.n:''):'Tidak ikut'):'Pilih ukuran';if($('fr'+i))$('fr'+i).textContent=f.sel&&STK?'Ukuran '+f.sel[0]+' ready di '+readyDi(f.x,f.sel[0]):''});$('tot').textContent=rp(net(total(lines())))}
    else{if(st.sel&&$('stk')&&STK){const r=readyDi(p,st.sel[0]);$('stk').textContent='Ukuran '+st.sel[0]+' ready di '+r}if(st.sel&&$('harga')){$('harga').textContent=rp(net(st.sel[1]));$('harga').previousElementSibling?.replaceWith(...(t=>(t.innerHTML=was(st.sel[1]),t.childNodes))(document.createElement('i')))}if($('n0'))$('n0').textContent=st.n}
    $('hint').textContent='';
  };
  const need=()=>{const L=lines();
    if(set.length&&!L.length){$('hint').textContent='Pilih ukuran minimal untuk satu anggota keluarga.';return null}
    if(!set.length&&sizes.length&&!st.sel){$('hint').textContent='Pilih ukuran dulu ya.';$('sz').scrollIntoView({block:'center',behavior:'smooth'});return null}
    return L};
  upd();
  const info=$('dlg').querySelector('.info');
  info.addEventListener('click',e=>{
    const sw=e.target.closest('[data-sw]');if(sw){const x=byId[sw.dataset.sw];if(x!==p){history.replaceState(null,'','#'+x.id);open(x)}return}
    const zb=e.target.closest('.sz button');if(zb){const g=zb.parentNode;if(g.dataset.f!=null){const f=st.fam[g.dataset.f];f.sel=f.x.d.harga[zb.dataset.j];if(!f.n)f.n=1}else st.sel=sizes[zb.dataset.j];g.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===zb));return upd()}
    const fq=e.target.closest('[data-fq]');if(fq){const f=st.fam[fq.dataset.fq];f.n=Math.max(0,Math.min(20,f.sel?sisa(f.x,f.sel[0]):20,f.n+ +fq.dataset.d));return upd()}
    if(e.target.closest('[data-mbr]')){setMem(e.target.checked);return open(p)}
    const nb=e.target.closest('[data-n]');if(nb){st.n=Math.max(1,Math.min(20,st.sel?sisa(p,st.sel[0]):20,st.n+ +nb.dataset.n));upd()}
  });
  $('add').onclick=()=>{const L=need();if(!L)return;addCart(L);const b=$('add');b.innerHTML='✓ Ditambah';b.classList.add('ok');setTimeout(()=>{if(b.isConnected){b.innerHTML=BAG+'Keranjang';b.classList.remove('ok')}},1600)};
  $('wa2').onclick=()=>{
    if(!okMem($('dlg')))return;
    let L=lines();
    if(set.length&&!L.length)L=[{id:p.id,size:'',harga:0,n:1}];
    const link=location.href.split('#')[0]+'#'+p.id;
    toko(t=>fmt(t,L,link),'Kirim pesanan ke toko mana?',L.map(l=>byId[l.id].nama+(l.size?' '+l.size:'')+(l.n>1?' ×'+l.n:'')).join(' · '));
  };
  $('cls').onclick=()=>{$('dlg').close()};
  if(keep)$('dlg').querySelector('.dt>.ph').classList.add('fade');
  else{if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0}
}

/* ---------- Pilih toko ---------- */
function toko(msg,judul,sub){
  const m=typeof msg==='function'?msg:(t=>'Halo '+t.nama+', saya mau tanya katalog.');
  $('tk').innerHTML=`<button class="x" aria-label="Tutup" id="tkx">×</button><div class="tk"><h2>${esc(judul)}</h2><p>${esc(sub||'Pilih toko terdekat. Chat langsung, buka lokasi di Maps, atau salin alamatnya.')}</p><div class="tkg">${TOKO.map((t,i)=>`<div class="tc">${i===ti?'<span class="sel">Terakhir dipilih</span>':''}<div class="map"><span class="pin"></span><i></i></div><div class="bd"><h3>${esc(t.nama)}</h3><div class="ad">${esc(t.alamat)}</div><div class="no">WA +${esc(t.wa)}</div><div class="row"><a class="pill wa" data-t="${i}" target="_blank" rel="noopener" href="${esc(waLink(t,m(t)))}">${WA_ICON}Chat ${esc(t.nama.replace(MERK,'').trim())}</a><a class="pill ghost" target="_blank" rel="noopener" href="${esc(t.peta)}">Buka Maps</a><button class="pill ghost" data-cp="${i}">Salin alamat</button></div></div></div>`).join('')}</div></div>`;
  $('tkx').onclick=()=>$('tk').close();
  if(!$('tk').open)$('tk').showModal();
}
$('tk').addEventListener('click',e=>{
  if(e.target===$('tk'))return $('tk').close();
  const a=e.target.closest('[data-t]');if(a){ti=+a.dataset.t;try{localStorage.toko=ti}catch(x){}}
  const c=e.target.closest('[data-cp]');if(c){const t=TOKO[c.dataset.cp];navigator.clipboard?.writeText(t.nama+', '+t.alamat).then(()=>{c.textContent='Tersalin'},()=>{c.textContent='Gagal menyalin'})}
});

/* ---------- Pasang ke layar HP ---------- */
let bip=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();bip=e});
if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)$('instb').hidden=true;
$('inst').addEventListener('click',async()=>{
  if(bip){bip.prompt();try{await bip.userChoice}catch(e){}bip=null;return}
  const ios=/iphone|ipad|ipod|macintosh/i.test(navigator.userAgent)&&'ontouchend' in document;
  const A=`<div class="how"><h3>HP Android (Chrome)</h3><ol><li>Ketuk menu <b>⋮</b> di kanan atas.</li><li>Pilih <b>Tambahkan ke layar utama</b> atau <b>Instal aplikasi</b>.</li><li>Ketuk <b>Instal</b>.</li></ol></div>`;
  const I=`<div class="how"><h3>iPhone (Safari)</h3><ol><li>Ketuk tombol <b>Bagikan</b> (kotak dengan panah ke atas).</li><li>Pilih <b>Tambah ke Layar Utama</b>.</li><li>Ketuk <b>Tambah</b>.</li></ol></div>`;
  $('tk').innerHTML=`<button class="x" aria-label="Tutup" id="tkx">×</button><div class="tk"><h2>Pasang di layar HP</h2><p>Katalog akan muncul sebagai ikon Nibras di layar HP dan terbuka seperti aplikasi.</p><div class="tkg">${ios?I+A:A+I}</div></div>`;
  $('tkx').onclick=()=>$('tk').close();
  if(!$('tk').open)$('tk').showModal();
});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

/* ---------- Umum ---------- */
$('tsearch').addEventListener('click',()=>{$('q').scrollIntoView({block:'center',behavior:'smooth'});$('q').focus({preventScroll:true})});
$('fab').addEventListener('click',e=>{e.preventDefault();cart.length?openCart():toko(null,'Hubungi atau kunjungi kami')});
$('cartb').addEventListener('click',e=>{e.preventDefault();openCart()});
$('dlg').addEventListener('close',()=>{if(P.some(p=>'#'+p.id===location.hash))history.replaceState(null,'','#'+(curS&&cur==='semua'?'seri-'+curS.toLowerCase():cur))});
$('dlg').addEventListener('click',e=>{if(e.target===$('dlg'))$('dlg').close()});
document.addEventListener('click',e=>{
  const cs=e.target.closest('[data-cs]');
  if(cs){const x=byId[cs.dataset.cs],t=document.createElement('div');t.innerHTML=card(x);const n=t.firstElementChild;n.querySelector('.ph').classList.add('fade');const o=cs.closest('.card'),r=o.querySelector('.role');n.className=o.className;if(r)n.querySelector('h3').before(r);o.replaceWith(n);n.querySelector(`[data-cs="${x.id}"]`).focus({preventScroll:true});return}
  const b=e.target.closest('[data-id]');if(b)location.hash=b.dataset.id;
});
document.addEventListener('error',e=>{if(e.target.tagName!=='IMG')return;const d=e.target.closest('details');if(d)e.target.remove();else e.target.parentNode.classList.add('nf')},true);
$('stories').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;location.hash=b.dataset.s?'seri-'+b.dataset.s.toLowerCase():'semua';toList()});
if(!P.some(p=>p.r))$('mode').parentNode.hidden=true;
{const gb=$('mode').querySelector('[data-m=gudang]');if(gb)gb.hidden=!P.some(p=>p.gd);const rb=$('mode').querySelector('[data-m=reguler]');if(rb)rb.hidden=!P.some(p=>p.r&&!p.gd)}
$('mode').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;location.hash=b.dataset.m==='reguler'?'reguler':b.dataset.m==='gudang'?'gudang':'semua';$('mode').scrollIntoView({behavior:'smooth'})});
$('q').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();render()});
$('q').addEventListener('keydown',e=>{if(e.key==='Enter')toList()});
$('qgo').addEventListener('click',e=>{e.preventDefault();toList()});

function route(){
  const h=location.hash.slice(1),p=byId[h];
  if(p)return open(p);
  if(h==='toko'){if($('dlg').open)$('dlg').close();return}
  const sr=SERIES.find(s=>'seri-'+s.nama.toLowerCase()===h);
  if(catsR.some(c=>c.id===h)){mode='reguler';cur=h;curS=''}
  else if(catsG.some(c=>c.id===h)){mode='gudang';cur=h;curS=''}
  else if(sr){mode='rayya';curS=sr.nama;cur='semua'}
  else if(h==='semua'||!cats.some(c=>c.id===h)){if(h==='semua'||!h)mode='rayya';curS='';cur=mode==='reguler'?'reguler':mode==='gudang'?'gudang':'semua'}
  else{mode='rayya';cur=h}
  if($('dlg').open)$('dlg').close();
  render();
}
addEventListener('hashchange',route);
save();render();route();
window.__nb={byId,fmt,rp,esc,PRM,fam};
}
