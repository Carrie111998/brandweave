const { chromium, devices } = require('playwright');
(async()=>{ const b=await chromium.launch(); const ctx=await b.newContext({...devices['iPhone 13']}); const p=await ctx.newPage();
 await p.goto(process.argv[2]+'/',{waitUntil:'load'}); await p.waitForTimeout(3000);
 const btn=await p.evaluate(()=>{ const c=[...document.querySelectorAll('[data-framer-name]')].filter(e=>/menu|burger|toggle|hamburger|icon/i.test(e.dataset.framerName)&&e.getBoundingClientRect().top<120&&e.getBoundingClientRect().width>0).map(e=>[e.dataset.framerName,e.tagName,Math.round(e.getBoundingClientRect().x),Math.round(e.getBoundingClientRect().y)]); return c; });
 console.log('candidates',JSON.stringify(btn));
 await p.screenshot({path:process.argv[3]+'mm0.png'});
 await b.close(); })();
