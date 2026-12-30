{const s=document.createElement('style');s.textContent='.slide{height:auto!important;aspect-ratio:2/1;align-self:flex-start;border-radius:10px}.slide img{position:absolute;inset:0}.slide div{font-size:13px}';document.head.append(s)}if(typeof cats!=='undefined'&&!cats.includes('ريسورس باكات'))cats.push('ريسورس باكات');
{const s=document.getElementById('c');if(s){const o=document.createElement('option');o.textContent='ريسورس باكات';s.append(o)}}

if(typeof draw==='function'){
  const same=u=>{try{return decodeURIComponent(u)}catch(e){return u}};
  let counts={};
  try{counts=JSON.parse(localStorage.getItem('counts'))||{}}catch(e){}
  const short=n=>n<1000?String(n):(n/1000).toFixed(1)+'K';
  const badge=(name,box)=>{
    const m=MODS.find(x=>x.name===name);
    const n=m&&counts[same(m.link)];
    if(n===undefined)return;
    const b=el('span',box,'⬇ '+short(n));
    b.style.cssText='display:table;margin-top:3px;padding:0 6px;border:1px solid #3b82f6;border-radius:6px;background:#e8f1ff;color:#1d4ed8;font-size:11px;font-weight:700';
  };
  const oldList=list;
  list=box=>{
    oldList(box);
    for(const c of box.querySelectorAll('.item'))badge(c.querySelector('b').textContent,c);
  };
  const oldDetail=detail;
  detail=m=>{
    oldDetail(m);
    badge(m.name,app);
    const b=app.lastChild;
    if(b.tagName==='SPAN')app.querySelector('.stats').before(b);
  };
  const oldDraw=draw;
  draw=()=>{
    oldDraw();
    if(open)return;
    const home=tab==='الرئيسية';
    if(home||tab==='حول'){
      const t=el('a',app,'📢 قناتنا على تيليجرام','btn');
      t.href='https://t.me/MC_MOD72';t.target='_blank';t.rel='noopener';
      t.style.cssText='display:block;margin:0 0 12px;background:#229ed9;border-color:#229ed9;font-weight:700';
      app.querySelector('h1').after(t);
    }
    if(!home||cat!=='الكل')return;
    const num=m=>counts[same(m.link)]||0;
    const top=MODS.filter(num).sort((a,b)=>num(b)-num(a)).slice(0,5);
    if(!top.length)return;
    const box=el('div',app);
    el('h3',box,'🔥 الأكثر تنزيلاً');
    const r=el('div',box,'','slider');
    for(const m of top){
      const c=el('div',r,'','slide');
      pic((m.images||[])[0],c);
      el('div',c,m.name+' • ⬇ '+short(num(m)));
      c.onclick=()=>show(m);
    }
    app.querySelector('.bar').before(box);
  };
  draw();
  fetch('https://api.github.com/repos/piomnb7-sudo/piomnb7-sudo.github.io/releases?per_page=100')
    .then(r=>{if(!r.ok)throw 0;return r.json()})
    .then(all=>{
      counts={};
      for(const rel of all)for(const a of rel.assets)counts[same(a.browser_download_url)]=a.download_count;
      try{localStorage.setItem('counts',JSON.stringify(counts))}catch(e){}
      draw();
    }).catch(()=>{});
}
{const DB='https://modzone-72497-default-rtdb.firebaseio.com/likes';
if(typeof detail==='function'){
  let me='';
  try{me=localStorage.getItem('uid')||'';if(!me){me='u'+Math.random().toString(36).slice(2,12);localStorage.setItem('uid',me)}}catch(e){me='u'+Math.random().toString(36).slice(2,12)}
  const prev=detail;
  detail=m=>{
    prev(m);
    for(const x of [...app.querySelectorAll('button')])if(x.textContent.startsWith('👍'))x.remove();
    const url=DB+'/'+encodeURIComponent(m.name.replace(/[.#$\[\]\/]/g,'_'));
    const b=el('button',app,'👍 ...');
    b.style.cssText='display:block;width:100%;margin-top:12px;padding:10px';
    app.querySelector('.dl').before(b);
    let all={},busy=true;
    const paint=()=>{b.textContent='👍 '+Object.keys(all).length;b.className=all[me]?'on':''};
    fetch(url+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{all=d||{};busy=false;paint()}).catch(()=>{b.textContent='👍'});
    b.onclick=async()=>{
      if(busy)return;busy=true;
      const on=!all[me];
      try{
        const r=await fetch(url+'/'+me+'.json',{method:on?'PUT':'DELETE',body:on?'true':undefined});
        if(!r.ok)throw 0;
        if(on)all[me]=true;else delete all[me];
        paint();
      }catch(e){}
      busy=false;
    };
  };
}}
{const go=document.getElementById('go');
if(go){
  const mk=t=>document.createElement(t);
  const box=mk('label');box.textContent='فيديو المود (لحد 25 ميغا)';
  const f=mk('input');f.type='file';f.accept='video/*';box.append(f);
  const i=mk('input');i.type='url';i.dir='ltr';i.placeholder='أو رابط فيديو YouTube';
  go.before(box,i);
  const old=write;
  write=async(mods,sha)=>{
    const file=f.files[0],link=i.value.trim();
    const mine=(file||link.startsWith('https://'))&&mods[0]&&mods[0].name===$('n').value.trim();
    if(mine){
      if(file&&file.size>70e6)throw new Error('الفيديو أكبر من 25 ميغا');
      mods[0].video=file?await upload('v'+Date.now()+'.mp4',file):link;
    }
    await old(mods,sha);
    if(mine){f.value='';i.value=''}
  };
}else if(typeof detail==='function'){
  const old=detail;
  detail=m=>{
    old(m);
    if(!m.video)return;
    const y=m.video.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/);
    const e=document.createElement(y?'iframe':'video');
    e.src=y?'https://www.youtube.com/embed/'+y[1]:m.video;
    if(y)e.allowFullscreen=true;else e.controls=true;
    e.style.cssText='width:100%;aspect-ratio:16/9;border:0;border-radius:14px;margin-top:12px';
    app.querySelector('.dl').before(e);
  };
}}
{if(typeof detail==='function'){
  const old=detail;
  detail=m=>{
    old(m);
    if(!m.video||!m.video.includes('tiktok.com'))return;
    const v=app.querySelector('video');
    if(!v)return;
    const id=m.video.match(/\/video\/(\d+)/);
    const e=document.createElement(id?'iframe':'a');
    if(id){
      e.src='https://www.tiktok.com/player/v1/'+id[1];
      e.allowFullscreen=true;
      e.style.cssText='width:100%;aspect-ratio:9/16;border:0;border-radius:14px;margin-top:12px';
    }else{
      e.href=m.video;e.target='_blank';e.rel='noopener';e.className='btn';
      e.textContent='▶ شاهد الفيديو على تيك توك';
      e.style.cssText='display:block;margin-top:12px;padding:12px';
    }
    v.replaceWith(e);
  };
}}
{const s=document.createElement('style');s.textContent='nav[hidden]{display:none}';document.head.append(s);
if(typeof detail==='function'){
  const old=detail;
  detail=m=>{
    old(m);
    const like=[...app.querySelectorAll('button')].find(x=>x.textContent.startsWith('👍'));
    const stats=app.querySelector('.stats');
    if(!like||!stats)return;
    const count=[...app.querySelectorAll('span')].find(x=>x.textContent.startsWith('⬇'));
    const row=el('div',app);
    row.style.cssText='display:flex;gap:8px;align-items:center;margin-top:6px';
    if(count){count.style.margin='0';row.append(count)}
    like.style.cssText='padding:0 12px;font-size:13px;border-radius:8px';
    row.append(like);
    stats.before(row);
  };
}}
