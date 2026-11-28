const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage();
 p.on('response',async r=>{ if(/framercms/.test(r.url())){ const body=await r.body().catch(()=>null); const m=r.url().match(/range=([0-9,-]+)/); let exp=0; if(m) for(const x of m[1].split(',')){const [a,b]=x.split('-').map(Number); exp+=b-a+1;} console.log(r.status(), r.url().replace(/.*cms\/bw\//,''), 'len',body&&body.length,'expect',exp); }});
 await p.goto(process.argv[2]+process.argv[3],{waitUntil:'load'}); await p.waitForTimeout(5000); await b.close(); })();
