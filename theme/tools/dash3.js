const { chromium } = require('playwright');
const B=process.argv[2]||'https://brandweave.digital', tag=process.argv[3]||'D3';
(async()=>{ const b=await chromium.launch(); const errs=[];
 for(const [n,path,e,w,views] of [['acct','/account/','client@example.com',1440,['dashboard','services','request','payments','chat']],['admin','/admin/','admin@brandweave.digital',1440,['overview','services','prices']],['acctm','/account/','client@example.com',390,['dashboard']]]){
  const u={id:'00000000-0000-0000-0000-000000000001',email:e,aud:'authenticated',user_metadata:{full_name:'Test Client'}};
  const p=await b.newPage({viewport:{width:w,height:900}}); p.on('pageerror',x=>errs.push(n+' '+x.message.slice(0,120)));
  await p.route('**/rlcijvatywomigbxizop.supabase.co/**',r=>{const url=r.request().url(); if(url.includes('/auth/v1/user'))return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(u)}); if(url.includes('/rest/v1/profiles'))return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify([{id:u.id,name:'Test Client',email:e,country:'Germany',phone:'+49 1',company:'TestCo'}])}); r.fulfill({status:200,contentType:'application/json',body:'[]'})});
  await p.goto(B+path,{waitUntil:'domcontentloaded'}); await p.evaluate(s=>localStorage.setItem('sb-rlcijvatywomigbxizop-auth-token',JSON.stringify(s)),{access_token:'f',refresh_token:'r',expires_in:3600,expires_at:Math.floor(Date.now()/1000)+3600,token_type:'bearer',user:u}); await p.reload({waitUntil:'domcontentloaded'}); await p.waitForTimeout(4500);
  for(const v of views){ await p.evaluate(v=>{location.hash=v},v); await p.waitForTimeout(1200); await p.screenshot({path:`${tag}_${n}_${v}.png`,fullPage:true}); }
  await p.close(); }
 console.log(errs.join('\n')); await b.close(); })();
