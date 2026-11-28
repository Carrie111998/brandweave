const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const errs=[]; const p=await b.newPage({viewport:{width:1300,height:900}}); p.on('pageerror',e=>errs.push(e.message.slice(0,150)));
 await p.goto('http://127.0.0.1:8799/admin/website.html'); await p.evaluate(()=>localStorage.setItem('sb-rlcijvatywomigbxizop-auth-token',JSON.stringify({access_token:'f',refresh_token:'r',expires_in:3600,expires_at:Math.floor(Date.now()/1000)+3600,token_type:'bearer',user:{id:'u',email:'admin@brandweave.digital',aud:'authenticated'}})));
 await p.reload(); await p.waitForTimeout(3000); await p.click('[data-tabs] button[data-p="blog"]'); await p.waitForTimeout(400);
 console.log('posts',await p.$$eval('.item',x=>x.length)); await p.locator('.item .ih b').first().click(); await p.waitForTimeout(300); await p.screenshot({path:'ED_blog.png'});
 await p.click('[data-tabs] button[data-p="services"]'); await p.locator('.item .ih b').first().click(); await p.waitForTimeout(300); await p.screenshot({path:'ED_svc2.png'});
 console.log('errs',errs); await b.close(); })();
