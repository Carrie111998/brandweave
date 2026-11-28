const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const B=process.argv[2]||'http://127.0.0.1:8799'; const errs=[];
 for(const u of ['/','/services','/work','/blogs','/contact','/legal','/studio','/services/content-creatives','/blogs/multilingual-seo-keywords']){
  const p=await b.newPage({viewport:{width:1440,height:900}}); p.on('pageerror',e=>errs.push(u+' '+e.message.slice(0,100)));
  await p.goto(B+u,{waitUntil:'load',timeout:60000}); await p.waitForTimeout(2500);
  const t=await p.evaluate(()=>document.body.innerText); const m=t.match(/.{0,40}(Bahrain|GCC|Gulf|Manama|Kuwait|Oman|UAE|26\.2285).{0,40}/g);
  console.log(u,m?m.slice(0,3):'clean'); await p.close(); }
 console.log('errs',errs); await b.close(); })();
