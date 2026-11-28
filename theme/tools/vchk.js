const { chromium, devices } = require('playwright');
(async()=>{ const b=await chromium.launch(); const ctx=await b.newContext({...devices['iPhone 13']}); const p=await ctx.newPage();
 const seen=[]; p.on('response',async r=>{ if(/toplevel-deps/.test(r.url())){ const t=await r.text().catch(()=>''); seen.push([r.status(), r.headers()['x-hcdn-cache-status']||'', r.headers()['age']||'', t.includes('onClickCapture:e=>{x===`mN17bHalv`')]); }});
 await p.goto('https://brandweave.digital/',{waitUntil:'load'}); await p.waitForTimeout(2500); console.log(JSON.stringify(seen)); await b.close(); })();
