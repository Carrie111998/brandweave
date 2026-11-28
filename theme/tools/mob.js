const { chromium } = require('playwright');
const B=process.argv[2]||'http://127.0.0.1:8799';
(async()=>{const b=await chromium.launch();
 const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
 await p.goto(B+'/',{waitUntil:'networkidle'});
 const y=await p.evaluate(()=>{const e=document.querySelector('.bwts')||[...document.querySelectorAll('[data-framer-name]')].find(x=>/testimon/i.test(x.dataset.framerName));return e?e.getBoundingClientRect().top+scrollY:0});
 for(let k=0;k<y+400;k+=500){await p.evaluate(k=>scrollTo(0,k),k);await p.waitForTimeout(80)}
 await p.evaluate(y=>scrollTo(0,y-80),y);await p.waitForTimeout(1200);await p.screenshot({path:'M_testi.png'});
 console.log(await p.evaluate(()=>{const e=document.querySelector('.bwts');if(!e)return 'no .bwts';const r=e.getBoundingClientRect();return 'bwts '+r.width+'x'+r.height+' scrollW '+document.documentElement.scrollWidth+' '+e.outerHTML.slice(0,300)}));
 for(const u of ['/','/services/web-design']){await p.goto(B+u,{waitUntil:'networkidle'});await p.waitForTimeout(800);await p.screenshot({path:'M_nav'+(u==='/'?'home':'svc')+'.png'});
  const btn=await p.$('[aria-label*="enu" i], [data-framer-name*="enu" i], .bw-burger, .bwm-btn');console.log(u,'menu btn',!!btn, btn&&await btn.evaluate(e=>e.outerHTML.slice(0,200)));
  if(btn){await btn.click().catch(e=>console.log(e.message.slice(0,80)));await p.waitForTimeout(1200);await p.screenshot({path:'M_open'+(u==='/'?'home':'svc')+'.png'})}}
 await b.close()})();
