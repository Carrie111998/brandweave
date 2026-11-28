const { chromium } = require('playwright');
const B = process.argv[2] || 'http://127.0.0.1:8799', W = +(process.argv[3] || 390), tag = process.argv[4] || '';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: 844 } });
  await p.goto(B + '/', { waitUntil: 'networkidle' });
  const H = await p.evaluate(() => document.body.scrollHeight);
  for (let k = 0; k < H; k += 600) { await p.evaluate(k => scrollTo(0, k), k); await p.waitForTimeout(60); }
  await p.waitForTimeout(800);
  const els = await p.$$('.bwts'); let el = null;
  for (const x of els) { const bb = await x.boundingBox(); if (bb && bb.width > 0) { el = x; break; } }
  console.log('bwts count', els.length, 'visible', !!el);
  if (!el) { await b.close(); return; }
  await el.evaluate(x => { x.scrollIntoView({ block: 'start' }); scrollBy(0, -140); });
  await p.waitForTimeout(700);
  const sec = await el.evaluateHandle(x => { let s = x; for (let i = 0; i < 3; i++) s = s.parentElement; return s; });
  const bb = await el.boundingBox(); await p.screenshot({ path: 'T_' + W + tag + '.png', clip: { x: 0, y: Math.max(0, bb.y - 120), width: W, height: Math.min(1400, bb.height + 200) } });
  console.log(await el.evaluate(x => {
    const o = []; const r0 = x.getBoundingClientRect(); o.push('bwts ' + Math.round(r0.left) + '..' + Math.round(r0.right) + ' h' + Math.round(r0.height));
    x.querySelectorAll('*').forEach(c => { const r = c.getBoundingClientRect(); if (r.width && (r.right > innerWidth + 1 || r.left < -1)) o.push('OVERFLOW ' + c.className + ' ' + Math.round(r.left) + '..' + Math.round(r.right)); });
    let s = x; const chain = []; for (let i = 0; i < 4; i++) { s = s.parentElement; const r = s.getBoundingClientRect(); chain.push((s.getAttribute('data-framer-name') || s.className.toString().split(' ')[0]) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height)); }
    o.push('parents: ' + chain.join(' < '));
    return o.slice(0, 12).join('\n');
  }));
  await b.close();
})();
