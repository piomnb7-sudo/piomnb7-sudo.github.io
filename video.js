if(typeof draw==='function'){
  const same=u=>{try{return decodeURIComponent(u)}catch(e){return u}};
  let counts={};
  try{counts=JSON.parse(localStorage.getItem('counts'))||{}}catch(e){}
  const short=n=>n<1000?String(n):(n/1000).toFixed(1)+'K';
  const badge=(name,box)=>{
    const m=MODS.find(x=>x.name===name);
    const n=m&&counts[same(m.link)];
    if(n===undefined)return;
    const b=document.createElement('span');
    b.textContent='⬇ '+short(n);
    b.style.cssText='display:table;margin-top:6px;padding:3px 12px;border:1px solid #3b82f6;border-radius:8px;background:#e8f1ff;color:#1d4ed8;font-weight:700';
    box.append(b);
  };
  const oldList=list;
  list=box=>{
    oldList(box);
    for(const c of box.querySelectorAll('.item'))badge(c.querySelector('b').textContent,c);
  };
  const oldDetail=detail;
  detail=m=>{
    oldDetail(m);
    badge(m.name,app.querySelector('.stats').parentNode);
    const b=app.lastChild;
    if(b.tagName==='SPAN')app.querySelector('.stats').before(b);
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
