const { chromium } = require('playwright'); const fs=require('fs'); const path=require('path');
const BASE='https://lucky-presentations-356533.framer.app'; const OUT=process.argv[2];
(async()=>{
  const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:1440,height:900}});
  const saved=new Set();
  async function hook(p){ p.on('response',async r=>{ try{ const u=new URL(r.url());
    if(u.host==='framerusercontent.com' && /^\/(sites|modules)\//.test(u.pathname) && r.status()===200){
      const f=path.join(OUT,'framerusercontent.com',u.pathname); if(saved.has(f))return; saved.add(f);
      fs.mkdirSync(path.dirname(f),{recursive:true}); fs.writeFileSync(f,await r.body()); } }catch(e){} }); }
  const queue=['/'], seen=new Set(), pages={};
  while(queue.length && seen.size<60){
    const route=queue.shift(); if(seen.has(route))continue; seen.add(route);
    const p=await ctx.newPage(); await hook(p);
    try{
      const res=await p.goto(BASE+route,{waitUntil:'networkidle',timeout:45000});
      pages[route]=res.status();
      const h=await p.evaluate(()=>document.body.scrollHeight);
      for(let y=0;y<h;y+=600){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(150);}
      await p.waitForTimeout(800);
      const links=await p.evaluate(()=>[...document.querySelectorAll('a[href]')].map(a=>a.href));
      for(const l of links){ try{const u=new URL(l); if(u.origin===BASE){ const r=u.pathname.replace(/\/$/,'')||'/'; if(!seen.has(r)) queue.push(r);} }catch{} }
      const html=await (await ctx.request.get(BASE+route)).text();
      const f=path.join(OUT,'pages',route==='/'?'index.html':route.slice(1)+'/index.html'); fs.mkdirSync(path.dirname(f),{recursive:true}); fs.writeFileSync(f,html);
    }catch(e){ pages[route]='ERR '+e.message.slice(0,60); }
    await p.close();
  }
  console.log(JSON.stringify(pages,null,1)); console.log('files',saved.size);
  await b.close();
})();
