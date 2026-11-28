const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const out=process.argv[2];
 for(const [n,vp,u,ys] of [['home_d',{width:1440,height:900},'/',[3400]],['svc_d',{width:1440,height:900},'/services',[700,1500]],['svc_m',{width:390,height:844},'/services',[900]]]){
  const p=await b.newPage({viewport:vp}); await p.goto('http://localhost:8766'+u,{waitUntil:'load'}); await p.waitForTimeout(3000);
  const h=await p.evaluate(()=>document.body.scrollHeight); for(let y=0;y<h;y+=500){await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(200);}
  for(const y of ys){ await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(1200); await p.screenshot({path:`${out}${n}_${y}.png`}); }
  await p.close(); }
 await b.close(); })();
