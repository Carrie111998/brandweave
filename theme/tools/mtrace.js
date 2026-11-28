const { chromium, devices } = require('playwright');
(async()=>{ const b=await chromium.launch(); const ctx=await b.newContext({...devices['iPhone 13']}); const p=await ctx.newPage();
 await p.goto(process.argv[2]+'/',{waitUntil:'load'}); await p.waitForTimeout(3000);
 await p.click('[data-framer-name="Menu Button"]'); await p.waitForTimeout(900);
 await p.evaluate(()=>{ window.__log=[]; const t0=performance.now(); setInterval(()=>{ window.__log.push(Math.round(performance.now()-t0)+':'+(document.querySelector('[data-framer-name="Phone Open"]')?'O':'c')+(location.pathname)); },100);
   const orig=MouseEvent.prototype; document.addEventListener('pointerdown',e=>{ if(e.target.closest&&e.target.closest('[data-framer-name="Menu Button"]')) window.__log.push('TAP@'+Math.round(performance.now()-t0)); },true); });
 await p.locator('[data-framer-name="Phone Open"] a',{hasText:/^Services$/}).first().click(); await p.waitForTimeout(4000);
 console.log((await p.evaluate(()=>window.__log)).join(' '));
 await b.close(); })();
