const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); for(const [n,w] of [['d',1440],['m',390]]){const p=await b.newPage({viewport:{width:w,height:900}}); await p.goto('https://brandweave.digital/',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3000);
 const h=await p.evaluate(()=>document.body.scrollHeight); for(let k=0;k<h;k+=600){await p.evaluate(k=>scrollTo(0,k),k);await p.waitForTimeout(60)}
 const y=await p.evaluate(()=>{const e=[...document.querySelectorAll('.framer-8z6aic')].find(x=>x.getBoundingClientRect().height>0);return e.getBoundingClientRect().top+scrollY}); await p.evaluate(y=>scrollTo(0,y-150),y); await p.waitForTimeout(1500); await p.screenshot({path:`WW_${n}.png`}); await p.close();} await b.close(); })();
