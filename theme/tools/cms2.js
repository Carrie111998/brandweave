const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const base=process.argv[2], out=process.argv[3];
 for(const u of ['/','/blogs','/work','/blogs/seo-quick-wins-for-small-business','/work/things']){
  const p=await b.newPage({viewport:{width:1440,height:900}}); const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,100))); const bad=[]; const cms=[];
  p.on('response',r=>{if(r.status()>=400)bad.push(r.status()+' '+r.url().slice(-50)); if(/framercms/.test(r.url()))cms.push(r.url().slice(-48))});
  await p.goto(base+u,{waitUntil:'load'}); await p.waitForTimeout(5500);
  const t=await p.evaluate(()=>[...new Set(document.body.innerText.split('\n').map(x=>x.trim()).filter(Boolean))].join(' | '));
  const i=Math.max(0,t.indexOf(u==='/'?'Featured':u==='/blogs'?'Notes':u==='/work'?'Identity systems':'Overview')-0);
  console.log(u,'| h',await p.evaluate(()=>document.body.scrollHeight),'| errs',errs.length,errs[0]||'','| bad',bad.slice(0,2),'| cms fetches',cms.length);
  console.log('   ',t.slice(i,i+330));
  await p.screenshot({path:out+'x_'+u.replace(/\W+/g,'_')+'.png'}); await p.close(); }
 await b.close(); })();
