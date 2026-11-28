const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage();
 const rs=[]; p.on('request',r=>{ if(/cms|framercms|modules/.test(r.url())) rs.push(r.method()+' '+r.url().slice(-70)+' '+(r.headers()['range']||''))});
 await p.goto(process.argv[2]+'/blogs',{waitUntil:'load'}); await p.waitForTimeout(4000); console.log('cms requests on load:',rs);
 await p.evaluate(()=>{}); 
 // client-side navigate to an item via SPA click
 await p.getByText('Why your logo is the least interesting part of your brand').first().click().catch(e=>console.log('click fail')); await p.waitForTimeout(4000);
 console.log('after click url',p.url()); console.log(rs.slice(-6)); await b.close(); })();
