const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch();
 for(const w of [1440,390]){ const p=await b.newPage({viewport:{width:w,height:900}}); await p.goto('https://brandweave.digital/',{waitUntil:'domcontentloaded',timeout:60000}); await p.waitForTimeout(3500);
 console.log(w,JSON.stringify(await p.evaluate(()=>['Photo','Thumb 1','Thumb 2'].map(n=>{const e=[...document.querySelectorAll(`[data-framer-name="${n}"]`)].find(x=>x.getBoundingClientRect().width>0); if(!e) return n+' none'; const r=e.getBoundingClientRect(); const i=e.querySelector('img'); return n+' '+Math.round(r.width)+'x'+Math.round(r.height)+' fit:'+(i?getComputedStyle(i).objectFit:'')+' radius:'+getComputedStyle(e).borderRadius}))));
 await p.close(); }
 await b.close(); })();
