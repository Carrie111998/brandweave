const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:390,height:844}});
 await p.goto('http://127.0.0.1:8799/work',{waitUntil:'load'}); await p.waitForTimeout(3500);
 console.log('before',await p.evaluate(()=>[window.__bwmo,typeof window.__bwbind]));
 await p.locator('[data-framer-name="Menu Button"]').filter({visible:true}).first().click(); await p.waitForTimeout(2000);
 console.log('after',await p.evaluate(()=>[window.__bwmo,document.querySelectorAll('.bwsub').length]));
 await b.close(); })();
