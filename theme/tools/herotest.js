const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B=process.argv[2]||'http://127.0.0.1:8799'; const errs=[];
 for(const vp of [{width:1440,height:900},{width:390,height:844}]){
  const p=await b.newPage({viewport:vp}); p.on('pageerror',e=>errs.push(e.message.slice(0,150)));
  await p.goto(B+'/',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3500);
  const btn=p.locator('a',{hasText:'View services'}).filter({visible:true}).first();
  console.log(vp.width,'label ok',await btn.count(), await btn.getAttribute('href'));
  if(vp.width>1000) await p.screenshot({path:'HB.png',clip:{x:900,y:100,width:540,height:240}});
  await btn.click(); await p.waitForTimeout(2500); console.log(' ->',p.url()); await p.close(); }
 const p=await b.newPage({viewport:{width:1440,height:900}}); await p.goto(B+'/services/web-design',{waitUntil:'load'}); await p.waitForTimeout(800); await p.screenshot({path:'SVTOP.png'});
 console.log('errs',errs); await b.close(); })();
