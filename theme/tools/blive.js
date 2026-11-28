const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const errs=[];
 for(const [n,u,w] of [['list','/blogs',1440],['post','/blogs/multilingual-seo-keywords',1440],['m','/blogs/multilingual-seo-keywords',390],['svc','/services/web-design',1440]]){ const p=await b.newPage({viewport:{width:w,height:900}}); p.on('pageerror',e=>errs.push(n+' '+e.message.slice(0,100)));
  await p.goto('https://brandweave.digital'+u,{waitUntil:'load',timeout:60000}); await p.waitForTimeout(2000); for(let k=0;k<5000;k+=700){await p.evaluate(k=>scrollTo(0,k),k);await p.waitForTimeout(150)} await p.evaluate(()=>scrollTo(0,0)); await p.waitForTimeout(500);
  await p.screenshot({path:`LV2_${n}.png`}); if(n==='list')console.log('cards',await p.$$eval('a[data-framer-name="Article Card"]',a=>a.length),'imgs loaded',await p.$$eval('a[data-framer-name="Article Card"] img',a=>a.filter(i=>i.naturalWidth>0).length)); await p.close(); }
 console.log('errs',errs); await b.close(); })();
