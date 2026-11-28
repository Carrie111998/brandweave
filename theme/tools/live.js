const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}}); const msgs=[];
 p.on('console',m=>{ if(['error','warning'].includes(m.type())) msgs.push(m.text().slice(0,160)); }); p.on('pageerror',e=>msgs.push('PAGEERR '+e.message.slice(0,120)));
 await p.goto('https://brandweave.digital/',{waitUntil:'load'}); await p.waitForTimeout(5000);
 console.log(msgs.length, [...new Set(msgs)].slice(0,8)); console.log('title',await p.title(), 'h', await p.evaluate(()=>document.body.scrollHeight));
 await p.screenshot({path:process.argv[2]+'live.png'}); await b.close(); })();
