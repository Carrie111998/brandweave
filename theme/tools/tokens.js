const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}});
 await p.goto('https://brandweave.digital/services',{waitUntil:'domcontentloaded',timeout:60000}); await p.waitForTimeout(4000);
 const o=await p.evaluate(()=>{const r={}; const cs=getComputedStyle(document.documentElement); for(const n of [...document.styleSheets].flatMap(s=>{try{return [...s.cssRules]}catch(e){return []}}).filter(x=>x.selectorText&&x.selectorText.includes('body')).slice(0,3).map(x=>x.cssText.slice(0,1500))) r[Math.random()]=n;
  const pick=(t)=>{const el=[...document.querySelectorAll('*')].find(e=>e.childElementCount==0&&e.textContent.trim()==t); if(!el) return null; const s=getComputedStyle(el); return [s.fontFamily,s.fontSize,s.fontWeight,s.color,s.letterSpacing,s.lineHeight,s.textTransform].join(' | ');};
  r.h=pick('Web Design & Dev'); r.mono=pick('What’s included'); r.body=pick('Free domain for 1 year'); r.chip=pick('[ Jump to a service ]'); r.price=pick('Starting from $349'); r.bg=getComputedStyle(document.body).backgroundColor;
  const btn=[...document.querySelectorAll('a')].find(a=>a.textContent.trim().startsWith('Plan your website')); if(btn){const s=getComputedStyle(btn); r.btn=[s.backgroundColor,s.color,s.borderRadius,s.padding].join('|'); const ic=btn.querySelector('div div'); }
  return r;});
 console.log(JSON.stringify(o,null,1)); await b.close(); })();
