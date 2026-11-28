const { chromium } = require('playwright'); const fs=require('fs'); const path=require('path');
const root=process.argv[2];
function walk(d,o=[]){for(const f of fs.readdirSync(d)){const p=path.join(d,f); if(fs.statSync(p).isDirectory()){ if(['framerusercontent.com','tools','assets','css','js'].includes(f))continue; walk(p,o);} else if(f.endsWith('.html')) o.push(p);} return o;}
(async()=>{ const b=await chromium.launch(); const files=walk(root).map(p=>'/'+path.relative(root,p)).filter(p=>!p.startsWith('/blogs/')&&!p.startsWith('/studio')&&!p.startsWith('/legal')&&!p.startsWith('/contact/')&&!p.startsWith('/services/index')); let bad=0;
 for(const u of files){ const p=await b.newPage({viewport:{width:1440,height:900}}); const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,90))); p.on('response',r=>{if(r.status()>=400&&r.url().startsWith('http://localhost'))errs.push(r.status()+' '+r.url().slice(-50))});
  await p.goto('http://localhost:8766'+u,{waitUntil:'load'}).catch(()=>errs.push('goto fail')); await p.waitForTimeout(900);
  if(errs.length){bad++;console.log(u,errs.slice(0,3));} await p.close(); }
 console.log('pages',files.length,'with issues',bad);
 // mobile menu test
 const p=await b.newPage({viewport:{width:390,height:844}}); await p.goto('http://localhost:8766/services/branding.html',{waitUntil:'load'}); await p.waitForTimeout(1500);
 await p.evaluate(()=>document.querySelectorAll('.cc').forEach(e=>e.remove()));
 await p.screenshot({path:process.argv[3]+'m_page.png'}); await p.click('[data-menu-open]'); await p.waitForTimeout(900); await p.screenshot({path:process.argv[3]+'m_menu.png'});
 await b.close(); })();
