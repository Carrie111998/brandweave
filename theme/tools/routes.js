const { chromium } = require('playwright');
const routes=['/','/work/','/services/','/studio/','/blogs/','/contact/','/legal/','/work/ember-a-brand-that-glows/','/blogs/what-we-learned-shipping-140-brands/'];
(async()=>{ const b=await chromium.launch(); const out=process.argv[2];
 for(const r of routes){ const p=await b.newPage({viewport:{width:1440,height:900}}); const errs=[]; const bad=[];
  p.on('pageerror',e=>errs.push(e.message.slice(0,100))); p.on('response',x=>{if(x.status()>=400)bad.push(x.status()+' '+x.url().slice(0,90))});
  await p.goto('http://localhost:8766'+r,{waitUntil:'load'}); await p.waitForTimeout(3500);
  const t=await p.evaluate(()=>document.body.innerText); const h=await p.evaluate(()=>document.body.scrollHeight);
  console.log(r,'| h',h,'| title:',await p.title(),'| leftovers:',(t.match(/Kontra|Lisbon/gi)||[]).length,'| errs',errs.length, errs[0]||'', '| bad',bad.slice(0,2));
  await p.screenshot({path:out+'r'+(r.replace(/\W+/g,'_'))+'.png'}); await p.close(); }
 await b.close(); })();
