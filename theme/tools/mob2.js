const { chromium } = require('playwright');
const B='http://127.0.0.1:8799';
(async()=>{const b=await chromium.launch();
 for(const u of ['/','/services/web-design','/services','/work','/contact','/blogs']){const p=await b.newPage({viewport:{width:390,height:844}});
  await p.goto(B+u,{waitUntil:'networkidle'});await p.waitForTimeout(600);
  const info=await p.evaluate(()=>{const n=[...document.querySelectorAll('[data-framer-name="Nav"],nav,[data-framer-name*="Nav"]')].filter(e=>e.getBoundingClientRect().height>0)[0];return n?(n.getAttribute('data-framer-name')+' '+n.className+' h'+Math.round(n.getBoundingClientRect().height)):'none'});
  await p.click('[data-framer-name="Menu Button"]').catch(()=>{});await p.waitForTimeout(1000);
  const o=await p.evaluate(()=>{const s=[...document.querySelectorAll('a')].filter(a=>/^Blog$/.test(a.innerText.trim())&&a.getBoundingClientRect().height>0)[0];if(!s)return 'no blog link';let e=s,ch=[];for(let i=0;i<7&&e;i++){const r=e.getBoundingClientRect();ch.push((e.getAttribute('data-framer-name')||'')+'.'+(e.className||'').toString().split(' ')[0]+' '+Math.round(r.width)+'x'+Math.round(r.height)+' bg'+getComputedStyle(e).backgroundColor);e=e.parentElement}return ch.join(' < ')});
  console.log(u,'|',info,'\n   ',o);await p.close()}
 await b.close()})();
