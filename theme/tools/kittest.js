const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B=process.argv[2]||'http://127.0.0.1:8799'; const errs=[];
 for(const [n,w] of [['d',1440],['m',390]]){
 let p=await b.newPage({viewport:{width:w,height:900}}); p.on('pageerror',e=>errs.push(n+' '+e.message.slice(0,140)));
 await p.goto(B+'/services',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3500);
 const y=await p.evaluate(()=>document.querySelector('[data-framer-name="Service Index"]').getBoundingClientRect().top+scrollY); await p.evaluate(y=>scrollTo(0,y-150),y); await p.waitForTimeout(800); await p.screenshot({path:`KT_idx_${n}.png`});
 const h=await p.evaluate(()=>document.body.scrollHeight); for(let k=0;k<h;k+=600){await p.evaluate(k=>scrollTo(0,k),k); await p.waitForTimeout(80);}
 const y2=await p.evaluate(()=>{const e=document.getElementById('startup-launch-kit'); return e?e.getBoundingClientRect().top+scrollY:-1}); console.log(n,'kit section y',y2);
 if(y2>0){await p.evaluate(y=>scrollTo(0,y),y2); await p.waitForTimeout(800); await p.screenshot({path:`KT_sec_${n}.png`});}
 await p.close();
 p=await b.newPage({viewport:{width:w,height:900}}); p.on('pageerror',e=>errs.push(n+'h '+e.message.slice(0,140)));
 await p.goto(B+'/',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3500);
 const h2=await p.evaluate(()=>document.body.scrollHeight); for(let k=0;k<h2;k+=600){await p.evaluate(k=>scrollTo(0,k),k); await p.waitForTimeout(80);}
 const y3=await p.evaluate(()=>{const e=[...document.querySelectorAll('[data-framer-name="Services"]')].find(x=>x.getBoundingClientRect().height>0); return e?e.getBoundingClientRect().top+scrollY:-1}); await p.evaluate(y=>scrollTo(0,y),y3); await p.waitForTimeout(1200); await p.screenshot({path:`KT_home_${n}.png`});
 console.log(n,'home kit items',await p.$$eval('[data-bw-kit]',x=>x.filter(e=>e.getBoundingClientRect().height>0).length));
 await p.close(); }
 console.log('errs',errs); await b.close(); })();
