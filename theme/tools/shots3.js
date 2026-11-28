const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const out=process.argv[2];
 for(const [n,u,full] of [['svc','/services/branding.html',0],['blogfull','/blog/',1],['contact','/contact.html',0],['post','/blog/seo-quick-wins-for-small-business.html',0],['work','/work/',0],['res','/resources/',0],['legal','/privacy-policy/',0],['login','/login.html',0]]){
  const p=await b.newPage({viewport:{width:1440,height:900}}); await p.addInitScript(()=>{try{localStorage.setItem('bw-consent','{"a":false}')}catch(e){}});
  await p.goto('http://localhost:8766'+u,{waitUntil:'load'}); await p.waitForTimeout(2500);
  await p.evaluate(()=>{document.querySelectorAll('.cc').forEach(e=>e.remove())});
  await p.screenshot({path:out+'n_'+n+'.png',fullPage:!!full}); await p.close(); }
 await b.close(); })();
