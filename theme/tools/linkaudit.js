// Crawl live site, collect every link/button on every page (rendered), check status of each unique URL.
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'https://brandweave.digital';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const queue = ['/'], seen = new Set(), links = new Map(), deadBtns = [], errs = [];
  while (queue.length && seen.size < 80) {
    const route = queue.shift(); if (seen.has(route)) continue; seen.add(route);
    const p = await ctx.newPage();
    p.on('pageerror', e => errs.push(route + ' ' + e.message.slice(0, 120)));
    try {
      await p.goto(BASE + route, { waitUntil: 'networkidle', timeout: 45000 });
      const h = await p.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y < h; y += 700) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(100); }
      await p.waitForTimeout(600);
      const r = await p.evaluate(() => {
        const out = [], dead = [];
        document.querySelectorAll('a').forEach(a => {
          const t = (a.innerText || a.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 40);
          const hr = a.getAttribute('href');
          if (a.hasAttribute('data-bw-work')) return;
          if (!hr || hr === '#') { const vis = a.offsetParent !== null; if (vis) dead.push(t || a.outerHTML.slice(0, 60)); return; }
          out.push([a.href, t]);
        });
        return { out, dead };
      });
      r.out.forEach(([u, t]) => { if (!links.has(u)) links.set(u, new Set()); links.get(u).add(route + ' «' + t + '»'); });
      r.dead.forEach(d => deadBtns.push(route + ' «' + d + '»'));
      for (const [u] of r.out) { try { const x = new URL(u); if (x.origin === BASE && !/\.(pdf|zip|png|jpe?g|webp|svg)$/i.test(x.pathname)) { const rt = x.pathname; if (!seen.has(rt)) queue.push(rt); } } catch { } }
    } catch (e) { errs.push(route + ' LOAD ' + e.message.slice(0, 80)); }
    await p.close();
  }
  const bad = [];
  for (const [u, from] of links) {
    let x; try { x = new URL(u); } catch { continue; }
    if (!/^https?:$/.test(x.protocol)) continue;
    const key = x.origin + x.pathname;
    let st;
    try { const res = await ctx.request.get(key, { maxRedirects: 5, timeout: 20000 }); st = res.status(); }
    catch (e) { st = 'ERR'; }
    if (x.hash && x.origin === BASE) {
      // check anchor target exists
      const p = await ctx.newPage(); try { await p.goto(key, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(1500); const ok = await p.evaluate(h => !!document.getElementById(h) || !!document.querySelector('[name="' + h + '"]'), decodeURIComponent(x.hash.slice(1))); if (!ok && !/^#(\w+:)?/.test('')) bad.push(['anchor-missing', u, [...from].slice(0, 3)]); } catch { } await p.close();
    }
    if (st === 'ERR' || st >= 400) bad.push([st, u, [...from].slice(0, 3)]);
  }
  console.log('pages', seen.size, [...seen].join(' '));
  console.log('unique links', links.size);
  console.log('BAD', JSON.stringify(bad, null, 1));
  console.log('DEAD BUTTONS', JSON.stringify([...new Set(deadBtns)], null, 1));
  console.log('JS ERRORS', JSON.stringify([...new Set(errs)], null, 1));
  await b.close();
})();
