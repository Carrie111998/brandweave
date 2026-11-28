const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch();
 for(const [s,w] of [['web-design',1440],['visual-identity',1440],['visual-identity',390],['content-creatives',390]]){
 const p=await b.newPage({viewport:{width:w,height:900}}); await p.goto('http://127.0.0.1:8799/services/'+s,{waitUntil:'load'}); await p.waitForTimeout(500);
 console.log(s,w,await p.evaluate(()=>{const sec=document.querySelector('section[data-framer-name$="Detail"]'); const cs=getComputedStyle(sec); const r=sec.getBoundingClientRect(); const h=sec.querySelector('h2').getBoundingClientRect(); return {top:r.top,pt:cs.paddingTop,bg:cs.backgroundColor,pos:cs.position,h2:h.top, color:getComputedStyle(sec.querySelector('h2')).color, radius:cs.borderRadius}}));
 await p.close();}
 await b.close(); })();
