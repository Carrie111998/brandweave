const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const base=process.argv[2];
 for(const r of ['/','/work/','/services/','/studio/','/blogs/','/contact/','/legal/','/work/ember-a-brand-that-glows/','/blogs/what-we-learned-shipping-140-brands/']){
  const p=await b.newPage({viewport:{width:1440,height:900}}); await p.goto(base+r,{waitUntil:'load'}); await p.waitForTimeout(3000);
  const v=await p.evaluate(()=>{const e=document.querySelector('#__framer-badge-container, .__framer-badge'); if(!e) return 'absent'; const a=document.querySelector('.__framer-badge')||e; const r=a.getBoundingClientRect(); return getComputedStyle(e).display+' '+Math.round(r.width)+'x'+Math.round(r.height)});
  const t=await p.evaluate(()=>/Made in Framer/.test(document.body.innerText));
  console.log(r,'badge:',v,'| text visible:',t); await p.close(); }
 await b.close(); })();
