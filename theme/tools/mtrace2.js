const { chromium, devices } = require('playwright');
(async()=>{ const b=await chromium.launch(); const ctx=await b.newContext({...devices['iPhone 13']}); const p=await ctx.newPage();
 p.on('console',m=>console.log('console:',m.text().slice(0,200)));
 await p.goto(process.argv[2]+'/',{waitUntil:'load'}); await p.waitForTimeout(3000);
 await p.click('[data-framer-name="Menu Button"]'); await p.waitForTimeout(900);
 await p.evaluate(()=>{ document.addEventListener('click',e=>{ const a=e.target.closest&&e.target.closest('a'); console.log('click target',e.target.tagName, 'inA',!!a, 'inOpen', !!(a&&a.closest('[data-framer-name="Phone Open"]')), 'btn', !!document.querySelector('[data-framer-name="Phone Open"] [data-framer-name="Menu Button"]')); },true); });
 await p.locator('[data-framer-name="Phone Open"] a',{hasText:/^Services$/}).first().click(); await p.waitForTimeout(1500);
 await b.close(); })();
