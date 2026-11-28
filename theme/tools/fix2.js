const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B=process.argv[2]||'http://127.0.0.1:8799';
 for(const [n,w] of [['m',390],['d',1440]]){ let p=await b.newPage({viewport:{width:w,height:900}});
 await p.goto(B+'/services',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3500);
 const y=await p.evaluate(()=>document.querySelector('[data-framer-name="Service Index"]').getBoundingClientRect().top+scrollY); await p.evaluate(y=>scrollTo(0,y-100),y); await p.waitForTimeout(800); await p.screenshot({path:`F2_idx_${n}.png`}); await p.close();
 p=await b.newPage({viewport:{width:w,height:900}}); await p.goto(B+'/',{waitUntil:'load'}); await p.waitForTimeout(3000);
 const y2=await p.evaluate(()=>document.querySelector('[data-framer-name="Intro"]').getBoundingClientRect().top+scrollY); for(let k=0;k<y2+1200;k+=300){await p.evaluate(k=>scrollTo(0,k),k);await p.waitForTimeout(100)} await p.evaluate(y=>scrollTo(0,y-60),y2); await p.waitForTimeout(1500); await p.screenshot({path:`F2_ap_${n}.png`}); await p.close(); }
 await b.close(); })();
