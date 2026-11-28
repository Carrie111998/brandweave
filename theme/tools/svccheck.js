const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}});
 for(const u of ['/services','/']){
  await p.goto('https://brandweave.digital'+u+'?v='+Date.now(),{waitUntil:'load'}); await p.waitForTimeout(3000);
  const h=await p.evaluate(()=>document.body.scrollHeight); for(let y=0;y<h;y+=400){await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(150);}
  const r=await p.evaluate(()=>[...document.querySelectorAll('img')].filter(i=>i.src.includes('svc-')).map(i=>{const b=i.getBoundingClientRect(); return i.src.split('/').pop()+' y'+Math.round(b.top+scrollY)+' '+Math.round(b.width)+'x'+Math.round(b.height)+' vis'+(getComputedStyle(i).visibility)+' ok'+(i.naturalWidth>0)}));
  console.log(u, JSON.stringify(r));
 }
 await b.close(); })();
