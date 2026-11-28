const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport:{width:1440,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.goto('http://localhost:8765/unusual-object-276238.framer.app/index.html',{waitUntil:'load'});
  await p.waitForTimeout(4000);
  const out='/tmp/claude-0/-home-user-brandweave/22f7d1cb-0249-518a-9daa-0b3a07b2abb6/scratchpad/';
  await p.screenshot({path:out+'top.png'});
  for (const y of [1800,4200]) { await p.evaluate(y=>window.scrollTo(0,y),y); await p.waitForTimeout(1500); await p.screenshot({path:out+`s${y}.png`}); }
  const txt = await p.evaluate(()=>document.body.innerText);
  console.log(txt.match(/Kontra|Lisbon/gi)||'no leftovers in rendered text');
  console.log('title:',await p.title());
  console.log(errs.filter(e=>!/framer\.com|events|Failed to load resource/.test(e)).slice(0,8));
  await b.close();
})();
