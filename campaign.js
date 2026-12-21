// Kartu campaign: muncul 1,2 detik setelah katalog dibuka, dengan hitung mundur. Ditutup = hilang sampai halaman dibuka lagi.
{
const L=[].concat(typeof CAMPAIGN!=='undefined'?CAMPAIGN:[]),now=Date.now();
// yang sedang berjalan dulu; kalau tidak ada, teaser rilis terdekat dalam 7 hari
const C=L.find(c=>c.aktif!==false&&Date.parse(c.mulai||0)<=now&&now<Date.parse(c.sampai))||L.filter(c=>c.aktif!==false&&c.jenis==='rilis'&&Date.parse(c.mulai)>now&&Date.parse(c.mulai)-now<7*864e5).sort((a,b)=>Date.parse(a.mulai)-Date.parse(b.mulai))[0];
const pre=C&&Date.parse(C.mulai||0)>now;
const end=C&&Date.parse(pre?C.mulai:C.sampai);
let seen=false;
if(C&&end>Date.now()&&!seen&&!/[?&](tf|if|rl|cp)=/.test(location.search)){
  const {esc}=window.__nb;
  const el=document.createElement('aside');el.className='cmp';el.setAttribute('role','status');
  const pr=SERIES.find(s=>s.nama===C.seri),img=pr&&window.__nb.byId[(pr.nama+'-'+pr.warna[0].kode).toLowerCase()];
  el.innerHTML=`<a class="cmp-go" href="#${C.seri?'seri-'+esc(C.seri.toLowerCase()):'semua'}" title="${esc(C.sub)}">${img?`<img src="${esc(img.img)}" alt="">`:''}<span class="cmp-b"><span class="cmp-k"><i></i>${pre?'Rilis dalam':'Berakhir'} <em class="cmp-t" aria-label="Sisa waktu"></em></span><strong>${esc(C.judul)}</strong></span><span class="cmp-ar">→</span></a><button class="cmp-x" aria-label="Tutup">×</button>`;
  document.body.append(el);
  const tm=el.querySelector('.cmp-t');
  const tick=()=>{const s=Math.max(0,(end-Date.now())/1000|0);const u=[[s/86400|0,'hari'],[s%86400/3600|0,'jam'],[s%3600/60|0,'menit'],[s%60,'detik']];tm.textContent=`${u[0][0]}h ${u.slice(1).map(([n])=>String(n).padStart(2,'0')).join(':')}`};
  tick();const iv=setInterval(tick,1000);
  const close=()=>{el.classList.remove('on');clearInterval(iv);setTimeout(()=>el.remove(),400)};
  el.querySelector('.cmp-x').onclick=close;el.querySelector('.cmp-go').addEventListener('click',close);
  setTimeout(()=>el.classList.add('on'),1200);
}
}
