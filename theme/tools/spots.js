const { chromium } = require('playwright');
const B = process.argv[2] || 'https://brandweave.digital';
const W = +(process.argv[3] || 390);
const names = (process.argv[4] || 'Logos,About,Process').split(',');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: W, height: 844 } });
  await p.goto(B + '/', { waitUntil: 'networkidle' });
  const H = await p.evaluate(() => document.body.scrollHeight);
  for (let k = 0; k < H; k += 300) { await p.evaluate(k => scrollTo(0, k), k); await p.waitForTimeout(120); }
  for (const n of names) {
    const y = await p.evaluate(n => { const e = [...document.querySelectorAll('[data-framer-name]')].find(x => x.getAttribute('data-framer-name').toLowerCase().includes(n.toLowerCase()) && x.getBoundingClientRect().height > 50); if (!e) return -1; return e.getBoundingClientRect().top + scrollY; }, n);
    if (y < 0) { console.log(n, 'not found'); continue; }
    await p.evaluate(y => scrollTo(0, y - 60), y); await p.waitForTimeout(1800);
    await p.screenshot({ path: 'S/spot_' + n + '_' + W + '.png' });
    const info = await p.evaluate(n => { const e = [...document.querySelectorAll('[data-framer-name]')].find(x => x.getAttribute('data-framer-name').toLowerCase().includes(n.toLowerCase()) && x.getBoundingClientRect().height > 50); const o = []; e.querySelectorAll('*').forEach(c => { const s = getComputedStyle(c), r = c.getBoundingClientRect(); if (r.height > 80 && r.width > 80 && (s.opacity === '0' || s.visibility === 'hidden')) o.push((c.getAttribute('data-framer-name') || c.className.toString().split(' ')[0]) + ' op' + s.opacity + ' vis' + s.visibility + ' ' + Math.round(r.width) + 'x' + Math.round(r.height)); }); return e.getAttribute('data-framer-name') + ' h' + Math.round(e.getBoundingClientRect().height) + ' hidden-kids: ' + o.slice(0, 8).join(' | '); }, n);
    console.log(info);
  }
  await b.close();
})();
