// Collect computed styles of buttons/inputs/cards across site + portal, group variants, flag blue.
const { chromium } = require('playwright');
const B = process.argv[2] || 'http://127.0.0.1:8799';
const W = +(process.argv[3] || 1440);
const u = { id: '00000000-0000-0000-0000-000000000001', email: 'carrie@example.com', aud: 'authenticated', user_metadata: { full_name: 'Carrie Patrick' } };
const now = Date.now(), iso = h => new Date(now - h * 3600e3).toISOString();
const data = {
  profiles: [{ id: u.id, name: 'Carrie Patrick', email: u.email, company: 'Brandweave', role: 'client' }],
  service_orders: [{ id: 'o1', user_id: u.id, title: 'Website homepage', service: 'Website Development', status: 'completed', created_at: iso(2) }, { id: 'o2', user_id: u.id, title: 'Brand identity', service: 'Branding', status: 'quoted', amount: 549, currency: 'USD', created_at: iso(4) }, { id: 'o3', user_id: u.id, title: 'SEO audit', service: 'SEO', status: 'in_progress', created_at: iso(26) }],
  subs: [{ id: 's2', service: 'Business Email', detail: '3 Mailboxes', register_date: '2026-11-21', expiry_date: '2026-12-21', price: 5, period: 'mo', payment: 'pending' }],
  files: [{ id: 1, name: 'Logo pack.zip', kind: 'file', url: 'https://x/a.zip' }], timeline: [{ text: 'Quote sent', at: iso(30) }]
};
const SITE = ['/', '/services', '/services/web-design', '/work', '/blogs', '/blogs/website-cost-business-budget', '/contact', '/login.html', '/signup.html'];
const PORTAL = ['dashboard', 'services', 'subscriptions', 'payments', 'files', 'brand', 'chat', 'paydetails', 'account', 'request'];
(async () => {
  const b = await chromium.launch();
  const all = [];
  const collect = async (p, where) => {
    const r = await p.evaluate(() => {
      const rgb = c => (c.match(/[\d.]+/g) || []).map(Number);
      const isBlue = c => { const [r, g, b, a] = rgb(c); return a !== 0 && b > r + 25 && b > g + 5; };
      const out = [];
      const sel = 'button, a[class*=btn], a[class*=button], .bwx-btn, input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=file]), select, textarea, [data-framer-name*=Button], a[data-framer-name]';
      document.querySelectorAll(sel).forEach(e => {
        const s = getComputedStyle(e), rc = e.getBoundingClientRect();
        if (!rc.width || !rc.height || s.visibility === 'hidden' || e.closest('[hidden]')) return;
        const t = (e.innerText || e.value || e.placeholder || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 28);
        out.push({ kind: e.tagName.toLowerCase(), t, h: Math.round(rc.height), r: s.borderRadius, bg: s.backgroundColor, fg: s.color, bd: s.borderTopWidth + ' ' + s.borderTopColor, fs: s.fontSize, fw: s.fontWeight, ff: s.fontFamily.split(',')[0].replace(/"/g, ''), tt: s.textTransform, cls: (e.className && e.className.baseVal === undefined ? e.className : '').toString().slice(0, 40) });
      });
      const blues = [];
      document.querySelectorAll('body *').forEach(e => { const s = getComputedStyle(e); const rc = e.getBoundingClientRect(); if (!rc.width || e.closest('[hidden]') || s.visibility === 'hidden') return; if (e.tagName === 'IMG' || e.closest('svg') && e.tagName !== 'svg') return; for (const k of ['backgroundColor', 'color', 'borderTopColor']) { if (k === 'borderTopColor' && s.borderTopWidth === '0px') continue; if (isBlue(s[k])) blues.push(e.tagName.toLowerCase() + '.' + (typeof e.className === 'string' ? e.className.split(' ')[0] : '') + ' ' + k + ' ' + s[k] + ' «' + (e.innerText || '').trim().slice(0, 20) + '»'); } });
      const cards = [];
      document.querySelectorAll('.card, .bwx-stat, .bwx-sub, .bwx-oc, .st, .bwx-photo, section.card').forEach(e => { const s = getComputedStyle(e), rc = e.getBoundingClientRect(); if (!rc.width || e.closest('[hidden]')) return; cards.push({ c: (e.className || '').split(' ')[0], r: s.borderRadius, bg: s.backgroundColor, bd: s.borderTopWidth + ' ' + s.borderTopColor, sh: s.boxShadow === 'none' ? 'none' : 'shadow' }); });
      return { out, blues: [...new Set(blues)].slice(0, 15), cards };
    });
    r.out.forEach(x => all.push({ ...x, where }));
    if (r.blues.length) console.log('BLUE @', where, '\n  ' + r.blues.join('\n  '));
    const cg = {}; r.cards.forEach(c => { const k = c.c + ' | r=' + c.r + ' bg=' + c.bg + ' bd=' + c.bd + ' ' + c.sh; cg[k] = (cg[k] || 0) + 1; });
    if (Object.keys(cg).length) console.log('CARDS @', where, JSON.stringify(cg));
  };
  for (const path of SITE) {
    const p = await b.newPage({ viewport: { width: W, height: 900 } });
    try { await p.goto(B + path, { waitUntil: 'networkidle', timeout: 40000 }); const h = await p.evaluate(() => document.body.scrollHeight); for (let y = 0; y < h; y += 700) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(80); } await p.waitForTimeout(500); await collect(p, path); } catch (e) { console.log('ERR', path, e.message.slice(0, 80)); }
    await p.close();
  }
  for (const [pg, views] of [['/account/', PORTAL], ['/admin/', null]]) {
    const p = await b.newPage({ viewport: { width: W, height: 900 } });
    const uu = pg === '/admin/' ? { ...u, email: 'admin@brandweave.digital' } : u;
    await p.route('**/rlcijvatywomigbxizop.supabase.co/**', r => { const url = r.request().url(); if (url.includes('/auth/v1/')) return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(uu) }); const m = url.match(/rest\/v1\/(\w+)/); const t = m && m[1]; if (r.request().method() === 'HEAD') return r.fulfill({ status: 200, headers: { 'content-range': '0-0/0' }, body: '' }); r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(data[t] || []) }); });
    await p.goto(B + pg, { waitUntil: 'domcontentloaded' });
    await p.evaluate(s => localStorage.setItem('sb-rlcijvatywomigbxizop-auth-token', JSON.stringify(s)), { access_token: 'f', refresh_token: 'r', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, token_type: 'bearer', user: uu });
    await p.reload({ waitUntil: 'domcontentloaded' }); await p.waitForTimeout(5000);
    const vs = views || await p.evaluate(() => [...new Set([...document.querySelectorAll('[data-nav]')].map(a => (a.getAttribute('href') || '').replace('#', '')).filter(Boolean))]);
    for (const v of vs) { await p.evaluate(v => location.hash = v, v); await p.waitForTimeout(700); await collect(p, pg + '#' + v); }
    await p.close();
  }
  // group variants
  const key = x => [x.kind === 'a' || x.kind === 'button' ? 'btn' : 'field', 'h' + x.h, 'r' + x.r, x.bg, x.fg, 'bd ' + x.bd, x.fs + '/' + x.fw, x.ff, x.tt].join(' | ');
  const g = {}; all.forEach(x => { const k = key(x); (g[k] = g[k] || { n: 0, ex: new Set(), where: new Set() }); g[k].n++; if (g[k].ex.size < 4) g[k].ex.add(x.t); g[k].where.add(x.where); });
  Object.entries(g).sort((a, b) => b[1].n - a[1].n).forEach(([k, v]) => console.log(v.n + 'x  ' + k + '\n      e.g. ' + [...v.ex].join(' / ') + '  @ ' + [...v.where].slice(0, 4).join(', ')));
  await b.close();
})();
