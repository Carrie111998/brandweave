const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const base=process.argv[2];
 for(const u of ['/blogs','/work','/']){
  const p=await b.newPage({viewport:{width:1440,height:900}}); await p.goto(base+u,{waitUntil:'load'}); await p.waitForTimeout(5000);
  const t=await p.evaluate(()=>[...new Set(document.body.innerText.split('\n').map(x=>x.trim()).filter(Boolean))].join(' | '));
  const i=t.indexOf(u==='/'?'Featured work':'Notes'); console.log(u,'::',t.slice(Math.max(0,i),Math.max(0,i)+700)); await p.close(); }
 await b.close(); })();
