const { chromium, devices } = require('playwright');
(async()=>{ const b=await chromium.launch(); const ctx=await b.newContext({...devices['iPhone 13']}); const p=await ctx.newPage();
 await p.goto(process.argv[2]+'/',{waitUntil:'load'}); await p.waitForTimeout(3000);
 await p.click('[data-framer-name="Menu Button"]'); await p.waitForTimeout(900);
 await p.evaluate(()=>{ window.__log=[]; const t0=performance.now(); setInterval(()=>{ const h1=[...document.querySelectorAll('h1,h2')].map(h=>h.innerText.replace(/\s+/g,'')).join('|').slice(0,30); window.__log.push(Math.round(performance.now()-t0)+':'+(document.querySelector('[data-framer-name="Phone Open"]')?'MENU-OPEN':'closed')+':'+h1); },150); });
 await p.locator('[data-framer-name="Phone Open"] a',{hasText:/^Services$/}).first().click(); await p.waitForTimeout(3000);
 console.log((await p.evaluate(()=>window.__log)).join('\n'));
 await b.close(); })();
