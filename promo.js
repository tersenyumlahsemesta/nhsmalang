// Popup promo launching: motion graphic 15 detik di canvas, muncul sekali per kunjungan selama PROMO (data.js) berjalan.
// Semua frame dihitung dari waktu t (detik), jadi animasinya sama persis di setiap HP. ?reelrender = mode render video.
{
const NB=window.__nb||{},PRM=NB.PRM,d=document.getElementById('lpop');
const REN=/[?&]reelrender\b/.test(location.search);
let seen=false;try{seen=sessionStorage.lpop===PRM?.mulai}catch(e){}
if(PRM&&d&&(REN||(!seen&&!NB.byId[location.hash.slice(1)]))){
const W=540,H=960,END=15,SANS='"Plus Jakarta Sans",system-ui,sans-serif',SERIF='"Instrument Serif",Georgia,serif';
const O='#ee9524',M='#d0367a',PU='#8a3a86',T='#3fb6c8',G='#ffd27a',DK='#1d1219';
const cl=x=>x<0?0:x>1?1:x,pr=(t,a,b)=>cl((t-a)/(b-a));
const eo=x=>1-(1-x)**3,eo5=x=>1-(1-x)**5,eio=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2;
const back=x=>1+2.70158*(x-1)**3+1.70158*(x-1)**2;
const ela=x=>x<=0?0:x>=1?1:2**(-10*x)*Math.sin((x*10-.75)*2.0944)+1;
const rnd=i=>{const s=Math.sin(i*12.9898+78.233)*43758.5453;return s-Math.floor(s)};
const tgl=n=>new Date(n).toLocaleDateString('id-ID',{day:'numeric',timeZone:'Asia/Jakarta'});
const bln=n=>new Date(n).toLocaleDateString('id-ID',{month:'short',timeZone:'Asia/Jakarta'});
const t0s=Date.parse(PRM.mulai),t1s=Date.parse(PRM.sampai);
const PER=`${tgl(t0s)}${bln(t0s)!==bln(t1s)?' '+bln(t0s):''}–${tgl(t1s)} ${bln(t1s)}`;
const MAX=PRM.diskon+(PRM.member||0);

// foto: satu foto keluarga per series (berbeda-beda)
const seenS=new Set,ph=(NB.fam||[]).filter(p=>!seenS.has(p.s.nama)&&seenS.add(p.s.nama)).slice(0,9);
const load=src=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
const imgsP=Promise.all(ph.map(p=>load(p.img)));
const logoP=load('logo.png');
let IM=[],LOGO=null;

d.innerHTML=`<div class="rv"><canvas aria-label="Animasi promo launching: diskon ${PRM.diskon}% semua koleksi${PRM.member?`, tambah ${PRM.member}% untuk pemegang kartu member`:''}, berlaku ${PER}"></canvas>
<button class="x" aria-label="Tutup">×</button><button class="rp" aria-label="Putar ulang animasi">↻ Putar ulang</button>
<button class="lq-go">Belanja sekarang</button></div>`;
const cv=d.querySelector('canvas'),c=cv.getContext('2d');

/* ---------- alat gambar ---------- */
const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const font=(s,w=800,f=SANS,it='')=>c.font=`${it}${w} ${s}px ${f}`;
function cover(im,x,y,w,h,z=1,fy=.22){
  if(!im){const g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,PU);g.addColorStop(1,DK);c.fillStyle=g;c.fillRect(x,y,w,h);return}
  const r=Math.max(w/im.naturalWidth,h/im.naturalHeight)*z,sw=w/r,sh=h/r;
  c.drawImage(im,(im.naturalWidth-sw)/2,(im.naturalHeight-sh)*fy,sw,sh,x,y,w,h);
}
const gradText=(y0,y1)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'#fff');g.addColorStop(.55,'#ffe2ef');g.addColorStop(1,G);return g};
const brand=(x0,x1)=>{const g=c.createLinearGradient(x0,0,x1,0);g.addColorStop(0,O);g.addColorStop(.5,M);g.addColorStop(1,PU);return g};
// huruf satu-satu naik dengan overshoot
function letters(s,cx,y,size,u,a,step,{w=800,f=SANS,it='',fill='#fff',ls=0,rise=.9,dur=.5}={}){
  font(size,w,f,it);c.textBaseline='alphabetic';c.textAlign='left';
  const ch=[...s],ws=ch.map(x=>c.measureText(x).width),tw=ws.reduce((p,q)=>p+q,0)+ls*(ws.length-1);
  let x=cx-tw/2;
  ch.forEach((k,i)=>{const p=pr(u,a+i*step,a+i*step+dur);if(p>0){c.save();c.globalAlpha=cl(p*2.5);c.fillStyle=fill;
    c.translate(x+ws[i]/2,y+(1-back(p))*size*rise);c.rotate((1-eo(p))*.25*(i%2?1:-1));c.fillText(k,-ws[i]/2,0);c.restore()}
    x+=ws[i]+ls});
}
function txt(s,x,y,size,{w=800,f=SANS,it='',fill='#fff',al='center',a=1}={}){font(size,w,f,it);c.textAlign=al;c.textBaseline='alphabetic';c.globalAlpha=a;c.fillStyle=fill;c.fillText(s,x,y);c.globalAlpha=1}
function blobs(t,cols){cols.forEach((col,i)=>{const x=W*(.5+.42*Math.sin(t*.5+i*2.1)),y=H*(.5+.38*Math.cos(t*.37+i*1.7)),r=420;
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+'88');g.addColorStop(1,col+'00');c.fillStyle=g;c.fillRect(0,0,W,H)})}
function sparks(cx,cy,u,n,seed,spd=520,cols=[O,M,G,T,'#fff']){ // ledakan confetti
  if(u<0||u>1.4)return;
  for(let i=0;i<n;i++){const a=rnd(seed+i)*6.283,v=spd*(.35+rnd(seed+i+99)*.8),k=eo(cl(u/1.1)),
    x=cx+Math.cos(a)*v*k,y=cy+Math.sin(a)*v*k+160*u*u,s=(3+rnd(seed+i+7)*7)*(1-cl(u/1.4));
    c.fillStyle=cols[i%cols.length];c.globalAlpha=1-cl((u-.6)/.8);c.save();c.translate(x,y);c.rotate(a+u*8);c.fillRect(-s,-s/2.5,s*2,s/1.2);c.restore()}
  c.globalAlpha=1;
}
function rings(cx,cy,u,col='#fff'){for(let k=0;k<3;k++){const p=pr(u,k*.12,.9+k*.12);if(p<=0||p>=1)continue;
  c.beginPath();c.arc(cx,cy,40+eo(p)*(330+k*60),0,6.283);c.strokeStyle=col;c.globalAlpha=(1-p)*.8;c.lineWidth=14*(1-p)+1;c.stroke()}c.globalAlpha=1}

/* ---------- adegan (u = detik sejak adegan mulai, t = detik total) ---------- */
function sA(u,t){ // pembuka: sapuan warna, logo, "Launching"
  c.fillStyle=DK;c.fillRect(0,0,W,H);blobs(t,[M,PU]);
  [O,M,PU].forEach((col,i)=>{const R=-900+1800*eio(pr(u,i*.12,.8+i*.12)),L=-900+1800*eio(pr(u,.55+i*.12,1.4+i*.12));
    c.save();c.translate(W/2,H/2);c.rotate(-.5);c.fillStyle=col;c.fillRect(L,-260+i*170,R-L,120);c.restore()});
  const lp=pr(u,.45,1.35);
  if(LOGO&&lp>0){const s=1.5-.5*eo5(lp),w=300*s,h=w*LOGO.naturalHeight/LOGO.naturalWidth;c.save();c.globalAlpha=cl(lp*1.6);
    c.filter=`blur(${((1-eo(lp))*14).toFixed(1)}px)`;c.drawImage(LOGO,W/2-w/2,330-h/2,w,h);c.restore()}
  letters('Launching',W/2,560,108,u,.95,.05,{w:400,f:SERIF,it:'italic ',dur:.55});
  const lw=eo5(pr(u,1.5,2.1))*300;c.fillStyle=brand(W/2-150,W/2+150);c.fillRect(W/2-lw/2,590,lw,4);
  letters('KATALOG ONLINE · RAYYA 2027',W/2,640,17,u,1.7,.015,{ls:4,fill:'#ffffffcc',rise:.6,dur:.35});
}
function sB(u,t){ // KATALOG ONLINE + kipas foto
  const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,M);g.addColorStop(1,PU);c.fillStyle=g;c.fillRect(0,0,W,H);
  font(64,800);c.textAlign='left';c.strokeStyle='#ffffff26';c.lineWidth=1.5;
  for(let r=0;r<9;r++){const s='NIBRAS HOUSE · RAYYA 2027 · ',w=c.measureText(s).width,off=((u*(r%2?90:-90)+r*137)%w+w)%w;
    for(let x=-off;x<W;x+=w)c.strokeText(s,x,r*118+60)}
  const k1=eo5(pr(u,.1,.7)),k2=eo5(pr(u,.25,.85));
  c.save();c.translate((1-k1)*-W,0);txt('KATALOG',W/2,215,98);c.restore();
  c.save();c.translate((1-k2)*W,0);font(98,800);c.textAlign='center';c.lineWidth=3;c.strokeStyle='#fff';c.strokeText('ONLINE',W/2,310);c.restore();
  [[-1,-.24,1],[1,.24,2],[0,0,0]].forEach(([k,rot,i],j)=>{const p=back(pr(u,.75+j*.12,1.45+j*.12)),fl=Math.sin(t*2+j)*6,w=210,h=280;
    c.save();c.translate(W/2+k*150*p,690+(1-p)*700+fl);c.rotate(rot*p);
    c.shadowColor='#0007';c.shadowBlur=30;c.shadowOffsetY=16;rr(-w/2-6,-h/2-6,w+12,h+12,22);c.fillStyle='#fff';c.fill();c.shadowColor='transparent';
    rr(-w/2,-h/2,w,h,17);c.save();c.clip();cover(IM[i],-w/2,-h/2,w,h,1.05+.05*Math.sin(t));c.restore();c.restore()});
  const sp=ela(pr(u,1.7,2.5));
  if(sp>0){c.save();c.translate(408,520);c.rotate(.25+u*.4);c.scale(sp,sp);c.beginPath();
    for(let i=0;i<24;i++){const a=i/24*6.283,r=i%2?52:62;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fillStyle=G;c.fill();c.rotate(-u*.4-.05);
    txt('BARU!',0,8,24,{fill:DK});c.restore()}
  txt('Pilih, pesan, langsung ke WhatsApp',W/2,905,19,{w:600,fill:'#ffffffd9',a:cl((u-1.6)*3)});
}
function sC(u,t){ // DISKON 10%
  c.fillStyle=DK;c.fillRect(0,0,W,H);blobs(t,[M,O]);
  const cx=W/2,cy=560;
  c.save();c.translate(cx,cy);c.rotate(u*.25);c.globalAlpha=.16*cl(u*2);
  for(let i=0;i<18;i++){c.rotate(6.283/18);c.beginPath();c.moveTo(0,0);c.lineTo(-90,-1100);c.lineTo(90,-1100);c.closePath();c.fillStyle=i%2?M:O;c.fill()}c.restore();c.globalAlpha=1;
  letters('DISKON',cx,300,64,u,.1,.06,{ls:22,dur:.5});
  // angka bergulir seperti mesin slot: 00 -> 10
  const p=eo5(pr(u,.5,1.6)),hit=u-1.6,sh=hit>0&&hit<.5?(1-hit/.5):0;
  c.save();c.translate(Math.sin(u*95)*14*sh,Math.cos(u*80)*10*sh);
  const size=300,lh=size*.86,sc=1+.12*Math.max(0,Math.sin(Math.PI*pr(u,1.55,1.9)));
  c.save();c.translate(cx-62,cy);c.scale(sc,sc);font(size,800);c.textAlign='center';c.textBaseline='middle';
  const dw=c.measureText('0').width*.92,D=PRM.diskon;
  [[-dw/2,p*Math.floor(D/10)],[dw/2,p*(10+D%10)]].forEach(([dx,off])=>{c.save();c.beginPath();c.rect(dx-dw/2-10,-lh/2,dw+20,lh);c.clip();c.fillStyle=gradText(-lh/2,lh/2);
    for(let k=Math.floor(off)-1;k<=Math.floor(off)+1;k++){const y=(k-off)*lh;if(Math.abs(y)<lh)c.fillText(String((k%10+10)%10),dx,y+10)}c.restore()});
  c.restore();
  const pc=ela(pr(u,1.6,2.3));if(pc>0){c.save();c.translate(cx+dw-8,cy+40);c.scale(pc,pc);c.rotate((1-pc)*.6);txt('%',0,40,130,{fill:G});c.restore()}
  c.restore();
  if(hit>0){rings(cx,cy,hit,G);sparks(cx,cy,hit,46,3,560)}
  letters('untuk semua koleksi',cx,790,30,u,2.0,.025,{w:600,dur:.4,rise:.6});
  const pl=back(pr(u,2.5,2.9));if(pl>0){c.save();c.translate(cx,850);c.scale(pl,pl);rr(-118,-26,236,52,26);c.fillStyle=M;c.fill();txt('Rayya Series 2027',0,8,20);c.restore()}
}
function card(w,h,front,u){
  rr(-w/2,-h/2,w,h,22);c.save();c.clip();
  if(front){const g=c.createLinearGradient(-w/2,-h/2,w/2,h/2);g.addColorStop(0,'#2a1a26');g.addColorStop(1,DK);c.fillStyle=g;c.fillRect(-w/2,-h/2,w,h);
    const g2=c.createRadialGradient(w/2,-h/2,0,w/2,-h/2,w);g2.addColorStop(0,M+'aa');g2.addColorStop(1,M+'00');c.fillStyle=g2;c.fillRect(-w/2,-h/2,w,h);
    rr(-w/2+28,-h/2+70,52,40,8);const gg=c.createLinearGradient(0,-h/2+70,0,-h/2+110);gg.addColorStop(0,'#f6d98a');gg.addColorStop(1,'#b8893a');c.fillStyle=gg;c.fill();
    txt('MEMBER CARD',-w/2+28,-h/2+44,17,{al:'left',fill:G});
    if(LOGO){const lw=110,lh=lw*LOGO.naturalHeight/LOGO.naturalWidth;c.drawImage(LOGO,w/2-lw-22,-h/2+20,lw,lh)}
    txt('••••  ••••  ••••  2027',-w/2+28,h/2-58,22,{al:'left',w:700,fill:'#ffffffcc'});
    txt('NIBRAS HOUSE MALANG',-w/2+28,h/2-26,13,{al:'left',w:700,fill:'#ffffff99'});
    const s=pr(u,1.3,2.0);if(s>0&&s<1){c.save();c.rotate(.35);const x=-w+s*w*2.2,g3=c.createLinearGradient(x-60,0,x+60,0);g3.addColorStop(0,'#fff0');g3.addColorStop(.5,'#ffffff88');g3.addColorStop(1,'#fff0');c.fillStyle=g3;c.fillRect(x-60,-h*2,120,h*4);c.restore()}
  }else{c.fillStyle=brand(-w/2,w/2);c.fillRect(-w/2,-h/2,w,h);txt('nibras',0,18,64,{w:400,f:SERIF,it:'italic '})}
  c.restore();rr(-w/2,-h/2,w,h,22);c.strokeStyle='#ffffff40';c.lineWidth=2;c.stroke();
}
function sD(u,t){ // kartu member +5%
  const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,O);g.addColorStop(.6,M);g.addColorStop(1,PU);c.fillStyle=g;c.fillRect(0,0,W,H);
  c.save();c.globalAlpha=.1;c.fillStyle='#fff';for(let i=-8;i<14;i++){const x=i*70+(u*60)%70;c.beginPath();c.moveTo(x,0);c.lineTo(x+26,0);c.lineTo(x+26-400,H);c.lineTo(x-400,H);c.fill()}c.restore();
  letters('PUNYA KARTU MEMBER?',W/2,185,30,u,.05,.025,{ls:2,dur:.4,rise:.7});
  const fp=eo(pr(u,.3,1.25)),ang=Math.PI*(1-fp),cs=Math.cos(ang),fl=Math.sin(t*1.6)*8;
  c.save();c.translate(W/2,440+fl+(1-eo(pr(u,.2,.7)))*400);c.transform(Math.max(.02,Math.abs(cs))*(.9+.1*fp),Math.sin(ang)*.18,0,1,0,0);
  c.shadowColor='#0006';c.shadowBlur=40;c.shadowOffsetY=24;rr(-180,-113,360,226,22);c.fillStyle='#000';c.fill();c.shadowColor='transparent';
  card(360,226,cs>=0,u);c.restore();
  const st=pr(u,1.4,1.75);
  if(st>0){const s=1+2.2*(1-eo(st));c.save();c.translate(W/2+160,330+fl);c.rotate(-.22+(1-st)*.5);c.scale(s,s);c.globalAlpha=cl(st*3);
    c.beginPath();c.arc(0,0,70,0,6.283);c.fillStyle='#fff';c.shadowColor='#0005';c.shadowBlur=24;c.fill();c.shadowColor='transparent';
    c.setLineDash([6,6]);c.beginPath();c.arc(0,0,60,0,6.283);c.strokeStyle=M;c.lineWidth=2.5;c.stroke();c.setLineDash([]);
    txt(`+${PRM.member}%`,0,16,46,{fill:M});c.restore();c.globalAlpha=1}
  if(u>1.75)sparks(W/2+160,330,u-1.75,22,40,260,['#fff',G]);
  // persamaan 10% + 5% = 15%
  [`${PRM.diskon}%`,'+',`${PRM.member}%`,'='].forEach((s,i)=>{const p=back(pr(u,2.0+i*.14,2.4+i*.14));if(p<=0)return;c.save();c.translate([90,170,250,330][i],735);c.scale(p,p);txt(s,0,0,i%2?44:50);c.restore()});
  const q=ela(pr(u,2.6,3.3));if(q>0){c.save();c.translate(440,722);c.scale(q,q);c.beginPath();c.arc(0,0,68,0,6.283);c.fillStyle='#fff';c.fill();txt(`${MAX}%`,0,18,50,{fill:M});c.restore()}
  if(u>2.7)rings(440,722,u-2.7,'#fff');
  txt('Centang “kartu member” di keranjang',W/2,850,20,{w:600,a:cl((u-2.6)*3)});
}
function sE(u,t){ // mozaik foto + kartu penutup
  c.fillStyle=DK;c.fillRect(0,0,W,H);
  const cw=W/2,ch=H/3;
  for(let i=0;i<6;i++){const col=i%2,row=i/2|0,p=eo5(pr(u,i*.09,.7+i*.09)),x=col*cw,y=row*ch;
    c.save();c.beginPath();c.rect(x+2,y+2,cw-4,ch-4);c.clip();c.globalAlpha=cl(p*1.5);
    cover(IM[(i+3)%Math.max(1,IM.length)],x+(1-p)*(col?cw:-cw),y,cw,ch,1.15-.1*pr(u,0,3.2));c.restore()}
  c.globalAlpha=1;
  const sh=c.createLinearGradient(0,0,0,H);sh.addColorStop(0,'#1d121966');sh.addColorStop(.45,'#1d121900');sh.addColorStop(.6,'#1d1219aa');sh.addColorStop(1,DK);c.fillStyle=sh;c.fillRect(0,0,W,H);
  const lp=back(pr(u,.5,1.0));if(LOGO&&lp>0){c.save();c.translate(W/2,78);c.scale(lp,lp);rr(-120,-40,240,80,40);c.fillStyle='#1d1219b3';c.fill();c.strokeStyle='#ffffff30';c.lineWidth=1;c.stroke();
    const lw=124,lh=lw*LOGO.naturalHeight/LOGO.naturalWidth;c.drawImage(LOGO,-lw/2,-lh/2,lw,lh);c.restore()}
  const pp=eo5(pr(u,.85,1.45)),py=480+(1-pp)*520;
  c.save();c.translate(0,py);rr(14,0,W-28,H,34);const g=c.createLinearGradient(0,0,W,320);g.addColorStop(0,'#2a1724');g.addColorStop(1,DK);c.fillStyle=g;c.fill();
  c.save();rr(14,0,W-28,H,34);c.clip();c.translate(0,-py);blobs(t,[M]);c.restore();
  const bw=eo5(pr(u,1.2,1.8))*(W-28);c.fillStyle=brand(14,W-14);c.fillRect(14,0,bw,6);
  c.restore();
  letters('LAUNCHING KATALOG',W/2,py+56,16,u,1.2,.015,{ls:5,fill:G,dur:.35,rise:.5});
  letters('Diskon s.d.',W/2,py+122,56,u,1.3,.03,{w:400,f:SERIF,it:'italic ',dur:.45,rise:.6});
  const nb=back(pr(u,1.55,2.05));if(nb>0){c.save();c.translate(W/2,py+262);c.scale(nb,nb);font(178,800);c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle=gradText(-150,0);c.fillText(`${MAX}%`,0,0);
    const s=((u-2.1)%2.2)/1.2;if(u>2.1&&s<1){const x=-260+s*520,g4=c.createLinearGradient(x-50,0,x+50,0);g4.addColorStop(0,'#fff0');g4.addColorStop(.5,'#fffc');g4.addColorStop(1,'#fff0');c.fillStyle=g4;c.fillText(`${MAX}%`,0,0)}
    c.restore()}
  txt(`${PRM.diskon}% semua koleksi${PRM.member?` + ${PRM.member}% member`:''}`,W/2,py+308,21,{w:700,a:cl((u-1.9)*3)});
  const left=Math.max(0,(t1s-Date.now())/1000|0),z=n=>String(n).padStart(2,'0');
  txt(REN?`Berlaku ${PER}`:`Berlaku ${PER} · sisa ${left/86400|0} hari ${z(left%86400/3600|0)}:${z(left%3600/60|0)}:${z(left%60)}`,W/2,py+344,15,{w:600,fill:'#ffffffb0',a:cl((u-2.1)*3)});
  if(REN){const p=back(pr(u,2.3,2.7));if(p>0){c.save();c.translate(W/2,py+410);c.scale(p,p);rr(-215,-32,430,64,32);c.fillStyle=brand(-215,215);c.fill();txt('katalog.nhsmalang.workers.dev',0,8,21);c.restore()}}
}
const SC=[[0,sA,null],[2.25,sB,'circle'],[5.25,sC,'slices'],[8.65,sD,'diag'],[11.85,sE,'blinds']],WD=.5;
function wipe(type,p){c.beginPath();
  if(type==='circle')c.arc(W/2,H*.55,eio(p)*1150,0,6.283);
  else if(type==='slices')for(let i=0;i<8;i++){const q=eio(cl(p*1.6-i*.08)),y=i*H/8;i%2?c.rect(W-W*q,y,W*q+1,H/8+1):c.rect(0,y,W*q,H/8+1)}
  else if(type==='diag'){const x=-500+eio(p)*(W+1000);c.moveTo(x-400,0);c.lineTo(x+400,0);c.lineTo(x,H);c.lineTo(x-800,H)}
  else for(let i=0;i<9;i++){const q=eio(cl(p*1.6-i*.07));c.rect(i*W/9,0,W/9+1,H*q)}
  c.clip();
}
function frame(t){
  c.setTransform(cv.width/W,0,0,cv.height/H,0,0);c.globalAlpha=1;c.filter='none';
  let i=SC.length-1;while(i>0&&t<SC[i][0])i--;
  const [s,f,w]=SC[i],p=w?pr(t,s,s+WD):1;
  if(p<1&&i>0){SC[i-1][1](t-SC[i-1][0],t);c.save();wipe(w,p);f(t-s,t);c.restore()}else f(t-s,t);
  if(!REN){const n=SC.length,gw=(W-40-(n-1)*6)/n;SC.forEach(([a],k)=>{const b=k<n-1?SC[k+1][0]:END,q=cl((t-a)/(b-a)); // bar progres ala story
    rr(20+k*(gw+6),14,gw,4,2);c.fillStyle='#ffffff40';c.fill();if(q>0){rr(20+k*(gw+6),14,gw*q,4,2);c.fillStyle='#fff';c.fill()}})}
}

/* ---------- jalan ---------- */
const fonts=document.fonts?.load?Promise.all([document.fonts.load('800 40px "Plus Jakarta Sans"'),document.fonts.load('600 40px "Plus Jakarta Sans"'),document.fonts.load('italic 400 40px "Instrument Serif"')]).catch(()=>0):0;
const ready=Promise.race([Promise.all([imgsP.then(a=>IM=a),logoP.then(l=>LOGO=l),fonts]),new Promise(r=>setTimeout(r,REN?15000:2500))]);
if(REN){cv.width=1080;cv.height=1920;window.__reel={ready,draw:t=>frame(Math.min(t,END)),END};d.classList.add('ren');d.show()}
else{
  const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,rv=d.querySelector('.rv');
  let st=0,raf=0,last=-1;
  const fit=()=>{const r=cv.getBoundingClientRect(),k=Math.min(2,devicePixelRatio||1);cv.width=Math.round(r.width*k);cv.height=Math.round(r.height*k);last=-1};
  const loop=now=>{const t=Math.min(END,(now-st)/1000);
    if(t<END||Math.floor(now/1000)!==last){last=Math.floor(now/1000);frame(t)} // setelah selesai: gambar ulang tiap detik untuk hitung mundur
    rv.classList.toggle('end',t>=END-1.6);raf=requestAnimationFrame(loop)};
  const play=()=>{cancelAnimationFrame(raf);last=-1;st=performance.now()-(rm?END*1000:0);raf=requestAnimationFrame(loop)};
  const close=()=>d.close();
  d.addEventListener('close',()=>{cancelAnimationFrame(raf);try{sessionStorage.lpop=PRM.mulai}catch(e){}});
  d.querySelector('.x').onclick=close;
  d.querySelector('.rp').onclick=play;
  cv.addEventListener('click',()=>{st=Math.min(st,performance.now()-END*1000)}); // ketuk animasi = lompat ke akhir
  d.querySelector('.lq-go').onclick=()=>{close();document.getElementById('nav').scrollIntoView({behavior:'smooth'})};
  d.addEventListener('click',e=>{if(e.target===d)close()});
  addEventListener('resize',()=>{if(d.open)fit()});
  setTimeout(()=>ready.then(()=>{if(document.querySelector('dialog[open]'))return;d.showModal();fit();play()}),400);
}
}
}
