const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage();
 const seq=[]; p.on('console',m=>seq.push('C '+m.type()+': '+m.text().slice(0,260)));
 p.on('response',async r=>{ if(/framercms|SitesNotFound/.test(r.url())){ const body=await r.body().catch(()=>null); seq.push('R '+r.status()+' '+r.url().replace(/.*\/(cms|sites)\//,'')+' len '+(body&&body.length)); }});
 await p.goto(process.argv[2]+process.argv[3],{waitUntil:'load'}); await p.waitForTimeout(5000); console.log(seq.join('\n')); await b.close(); })();
