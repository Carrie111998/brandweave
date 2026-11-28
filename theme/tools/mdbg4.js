const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:390,height:844}});
 p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('http://127.0.0.1:8799/work',{waitUntil:'load'}); await p.waitForTimeout(3500);
 await p.locator('[data-framer-name="Menu Button"]').filter({visible:true}).first().click(); await p.waitForTimeout(1500);
 console.log(await p.evaluate(()=>{try{window.__bwbind();}catch(e){return 'throw '+e.message} return document.querySelectorAll('.bwsub').length+' w'+innerWidth}));
 await b.close(); })();
