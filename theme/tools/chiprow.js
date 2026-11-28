const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:390,height:844}});
 await p.goto('http://127.0.0.1:8799/',{waitUntil:'load'}); await p.waitForTimeout(3000);
 console.log(JSON.stringify(await p.evaluate(()=>{const el=[...document.querySelectorAll('p')].find(e=>e.textContent.trim()==='Worldwide'&&e.getBoundingClientRect().width>0); let r=el,out=[]; for(let i=0;i<5&&r;i++){const c=getComputedStyle(r); out.push([r.className.toString().slice(0,50),c.display,c.gap,c.justifyContent,Math.round(r.getBoundingClientRect().width)]); r=r.parentElement} return out})));
 await b.close(); })();
