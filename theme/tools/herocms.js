const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const errs=[];
 for(const [n,w] of [['d',1440],['m',390]]){ const p=await b.newPage({viewport:{width:w,height:900}}); p.on('pageerror',e=>errs.push(e.message.slice(0,100)));
 await p.goto('http://127.0.0.1:8799/',{waitUntil:'load'}); await p.waitForTimeout(3500); await p.screenshot({path:`HC_${n}.png`});
 if(n==='d'){await p.locator('a',{hasText:'See our work'}).filter({visible:true}).first().click(); await p.waitForTimeout(2500); console.log('-> ',p.url());}
 await p.close(); }
 console.log('errs',errs); await b.close(); })();
