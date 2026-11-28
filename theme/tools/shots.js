const { chromium } = require('playwright');
const B = process.argv[2] || 'https://brandweave.digital';
const pages = (process.argv[3] || '/,/services,/services/web-design,/work,/blogs,/blogs/website-cost-business-budget,/contact,/login.html').split(',');
const widths = (process.argv[4] || '1440,390').split(',').map(Number);
(async () => {
  const b = await chromium.launch(); const log = [];
  for (const W of widths) for (const u of pages) {
    const p = await b.newPage({ viewport: { width: W, height: 900 } });
    p.on('pageerror', e => log.push(W + u + ' JS ' + e.message.slice(0, 120)));
    p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') log.push(W + u + ' ' + m.type() + ' ' + m.text().slice(0, 140)); });
    p.on('response', r => { if (r.status() >= 400) log.push(W + u + ' ' + r.status() + ' ' + r.url().slice(0, 120)); });
    await p.goto(B + u, { waitUntil: 'networkidle', timeout: 60000 }).catch(e => log.push('load ' + e.message));
    const H = await p.evaluate(() => document.body.scrollHeight);
    for (let k = 0; k < H; k += 600) { await p.evaluate(k => scrollTo(0, k), k); await p.waitForTimeout(70); }
    await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(700);
    const info = await p.evaluate(() => {
      const sw = document.documentElement.scrollWidth, o = [];
      document.querySelectorAll('body *').forEach(e => { const r = e.getBoundingClientRect(); if (r.width > 0 && r.right > innerWidth + 2 && getComputedStyle(e).position !== 'fixed') { const s = (e.getAttribute('data-framer-name') || e.className.toString().split(' ')[0] || e.tagName); o.push(s + ' ' + Math.round(r.right)); } });
      return 'scrollW ' + sw + ' / ' + innerWidth + (o.length ? ' overflow: ' + [...new Set(o)].slice(0, 6).join(', ') : '');
    });
    log.push(W + u + ' ' + info);
    const n = (u.replace(/\W+/g, '_') || 'home') + '_' + W;
    await p.screenshot({ path: 'S/' + n + '.png', fullPage: true });
    await p.close();
  }
  console.log(log.join('\n')); await b.close();
})();
