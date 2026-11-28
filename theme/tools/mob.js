const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B=process.argv[2]||'https://brandweave.digital';
 let p=await b.newPage({viewport:{width:390,height:844}}); await p.goto(B+'/services/web-design',{waitUntil:'load',timeout:60000}); await p.waitForTimeout(2500);
 const y=await p.evaluate(()=>document.querySelector('.bw-grid').getBoundingClientRect().top+scrollY); await p.evaluate(y=>scrollTo(0,y-60),y); await p.waitForTimeout(500); await p.screenshot({path:'MB_pk.png'});
 console.log(await p.evaluate(()=>{const g=document.querySelector('.bw-grid');return g.getAttribute('style')+' | sw '+document.documentElement.scrollWidth}));
 await p.close(); p=await b.newPage({viewport:{width:390,height:844}}); await p.goto(B+'/admin/website.html'); await p.evaluate(()=>localStorage.setItem('sb-rlcijvatywomigbxizop-auth-token',JSON.stringify({access_token:'f',refresh_token:'r',expires_in:3600,expires_at:Math.floor(Date.now()/1000)+3600,token_type:'bearer',user:{id:'u',email:'admin@brandweave.digital',aud:'authenticated'}})));
 await p.reload(); await p.waitForTimeout(3000); await p.screenshot({path:'MB_ed.png'}); await p.click('[data-tabs] button[data-p="services"]'); await p.locator('.item .ih b').first().click(); await p.waitForTimeout(300); await p.evaluate(()=>scrollTo(0,900)); await p.screenshot({path:'MB_ed2.png'});
 console.log('editor sw',await p.evaluate(()=>document.documentElement.scrollWidth)); await b.close(); })();
