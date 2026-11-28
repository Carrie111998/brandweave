const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}});
 await p.goto('http://127.0.0.1:8799/',{waitUntil:'load'}); await p.waitForTimeout(3500);
 console.log(await p.evaluate(()=>{const sec=document.querySelector('[data-framer-name="Services"]'); const hs=[...sec.querySelectorAll('*')].filter(e=>e.childElementCount===0&&/Content Creatives/.test(e.textContent)&&e.getBoundingClientRect().width>0);
  return hs.map(h=>{let r=h,out=[]; for(let i=0;i<8&&r&&r!==sec;i++){out.push(r.tagName+'.'+r.className.toString().slice(0,30)+' ['+(r.dataset.framerName||'')+'] k'+r.children.length+' h'+Math.round(r.getBoundingClientRect().height)); r=r.parentElement} return out.join(' < ')}).join('\n\n')}));
 await b.close(); })();
