const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B=process.argv[2]||'http://127.0.0.1:8799';
 for(const [n,vp] of [['d',{width:1440,height:900}],['m',{width:390,height:844}]]){
  const p=await b.newPage({viewport:vp}); await p.goto(B+'/services/search-visibility',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(1200);
  const y=await p.evaluate(()=>document.querySelector('#faq').getBoundingClientRect().top+scrollY); await p.evaluate(y=>scrollTo(0,y-90),y);
  await p.locator('.bw-q summary').nth(2).click(); await p.waitForTimeout(400);
  console.log(n,'open count',await p.evaluate(()=>document.querySelectorAll('.bw-q[open]').length), await p.evaluate(()=>document.querySelectorAll('.bw-q').length));
  await p.evaluate(y=>scrollTo(0,y-90),y); await p.waitForTimeout(300); await p.screenshot({path:`FQ_${n}.png`}); await p.close(); }
 await b.close(); })();
