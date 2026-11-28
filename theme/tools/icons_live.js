const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch();
 for(const [n,u,w] of [['hd','/',1440],['hm','/',390],['wm','/work',390],['sm','/services',390],['bm','/blogs/multilingual-seo-keywords',390],['cm','/contact',390]]){ const p=await b.newPage({viewport:{width:w,height:900}}); await p.goto('https://brandweave.digital'+u,{waitUntil:'load',timeout:60000}); await p.waitForTimeout(4000);
 const r=await p.evaluate(()=>{const uses=[...document.querySelectorAll('use')];return uses.filter(x=>{const id=(x.getAttribute('href')||'').slice(1);return id&&!document.getElementById(id)}).map(x=>x.getAttribute('href'))});
 console.log(n,'missing',JSON.stringify([...new Set(r)])); if(n==='hm')await p.screenshot({path:'IC_fix.png'}); await p.close(); }
 await b.close(); })();
