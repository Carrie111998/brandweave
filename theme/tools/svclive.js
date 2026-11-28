const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const errs=[];
 for(const s of ['web-design','visual-identity','search-visibility','content-creatives']){
  const p=await b.newPage({viewport:{width:1440,height:900}}); p.on('pageerror',e=>errs.push(s+' '+e.message));
  await p.goto('https://brandweave.digital/services/'+s,{waitUntil:'load',timeout:60000}); await p.waitForTimeout(1500);
  const r=await p.evaluate(()=>({t:document.title,cards:document.querySelectorAll('.bw-card').length,h1:(document.querySelector('h1,h2')||{}).textContent,img:[...document.querySelectorAll('img')].filter(i=>i.src.includes('svc-')).map(i=>i.naturalWidth),hidden:[...document.querySelectorAll('[style*="opacity:0"]')].length}));
  console.log(s,JSON.stringify(r));
  const y=await p.evaluate(()=>document.querySelector('#packages').getBoundingClientRect().top+scrollY);
  await p.evaluate(y=>scrollTo(0,y+180),y); await p.waitForTimeout(400); await p.screenshot({path:`LV_${s}.png`});
  await p.close(); }
 console.log('errs',errs); await b.close(); })();
