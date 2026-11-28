const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const errs=[];
 const sess=e=>({access_token:'f',refresh_token:'r',expires_in:3600,expires_at:Math.floor(Date.now()/1000)+3600,token_type:'bearer',user:{id:'00000000-0000-0000-0000-000000000001',email:e,aud:'authenticated',user_metadata:{full_name:'Test Client'}}});
 for(const [n,u,e,w] of [['login','/login.html',null,1440],['signup','/signup.html',null,1440],['acct','/account/','client@example.com',1440],['admin','/admin/','admin@brandweave.digital',1440],['acctm','/account/','client@example.com',390]]){
  const p=await b.newPage({viewport:{width:w,height:900}}); p.on('pageerror',x=>errs.push(n+' '+x.message.slice(0,120)));
  await p.route('**/rlcijvatywomigbxizop.supabase.co/**',r=>{const url=r.request().url(); if(url.includes('/auth/v1/user'))return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(sess(e).user)}); if(url.includes('/rest/v1/'))return r.fulfill({status:200,contentType:'application/json',body:url.includes('profiles')?JSON.stringify([{id:sess(e).user.id,name:'Test Client',email:e,country:'Germany'}]):'[]'}); r.fulfill({status:200,contentType:'application/json',body:'{}'})});
  await p.goto('https://brandweave.digital'+u,{waitUntil:'domcontentloaded'}); if(e){await p.evaluate(s=>localStorage.setItem('sb-rlcijvatywomigbxizop-auth-token',JSON.stringify(s)),sess(e)); await p.reload({waitUntil:'domcontentloaded'});}
  await p.waitForTimeout(4000); await p.screenshot({path:`DS_${n}.png`}); console.log(n,p.url()); await p.close(); }
 console.log(errs.join('\n')); await b.close(); })();
