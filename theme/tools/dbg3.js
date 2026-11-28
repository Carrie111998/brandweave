const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage();
 p.on('response',async r=>{ if(/framercms/.test(r.url())){ const body=await r.body().catch(()=>null); console.log(r.status(), r.url().slice(-60), 'bodylen',body&&body.length,'content-length hdr',r.headers()['content-length'],'req hdrs',JSON.stringify(r.request().headers()).slice(0,200)); }});
 await p.goto(process.argv[2]+process.argv[3],{waitUntil:'load'}); await p.waitForTimeout(4000); await b.close(); })();
