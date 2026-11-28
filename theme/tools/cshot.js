const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B=process.argv[2]||'https://brandweave.digital'; const tag=process.argv[3]||'C';
 for(const [n,vp] of [['d',{width:1440,height:900}],['m',{width:390,height:844}]]){
  const p=await b.newPage({viewport:vp}); await p.goto(B+'/contact',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3000);
  await p.screenshot({path:`${tag}_${n}.png`,fullPage:true}); await p.close(); }
 await b.close(); })();
