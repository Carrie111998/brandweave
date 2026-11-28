// Find text that differs between server HTML and client-rendered (Framer) DOM. Our own scripts are blocked.
const { chromium } = require('playwright');
const B = process.argv[2] || 'http://127.0.0.1:8799', U = process.argv[3] || '/', W = +(process.argv[4] || 1440);
(async () => {
  const b = await chromium.launch();
  const grab = async (js) => {
    const ctx = await b.newContext({ viewport: { width: W, height: 900 }, javaScriptEnabled: js });
    const p = await ctx.newPage();
    await p.route(/bw-(cms|nav|contact|home|portal)\.js/, r => r.abort());
    await p.goto(B + U, { waitUntil: js ? 'networkidle' : 'domcontentloaded' });
    if (js) await p.waitForTimeout(2500);
    const t = await p.evaluate(() => {
      const out = new Set(); const w = document.createTreeWalker(document.getElementById('main') || document.body, NodeFilter.SHOW_TEXT);
      let n; while ((n = w.nextNode())) { const v = n.nodeValue.replace(/\s+/g, ' ').trim(); if (v.length > 1 && !n.parentElement.closest('script,style,template,noscript')) out.add(v); }
      return [...out];
    });
    await ctx.close(); return t;
  };
  const ssr = await grab(false), cli = await grab(true);
  const S = new Set(ssr), C = new Set(cli);
  console.log('ONLY IN HTML (server):'); ssr.filter(x => !C.has(x)).slice(0, 40).forEach(x => console.log('  - ' + x.slice(0, 100)));
  console.log('ONLY IN SCRIPTS (client):'); cli.filter(x => !S.has(x)).slice(0, 40).forEach(x => console.log('  + ' + x.slice(0, 100)));
  await b.close();
})();
