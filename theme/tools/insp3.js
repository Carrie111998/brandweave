const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B='https://brandweave.digital';
 const go=async(u,w,sel,name,off=-80)=>{const p=await b.newPage({viewport:{width:w,height:900}}); await p.goto(B+u,{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3000); const h=await p.evaluate(()=>document.body.scrollHeight); for(let k=0;k<h;k+=600){await p.evaluate(k=>scrollTo(0,k),k);await p.waitForTimeout(70)}
  const y=await p.evaluate(s=>{const e=[...document.querySelectorAll(s)].find(x=>x.getBoundingClientRect().height>0);return e?e.getBoundingClientRect().top+scrollY:-1},sel); await p.evaluate(y=>scrollTo(0,y),y+off); await p.waitForTimeout(1500); await p.screenshot({path:`I3_${name}.png`}); await p.close()};
 await go('/',1440,'.bwts','testi_d',-150); await go('/',390,'.bwts','testi_m',-100);
 await go('/',1440,'[data-framer-name="Process"]','proc_home',100); await go('/services',1440,'[data-framer-name="Process"]','proc_svc',100); await go('/services/web-design',1440,'[data-framer-name="Process"]','proc_static',100);
 await go('/',1440,'[data-framer-name="About"]','about',0);
 await b.close(); })();
