const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B=process.argv[2]||'http://127.0.0.1:8799'; const errs=[];
 for(const [n,w,h] of [['d',1440,900],['t',1000,800],['m',390,844]]){ const p=await b.newPage({viewport:{width:w,height:h}}); p.on('pageerror',e=>errs.push(e.message.slice(0,120)));
 await p.goto(B+'/',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3500); await p.screenshot({path:`HR_${n}.png`}); await p.close();}
 console.log('errs',errs); await b.close(); })();
