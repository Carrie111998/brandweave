const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const errs=[];
 for(const [n,vp] of [['d',{width:1440,height:900}],['m',{width:390,height:844}]]){
  const p=await b.newPage({viewport:vp}); p.on('pageerror',e=>errs.push(n+' '+e.message)); p.on('console',m=>{if(m.type()=='error')errs.push(n+' console '+m.text().slice(0,140))});
  await p.goto('http://127.0.0.1:8799/services/web-design/',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(2500);
  await p.screenshot({path:`SP_${n}.png`,fullPage:true});
  if(n=='d'){ const a=p.locator('a[href="/services"]').first(); await a.hover(); await p.waitForTimeout(600); await p.screenshot({path:'SP_dd.png'}); }
  if(n=='m'){ await p.evaluate(()=>scrollTo(0,0)); const mb=p.locator('[data-framer-name="Menu Button"]').filter({visible:true}).first(); try{await mb.click(); await p.waitForTimeout(500); await p.screenshot({path:'SP_mm.png'});}catch(e){errs.push('menu '+e.message.slice(0,100))} }
  await p.close(); }
 console.log(errs.join('\n')); await b.close(); })();
