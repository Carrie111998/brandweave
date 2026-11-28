const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:390,height:900}}); await p.goto('https://brandweave.digital/',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3000);
 console.log(await p.evaluate(()=>{const s=[...document.querySelectorAll('[data-framer-name="Services"]')].filter(x=>x.getBoundingClientRect().height>0);return s.map(x=>{const h=x.querySelector('h1,h2,h3');return x.className.slice(0,40)+' | '+(h?h.tagName+' '+h.className+' parent:'+h.parentElement.className+' txt:'+h.textContent:'none')}).join('\n')}));
 await b.close(); })();
