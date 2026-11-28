const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}});
 await p.goto('https://brandweave.digital/?v='+Date.now(),{waitUntil:'domcontentloaded',timeout:60000}); await p.waitForTimeout(4000);
 const h=await p.evaluate(()=>document.body.scrollHeight); for(let y=0;y<h;y+=400){await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(120);}
 await p.evaluate(()=>scrollTo(0,5500)); await p.waitForTimeout(1500);
 for(const [i,t] of ['Visual Identity','Search Visibility','Content Creatives'].entries()){
   const pt=[[210,512],[230,640],[260,768]][i];
   if(!pt){console.log('notfound',t);continue;}
   await p.mouse.move(pt[0],pt[1]); await p.mouse.click(pt[0],pt[1]); await p.waitForTimeout(1800);
   await p.screenshot({path:`HS2_${i}.png`});
 }
 await b.close(); })();
