const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const base=process.argv[2], out=process.argv[3];
 for(const [n,u,ys] of [['work','/work',[700,1500]],['case','/work/things',[560,1800]],['post','/blogs/seo-quick-wins-for-small-business',[560]],['home','/',[1000,1900,3300]]]){
  const p=await b.newPage({viewport:{width:1440,height:900}}); await p.goto(base+u,{waitUntil:'load'}); await p.waitForTimeout(3000);
  const h=await p.evaluate(()=>document.body.scrollHeight); for(let y=0;y<h;y+=500){await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(250);}
  for(const y of ys){ await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(1300); await p.screenshot({path:`${out}${n}_${y}.png`}); }
  await p.close(); }
 await b.close(); })();
