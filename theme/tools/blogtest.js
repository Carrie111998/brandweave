const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B='http://127.0.0.1:8799'; const errs=[];
 for(const [n,u,w] of [['list','/cms-api/blogs.php',1440],['post','/cms-api/blog.php?slug=hello-cms',1440],['postm','/cms-api/blog.php?slug=hello-cms',390],['old','/cms-api/blog.php?slug=seo-quick-wins-for-small-business',1440]]){
  const p=await b.newPage({viewport:{width:w,height:900}}); p.on('pageerror',e=>errs.push(n+' '+e.message.slice(0,100)));
  await p.goto(B+u,{waitUntil:'load'}); await p.waitForTimeout(1500); await p.screenshot({path:`BL_${n}.png`,fullPage:true});
  if(n==='list')console.log('cards',await p.$$eval('a[data-framer-name="Article Card"]',a=>a.length),await p.$eval('a[data-framer-name="Article Card"] h6',e=>e.textContent));
  await p.close(); }
 console.log('errs',errs); await b.close(); })();
