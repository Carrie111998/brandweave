const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); for(const [n,w] of [['d',1440],['m',390]]){const p=await b.newPage({viewport:{width:w,height:900}}); await p.goto('http://127.0.0.1:8799/',{waitUntil:'load'}); await p.waitForTimeout(3000);
 const h=await p.evaluate(()=>document.body.scrollHeight); for(let k=0;k<h;k+=600){await p.evaluate(k=>scrollTo(0,k),k);await p.waitForTimeout(60)}
 const y=await p.evaluate(()=>{const e=[...document.querySelectorAll('.framer-1vvsqb7')].find(x=>x.getBoundingClientRect().height>0);return e.getBoundingClientRect().top+scrollY}); await p.evaluate(y=>scrollTo(0,y-120),y); await p.waitForTimeout(1500);
 await p.mouse.click(w/2,300); await p.waitForTimeout(1200); await p.screenshot({path:`AB2_${n}.png`});
 if(n==='d'){const y2=await p.evaluate(()=>{const e=document.querySelector('[data-framer-name="Featured Work"]');return e.getBoundingClientRect().top+scrollY}); await p.evaluate(y=>scrollTo(0,y+300),y2); await p.waitForTimeout(1200); await p.screenshot({path:'AB2_fw.png'});}
 await p.close();} await b.close(); })();
