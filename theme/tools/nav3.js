const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const base='https://brandweave.digital';
 for(const label of ['Work','Services','Blog','Contact','Signup']){
  const p=await b.newPage({viewport:{width:1440,height:900}}); await p.goto(base+'/',{waitUntil:'load'}); await p.waitForTimeout(3000);
  const loc=p.getByRole('link',{name:label,exact:true}).first(); const href=await loc.getAttribute('href');
  await loc.click(); await p.waitForTimeout(3000);
  console.log(label,'href',href,'->',p.url().replace(base,''),'|',(await p.title()).slice(0,45)); await p.close(); }
 await b.close(); })();
