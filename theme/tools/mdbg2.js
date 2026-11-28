const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:390,height:844}});
 p.on('console',m=>console.log('C',m.text()));
 await p.goto('http://127.0.0.1:8799/work',{waitUntil:'load'}); await p.waitForTimeout(3500);
 console.log(await p.evaluate(()=>[!!document.querySelector('script[src="/bw-nav.js"]'), !!document.querySelector('.bwdd'), !!document.querySelector('script[data-framer-bundle]')]));
 await p.locator('[data-framer-name="Menu Button"]').filter({visible:true}).first().click(); await p.waitForTimeout(1500);
 console.log(await p.evaluate(()=>document.querySelectorAll('.bwsub').length));
 await b.close(); })();
