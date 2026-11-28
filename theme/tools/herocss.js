const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch();
 for(const w of [1440,390]){ const p=await b.newPage({viewport:{width:w,height:900}}); await p.goto('https://brandweave.digital/',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3000);
 console.log(w,JSON.stringify(await p.evaluate(()=>{const h=[...document.querySelectorAll('h1,h2')].find(e=>/Weaving/i.test(e.textContent)); const cs=getComputedStyle(h); 
   const wm=[...document.querySelectorAll('h1,h2,p,div')].filter(e=>e.childElementCount<15&&/^Brandweave®?$/.test(e.textContent.replace(/\s/g,''))).map(e=>{const c=getComputedStyle(e);return [e.tagName,e.className.toString().slice(0,60),c.fontSize,Math.round(e.getBoundingClientRect().width),e.getBoundingClientRect().top]});
   return {tt:cs.textTransform,fs:cs.fontSize,cls:h.className,parent:h.parentElement.className, wm:wm.slice(0,6)}})));
 await p.close();}
 await b.close(); })();
