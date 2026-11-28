const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const out=process.argv[2];
 for (const [name,vp] of [['desktop',{width:1440,height:900}],['mobile',{width:390,height:844}]]) {
  const p=await b.newPage({viewport:vp}); await p.goto('http://localhost:8766/',{waitUntil:'load'}); await p.waitForTimeout(3500);
  const links=await p.evaluate(()=>[...document.querySelectorAll('a')].filter(a=>/^(Work|Services|Blog|Contact|Signup|Studio|Blogs)$/i.test(a.innerText.trim())||/sign/i.test(a.innerText)).slice(0,14).map(a=>a.innerText.trim()+' -> '+a.getAttribute('href')));
  console.log(name,links);
  await p.screenshot({path:out+'nav_'+name+'.png',clip:{x:0,y:0,width:vp.width,height:140}});
  if(name==='mobile'){ const btn=await p.$('[data-framer-name*="Menu"], [aria-label*="enu"]'); }
  await p.close(); }
 const p=await b.newPage(); await p.goto('http://localhost:8766/',{waitUntil:'load'}); await p.waitForTimeout(3000);
 await p.click('text=SIGNUP >> nth=0').catch(async()=>{await p.click('text=Signup >> nth=0')}); await p.waitForTimeout(2500); console.log('after click:',p.url(), await p.title());
 await b.close(); })();
