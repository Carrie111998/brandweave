const { chromium, devices } = require('playwright');
(async()=>{ const b=await chromium.launch(); const ctx=await b.newContext({...devices['iPhone 13']}); const p=await ctx.newPage();
 await p.goto(process.argv[2]+'/',{waitUntil:'load'}); await p.waitForTimeout(3000);
 const names=async()=>p.evaluate(()=>[...document.querySelectorAll('[data-framer-name]')].filter(e=>{const r=e.getBoundingClientRect(); return r.height>0&&r.top<900&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).opacity!=='0';}).map(e=>e.getAttribute('data-framer-name')+'|'+e.className.split(' ').filter(c=>c.startsWith('framer-v-')).join(',')));
 const a=await names(); await p.click('[data-framer-name="Menu Button"]'); await p.waitForTimeout(1000); const b2=await names();
 console.log('only when open:',JSON.stringify(b2.filter(x=>!a.includes(x)).slice(0,20)));
 console.log('only when closed:',JSON.stringify(a.filter(x=>!b2.includes(x)).slice(0,20)));
 await b.close(); })();
