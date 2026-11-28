const {chromium}=require('playwright');
const B=process.argv[2]||'http://127.0.0.1:8799';
(async()=>{const b=await chromium.launch();
 for(const W of [1440,390])for(const u of ['/','/services','/work','/blogs','/contact','/services/web-design','/blogs/website-cost-business-budget']){
  const p=await b.newPage({viewport:{width:W,height:900}});let w=0;p.on('console',m=>{if(/recoverable/.test(m.text()))w++});
  await p.goto(B+u,{waitUntil:'networkidle'});await p.waitForTimeout(2500);console.log(W,u,w);await p.close()}
 await b.close()})();
