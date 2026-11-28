const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch();
 for(const w of [1440,1000,390]){ const p=await b.newPage({viewport:{width:w,height:900}}); await p.goto('https://brandweave.digital/',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3000);
 console.log(w,JSON.stringify(await p.evaluate(()=>{const f=e=>{const c=getComputedStyle(e);return [e.className,c.fontSize,c.letterSpacing,c.lineHeight]};const a=[...document.querySelectorAll('h1')].find(e=>/Approach/.test(e.textContent));const fw=[...document.querySelectorAll('h1,h2')].find(e=>/Featured work/.test(e.textContent)&&e.getBoundingClientRect().width>0);return [f(a),f(fw)]})));
 await p.close();}
 await b.close(); })();
