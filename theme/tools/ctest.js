const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B=process.argv[2]||'http://127.0.0.1:8799'; const errs=[]; const live=B.includes('brandweave');
 let p=await b.newPage({viewport:{width:1440,height:900}}); p.on('pageerror',e=>errs.push(e.message));
 await p.goto(B+'/contact',{waitUntil:'load'}); await p.waitForTimeout(1200); await p.screenshot({path:'CF_q.png'});
 await p.click('#tab-quote'); await p.waitForTimeout(300);
 console.log('countries',await p.$eval('[data-countries]',s=>s.options.length));
 await p.selectOption('[data-service]','visual-identity'); console.log('packages',await p.$$eval('[data-package] option',o=>o.map(x=>x.value)));
 await p.screenshot({path:'CF_quote.png'});
 // empty submit -> validation
 await p.click('#panel-quote .cf-submit'); await p.waitForTimeout(200); console.log('validation:',await p.$eval('#panel-quote .cf-msg',e=>e.textContent));
 if(!live){
  await p.fill('#panel-quote [name=name]','Test Person'); await p.fill('#panel-quote [name=email]','test@example.com'); await p.fill('#panel-quote [name=company]','Test Co');
  await p.selectOption('[data-countries]','Germany'); await p.selectOption('[data-package]',{index:2});
  await p.setInputFiles('#panel-quote input[type=file]','brief.pdf'); await p.fill('#panel-quote [name=message]','Need a brand identity.');
  await p.waitForTimeout(1200); await p.click('#panel-quote .cf-submit'); await p.waitForTimeout(1500);
  console.log('done visible',await p.$eval('.cf-done',e=>!e.hidden), await p.$eval('[data-done-text]',e=>e.textContent));
 }
 await p.goto(B+'/contact?service=search-visibility&package=Growth#quote',{waitUntil:'load'}); await p.waitForTimeout(800);
 console.log('prefill',await p.$eval('[data-service]',s=>s.value),await p.$eval('[data-package]',s=>s.value),await p.$eval('#panel-quote',e=>!e.hidden));
 await p.close();
 p=await b.newPage({viewport:{width:390,height:844}}); await p.goto(B+'/contact#quote',{waitUntil:'load'}); await p.waitForTimeout(800); await p.screenshot({path:'CF_m.png',fullPage:true});
 console.log('errs',errs); await b.close(); })();
