const { chromium } = require('playwright'); const fs=require('fs');
(async()=>{ const b=await chromium.launch(); const base=process.argv[2];
 const c=JSON.parse(fs.readFileSync(process.argv[3])); const urls=['/work/things','/work/lunar','/work/asterisk','/work/kroma','/work/zypher','/work/grotesks',...c.posts.map(p=>'/blogs/'+p.slug)];
 let bad=0;
 for(const u of urls){ const p=await b.newPage({viewport:{width:1440,height:900}}); const errs=[];
  await p.addInitScript(()=>{ const oe=console.error; console.error=function(...a){ try{ window.__e=(window.__e||[]); window.__e.push(String(a[0]&&a[0].message||a[0]).slice(0,120)); }catch(e){} return oe.apply(console,a); }; });
  p.on('pageerror',e=>errs.push(e.message.slice(0,100)));
  await p.goto(base+u,{waitUntil:'load'}); await p.waitForTimeout(2200);
  const info=await p.evaluate(()=>({e:window.__e||[],nf:/Page Not Found/.test(document.body.innerText),h1:document.querySelector('h2')?.innerText.slice(0,40),imgs:[...document.images].filter(i=>i.src.includes('/media/')&&i.complete&&i.naturalWidth>0).length}));
  if(info.e.length||info.nf||errs.length||info.imgs<1){bad++; console.log('ISSUE',u,JSON.stringify(info),errs.slice(0,2));}
  await p.close(); }
 console.log('checked',urls.length,'issues',bad); await b.close(); })();
