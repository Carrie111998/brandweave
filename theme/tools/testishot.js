const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B=process.argv[2]||'http://127.0.0.1:8799'; const errs=[];
 for(const [n,w] of [['d',1440],['m',390]]){ const p=await b.newPage({viewport:{width:w,height:900}}); p.on('pageerror',e=>errs.push(e.message.slice(0,120)));
 await p.goto(B+'/',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3500);
 const h=await p.evaluate(()=>document.body.scrollHeight); for(let k=0;k<h;k+=600){await p.evaluate(k=>scrollTo(0,k),k); await p.waitForTimeout(80);}
 const y=await p.evaluate(()=>{const e=[...document.querySelectorAll('[data-framer-name="Testimonial Spotlight"]')].find(x=>x.getBoundingClientRect().height>0); return e.getBoundingClientRect().top+scrollY});
 await p.evaluate(y=>scrollTo(0,y-100),y); await p.waitForTimeout(1500); await p.screenshot({path:`TS_${n}.png`});
 if(n==='d'){ const th=p.locator('[data-framer-name="Thumb 3"]').filter({visible:true}).first(); try{await th.click(); await p.waitForTimeout(1200); await p.screenshot({path:'TS_d3.png'});}catch(e){errs.push('thumb '+e.message.slice(0,80))} }
 await p.close(); }
 console.log('errs',errs); await b.close(); })();
