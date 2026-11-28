const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}}); await p.goto('https://brandweave.digital/',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3500);
 const r=await p.evaluate(()=>{const L=[...document.querySelectorAll('[data-framer-name="Logo Ticker"] [data-framer-name^="Logo "]')].map(e=>({n:e.dataset.framerName,t:e.textContent.trim(),img:(e.querySelector('img')||{}).src||'',svg:!!e.querySelector('svg')}));
  const f=document.querySelector('[data-framer-name="FAQ"]');const items=f?[...f.querySelectorAll('h3,h4,h5,h6,p')].map(e=>e.tagName+'|'+e.textContent.trim()).filter(x=>x.length>4):[];
  return {L,items}});
 console.log(JSON.stringify(r,null,1).slice(0,5000)); await b.close(); })();
