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
