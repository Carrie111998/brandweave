// Compare element structure (tag + framer name + text) between server HTML and hydrated DOM, per path.
const { chromium } = require('playwright');
const B = process.argv[2] || 'http://127.0.0.1:8799', U = process.argv[3] || '/services', W = +(process.argv[4] || 1440);
(async () => {
  const b = await chromium.launch();
  const grab = async (js) => {
    const ctx = await b.newContext({ viewport: { width: W, height: 900 }, javaScriptEnabled: js });
    const p = await ctx.newPage(); await p.route(/bw-[a-z]+\.js/, r => r.abort());
    await p.goto(B + U, { waitUntil: js ? 'networkidle' : 'domcontentloaded' }); if (js) await p.waitForTimeout(2500);
    return p.evaluate(() => {
      const out = {};
      const sig = e => e.tagName.toLowerCase() + (e.getAttribute('data-framer-name') ? '[' + e.getAttribute('data-framer-name') + ']' : '');
      const walk = (e, path) => {
        const kids = [...e.children].filter(c => !/^(SCRIPT|STYLE|TEMPLATE|NOSCRIPT|LINK)$/.test(c.tagName));
        const own = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.nodeValue.trim()).join(' ').slice(0, 60);
        out[path] = kids.map(sig).join(',') + (own ? ' «' + own + '»' : '');
        kids.forEach((c, i) => walk(c, path + '/' + i + ':' + sig(c)));
      };
      walk(document.getElementById('main'), 'main'); return out;
    });
  };
  const s = await grab(false), c = await grab(true);
  let n = 0;
  for (const k of Object.keys(s)) {
    if (!(k in c)) continue;
    if (s[k] !== c[k]) { if (n++ < 25) console.log(k.replace(/\/\d+:/g, '/').slice(-160) + '\n   HTML:   ' + s[k].slice(0, 200) + '\n   FRAMER: ' + c[k].slice(0, 200)); }
  }
  console.log('diffs', n);
  await b.close();
})();
