const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B='https://brandweave.digital'; const errs=[];
 const go=async(u,w,sel,name,off=-80,act)=>{const p=await b.newPage({viewport:{width:w,height:900}}); p.on('pageerror',e=>errs.push(u+' '+e.message.slice(0,100))); await p.goto(B+u,{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3000); const h=await p.evaluate(()=>document.body.scrollHeight); for(let k=0;k<h;k+=600){await p.evaluate(k=>scrollTo(0,k),k);await p.waitForTimeout(70)}
  const y=await p.evaluate(s=>{const e=[...document.querySelectorAll(s)].find(x=>x.getBoundingClientRect().height>0);return e?e.getBoundingClientRect().top+scrollY:-1},sel); await p.evaluate(y=>scrollTo(0,y),y+off); await p.waitForTimeout(1500); if(act)console.log(name,await act(p)); await p.screenshot({path:`S6_${name}.png`}); await p.close()};
 await go('/',390,'.bwts','tm',-100,p=>p.evaluate(()=>document.querySelector('.bwts').getBoundingClientRect().width));
 await go('/',1440,'[data-framer-name="About"]','about',0);
 await go('/services/web-design',1440,'[data-framer-name="Process"]','proc',100);
 await go('/',1440,'[data-framer-name="CTA Block"]','cta',-200);
 await go('/work',1440,'[data-bw-work],[data-framer-name="Project Card"]','work',-100,async p=>{const u=p.url();const c=p.locator('[data-bw-work]').first();await c.click({force:true});await p.waitForTimeout(800);return 'clicked stays '+(p.url()===u)});
 await go('/',1440,'[data-framer-name="Intro"]','orange',150);
 console.log('errs',errs); await b.close(); })();
