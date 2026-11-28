const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1700, height: 1000 }, deviceScaleFactor: 1.5 });
  await p.goto('https://brandweave.digital/', { waitUntil: 'load', timeout: 60000 });
  await p.waitForTimeout(3000);
  const y = await p.evaluate(() => document.querySelector('[data-framer-name="Process"]').getBoundingClientRect().top + scrollY);
  for (let k = 0; k < y + 600; k += 400) { await p.evaluate(k => scrollTo(0, k), k); await p.waitForTimeout(80); }
  await p.evaluate(() => {
    document.querySelectorAll('[data-framer-name="Nav"]').forEach(n => n.style.display = 'none');
    const s = document.querySelector('[data-framer-name="Process"]'); s.scrollIntoView();
    s.querySelectorAll('article *').forEach(e => { if (e.tagName !== 'CANVAS' && !e.querySelector('canvas')) e.style.visibility = 'hidden'; });
  });
  await p.waitForTimeout(2500);
  const arts = await p.$$('[data-framer-name="Process"] article');
  const seen = [];
  for (const a of arts) {
    const t = await a.evaluate(e => (e.closest('li') || e).textContent.trim().slice(0, 2));
    if (seen.includes(t[0]) || !/^\d/.test(t)) continue;
    const bb = await a.boundingBox();
    if (!bb || bb.x < 0 || bb.x + bb.width > 1700) continue;
    seen.push(t[0]);
    await a.screenshot({ path: `tools/procbg/proc-${t[0]}.png` });
  }
  console.log('articles', arts.length, 'saved', seen);
  await b.close();
})();
