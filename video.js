const mk=t=>document.createElement(t);
const go=document.getElementById('go');
if(go){
  const i=mk('input');i.type='url';i.dir='ltr';i.placeholder='رابط الفيديو (YouTube)';
  go.before(i);
  const old=write;
  write=async(mods,sha)=>{
    const v=i.value.trim();
    const mine=v.startsWith('https://')&&mods[0]&&mods[0].name===$('n').value.trim();
    if(mine)mods[0].video=v;
    await old(mods,sha);
    if(mine)i.value='';
  };
}else{
  const old=detail;
  detail=m=>{
    old(m);
    if(!m.video)return;
    const y=m.video.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/);
    const e=mk(y?'iframe':'video');
    e.src=y?'https://www.youtube.com/embed/'+y[1]:m.video;
    if(y)e.allowFullscreen=true;else e.controls=true;
    e.style.cssText='width:100%;aspect-ratio:16/9;border:0;border-radius:14px;margin-top:12px';
    app.querySelector('.dl').before(e);
  };
}
