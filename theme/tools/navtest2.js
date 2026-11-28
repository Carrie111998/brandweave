const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B=process.argv[2]||'http://127.0.0.1:8799'; const errs=[];
 // desktop framer page
 let p=await b.newPage({viewport:{width:1440,height:900}}); p.on('pageerror',e=>errs.push('d '+e.message.slice(0,150)));
 await p.goto(B+'/work',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(3500);
 await p.screenshot({path:'NV_d0.png',clip:{x:0,y:0,width:1440,height:110}});
 await p.locator('.bwpl').first().click(); await p.waitForTimeout(500); await p.screenshot({path:'NV_d1.png',clip:{x:300,y:0,width:900,height:420}});
 console.log('desktop dd open after + click',await p.$eval('.bwdd',e=>e.classList.contains('on')), 'url',p.url());
 await p.locator('.bwpl').first().click(); await p.waitForTimeout(400); console.log('closed',!(await p.$eval('.bwdd',e=>e.classList.contains('on'))));
 await p.close();
 // mobile framer page
 p=await b.newPage({viewport:{width:390,height:844}}); p.on('pageerror',e=>errs.push('m '+e.message.slice(0,150)));
 await p.goto(B+'/work',{waitUntil:'load'}); await p.waitForTimeout(3500);
 await p.locator('[data-framer-name="Menu Button"]').filter({visible:true}).first().click(); await p.waitForTimeout(1500);
 await p.screenshot({path:'NV_m0.png'});
 await p.locator('.bwtg').first().click(); await p.waitForTimeout(600); await p.screenshot({path:'NV_m1.png'});
 console.log('mobile sub open',await p.$eval('.bwsub',e=>e.classList.contains('on')));
 // close menu & reopen to check React stability
 await p.locator('[data-framer-name="Menu Button"]').filter({visible:true}).first().click(); await p.waitForTimeout(1000);
 await p.locator('[data-framer-name="Menu Button"]').filter({visible:true}).first().click(); await p.waitForTimeout(1500);
 console.log('reopen toggles',await p.$$eval('.bwtg',x=>x.length));
 await p.close();
 // static page mobile + logged-in simulation
 p=await b.newPage({viewport:{width:390,height:844}}); p.on('pageerror',e=>errs.push('s '+e.message.slice(0,150)));
 await p.goto(B+'/services/web-design',{waitUntil:'load'}); await p.waitForTimeout(500);
 await p.evaluate(()=>localStorage.setItem('sb-rlcijvatywomigbxizop-auth-token',JSON.stringify({access_token:'x',expires_at:Math.floor(Date.now()/1000)+3600,user:{email:'client@example.com'}})));
 await p.reload({waitUntil:'load'}); await p.waitForTimeout(600);
 await p.locator('[data-framer-name="Menu Button"]').filter({visible:true}).first().click(); await p.waitForTimeout(400);
 await p.locator('.bwmp .bwtg').click(); await p.waitForTimeout(500); await p.screenshot({path:'NV_s.png'});
 await p.close();
 p=await b.newPage({viewport:{width:1440,height:900}}); await p.goto(B+'/',{waitUntil:'load'}); await p.evaluate(()=>localStorage.setItem('sb-rlcijvatywomigbxizop-auth-token',JSON.stringify({access_token:'x',expires_at:Math.floor(Date.now()/1000)+3600,user:{email:'client@example.com'}})));
 await p.reload({waitUntil:'load'}); await p.waitForTimeout(3500); await p.screenshot({path:'NV_dash.png',clip:{x:1100,y:0,width:340,height:110}});
 console.log('dash link',await p.$$eval('[data-framer-name="Nav"] a[data-bw-dash]',a=>a.map(x=>x.getAttribute('href')+' '+x.textContent.trim())));
 console.log('errs',errs); await b.close(); })();
