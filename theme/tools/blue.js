const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const found={};
 const pages=[['/account/','client@example.com',['dashboard','services','subscriptions','payments','files','chat','paydetails','account','request']],['/admin/','admin@brandweave.digital',['overview','clients','client','services','methods','prices','upload','requests','chats']],['/admin/website.html','admin@brandweave.digital',['']],['/login.html',null,['']],['/signup.html',null,['']]];
 for(const [path,e,views] of pages){ for(const w of [1440,390]){
  const u={id:'00000000-0000-0000-0000-000000000001',email:e||'x@x.com',aud:'authenticated',user_metadata:{full_name:'T'}};
  const p=await b.newPage({viewport:{width:w,height:900}});
  await p.route('**/rlcijvatywomigbxizop.supabase.co/**',r=>{const url=r.request().url(); if(url.includes('/auth/v1/user'))return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(u)}); if(url.includes('/rest/v1/profiles'))return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify([{id:u.id,name:'T',email:u.email,country:'Germany',phone:'1',company:'T'}])}); r.fulfill({status:200,contentType:'application/json',body:'[]'})});
  await p.goto('https://brandweave.digital'+path,{waitUntil:'domcontentloaded'}); if(e){await p.evaluate(s=>localStorage.setItem('sb-rlcijvatywomigbxizop-auth-token',JSON.stringify(s)),{access_token:'f',refresh_token:'r',expires_in:3600,expires_at:Math.floor(Date.now()/1000)+3600,token_type:'bearer',user:u}); await p.reload({waitUntil:'domcontentloaded'});}
  await p.waitForTimeout(3500);
  for(const v of views){ if(v){await p.evaluate(v=>location.hash=v,v); await p.waitForTimeout(700);}
   const r=await p.evaluate(()=>{const o=[];const parse=c=>{const m=c.match(/rgba?\(([^)]+)\)/);if(!m)return null;const a=m[1].split(/[ ,/]+/).filter(Boolean).map(Number);return a};
    document.querySelectorAll('*').forEach(el=>{const r=el.getBoundingClientRect();if(r.width<4||r.height<4)return;const cs=getComputedStyle(el);
     for(const prop of ['backgroundColor','borderTopColor','color']){const a=parse(cs[prop]);if(!a)continue;const [R,G,B,A=1]=a;if(A<0.05)continue;if(prop==='borderTopColor'&&parseFloat(cs.borderTopWidth)===0)continue;
      if(B>R+8&&B>=G){o.push(prop+' '+cs[prop]+' <'+el.tagName.toLowerCase()+'.'+String(el.className).slice(0,40)+'>')}}
     const bi=cs.backgroundImage; if(bi&&bi!=='none'&&/rgb/.test(bi)){(bi.match(/rgba?\([^)]+\)/g)||[]).forEach(c=>{const a=parse(c);if(a&&a[2]>a[0]+8&&a[2]>=a[1])o.push('bgimg '+c+' <'+el.tagName.toLowerCase()+'.'+String(el.className).slice(0,40)+'>')})}});return o});
   r.forEach(x=>{found[x]=(found[x]||[]);if(found[x].length<3)found[x].push(path+v+'@'+w)}); }
  await p.close(); } }
 Object.entries(found).forEach(([k,v])=>console.log(k,'  ',v.join(' ')));
 await b.close(); })();
