const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B=process.argv[2]||'http://127.0.0.1:8799'; const errs=[];
 for(const [n,vp] of [['d',{width:1440,height:900}],['m',{width:390,height:844}]]){
 const p=await b.newPage({viewport:vp}); p.on('pageerror',e=>errs.push(e.message.slice(0,150)));
 await p.goto(B+'/',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3500);
 const h=await p.evaluate(()=>document.body.scrollHeight); for(let y=0;y<h;y+=500){await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(90);}
 const y=await p.evaluate(()=>{const t=[...document.querySelectorAll('h5')].find(e=>/Working Worldwide/.test(e.textContent)); return t?t.getBoundingClientRect().top+scrollY:-1});
 await p.evaluate(y=>scrollTo(0,y-(innerWidth<500?120:300)),y); await p.waitForTimeout(1500); await p.screenshot({path:`AB_${n}.png`}); await p.close(); }
 console.log('errs',errs); await b.close(); })();
