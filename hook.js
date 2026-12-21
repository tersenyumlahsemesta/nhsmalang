// Teks petunjuk pencarian: kalimat hook bergantian, diketik lalu dihapus. Berhenti saat kolom dipakai.
{
const q=document.getElementById('q');
const HR=['Gamis harian, harga bersahabat…','Cari hijab instan…','Ketik "Lite" untuk pilihan hemat…','Koko harian untuk ke masjid…','Baju anak untuk sehari-hari…'];
const H0=['Cari outfit lebaran sekeluarga…','Mau kompak satu keluarga di hari raya?','Ketik warna favorit, misal Olive…','Cari koko ayah yang senada dengan gamis ibu…','Si kecil size P0? Ketik saja…','Ketik "Prive" untuk koleksi premium…','Satu warna, satu keluarga, satu foto keren…'];
if(q){
  const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i=0,n=0,dir=1,wait=0,m='';
  setInterval(()=>{
    if(document.activeElement===q||q.value||document.hidden)return;
    const mm=document.body.dataset.mode||'rayya',H=mm==='reguler'?HR:H0;if(mm!==m){m=mm;i=0;n=0;dir=1;wait=0}
    if(rm){if(++wait>=90){wait=0;i=(i+1)%H.length;q.placeholder=H[i]}return}
    if(wait>0){wait--;return}
    const s=H[i];n+=dir*(dir>0?1:2);
    if(n>=s.length){n=s.length;dir=-1;wait=45}
    else if(n<=0){n=0;dir=1;i=(i+1)%H.length;wait=6}
    q.placeholder=s.slice(0,n)+(dir>0&&n<s.length?'|':'');
  },40);
}
}

// Angka info hero: naik dari 0, muncul bergantian, lalu kilau lewat sekali.
{
const box=document.getElementById('stats');
if(box){
  const items=[...box.children].map(d=>{const b=d.querySelector('b'),m=b.textContent.match(/^(\D*)(\d+)(.*)$/);return m&&{d,b,pre:m[1],n:+m[2],suf:m[3]}}).filter(Boolean);
  const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!rm&&items.length){
    items.forEach(x=>{x.d.classList.add('st-in');x.b.textContent=x.pre+'0'+x.suf});
    const go=()=>{const t0=performance.now();
      items.forEach((x,i)=>setTimeout(()=>x.d.classList.add('on'),i*160));
      const f=now=>{let done=true;items.forEach((x,i)=>{const u=Math.min(1,Math.max(0,(now-t0-i*160)/1300));if(u<1)done=false;x.b.textContent=x.pre+Math.round(x.n*(1-Math.pow(1-u,4)))+x.suf});
        if(!done)requestAnimationFrame(f);else items.forEach((x,i)=>setTimeout(()=>x.b.classList.add('shine'),i*160))};
      requestAnimationFrame(f)};
    const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){io.disconnect();go()}},{threshold:.6});io.observe(box);
  }
}
}
