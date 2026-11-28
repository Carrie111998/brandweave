const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport:{width:1440,height:900}});
  await p.goto('http://localhost:8765/unusual-object-276238.framer.app/index.html',{waitUntil:'load'});
  await p.waitForTimeout(3000);
  const h = await p.evaluate(()=>document.body.scrollHeight);
  for (let y=0;y<h;y+=700){ await p.evaluate(y=>window.scrollTo(0,y),y); await p.waitForTimeout(250); }
  await p.waitForTimeout(1000);
  const t = await p.evaluate(()=>document.body.innerText);
  console.log([...new Set(t.split('\n').map(x=>x.trim()).filter(Boolean))].join(' | '));
  const out='/tmp/claude-0/-home-user-brandweave/22f7d1cb-0249-518a-9daa-0b3a07b2abb6/scratchpad/';
  await p.evaluate(()=>window.scrollTo(0,0)); await p.waitForTimeout(800); await p.screenshot({path:out+'top2.png'});
  await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight)); await p.waitForTimeout(1500); await p.screenshot({path:out+'foot.png'});
  await b.close();
})();
