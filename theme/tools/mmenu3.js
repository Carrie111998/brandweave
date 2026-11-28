const { chromium, devices } = require('playwright');
(async()=>{ const b=await chromium.launch(); const ctx=await b.newContext({...devices['iPhone 13']}); const p=await ctx.newPage();
 await p.goto(process.argv[2]+'/',{waitUntil:'load'}); await p.waitForTimeout(3000);
 const info=async()=>p.evaluate(()=>{ const btn=document.querySelector('[data-framer-name="Menu Button"]'); let root=btn; for(let i=0;i<10&&root;i++){ if(root.querySelector('a[href="/work"]')) break; root=root.parentElement; }
   return {btnVariant: btn&&btn.className, rootName: root&&root.getAttribute('data-framer-name'), rootClass: root&&root.className.slice(0,80), linksVisible:[...(root?root.querySelectorAll('a'):[])].filter(a=>a.getBoundingClientRect().height>0).map(a=>a.innerText.trim()).filter(Boolean)}; });
 console.log('closed:',JSON.stringify(await info()));
 await p.click('[data-framer-name="Menu Button"]'); await p.waitForTimeout(1000);
 console.log('open:',JSON.stringify(await info()));
 await b.close(); })();
