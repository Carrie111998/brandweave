const { chromium } = require('playwright');
const B=process.argv[2]||'http://127.0.0.1:8799';
(async()=>{ const b=await chromium.launch(); const errs=[];
 const u={id:'00000000-0000-0000-0000-000000000001',email:'carrie@example.com',aud:'authenticated',user_metadata:{full_name:'Carrie Patrick'}};
 const now=Date.now(), iso=h=>new Date(now-h*3600e3).toISOString();
 const data={profiles:[{id:u.id,name:'Carrie Patrick',email:u.email,country:'Bahrain',phone:'1',company:'Brandweave'}],
  service_orders:[{id:'o1',title:'Website homepage',service:'Website Development',status:'completed',created_at:iso(2),updated_at:iso(2)},{id:'o2',title:'Brand identity',service:'Branding',status:'quoted',amount:549,currency:'USD',created_at:iso(4)},{id:'o3',title:'SEO audit',service:'SEO',status:'in_progress',created_at:iso(26)}],
  subs:[{id:'s1',service:'Domain Registration',detail:'brandweave.digital – Primary domain + SSL',register_date:'2026-11-10',expiry_date:'2027-11-10',price:0,period:'yr',payment:'paid'},{id:'s2',service:'Business Email',detail:'3 Mailboxes - hello@, carrie@, billing@',register_date:'2026-11-21',expiry_date:'2026-12-21',price:5,period:'mo',payment:'pending'},{id:'s3',service:'Website Care & Security',detail:'Monthly care updates, uptime monitor',register_date:'2025-10-15',expiry_date:'2026-10-15',price:49,period:'mo',payment:'paid'}],
  files:[{id:1,name:'Logo pack.zip',kind:'file',url:'https://x/a.zip'},{id:2,name:'Brand guide.pdf',kind:'file',url:'https://x/b.pdf'},{id:3,name:'Website link',kind:'link',url:'https://x'}],timeline:[{text:'Business Email → Quote sent',at:iso(30)}]};
 for(const [n,w,v] of [['m',390,'dashboard'],['ms',390,'subscriptions'],['f',1440,'files'],['mf',390,'files'],['a',1440,'account'],['ma',390,'account']]){
  const p=await b.newPage({viewport:{width:w,height:900}}); p.on('pageerror',x=>errs.push(n+' '+x.message.slice(0,140))); p.on('console',m=>{if(/bwx/.test(m.text()))errs.push(m.text())});
  await p.route('**/rlcijvatywomigbxizop.supabase.co/**',r=>{const url=r.request().url(); if(url.includes('/auth/v1/'))return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(u)}); const m=url.match(/rest\/v1\/(\w+)/); const t=m&&m[1]; if(r.request().method()==='HEAD')return r.fulfill({status:200,headers:{'content-range':'0-0/0'},body:''}); r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(data[t]||[])})});
  await p.goto(B+'/account/',{waitUntil:'domcontentloaded'}); await p.evaluate(s=>localStorage.setItem('sb-rlcijvatywomigbxizop-auth-token',JSON.stringify(s)),{access_token:'f',refresh_token:'r',expires_in:3600,expires_at:Math.floor(Date.now()/1000)+3600,token_type:'bearer',user:u}); await p.reload({waitUntil:'domcontentloaded'}); await p.waitForTimeout(5000);
  await p.evaluate(v=>location.hash=v,v); await p.waitForTimeout(1200); await p.screenshot({path:`H4_${n}.png`,fullPage:true}); await p.close(); }
 console.log(errs.join('\n')); await b.close(); })();
