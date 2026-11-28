const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage();
 p.on('console',async m=>{ const a=await Promise.all(m.args().map(x=>x.jsonValue().catch(()=>String(x)))); console.log('['+m.type()+']',JSON.stringify(a).slice(0,900)); });
 p.on('pageerror',e=>console.log('PAGEERROR',e.stack?.slice(0,600)));
 await p.goto(process.argv[2],{waitUntil:'load'}); await p.waitForTimeout(5000); 
 console.log('title:',await p.title(),'| path:',new URL(p.url()).pathname);
 await b.close(); })();
