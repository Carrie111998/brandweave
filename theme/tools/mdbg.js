const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:390,height:844}});
 await p.goto('http://127.0.0.1:8799/work',{waitUntil:'load'}); await p.waitForTimeout(3500);
 await p.locator('[data-framer-name="Menu Button"]').filter({visible:true}).first().click(); await p.waitForTimeout(1200);
 console.log(await p.evaluate(()=>[...document.querySelectorAll('a')].filter(a=>/Services/.test(a.textContent)&&a.getBoundingClientRect().width).map(a=>{let n=[],e=a;while(e&&n.length<8){if(e.dataset&&e.dataset.framerName)n.push(e.dataset.framerName);e=e.parentElement}return a.getAttribute('href')+' | '+n.join(' < ')+' | top '+Math.round(a.getBoundingClientRect().top)})));
 await b.close(); })();
