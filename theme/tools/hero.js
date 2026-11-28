const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const out=process.argv[2];
 for(const [n,vp] of [['d',{width:1440,height:900}],['t',{width:900,height:1000}],['m',{width:390,height:844}]]){
  const p=await b.newPage({viewport:vp}); const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,80)));
  await p.goto(process.argv[3]+'/',{waitUntil:'load'}); await p.waitForTimeout(4000);
  console.log(n,'h1:',await p.evaluate(()=>document.querySelector('h1').innerText.replace(/\n/g,' ')),'| errs',errs.length);
  await p.screenshot({path:out+'hero_'+n+'.png'}); await p.close(); }
 await b.close(); })();
