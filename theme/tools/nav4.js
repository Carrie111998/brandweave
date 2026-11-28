const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const base=process.argv[2];
 const starts=['/','/blogs/why-your-logo-is-the-least-interesting-part-of-your-brand'];
 for(const st of starts) for(const label of ['Work','Services','Blog','Contact','Signup']){
  const p=await b.newPage({viewport:{width:1440,height:900}}); await p.goto(base+st,{waitUntil:'load'}); await p.waitForTimeout(2500);
  const loc=p.getByRole('link',{name:label,exact:true}).first(); const href=await loc.getAttribute('href');
  await loc.click(); await p.waitForTimeout(2800);
  console.log(st.length>1?'post':'home',label,'href',href,'->',p.url().replace(base,''),'|',(await p.title()).slice(0,50)); await p.close(); }
 await b.close(); })();
