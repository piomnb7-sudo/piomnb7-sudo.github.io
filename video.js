const mk=t=>document.createElement(t);
const go=document.getElementById('go');
if(go){
  const box=mk('label');box.textContent='فيديو المود (لحد 50 ميغا)';
  const f=mk('input');f.type='file';f.accept='video/*';box.append(f);
  const i=mk('input');i.type='url';i.dir='ltr';i.placeholder='أو رابط فيديو YouTube';
  go.before(box,i);
  const old=write;
  write=async(mods,sha)=>{
    const file=f.files[0],link=i.value.trim();
    const mine=(file||link.startsWith('https://'))&&mods[0]&&mods[0].name===$('n').value.trim();
    if(mine){
      if(file&&file.size>50e6)throw new Error('الفيديو أكبر من 50 ميغا');
      mods[0].video=file?await upload('v'+Date.now()+'.mp4',file):link;
    }
    await old(mods,sha);
    if(mine){f.value='';i.value=''}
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
