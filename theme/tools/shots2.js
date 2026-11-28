const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const out=process.argv[2];
 for(const [n,u] of [['blog','/blog/'],['svc','/services/branding.html'],['contact','/contact.html'],['post','/blog/seo-quick-wins-for-small-business.html']]){
  const p=await b.newPage({viewport:{width:1440,height:900}}); await p.goto('http://localhost:8766'+u,{waitUntil:'load'}); await p.waitForTimeout(2500);
  await p.screenshot({path:out+'new_'+n+'.png'}); await p.close(); }
 await b.close(); })();
