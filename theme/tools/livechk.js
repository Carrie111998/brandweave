const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch();
 for(const u of ['/','/blog/','/services.html','/work/','/contact.html','/blog/seo-quick-wins-for-small-business.html','/privacy-policy/','/resources/','/login.html','/signup.html']){
  const p=await b.newPage({viewport:{width:1440,height:900}}); const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,70)));
  await p.goto('https://brandweave.digital'+u,{waitUntil:'load'}); await p.waitForTimeout(1500);
  const info=await p.evaluate(()=>({bg:getComputedStyle(document.body).backgroundColor, h1:(document.querySelector('h1')||{}).innerText?.slice(0,40), logo:!!document.querySelector('.bw-logo')||document.body.innerText.includes('Brandweave')}));
  console.log(u,info.bg,'|',info.h1,'| errs',errs.length); await p.close(); }
 await b.close(); })();
