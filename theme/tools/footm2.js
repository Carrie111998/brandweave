const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B=process.argv[2]||'http://127.0.0.1:8799';
 for(const [n,u] of [['h','/'],['s','/services/web-design']]){ const p=await b.newPage({viewport:{width:390,height:844}}); await p.goto(B+u,{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3000);
 const y=await p.evaluate(()=>{const e=[...document.querySelectorAll('[data-framer-name="Columns"]')].find(x=>x.getBoundingClientRect().height>0);return e.getBoundingClientRect().top+scrollY});
 await p.evaluate(y=>scrollTo(0,y-250),y); await p.waitForTimeout(800); await p.screenshot({path:`FM2_${n}.png`}); await p.close(); }
 await b.close(); })();
