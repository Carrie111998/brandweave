const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B='https://brandweave.digital'; const errs=[];
 let p=await b.newPage({viewport:{width:1440,height:900}}); p.on('pageerror',e=>errs.push(e.message.slice(0,120)));
 await p.goto(B+'/services',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3500);
 const h=await p.evaluate(()=>document.body.scrollHeight); for(let y=0;y<h;y+=500){await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(100);}
 const y=await p.evaluate(()=>document.querySelector('[data-framer-name="SEO &amp; GEO - Detail"],[data-framer-name="SEO & GEO - Detail"]').getBoundingClientRect().top+scrollY);
 await p.evaluate(y=>scrollTo(0,y+250),y); await p.waitForTimeout(1500); await p.screenshot({path:'CT_svc.png'});
 const btn=p.locator('section[data-framer-name="SEO & GEO - Detail"] a',{hasText:'View all packages'}).filter({visible:true}).first();
 await btn.click(); await p.waitForTimeout(2500); console.log('cta ->',p.url());
 await p.goto(B+'/services/visual-identity',{waitUntil:'load'}); await p.waitForTimeout(1200);
 await p.evaluate(()=>scrollTo(0,400)); await p.waitForTimeout(300); await p.screenshot({path:'CT_vi.png'});
 const y2=await p.evaluate(()=>document.querySelector('#packages').getBoundingClientRect().top+scrollY); await p.evaluate(y=>scrollTo(0,y+120),y2); await p.waitForTimeout(300); await p.screenshot({path:'CT_vi2.png'});
 console.log('errs',errs); await b.close(); })();
