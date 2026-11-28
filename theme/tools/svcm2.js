const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:390,height:844}}); await p.goto('https://brandweave.digital/services',{waitUntil:'load'}); await p.waitForTimeout(4000);
 const info=await p.evaluate(()=>{const el=[...document.querySelectorAll('p')].find(e=>e.textContent.includes('Choose one service')); let r=el; const out=[]; for(let i=0;i<6&&r;i++){const b=r.getBoundingClientRect(); const cs=getComputedStyle(r); out.push(r.tagName+'.'+r.className+' x'+Math.round(b.left)+' w'+Math.round(b.width)+' pos:'+cs.position+' tf:'+cs.transform); r=r.parentElement;} return out;});
 console.log(info.join('\n')); await b.close(); })();
