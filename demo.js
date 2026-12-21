// Animasi "Cara pesan": tiap frame dihitung dari satu angka t (detik dalam langkah).
// Panggung tetap 1200 x 750, lalu diskalakan ke lebar jendela.
{
const {byId,fmt,rp,esc}=window.__nb;
const fig=document.getElementById('cp');
if(fig){
const W=1200,H=750;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const ease=(t,a,b)=>{const u=clamp((t-a)/(b-a),0,1);return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2};
const cap=s=>s.charAt(0)+s.slice(1).toLowerCase();

// Contoh tetap: Anadia Fawn sekeluarga, harga & size dari data katalog
const FAM=byId['anadia-fawn'];
const PICK=[['anadia-fawn-gd','Ibu','M'],['anadia-fawn-kd','Ayah','L'],['anadia-fawn-ga','Anak perempuan','P5'],['anadia-fawn-ka','Anak laki-laki','L4']]
  .map(([id,role,size])=>{const p=byId[id];return{p,role,size,harga:p.d.harga.find(h=>h[0]===size)[1]}});
const LINES=PICK.map(x=>({id:x.p.id,size:x.size,harga:x.harga,n:1}));
const TOTAL=LINES.reduce((a,l)=>a+l.harga,0);
const GRID=['anadia-fawn','ceriaku-vanilla','banadia-ashrose','ayuku-olive'].map(id=>byId[id]).filter(Boolean);
const STORE=TOKO[0],SHORT=STORE.nama.replace(MERK,'').trim();
const MSG=fmt(STORE,LINES);
const BAG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/></svg>';
const WA='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z"/></svg>';

const top=()=>`<div class="cp-top"><span></span><img src="logo.png" alt=""><span class="cp-cart" data-aim="cart">${BAG}<b class="cp-badge">0</b></span></div>`;
const sheet=()=>`<div class="cp-sheet"><img class="cp-hero" src="${esc(FAM.img)}" alt=""><div class="cp-info">
  <div class="cp-lbl"><span class="cp-es">ESSENTIALS</span> Anadia · ${esc(FAM.s.koleksi)}</div><h3>Sarimbit &amp; Couple</h3>
  <div class="cp-lbl">Pilih ukuran tiap anggota keluarga</div>
  ${PICK.map((x,i)=>`<div class="cp-row"><img src="${esc(x.p.img)}" alt=""><div><h4>${esc(x.p.d.nama||x.p.k.nama)} <small>· ${x.role}</small></h4><div class="cp-sz">${x.p.d.harga.map(h=>`<i ${h[0]===x.size?`data-aim="s${i}" class="cp-on${i}"`:''}>${esc(h[0])}</i>`).join('')}</div></div><b class="cp-pr" data-pr="${i}">Pilih ukuran</b></div>`).join('')}
  <div class="cp-tot"><span>Total sekeluarga</span><b class="cp-total">Rp0</b></div>
  <div class="cp-cta"><span class="cp-add" data-aim="add">${BAG}<em>Keranjang</em></span><span class="cp-wa">${WA}Pesan sekeluarga</span></div>
</div></div>`;
const drawer=()=>`<div class="cp-drawer"><h3>Keranjang</h3>${PICK.map(x=>`<div class="cp-ci"><img src="${esc(x.p.img)}" alt=""><div><h4>${esc(x.p.nama)}</h4><small>${esc(x.p.w.nama)} · Ukuran ${esc(x.size)}</small><b>${rp(x.harga)}</b></div></div>`).join('')}<div class="cp-tot"><span>Total</span><b>${rp(TOTAL)}</b></div><span class="cp-wa cp-wide" data-aim="send">${WA}Kirim pesanan via WhatsApp</span></div>`;

const STEPS=[
 {name:'Pilih produk',dur:5,
  html:()=>`${top()}<div class="cp-page"><div class="cp-chips"><i>Semua <small>90</small></i><i class="cp-cur">Sarimbit &amp; Couple <small>20</small></i><i>Gamis Dewasa</i><i>Gamis Anak</i><i>Koko Dewasa</i><i>Koko Anak</i></div><h2>Sarimbit &amp; Couple</h2><div class="cp-grid">${GRID.map((p,i)=>`<div class="cp-card" ${i===0?'data-aim="card"':''}><div class="cp-ph"><img src="${esc(p.img)}" alt=""><span>Set keluarga</span></div><h4>${esc(p.nama)}</h4><small>${esc(p.w.nama)}</small></div>`).join('')}</div></div>${sheet()}`,
  ptr:[[0,[1000,700]],[1.6,'card']],clicks:[1.8],hideAt:2.4,
  upd(t,$){const c=$('.cp-card');c.style.transform=`scale(${1-.03*ease(t,1.8,1.9)+.03*ease(t,1.95,2.1)})`;c.style.boxShadow=t>1.8?'0 0 0 4px #d0367a':'none';
    $('.cp-sheet').style.transform=`translateY(${(1-ease(t,2.3,3.1))*110}%)`}},
 {name:'Pilih size',dur:7.5,
  html:()=>`${top()}<div class="cp-page"></div>${sheet()}`,
  ptr:[[0,[900,700]],[1.2,'s0'],[2.5,'s1'],[3.8,'s2'],[5.1,'s3']],clicks:[1.35,2.65,3.95,5.25],hideAt:6,
  upd(t,$){const at=[1.4,2.7,4,5.3];let tot=0;PICK.forEach((x,i)=>{const on=t>=at[i];$('.cp-on'+i).classList.toggle('cp-sel',on);$(`[data-pr="${i}"]`).textContent=on?rp(x.harga):'Pilih ukuran';if(on)tot+=x.harga});$('.cp-total').textContent=rp(tot)}},
 {name:'Masuk keranjang',dur:6.5,
  html:()=>`${top()}<div class="cp-page"></div>${sheet()}${drawer()}`,
  ptr:[[0,[760,700]],[1,'add'],[2.5,'cart']],clicks:[1.15,2.65],hideAt:3.6,
  upd(t,$){PICK.forEach((x,i)=>{$('.cp-on'+i).classList.add('cp-sel');$(`[data-pr="${i}"]`).textContent=rp(x.harga)});$('.cp-total').textContent=rp(TOTAL);
    const done=t>=1.25;$('.cp-add').classList.toggle('cp-ok',done);$('.cp-add em').textContent=done?'✓ Ditambah':'Keranjang';
    $('.cp-badge').textContent=done?4:0;$('.cp-badge').style.transform=`scale(${done?1+.35*(1-ease(t,1.3,1.8)):0})`;
    $('.cp-drawer').style.transform=`translateX(${(1-ease(t,2.8,3.4))*105}%)`}},
 {name:'Kirim ke WhatsApp',dur:8,
  html:()=>`${top()}<div class="cp-page"></div><div class="cp-dim"></div><div class="cp-tk"><h3>Kirim pesanan ke toko mana?</h3><p>4 produk · Total ${rp(TOTAL)}</p><div class="cp-tkg">${TOKO.map((s,i)=>`<div class="cp-tc"><div class="cp-map"><i></i></div><h4>${esc(s.nama)}</h4><small>${esc(s.alamat)}</small><span class="cp-wa" ${i===0?'data-aim="chat"':''}>${WA}Chat ${esc(s.nama.replace(MERK,'').trim())}</span></div>`).join('')}</div></div>
    <div class="cp-chat"><div class="cp-ch"><b>${esc(STORE.nama)}</b><small>+${esc(STORE.wa)}</small></div><div class="cp-cb"><div class="cp-bub"></div></div><div class="cp-in"><div class="cp-txt"></div><span class="cp-send" data-aim="kirim">➤</span></div></div>`,
  ptr:[[0,[600,720]],[1.3,'chat'],[3.4,'kirim']],clicks:[1.5,3.6],hideAt:4.4,
  upd(t,$){$('.cp-tk').style.transform=`translateY(${(1-ease(t,0,.5))*30}px)`;$('.cp-tk').style.opacity=ease(t,0,.5);
    $('.cp-chat').style.transform=`translateX(${(1-ease(t,2,2.6))*110}%)`;
    const sent=t>=3.75;$('.cp-txt').textContent=sent?'Ketik pesan':MSG;$('.cp-txt').classList.toggle('cp-ph0',sent);
    const b=$('.cp-bub');b.textContent=sent?MSG:'';b.style.opacity=sent?ease(t,3.75,4.1):0;b.style.transform=`translateY(${(1-ease(t,3.75,4.1))*16}px)`}},
];

fig.innerHTML=`<div class="cp-win"><div class="cp-tb"><i></i><i></i><i></i><span>Katalog Nibras</span></div><div class="cp-view"><div class="cp-stage" role="img" aria-label="Cara pesan: ${STEPS.map(s=>s.name).join(', ')}"><div class="cp-scene"></div><div class="cp-ptr"><svg viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.5L10 19z" fill="#fff" stroke="#1d1219" stroke-width="1.6" stroke-linejoin="round"/></svg></div></div></div></div><div class="cp-bar">${STEPS.map((s,i)=>`<button data-i="${i}"><b>${i+1}</b>${s.name}<span><i></i></span></button>`).join('')}</div>`;
const view=fig.querySelector('.cp-view'),stage=fig.querySelector('.cp-stage'),scene=fig.querySelector('.cp-scene'),ptr=fig.querySelector('.cp-ptr'),btns=[...fig.querySelectorAll('.cp-bar button')];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let i=0,t=0,aims={},seen=false;
const $=s=>scene.querySelector(s);
const fitK=()=>stage.style.transform=`scale(${view.clientWidth/W})`;
new ResizeObserver(fitK).observe(view);fitK();
function off(el){let x=el.offsetWidth/2,y=el.offsetHeight/2;while(el&&el!==scene){x+=el.offsetLeft;y+=el.offsetTop;el=el.offsetParent}return[x,y]}
function build(n){i=n;t=still?STEPS[i].dur:0;scene.innerHTML=STEPS[i].html();scene.classList.remove('cp-fade');void scene.offsetWidth;scene.classList.add('cp-fade');
  aims={};scene.querySelectorAll('[data-aim]').forEach(e=>aims[e.dataset.aim]=e);
  btns.forEach((b,k)=>b.toggleAttribute('aria-current',k===i));
  const nx=STEPS[(i+1)%STEPS.length];new Image().src=FAM.img;draw()}
function at(p){if(Array.isArray(p))return p;const e=aims[p];return e?off(e):[W/2,H/2]}
function pointer(s,t){const P=s.ptr;let k=0;while(k<P.length-1&&t>=P[k+1][0])k++;
  if(k===P.length-1)return at(P[k][1]);const[a,b]=[at(P[k][1]),at(P[k+1][1])],u=ease(t,Math.max(P[k][0],P[k+1][0]-.7),P[k+1][0]);return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]}
function draw(){const s=STEPS[i];s.upd(t,$);const[x,y]=pointer(s,t),down=s.clicks.some(c=>t>=c&&t<c+.18);
  ptr.style.transform=`translate(${x-4}px,${y-3}px) scale(${down?.9:1})`;ptr.style.opacity=still?0:1-ease(t,s.hideAt,s.hideAt+.4);
  btns.forEach((b,k)=>b.style.setProperty('--p',k<i?1:k===i?t/s.dur:0))}
let last=performance.now();
setInterval(()=>{const now=performance.now(),dt=Math.min(.25,(now-last)/1000);last=now;
  if(still||!seen||document.hidden)return;t+=dt;if(t>=STEPS[i].dur){build((i+1)%STEPS.length);return}draw()},40);
new IntersectionObserver(([e])=>{seen=e.isIntersecting},{threshold:.3}).observe(fig);
fig.querySelector('.cp-bar').addEventListener('click',e=>{const b=e.target.closest('button');if(b)build(+b.dataset.i)});
build(0);
if(location.search.includes('cp=')){const[a,b]=new URLSearchParams(location.search).get('cp').split(':');still||(seen=false);build(+a);t=+b;draw();window.__cpFrozen=true}
}
}
