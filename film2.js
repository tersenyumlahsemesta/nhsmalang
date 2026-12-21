// Dua film pendek: "Kunjungi toko" (tf-) dan "Pasang di layar HP" (if-).
// Setiap frame dihitung dari t saja; panggung tetap 1200 x 750, diskalakan satu kali.
{
const W=1200,H=750;
const cl=(x,a,b)=>Math.min(b,Math.max(a,x));
const io=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
const ease=(t,a,b)=>io(cl((t-a)/(b-a),0,1));
const out=(t,a,b)=>{const u=cl((t-a)/(b-a),0,1);return 1-Math.pow(1-u,4)};
const win=(t,a,b,f=.35)=>ease(t,a,a+f)*(1-ease(t,b-f,b));
const lerp=(a,b,u)=>a+(b-a)*u;
const spr=(t,t0,k=11,d=6)=>t<t0?0:1-Math.exp(-(t-t0)*d)*Math.cos((t-t0)*k); // pegas bentuk tertutup
const typed=(s,t,a,b)=>s.slice(0,Math.round(s.length*cl((t-a)/(b-a),0,1)));
// kunci [t,x,y,...]: tahan di antara kunci yang sama, ease di antara yang beda
const keys=(K,t)=>{if(t<=K[0][0])return K[0].slice(1);for(let i=1;i<K.length;i++)if(t<=K[i][0]){const u=io((t-K[i-1][0])/(K[i][0]-K[i-1][0]));return K[i].slice(1).map((v,j)=>lerp(K[i-1][j+1],v,u))}return K[K.length-1].slice(1)};
const {esc,byId}=window.__nb||{esc:s=>s,byId:{}};
const WA='<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.1Z"/></svg>';
const ARROW='<svg viewBox="0 0 24 24"><path d="M4 2l16 10-7 1.6 4 7.4-3 1.6-4-7.4L5 20z"/></svg>';

function mount(fig,dur,still,param,build,draw){
  fig.innerHTML=`<div class="fx-view"><div class="fx-stage">${build()}</div></div>`;
  const view=fig.firstChild,st=view.firstChild;
  new ResizeObserver(()=>st.style.transform=`scale(${view.clientWidth/W})`).observe(view);
  const ctx={q:s=>st.querySelector(s),qa:s=>[...st.querySelectorAll(s)],st};
  const d=draw(ctx);
  const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let t=rm?still:0,seen=false,last=performance.now();
  d(t);
  setInterval(()=>{const now=performance.now(),dt=Math.min(.25,(now-last)/1000);last=now;if(rm||!seen||document.hidden)return;t=(t+dt)%dur;d(t)},40);
  new IntersectionObserver(([e])=>{seen=e.isIntersecting},{threshold:.3}).observe(fig);
  const m=new URLSearchParams(location.search).get(param);if(m!=null){t=+m;d(t);seen=false}
}

/* ================= Kunjungi toko (14 s) ================= */
const tf=document.getElementById('tfilm');
if(tf&&typeof TOKO!=='undefined'){
  // rute mengikuti Google Maps: Sawojajar (toko utama) → Sumbersari, ±9,1 km, ±25 menit motor
  const RT=[[1035,463],[1005,519],[941,508],[899,529],[822,495],[737,471],[695,521],[659,512],[650,495],[648,470],[601,465],[542,463],[546,431],[531,397],[529,325],[486,255],[406,198],[348,166],[310,179],[287,200],[227,193]];
  const byN=n=>TOKO.find(t=>t.nama.includes(n))||TOKO[0];
  const P=[{x:1035,y:463,n:'Sawojajar',a:'Kedungkandang',k:'Toko utama',t:byN('Sawojajar')},{x:227,y:193,n:'Sumbersari',a:'Lowokwaru',k:'Cabang',t:byN('Sumbersari')}];
  const T0=P[0].t,nm0=P[0].n;
  const MSG='Halo kak, mau cek stok Rayya Series di '+nm0;
  const tel=w=>'+'+w.slice(0,2)+' '+w.slice(2,5)+'-'+w.slice(5,9)+'-'+w.slice(9);
  const D='M'+RT.map(p=>p.join(' ')).join(' L');
  const LB=[['Jl. Ranugrati',890,560,-8],['Kajoetangan',600,440,0],['Jl. Bromo',575,370,-80],['Jl. Veteran',430,170,35],['Jl. Sigura-Gura',230,232,0]];
  const LM=[['Alun-Alun Merdeka',560,560,'#3d9a5a','#d6eedb',46],['Universitas Brawijaya',300,96,'#6b6f8a','#e6e3ef',0],['Kampoeng Heritage',650,415,'#8a3a86','#efdcee',0],['Velodrome',1060,350,'#3d9a5a','#d6eedb',40]];
  mount(tf,15,14.6,'tf',()=>`<div class="tf-cam">
      <svg class="tf-map" viewBox="-300 -300 2100 1400" width="2100" height="1400"><rect x="-300" y="-300" width="2100" height="1400" fill="#f7eff3"/>
        <g fill="#f1e2e9">${Array.from({length:70},(_,i)=>{const x=-280+(i%10)*205+((i*37)%40),y=-280+Math.floor(i/10)*200+((i*53)%50);return `<rect x="${x}" y="${y}" width="${150+(i*29)%40}" height="${130+(i*17)%45}" rx="18"/>`}).join('')}</g>
        <path d="M-300 120 C 100 200 300 260 450 420 S 700 700 900 760 S 1300 900 1800 980" fill="none" stroke="#cfe3f3" stroke-width="22" stroke-linecap="round"/>
        <path d="M720 -300 C 690 100 640 300 560 520 S 430 900 380 1100" fill="none" stroke="#c9c2c7" stroke-width="10"/><path d="M720 -300 C 690 100 640 300 560 520 S 430 900 380 1100" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 12"/>
        <g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="16" d="M-300 330 H1800 M-300 600 H1800 M-300 60 C 400 90 900 40 1800 110 M130 -300 V1100 M880 -300 C 860 300 900 700 860 1100 M1200 -300 V1100 M300 1100 C 500 800 900 640 1800 640"/><path stroke-width="10" d="M-300 200 H1800 M-300 460 H1800 M-300 760 H1800 M330 -300 V1100 M1000 -300 V1100 M1400 -300 V1100 M-300 900 H1800"/></g>
        <g fill="none" stroke="#f9d9a6" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"><path d="M-300 470 L 540 463 L 1800 470"/><path d="M529 -300 L 531 397 L 546 431 L 542 1100"/></g>
        ${LM.map(([n,x,y,c,bg,r])=>(r?`<circle cx="${x}" cy="${y-30}" r="${r}" fill="${bg}"/>`:'')+`<g class="tf-lbl"><circle cx="${x}" cy="${y}" r="10" fill="${c}"/><text x="${x+18}" y="${y+7}" font-size="19" font-weight="700" fill="${c}">${n}</text></g>`).join('')}
        <text class="tf-lbl" x="660" y="300" font-size="44" font-weight="800" fill="#3a2a33" letter-spacing="2">Malang</text>
        <path d="${D}" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" opacity=".95"/>
        <path d="${D}" fill="none" stroke="#e7c9d6" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
        <defs><linearGradient id="tfg" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#ee9524"/><stop offset=".5" stop-color="#d0367a"/><stop offset="1" stop-color="#8a3a86"/></linearGradient></defs>
        <path class="tf-rt" d="${D}" pathLength="1" fill="none" stroke="url(#tfg)" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 1"/>
        <g class="tf-rl" font-size="17" font-weight="800" fill="#7b6874">${LB.map(([n,x,y,r])=>`<text x="${x}" y="${y}" transform="rotate(${r} ${x} ${y})">${n}</text>`).join('')}</g>
      </svg>
      <div class="tf-car"><span>🛵</span></div>
      ${P.map((p,i)=>`<div class="tf-pin" style="left:${p.x}px;top:${p.y}px"><i class="tf-pulse"></i><div class="tf-drop"><b><img src="icon-192.png" alt=""></b></div><span class="tf-tag"><em>0${i+1}</em>${p.n}<small>${p.k}</small></span></div>`).join('')}
      <div class="tf-eta" style="left:640px;top:520px">🛵 <b>25 mnt</b><small>9,1 km</small></div>
    </div>
    <div class="tf-caps">${['Dari toko utama ke cabang','Chat dulu, cek stok'].map((s,i)=>`<div class="tf-cap"><b>0${i+1}</b><span>${s}</span></div>`).join('')}</div>
    <div class="tf-trip"><span>🛵</span><div><b><i class="tf-km">0,0</i> km</b><small><i class="tf-mn">0</i> menit naik motor</small></div></div>
    <div class="tf-card"><small>TOKO 01 · ${P[0].k.toUpperCase()}</small><h4>${esc(T0.nama)}</h4><p>${esc(T0.alamat)}</p><div class="tf-tel">WA ${tel(T0.wa)}</div><div class="tf-row"><span class="tf-chat">${WA}Chat ${esc(nm0)}</span><span class="tf-rute">Rute ke toko</span></div></div>
    <div class="tf-wa"><div class="tf-wh"><span>‹</span><b><img src="icon-192.png" alt=""></b><div><strong>${esc(T0.nama)}</strong><small>${tel(T0.wa)}</small></div></div><div class="tf-wb"><span class="tf-day">Hari ini</span><div class="tf-out"><em>${esc(MSG)}</em><small>✓✓</small></div></div><div class="tf-wc"><div class="tf-in"><span class="tf-tx"></span><i class="tf-caret"></i></div><span class="tf-send"><svg viewBox="0 0 24 24"><path d="M3 20l18-8L3 4v6l12 2-12 2z"/></svg></span></div></div>
    <div class="tf-end">${P.map((p,i)=>`<div><b>0${i+1}</b><span><strong>${p.n}</strong><small>${p.k} · Kec. ${p.a}</small></span></div>`).join('')}</div>
    <div class="tf-hook"><h4>${'Jadi, lebih dekat mana toko yang akan kamu kunjungi?'.split(' ').map(w=>`<i class="${/lebih|dekat/.test(w)?'tf-g':''}">${w}</i>${w==='toko'?'<br>':''}`).join(' ')}</h4><span>💬 Jangan lupa tanyakan dulu stoknya ya!</span></div>
    <i class="tf-cur">${ARROW}</i>`,
  ({q,qa,st})=>{
    st.setAttribute('role','img');st.setAttribute('aria-label','Animasi: rute 9,1 km dari toko utama Sawojajar ke cabang Sumbersari, chat WhatsApp untuk cek stok, lalu datang ke toko');
    const cam=q('.tf-cam'),rt=q('.tf-rt'),L=rt.getTotalLength(),car=q('.tf-car');
    const pins=qa('.tf-pin'),caps=qa('.tf-cap'),card=q('.tf-card'),wa=q('.tf-wa'),cur=q('.tf-cur'),ends=qa('.tf-end>div'),trip=q('.tf-trip'),eta=q('.tf-eta');
    const ch=q('.tf-chat');let cx=0,cy=0;for(let e=ch;e&&e!==st;e=e.offsetParent){cx+=e.offsetLeft;cy+=e.offsetTop}cx+=ch.offsetWidth/2;cy+=ch.offsetHeight/2;
    const R0=.9,R1=4.4; // motor berjalan
    const ru=t=>ease(t,R0,R1);
    return t=>{
      // kamera: mulai dekat di Sawojajar, mengikuti motor, lalu mundur melihat seluruh rute
      const p=rt.getPointAtLength(L*ru(t));
      let ccx,ccy,s;
      if(t<R1){const z=ease(t,0,.9);s=lerp(2.4,1.9,z);ccx=p.x;ccy=p.y}
      else{const u=ease(t,R1,5.5);s=lerp(1.9,.95,u);ccx=lerp(p.x,630,u);ccy=lerp(p.y,320,u)}
      const pu=ease(t,6.1,6.9),bk=ease(t,10.3,11.1);
      if(t>=6.1){const k=keys([[6.1,630,320,.95],[6.9,1235,523,1.5],[10.3,1235,523,1.5],[11.1,600,270,.88]],t);[ccx,ccy,s]=k}
      cam.style.transform=`translate(${600-ccx*s}px,${375-ccy*s}px) scale(${s})`;
      // rute tergambar mengikuti motor
      const r=ru(t);rt.style.strokeDashoffset=1-r;rt.style.opacity=r>0?1:0;
      car.style.transform=`translate(${p.x}px,${p.y}px) scale(${t<R1?1:1-ease(t,R1,R1+.3)})`;car.style.opacity=t>.6&&t<R1+.3?1:0;
      car.firstChild.style.transform=`scaleX(${p.x>(rt.getPointAtLength(L*Math.min(1,r+.01)).x)?1:-1}) translateY(${Math.sin(t*22)*2}px)`;
      // pin jatuh dengan pegas
      [.25,R1-.1].forEach((t0,i)=>{const e=pins[i],u=spr(t,t0,13,6.5);e.style.opacity=t<t0?0:1;
        e.querySelector('.tf-drop').style.transform=`translateY(${(1-u)*-160}px) scale(${lerp(.6,1,cl(u,0,1))},${lerp(1.25,1,cl(u,0,1))})`;
        const rr=t<t0+.3?0:((t-t0-.3)%1.4)/1.4,pl=e.querySelector('.tf-pulse');pl.style.transform=`translate(-50%,-50%) scale(${.3+rr*1.7})`;pl.style.opacity=(1-rr)*.7;
        const tg=e.querySelector('.tf-tag');tg.style.opacity=ease(t,t0+.3,t0+.6)*(i?1-.85*win(t,6.1,10.6,.3):1);tg.style.transform=`translate(-50%,${lerp(12,0,out(t,t0+.3,t0+.7))}px)`});
      // penghitung jarak & waktu
      trip.style.opacity=win(t,.7,6,.3);trip.style.transform=`translateY(${(1-out(t,.7,1.1))*-30}px)`;
      q('.tf-km').textContent=(9.1*r).toFixed(1).replace('.',',');q('.tf-mn').textContent=Math.round(25*r);
      eta.style.opacity=win(t,R1+.6,6.1,.25);eta.style.transform=`translate(-50%,-50%) scale(${lerp(.6,1,cl(spr(t,R1+.6,14,7),0,1.1))})`;
      // keterangan per beat
      [[.2,6],[6,10.7]].forEach(([a,b],i)=>{const v=win(t,a,b,.3);caps[i].style.opacity=v;caps[i].style.transform=`translateY(${(1-v)*14}px)`;caps[i].style.visibility=v<.01?'hidden':''});
      // kartu tumbuh dari pin toko utama
      const cu=out(t,6.6,7.3),ci=t>=10.3?1-ease(t,10.3,10.5):1;
      card.style.transform=`scale(${lerp(.04,1,cu)})`;card.style.opacity=cl(cu*3,0,1)*ci;card.style.visibility=t<6.6||t>10.5?'hidden':'';
      ch.style.transform=`scale(${t>7.85&&t<8.02?.94:1})`;
      // banjir hijau jadi WhatsApp, lalu menyusut
      const fr=t<10.35?out(t,8,8.65)*1500:(1-ease(t,10.35,10.9))*1500;
      wa.style.clipPath=`circle(${fr}px at ${t<10.35?cx:600}px ${t<10.35?cy:375}px)`;wa.style.visibility=fr<1?'hidden':'';
      q('.tf-tx').textContent=t<9.65?typed(MSG,t,8.7,9.45):'';q('.tf-caret').style.opacity=t<9.65&&Math.floor(t*3)%2===0?1:0;
      q('.tf-send').style.transform=`scale(${t>9.55&&t<9.7?.85:1})`;
      const ob=q('.tf-out');ob.style.opacity=ease(t,9.65,9.8);ob.style.transform=`translateY(${lerp(30,0,out(t,9.65,10))}px) scale(${lerp(.9,1,out(t,9.65,10))})`;
      qa('.tf-hook i').forEach((e,i)=>{const a=11+i*.09,u=spr(t,a,13,7);e.style.opacity=ease(t,a,a+.2);e.style.transform=`translateY(${(1-cl(u,0,1.2))*40}px)`});
      const hk=q('.tf-hook');hk.style.opacity=ease(t,10.9,11.2);hk.style.visibility=t<10.9?'hidden':'';const hs=q('.tf-hook span');hs.style.opacity=ease(t,12,12.3);hs.style.transform=`scale(${lerp(.6,1,cl(spr(t,12,14,7),0,1.15))}) rotate(${Math.sin(Math.max(0,t-12.4)*5)*1.5*(1-ease(t,12.4,13.6))}deg)`;
      ends.forEach((e,i)=>{const u=spr(t,12.5+i*.15,12,7);e.style.transform=`translateY(${(1-u)*90}px)`;e.style.opacity=ease(t,12.5+i*.15,12.75+i*.15)});
      const g=keys([[7,1080,700],[7.6,cx+18,cy+14],[8.3,cx+18,cy+14],[8.8,1100,720]],t);
      cur.style.transform=`translate(${g[0]}px,${g[1]}px) scale(${t>7.85&&t<8.02?.9:1})`;cur.style.opacity=win(t,7,8.6,.25);
    };
  });
}

/* ================= Pasang di layar HP (11 s) ================= */
const ifg=document.getElementById('ifilm');
if(ifg){
  const imgs=Object.values(byId).filter(p=>p.img).slice(0,4).map(p=>p.img);
  const hero=imgs[0]||'icon-512.png';
  const STEPS=[['Tap','Pasang sekarang'],['Konfirmasi','Pasang'],['Ikon Nibras','di layar utama'],['Buka','tanpa browser']];
  mount(ifg,11,10.4,'if',()=>`<div class="if-glow"></div>
    <div class="if-ph"><div class="if-sc">
      <div class="if-web"><div class="if-url"><i></i>nibrashouse · katalog</div><div class="if-wh"><img src="logo.png" alt=""></div><div class="if-hero"><img src="${esc(hero)}" alt=""><span>Rayya Series</span></div><div class="if-btnw"><i class="if-iri"></i><span class="if-btn">Pasang sekarang</span></div><div class="if-gr">${imgs.slice(1,4).map(s=>`<img src="${esc(s)}" alt="">`).join('')}</div></div>
      <div class="if-dim"></div>
      <div class="if-sh"><b class="if-sic"><img src="icon-192.png" alt=""></b><strong>Pasang aplikasi?</strong><small>Katalog Nibras House</small><div><span>Batal</span><span class="if-ok">Pasang</span></div></div>
      <div class="if-home"><div class="if-time">09:41</div><div class="if-grid">${Array.from({length:15},(_,i)=>i===10?'<span class="if-slot"><em>Nibras</em></span>':`<i style="--h:${(i*47)%360}"></i>`).join('')}</div><div class="if-dock"><i></i><i></i><i></i><i></i></div></div>
      <div class="if-app"><div class="if-spl"><img src="icon-512.png" alt=""></div><div class="if-in"><div class="if-wh"><img src="logo.png" alt=""></div><div class="if-hero"><img src="${esc(hero)}" alt=""><span>Rayya Series</span></div><div class="if-gr">${imgs.slice(1,4).map(s=>`<img src="${esc(s)}" alt="">`).join('')}</div></div></div>
      <b class="if-fly"><img src="icon-192.png" alt=""></b>
      <i class="if-rip"></i><i class="if-tap"></i>
    </div></div>
    <div class="if-side">${STEPS.map(([a,b],i)=>`<div class="if-st"><b>0${i+1}</b><span><strong>${a}</strong> ${b}</span></div>`).join('')}<div class="if-tag">Sekali tap, <em>langsung belanja.</em></div><small class="if-note">iPhone: Bagikan → Tambah ke Layar Utama</small></div>`,
  ({q,qa,st})=>{
    st.setAttribute('role','img');st.setAttribute('aria-label','Animasi: tap Pasang sekarang, konfirmasi Pasang, ikon Nibras muncul di layar utama HP, lalu katalog terbuka tanpa browser');
    const sc=q('.if-sc'),pos=e=>{let x=0,y=0;for(let n=e;n&&n!==sc;n=n.offsetParent){x+=n.offsetLeft;y+=n.offsetTop}return[x+e.offsetWidth/2,y+e.offsetHeight/2]};
    const B=pos(q('.if-btn')),OK=pos(q('.if-ok')),SIC=pos(q('.if-sic')),SL=pos(q('.if-slot'));
    const sts=qa('.if-st'),fly=q('.if-fly'),tap=q('.if-tap'),rip=q('.if-rip');
    const TAPS=[[1.5,B],[3.4,OK],[6.6,SL]];
    return t=>{
      // cahaya iridescent berputar di sekeliling tombol
      q('.if-iri').style.transform=`rotate(${t*140}deg)`;q('.if-btnw').style.transform=`scale(${t>1.5&&t<1.68?.94:1+Math.sin(t*4)*.015})`;
      q('.if-glow').style.transform=`translate(${Math.sin(t*.6)*80}px,${Math.cos(t*.5)*50}px) rotate(${t*20}deg)`;
      // sentuhan + riak
      let tp=null;for(const [a,p] of TAPS)if(t>=a-.35&&t<a+.6)tp=[a,p];
      if(tp){const [a,[x,y]]=tp;tap.style.transform=`translate(${x}px,${y}px) scale(${t<a?lerp(1.6,1,ease(t,a-.35,a)):lerp(.8,1,ease(t,a,a+.2))})`;tap.style.opacity=t<a?ease(t,a-.35,a-.15):1-ease(t,a+.25,a+.6);
        const r=cl((t-a)/.55,0,1);rip.style.transform=`translate(${x}px,${y}px) scale(${r*5})`;rip.style.opacity=t<a?0:(1-r)*.6}else{tap.style.opacity=0;rip.style.opacity=0}
      // lembar konfirmasi naik dengan pegas
      const su=spr(t,1.8,12,7),so=t<3.75?1:0;
      q('.if-sh').style.transform=`translateY(${(1-cl(su,0,1.1))*320}px)`;q('.if-sh').style.visibility=t<1.8||t>=3.75?'hidden':'';
      q('.if-dim').style.opacity=ease(t,1.8,2.2)*so*.55;
      q('.if-ok').style.transform=`scale(${t>3.4&&t<3.58?.92:1})`;
      // banjir merah muda dari tombol Pasang jadi layar utama
      q('.if-home').style.clipPath=`circle(${out(t,3.55,4.2)*820}px at ${OK[0]}px ${OK[1]}px)`;q('.if-home').style.visibility=t<3.55||t>=7.6?'hidden':'';
      // ikon terbang dari lembar ke slot (elemen bersama), mendarat dengan pegas
      const fu=ease(t,3.65,4.5),lu=spr(t,4.5,14,6);
      const fx=lerp(SIC[0],SL[0],fu),fy=lerp(SIC[1],SL[1],fu)-Math.sin(fu*Math.PI)*70;
      const tapS=t>6.6&&t<6.78?.9:1;
      fly.style.transform=`translate(${fx}px,${fy}px) scale(${(t<4.5?lerp(1.15,1,fu):lerp(1.35,1,cl(lu,0,1.2)))*tapS})`;fly.style.visibility=t<3.65||t>=6.85?'hidden':'';
      fly.style.boxShadow=`0 0 0 ${t>4.5?(1-ease(t,4.5,5.6))*10:0}px #fff8,0 10px 24px #0007`;
      q('.if-slot em').style.opacity=ease(t,4.8,5.1);
      // ikon membesar jadi layar aplikasi
      const ou=out(t,6.85,7.6),app=q('.if-app');
      app.style.clipPath=`inset(${lerp(SL[1]-30,0,ou)}px ${lerp(296-SL[0]-30,0,ou)}px ${lerp(616-SL[1]-30,0,ou)}px ${lerp(SL[0]-30,0,ou)}px round ${lerp(16,36,ou)}px)`;app.style.visibility=t<6.85?'hidden':'';
      q('.if-spl').style.opacity=1-ease(t,7.9,8.3);q('.if-spl img').style.transform=`scale(${lerp(.4,.32,ease(t,6.85,7.9))})`;
      q('.if-in').style.transform=`translateY(${lerp(40,0,out(t,7.95,8.6))}px)`;
      // langkah di samping
      const act=t<1.8?0:t<4.4?1:t<6.85?2:3;
      sts.forEach((e,i)=>{const on=i===act,u=on?1:0;e.style.opacity=i<=act?(on?1:.45):.2;e.style.transform=`translateX(${on?0:-8}px)`;e.classList.toggle('on',on)});
      const tg=q('.if-tag');tg.style.opacity=ease(t,8.4,8.9);tg.style.transform=`translateY(${lerp(24,0,out(t,8.4,9))}px)`;
    };
  });
}
}
