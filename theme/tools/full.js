const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const base='http://localhost:8766';
 for(const label of ['WORK','SERVICES','BLOG','CONTACT','SIGNUP']){
  const p=await b.newPage({viewport:{width:1440,height:900}}); await p.goto(base+'/',{waitUntil:'load'}); await p.waitForTimeout(3000);
  await p.click(`header a:has-text("${label}"), nav a:has-text("${label}"), a:has-text("${label}") >> nth=0`).catch(e=>console.log('click fail',label)); await p.waitForTimeout(2500);
  console.log(label,'->',p.url().replace(base,''),'|',(await p.title()).slice(0,60)); await p.close(); }
 const errs=[];
 for(const r of ['/blog/','/services.html','/work/','/contact.html','/privacy-policy/','/resources/','/blog/seo-quick-wins-for-small-business.html','/studio/','/work/ember-a-brand-that-glows/']){
  const p=await b.newPage({viewport:{width:1440,height:900}}); const bad=[]; p.on('response',x=>{if(x.status()>=400&&x.url().startsWith(base))bad.push(x.status()+' '+x.url().replace(base,''))}); p.on('pageerror',e=>bad.push('ERR '+e.message.slice(0,60)));
  await p.goto(base+r,{waitUntil:'load'}); await p.waitForTimeout(2500);
  const links=await p.evaluate(()=>[...document.querySelectorAll('a')].filter(a=>/^(work|services|blog|contact|signup)$/i.test(a.innerText.trim())).slice(0,5).map(a=>a.getAttribute('href')));
  console.log(r,'|',(await p.title()).slice(0,50),'| bad',bad.slice(0,3),'| nav',links.join(' ')); await p.close(); }
 await b.close(); })();
