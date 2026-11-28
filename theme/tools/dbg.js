const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}});
 const logs=[]; p.on('console',m=>logs.push(m.type()+': '+m.text().slice(0,200))); p.on('pageerror',e=>logs.push('PAGEERR '+e.message.slice(0,200)));
 const reqs=[]; p.on('requestfailed',r=>reqs.push('FAILED '+r.url().slice(-80)));
 await p.goto(process.argv[2]+'/work/things',{waitUntil:'load'}); await p.waitForTimeout(5000);
 for(let y=0;y<2500;y+=400){await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(400);}
 const info=await p.evaluate(()=>{
   const q=n=>document.querySelector('[data-framer-name="'+n+'"]');
   const f=e=>e?{html:e.outerHTML.slice(0,200),op:getComputedStyle(e).opacity,h:e.getBoundingClientRect().height,imgs:[...e.querySelectorAll('img')].map(i=>[i.currentSrc.slice(-40),i.naturalWidth,i.complete])}:null;
   return {cover:f(q('Cover Image')),summary:f(q('Summary')),gallery:f(q('Gallery')),story:!!q('Story')};
 });
 console.log(JSON.stringify(info,null,1).slice(0,2500)); console.log(logs.slice(0,8)); console.log(reqs.slice(0,5)); await b.close(); })();
