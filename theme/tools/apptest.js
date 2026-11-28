const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B=process.argv[2]||'http://127.0.0.1:8799'; const errs=[];
 for(const [n,vp] of [['d',{width:1440,height:900}],['m',{width:390,height:844}]]){
 const p=await b.newPage({viewport:vp}); p.on('pageerror',e=>errs.push(e.message.slice(0,150)));
 await p.goto(B+'/',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3500);
 const y=await p.evaluate(()=>{const t=document.querySelector('[data-framer-name="Intro"]'); return t?t.getBoundingClientRect().top+scrollY:-1});
 for(let k=0;k<=y+900;k+=300){await p.evaluate(k=>scrollTo(0,k),k); await p.waitForTimeout(120);}
 await p.evaluate(y=>scrollTo(0,y+(innerWidth<500?0:120)),y); await p.waitForTimeout(1800); await p.screenshot({path:`AP_${n}.png`});
 console.log(n,await p.evaluate(()=>document.querySelector('[data-framer-name="Intro"]').innerText.replace(/\s+/g,' ').slice(0,260)));
 await p.close(); }
 console.log('errs',errs); await b.close(); })();
