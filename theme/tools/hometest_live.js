const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B='https://brandweave.digital';
 let p=await b.newPage({viewport:{width:1440,height:900}}); const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,150)));
 await p.goto(B+'/',{waitUntil:'domcontentloaded',timeout:60000}); await p.waitForTimeout(4000);
 await p.locator('a[href="/services"]').first().hover(); await p.waitForTimeout(600); await p.screenshot({path:'HT_dd.png',clip:{x:300,y:0,width:840,height:420}});
 const h=await p.evaluate(()=>document.body.scrollHeight); for(let y=0;y<h;y+=500){await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(100);}
 await p.evaluate(()=>scrollTo(0,5500)); await p.waitForTimeout(1200); await p.mouse.click(230,640); await p.waitForTimeout(1200);
 const ex=p.locator('a[href="/services"]',{hasText:'Explore'}).filter({visible:true}).first();
 await ex.click(); await p.waitForTimeout(2500); console.log('after explore ->',p.url());
 await p.close();
 p=await b.newPage({viewport:{width:390,height:844}}); p.on('pageerror',e=>errs.push('m '+e.message.slice(0,150)));
 await p.goto(B+'/work',{waitUntil:'domcontentloaded',timeout:60000}); await p.waitForTimeout(3500);
 await p.locator('[data-framer-name="Menu Button"]').filter({visible:true}).first().click(); await p.waitForTimeout(1200);
 await p.screenshot({path:'HT_mm.png'});
 const sub=await p.$$eval('.bwsub a',a=>a.map(x=>x.getAttribute('href'))); console.log('mobile sub',sub);
 if(sub.length){ await p.locator('.bwsub a').nth(1).click(); await p.waitForTimeout(2500); console.log('mobile ->',p.url()); }
 console.log('errors',errs); await b.close(); })();
