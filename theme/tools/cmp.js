const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const out=process.argv[2];
 const jobs=[['ours','http://localhost:8766/work/things'],['tpl','https://lucky-presentations-356533.framer.app/work/ember-a-brand-that-glows']];
 for(const [n,u] of jobs){
  const p=await b.newPage({viewport:{width:1440,height:900}}); await p.goto(u,{waitUntil:'load'}); await p.waitForTimeout(3500);
  for(let y=0;y<2400;y+=500){await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(700);}
  await p.evaluate(()=>scrollTo(0,520)); await p.waitForTimeout(1200); await p.screenshot({path:out+'cmp_'+n+'_1.png'});
  await p.evaluate(()=>scrollTo(0,1700)); await p.waitForTimeout(1200); await p.screenshot({path:out+'cmp_'+n+'_2.png'});
  await p.close(); }
 await b.close(); })();
