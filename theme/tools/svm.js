const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:390,height:844}}); await p.goto('http://127.0.0.1:8799/services/visual-identity',{waitUntil:'load'}); await p.waitForTimeout(800); await p.screenshot({path:'SVTOPm.png'}); await b.close(); })();
