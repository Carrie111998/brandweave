const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B='https://brandweave.digital'; const errs=[]; const tag=process.argv[2]||'A';
 const shot=async(u,w,find,name,off=0)=>{const p=await b.newPage({viewport:{width:w,height:900}}); p.on('pageerror',e=>errs.push(u+' '+e.message.slice(0,120))); p.on('console',m=>{if(m.type()==='warning'&&m.text().startsWith('cms'))errs.push(m.text())});
  await p.goto(B+u,{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3500); const h=await p.evaluate(()=>document.body.scrollHeight); for(let k=0;k<h;k+=600){await p.evaluate(k=>scrollTo(0,k),k);await p.waitForTimeout(60)}
  const y=await p.evaluate(f=>{const e=[...document.querySelectorAll(f)].find(x=>x.getBoundingClientRect().height>0);return e?e.getBoundingClientRect().top+scrollY:-1},find); await p.evaluate(y=>scrollTo(0,y),y+off); await p.waitForTimeout(1200); await p.screenshot({path:`${tag}_${name}.png`}); await p.close();};
 await shot('/',1440,'.bwlg','logos',-200); await shot('/',1440,'.bwts','testi',-120); await shot('/',1440,'.bwfq','faq',-150); await shot('/',1440,'[data-framer-name="Project Card"]','work',-100);
 await shot('/services/web-design',1440,'.bw-grid','pk',-150); await shot('/services/web-design',1440,'section[data-framer-name="Website - Detail"]','inc',300);
 await shot('/',1440,'[data-framer-name="Footer"]','foot',0);
 console.log('errs',errs); await b.close(); })();
