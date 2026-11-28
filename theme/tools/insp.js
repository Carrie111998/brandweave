const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}}); await p.goto('https://brandweave.digital/',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3500);
 console.log(await p.evaluate(()=>{const t=[...document.querySelectorAll('p')].find(e=>/Trusted by/i.test(e.textContent));let s=t;for(let i=0;i<4;i++)s=s.parentElement;const names=[...new Set([...s.querySelectorAll('[data-framer-name]')].map(e=>e.dataset.framerName))].slice(0,30);const imgs=s.querySelectorAll('img').length,svgs=s.querySelectorAll('svg').length;return 'TRUST sec:'+s.dataset.framerName+' cls:'+s.className+' imgs:'+imgs+' svgs:'+svgs+' names:'+names.join(',')}));
 console.log(await p.evaluate(()=>{const c=document.querySelector('[data-framer-name="Project Card"]');return [...c.querySelectorAll('[data-framer-name]')].map(e=>e.dataset.framerName+':'+e.textContent.trim().slice(0,30)).join(' | ')}));
 await p.goto('https://brandweave.digital/work',{waitUntil:'load'}); await p.waitForTimeout(3000);
 console.log(await p.evaluate(()=>{const c=document.querySelector('a[href^="/work/"]');let r=c;return [...c.querySelectorAll('[data-framer-name]')].map(e=>e.dataset.framerName+':'+e.textContent.trim().slice(0,30)).join(' | ')+' || cls '+c.className}));
 await b.close(); })();
