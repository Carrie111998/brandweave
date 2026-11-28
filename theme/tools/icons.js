const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch();
 for(const [n,u,w] of [['hd','/',1440],['hm','/',390],['svc','/services/web-design',1440],['ct','/contact',390]]){ const p=await b.newPage({viewport:{width:w,height:900}}); await p.goto('https://brandweave.digital'+u,{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3500);
 const r=await p.evaluate(()=>{const uses=[...document.querySelectorAll('use')];const miss=uses.filter(x=>{const id=(x.getAttribute('href')||x.getAttribute('xlink:href')||'').slice(1);return id&&!document.getElementById(id)}).map(x=>x.getAttribute('href'));return {uses:uses.length,missing:[...new Set(miss)]}});
 console.log(n,JSON.stringify(r)); await p.screenshot({path:`IC_${n}.png`}); await p.close(); }
 await b.close(); })();
