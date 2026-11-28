const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const out=process.argv[2];
 for(const [n,u,vp] of [['home_d','/',{width:1440,height:900}],['svc_d','/services',{width:1440,height:900}],['home_m','/',{width:390,height:844}],['svc_m','/services',{width:390,height:844}]]){
  const p=await b.newPage({viewport:vp}); await p.goto('https://brandweave.digital'+u+'?v='+Date.now(),{waitUntil:'load'}); await p.waitForTimeout(3000);
  const h=await p.evaluate(()=>document.body.scrollHeight); for(let y=0;y<h;y+=500){await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(200);}
  await p.evaluate(()=>scrollTo(0,0)); await p.waitForTimeout(1200);
  await p.screenshot({path:`${out}${n}.png`,fullPage:true}); await p.close(); }
 await b.close(); })();
