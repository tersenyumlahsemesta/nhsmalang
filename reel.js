// Film pembuka 15 detik. Setiap frame dihitung dari t (0–15 s) saja; panggung tetap 1200 x 750.
{
const fig=document.getElementById('reel');
if(fig){
const W=1200,H=750,DUR=15;
const {byId,esc}=window.__nb;
const cl=(x,a,b)=>Math.min(b,Math.max(a,x));
const io=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
const ease=(t,a,b)=>io(cl((t-a)/(b-a),0,1));
const out=(t,a,b)=>{const u=cl((t-a)/(b-a),0,1);return 1-Math.pow(1-u,4)};
const win=(t,a,b,f=.45)=>ease(t,a,a+f)*(1-ease(t,b-f,b));
const lerp=(a,b,u)=>a+(b-a)*u;

const fam=SERIES.map(s=>byId[(s.nama+'-'+s.warna[0].kode).toLowerCase()]).filter(Boolean);
const PR=SERIES.filter(s=>(s.koleksi||'').includes('Prive')),ES=SERIES.filter(s=>!PR.includes(s));
const COL=[...new Map(SERIES.flatMap(s=>s.warna.map(w=>[w.hex,w]))).values()];
const MIN=Math.min(...Object.values(byId).filter(p=>p.min).map(p=>p.min));
const pick=n=>fam.filter(p=>p.s.nama===n)[0]||fam[0];
const B3=[pick('ANADIA'),pick('CERIAKU'),pick('IMADIA')];
const PE=pick('BANADIA'),PP=pick('AYUKU');

const word=(s,c='')=>`<span class="rl-w ${c}">${[...s].map(ch=>`<i>${ch===' '?'&nbsp;':esc(ch)}</i>`).join('')}</span>`;
fig.innerHTML=`<div class="rl-view"><div class="rl-stage" role="img" aria-label="Film Koleksi Baru Rayya Series N'brs: ${SERIES.length} series, ${COL.length} warna, harga mulai ${Math.round(MIN/1000)}K, pesan lewat WhatsApp">
  <div class="rl-glow"></div>
  <div class="rl-a"><div class="rl-strip">${[...fam,...fam].map(p=>`<img src="${esc(p.img)}" alt="">`).join('')}</div><div class="rl-at"><div class="rl-k">Koleksi Baru</div><div class="rl-row">${word('Rayya','rl-big')}${word('Series','rl-big rl-g')}</div><div class="rl-nb"><img src="logo.png" alt="N'brs"><div class="rl-sh"></div></div></div></div>
  <div class="rl-b">${B3.map(p=>`<div class="rl-p"><img src="${esc(p.img)}" alt=""></div>`).join('')}<div class="rl-bt">${word('Senada')} ${word('untuk')} ${word('satu keluarga','rl-g')}</div></div>
  <div class="rl-c"><div class="rl-h rl-l"><img src="${esc(PE.img)}" alt=""><div><small>LINI</small><b>Essentials</b><em>${ES.length} series</em></div></div><div class="rl-h rl-r"><img src="${esc(PP.img)}" alt=""><div><small>LINI</small><b>Prive</b><em>${PR.length} series</em></div></div><div class="rl-cut"></div></div>
  <div class="rl-d">${COL.map(w=>`<i style="background:${w.hex}"></i>`).join('')}<div class="rl-dt"><b class="rl-n">0</b><span>warna</span><small>Size XXS sampai 5XL · anak P0 sampai P11</small></div></div>
  <div class="rl-e"><small>Harga label mulai</small><div class="rl-price">Rp<b class="rl-m">0</b>K</div><div class="rl-wa"><div class="rl-bub"><span class="rl-dots"><i></i><i></i><i></i></span><em>Halo kak, mau pesan Rayya Series sekeluarga</em></div><div class="rl-wrap"><i class="rl-ring"></i><div class="rl-btn"><span class="rl-ic"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.1Z"/></svg></span><b>Pesan lewat WhatsApp</b><span class="rl-ar">→</span><i class="rl-shn"></i></div></div></div><img class="rl-logo" src="logo.png" alt=""></div>
  <div class="rl-bar"><i></i></div>
</div></div>`;
const view=fig.querySelector('.rl-view'),st=fig.querySelector('.rl-stage'),q=s=>st.querySelector(s),qa=s=>[...st.querySelectorAll(s)];
new ResizeObserver(()=>st.style.transform=`scale(${view.clientWidth/W})`).observe(view);
const A=q('.rl-a'),Bk=q('.rl-b'),C=q('.rl-c'),D=q('.rl-d'),E=q('.rl-e');
const letters=qa('.rl-at i'),bw=qa('.rl-bt i'),ps=qa('.rl-p'),dots=qa('.rl-d i');
const N=dots.length;
function draw(t){
  // A 0–3.2: judul huruf demi huruf + strip foto
  A.style.opacity=win(t,0,3.2,.35)+(t<.2?1:0)*0;
  q('.rl-strip').style.transform=`translateX(${-t*90}px) rotate(-6deg)`;
  letters.forEach((e,k)=>{const u=out(t,.15+k*.07,.85+k*.07);e.style.transform=`translateY(${(1-u)*110}%) rotate(${(1-u)*8}deg)`;e.style.opacity=u});
  const k=q('.rl-k');k.style.opacity=ease(t,.05,.6);k.style.letterSpacing=lerp(.9,.45,ease(t,.05,1.2))+'em';
  // logo N'brs: terbuka dari tengah, mendarat dengan pantulan, lalu kilau menyapu
  const nb=q('.rl-nb'),r=out(t,1.05,1.75),bo=t<1.05?1.5:1+.5*Math.exp(-(t-1.05)*5)*Math.cos((t-1.05)*14);
  nb.style.clipPath=`circle(${r*75}% at 50% 50%)`;nb.style.transform=`scale(${bo}) rotate(${(1-r)*-8}deg)`;nb.style.filter=`blur(${(1-r)*12}px) drop-shadow(0 0 ${30*ease(t,1.6,2)*(1-ease(t,2.4,3))}px #d0367acc)`;
  q('.rl-sh').style.backgroundPosition=`${lerp(120,-40,ease(t,1.9,2.7))}% 0`;q('.rl-sh').style.opacity=t>1.85&&t<2.75?1:0;
  // B 3–6.4: tiga panel foto terbuka + kalimat
  Bk.style.opacity=win(t,3,6.4,.3);
  ps.forEach((e,k)=>{const u=out(t,3.1+k*.18,4+k*.18);e.style.clipPath=`inset(${(1-u)*100}% 0 0 0 round 22px)`;e.querySelector('img').style.transform=`scale(${1.25-.2*ease(t,3.1,6.4)})`;e.style.transform=`translateY(${(k-1)*(1-u)*-40}px)`});
  bw.forEach((e,k)=>{const u=out(t,3.6+k*.035,4.3+k*.035);e.style.transform=`translateY(${(1-u)*60}px)`;e.style.opacity=u});
  // C 6.2–9.4: Essentials vs Prive, garis potong miring
  C.style.opacity=win(t,6.2,9.4,.3);
  const s=out(t,6.3,7.2);q('.rl-l').style.transform=`translateX(${(1-s)*-100}%)`;q('.rl-r').style.transform=`translateX(${(1-s)*100}%)`;
  q('.rl-cut').style.transform=`translateX(-50%) rotate(12deg) scaleY(${ease(t,6.9,7.6)})`;
  qa('.rl-h img').forEach(i=>i.style.transform=`scale(${1.15-.12*ease(t,6.2,9.4)})`);
  // D 9.2–12.2: semua warna terbang membentuk cincin
  D.style.opacity=win(t,9.2,12.2,.3);
  dots.forEach((e,k)=>{const a=k/N*Math.PI*2-Math.PI/2+ease(t,9.2,12.2)*.9,r=lerp(700,250,out(t,9.25+k*.015,10.2+k*.015));e.style.transform=`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px) scale(${lerp(.4,1,out(t,9.3+k*.015,10.2+k*.015))})`});
  q('.rl-n').textContent=Math.round(N*ease(t,9.6,10.8));q('.rl-dt').style.opacity=ease(t,9.6,10.1);
  // E 12–15: harga bergulir, CTA, logo
  E.style.opacity=ease(t,12,12.4)*(1-ease(t,14.7,15));
  q('.rl-m').textContent=Math.round(MIN/1000*ease(t,12.2,13.3));
  // tombol WhatsApp: naik dengan pantulan, cincin berdenyut, kilau, panah bergerak; gelembung chat mengetik lalu muncul
  const bt=q('.rl-wrap'),bu=t<12.9?0:1-Math.exp(-(t-12.9)*6)*Math.cos((t-12.9)*12);
  bt.style.transform=`translateY(${(1-cl(bu,0,1.2))*80}px) scale(${lerp(.7,1,cl(bu,0,1.1))})`;bt.style.opacity=ease(t,12.9,13.2);
  const rp=t<13.5?0:((t-13.5)%1)/1;const rg=q('.rl-ring');rg.style.transform=`scale(${1+rp*.12},${1+rp*.45})`;rg.style.opacity=t<13.5?0:(1-rp)*.8;
  q('.rl-shn').style.backgroundPosition=`${lerp(130,-30,ease(t,13.6,14.2))}% 0`;
  q('.rl-ar').style.transform=`translateX(${t>13.4?Math.sin((t-13.4)*7)*6:0}px)`;
  const bb=q('.rl-bub');bb.style.opacity=ease(t,13.2,13.45);bb.style.transform=`scale(${lerp(.5,1,out(t,13.2,13.55))})`;
  const typing=t<13.9;q('.rl-dots').style.display=typing?'flex':'none';q('.rl-bub em').style.display=typing?'none':'inline';
  qa('.rl-dots i').forEach((d,k)=>d.style.transform=`translateY(${Math.sin(t*12-k*.9)*-4}px)`);
  q('.rl-logo').style.opacity=ease(t,13.5,14);
  q('.rl-glow').style.transform=`translate(${Math.sin(t*.5)*120}px,${Math.cos(t*.4)*60}px)`;
  q('.rl-bar i').style.transform=`scaleX(${t/DUR})`;
}
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let t=still?14.2:0,seen=false,last=performance.now();
draw(t);
setInterval(()=>{const now=performance.now(),dt=Math.min(.25,(now-last)/1000);last=now;if(still||!seen||document.hidden)return;t=(t+dt)%DUR;draw(t)},40);
new IntersectionObserver(([e])=>{seen=e.isIntersecting},{threshold:.15}).observe(fig);
const m=new URLSearchParams(location.search).get('rl');if(m!=null){t=+m;draw(t);seen=false;window.__rlFrozen=true}
}
}
