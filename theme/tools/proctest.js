const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B=process.argv[2]||'http://127.0.0.1:8799'; const errs=[];
 for(const [n,u,vp] of [['home','/',{width:1440,height:900}],['svc','/services',{width:1440,height:900}],['svcm','/services',{width:390,height:844}],['static','/services/web-design',{width:1440,height:900}]]){
  const p=await b.newPage({viewport:vp}); p.on('pageerror',e=>errs.push(n+' '+e.message.slice(0,120)));
  await p.goto(B+u,{waitUntil:'domcontentloaded',timeout:60000}); await p.waitForTimeout(3500);
  const h=await p.evaluate(()=>document.body.scrollHeight); for(let y=0;y<h;y+=500){await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(90);}
  const y=await p.evaluate(()=>{const e=document.querySelector('[data-framer-name="Process"]'); return e?e.getBoundingClientRect().top+scrollY:-1}); 
  await p.evaluate(y=>scrollTo(0,y-40),y); await p.waitForTimeout(1800); await p.screenshot({path:`PR_${n}.png`});
  const t=await p.evaluate(()=>{const e=document.querySelector('[data-framer-name="Process"]'); return e?[...new Set([...e.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(x=>x.textContent.trim()))].join(' | '):''}); console.log(n,t.slice(0,300));
  await p.close(); }
 console.log('errs',errs); await b.close(); })();
