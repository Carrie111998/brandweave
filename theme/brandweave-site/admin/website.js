// Brandweave Website CMS editor
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm';
const sb = createClient('https://rlcijvatywomigbxizop.supabase.co', 'sb_publishable_UvpwRB4PB2lKuNRnAN3Wkw_lN9VZKIh', { auth: { persistSession: true, autoRefreshToken: true } });
const ADMINS = ['admin@brandweave.digital'];
const $ = (s, r = document) => r.querySelector(s);
const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let DATA = null, dirty = false, token = null;
const TERMS = ['100% fixed price · No hidden costs', '20% advance · 80% upon submission', '50% to start · 50% at launch', 'Month-to-month · Cancel anytime', 'Billed yearly'];

// ---------- schema (fields listed in the order they appear on the site) ----------
const S = {
  pages: [
    { id: 'home', title: 'Home', sub: 'Homepage sections, top to bottom.', sections: [
      { key: 'home.hero', title: 'Main banner', hint: 'Headline (two lines), text and button at the top of the homepage.', type: 'object', item: [{ k: 'line1', t: 'text', l: 'Headline line 1' }, { k: 'line2', t: 'text', l: 'Headline line 2' }, { k: 'text', t: 'textarea', l: 'Text beside the headline' }, { row: [{ k: 'button', t: 'text', l: 'Button label' }, { k: 'url', t: 'text', l: 'Button URL (e.g. /services or https://…)' }] }] },
      { key: 'home.logos', title: 'Trusted by 40+ ambitious brands', hint: 'Client logos in the moving strip. Add, remove or reorder.', type: 'list', label: i => i.name || 'Logo',
        item: [{ k: 'name', t: 'text', l: 'Brand name (shown if no logo image)' }, { k: 'img', t: 'image', l: 'Logo image', size: '400 × 160 px · transparent PNG or SVG' }], blank: { name: '', img: '' } },
      { key: 'home.about_photo', title: 'About us photo', hint: 'The polaroid photo in the About us section.', type: 'image', size: '900 × 1200 px · JPG or WebP' },
      { key: 'home.testimonials', title: 'Testimonials', hint: 'Company logo, title, message, person and company. Add or remove.', type: 'list', label: i => (i.company || i.name || 'Testimonial'),
        item: [{ k: 'logo', t: 'image', l: 'Company logo', size: '1200 × 1200 px · square' }, { k: 'title', t: 'text', l: 'Title' }, { k: 'message', t: 'textarea', l: 'Message' }, { row: [{ k: 'name', t: 'text', l: 'Person name' }, { k: 'company', t: 'text', l: 'Role & company' }] }], blank: { logo: '', title: '', message: '', name: '', company: '' } },
      { key: 'home.faq', title: 'FAQ', hint: 'Questions on the homepage.', type: 'list', label: i => i.q || 'Question', item: [{ k: 'q', t: 'text', l: 'Question' }, { k: 'a', t: 'textarea', l: 'Answer' }], blank: { q: '', a: '' } },
    ]},
    { id: 'work', title: 'Work', sub: 'Project cards show only the image and the category.', sections: [
      { key: 'work', title: 'Projects', hint: 'One card per project, in this order.', type: 'list', fixed: true, label: i => i.slug,
        item: [{ k: 'image', t: 'image', l: 'Cover image', size: '1600 × 1200 px · JPG or WebP' }, { k: 'category', t: 'select', l: 'Category', o: () => DATA.services.map(s => s.name).concat(['Other']) }] },
    ]},
    { id: 'services', title: 'Services', sub: 'One place for every service. Changes update the menu, /services, the homepage, each service page and the contact form.', sections: [
      { key: 'services', title: 'Services', hint: 'Open a service to edit it.', type: 'list', fixed: true, closed: true, label: i => i.name, item: [
        { k: 'name', t: 'text', l: 'Service name' },
        { k: 'lead', t: 'textarea', l: 'Headline sentence (bold intro under the title)' },
        { k: 'body', t: 'textarea', l: 'Description paragraph' },
        { k: 'image', t: 'image', l: 'Service image', size: '900 × 1200 px · portrait JPG or WebP' },
        { k: 'included', t: 'strings', l: 'What’s included (common to all packages)' },
        { k: 'packages', t: 'list', l: 'Packages', label: p => (p.title || 'Package') + (p.tag ? ' · ' + p.tag : ''), blank: { tag: '', title: '', subtitle: '', line: '', price: '', discount: '', ptype: 'one-time', terms: TERMS[0], cta: 'Get started', features: [] }, item: [
          { row: [{ k: 'title', t: 'text', l: 'Title' }, { k: 'tag', t: 'text', l: 'Tag (optional, e.g. Most popular)' }] },
          { k: 'subtitle', t: 'text', l: 'Subtitle (e.g. For new businesses)' }, { k: 'line', t: 'text', l: 'One-line description' },
          { row3: [{ k: 'price', t: 'number', l: 'Actual price (USD)' }, { k: 'discount', t: 'number', l: 'Discounted price (optional)' }, { k: 'ptype', t: 'select', l: 'Payment type', o: () => ['one-time', 'monthly', 'yearly'] }] },
          { k: 'terms', t: 'combo', l: 'Payment terms', o: () => TERMS }, { k: 'cta', t: 'text', l: 'Button label' },
          { k: 'features', t: 'strings', l: 'What’s included in this package (start with “Free …” to highlight)' }] },
        { k: 'note', t: 'textarea', l: 'Note under the packages' },
        { k: 'faq', t: 'list', l: 'FAQ', label: f => f.q || 'Question', blank: { q: '', a: '' }, item: [{ k: 'q', t: 'text', l: 'Question' }, { k: 'a', t: 'textarea', l: 'Answer' }] },
      ]},
    ]},
    { id: 'blog', title: 'Blog', sub: 'Articles on /blogs. New posts get their own page automatically.', sections: [
      { key: 'blog', title: 'Posts', hint: 'Newest date shows first. Body formatting: blank line = new paragraph, “## ” heading, “### ” small heading, “- ” bullet, **bold**, [link text](https://…).', type: 'list', closed: true, label: p => (p.draft ? '[Draft] ' : '') + (p.title || 'New post'),
        blank: { slug: '', title: '', category: 'Web Design & Dev', date: new Date().toISOString().slice(0, 10), read: '5 min', excerpt: '', desc: '', cover: '', cover_alt: '', body: '', draft: true },
        item: [{ k: 'title', t: 'text', l: 'Title' }, { row: [{ k: 'slug', t: 'slug', l: 'URL slug (brandweave.digital/blogs/…)' }, { k: 'category', t: 'select', l: 'Category', o: () => DATA.services.map(s => s.name).concat(['Other']) }] },
          { row3: [{ k: 'date', t: 'date', l: 'Published date' }, { k: 'read', t: 'text', l: 'Read time' }, { k: 'draft', t: 'bool', l: 'Status' }] },
          { k: 'cover', t: 'image', l: 'Cover image', size: '1600 × 900 px · JPG or WebP' }, { k: 'cover_alt', t: 'text', l: 'Cover image description (for accessibility)' },
          { k: 'excerpt', t: 'textarea', l: 'Summary (shown under the title)' }, { k: 'desc', t: 'textarea', l: 'Search engine description (about 150 characters)' },
          { k: 'body', t: 'textarea', l: 'Article body', tall: true }] },
    ]},
    { id: 'footer', title: 'Footer', sub: 'Footer on every page.', sections: [
      { key: 'footer.resources', title: 'Resources', hint: 'Links open in a new tab.', type: 'list', label: i => i.name || 'Link', item: [{ row: [{ k: 'name', t: 'text', l: 'Name' }, { k: 'url', t: 'text', l: 'URL' }] }], blank: { name: '', url: 'https://' } },
    ]},
  ]
};
const get = (o, path) => path.split('.').reduce((a, k) => a?.[k], o);
const set = (o, path, v) => { const ks = path.split('.'); let a = o; ks.slice(0, -1).forEach(k => a = a[k] ??= {}); a[ks.at(-1)] = v; };
const mark = () => { dirty = true; $('[data-save]').disabled = false; $('[data-status]').textContent = 'Unsaved changes'; };
const toast = t => { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2600); };

// ---------- field renderers ----------
function field(def, obj) {
  if (def.row || def.row3) { const w = document.createElement('div'); w.className = def.row3 ? 'row3' : 'row2'; (def.row || def.row3).forEach(d => w.appendChild(field(d, obj))); return w; }
  const wrap = document.createElement('div'); wrap.className = 'f'; const v = obj[def.k];
  if (def.t === 'list') { wrap.innerHTML = `<span>${esc(def.l)}</span>`; wrap.appendChild(list(def, obj[def.k] ??= [])); return wrap; }
  if (def.t === 'strings') { wrap.innerHTML = `<span>${esc(def.l)}</span>`; wrap.appendChild(strings(obj[def.k] ??= [])); return wrap; }
  if (def.t === 'image') { wrap.innerHTML = `<span>${esc(def.l)}</span>`; wrap.appendChild(image(def, obj, def.k)); return wrap; }
  wrap.innerHTML = `<span>${esc(def.l)}</span>`;
  let el;
  if (def.t === 'textarea') { el = document.createElement('textarea'); el.value = v ?? ''; if (def.tall) el.style.minHeight = '420px'; }
  else if (def.t === 'select') { el = document.createElement('select'); el.innerHTML = def.o().map(o => `<option${o === v ? ' selected' : ''}>${esc(o)}</option>`).join(''); }
  else if (def.t === 'combo') { el = document.createElement('input'); el.value = v ?? ''; const id = 'dl' + Math.random().toString(36).slice(2); el.setAttribute('list', id); const dl = document.createElement('datalist'); dl.id = id; dl.innerHTML = def.o().map(o => `<option value="${esc(o)}">`).join(''); wrap.appendChild(dl); }
  else if (def.t === 'bool') { el = document.createElement('select'); el.innerHTML = `<option value="0"${!v ? ' selected' : ''}>Published</option><option value="1"${v ? ' selected' : ''}>Draft (hidden)</option>`; el.addEventListener('input', () => { obj[def.k] = el.value === '1'; mark(); }); wrap.appendChild(el); return wrap; }
  else if (def.t === 'slug') { el = document.createElement('input'); el.value = v ?? ''; el.placeholder = 'my-new-article'; el.addEventListener('input', () => { el.value = el.value.toLowerCase().replace(/[^a-z0-9-]+/g, '-'); }); }
  else { el = document.createElement('input'); el.type = def.t === 'number' ? 'number' : def.t === 'date' ? 'date' : 'text'; if (def.t === 'number') el.step = 'any'; el.value = v ?? ''; }
  el.addEventListener('input', () => { obj[def.k] = def.t === 'number' ? (el.value === '' ? '' : Number(el.value)) : el.value; mark(); });
  wrap.appendChild(el); return wrap;
}
function image(def, obj, k) {
  const d = document.createElement('div'); d.className = 'img';
  d.innerHTML = `<div class="pv"></div><div class="ic"><span class="size">Recommended: ${esc(def.size)}</span><input type="text" placeholder="Image URL" value="${esc(obj[k] || '')}"><label class="up">Upload image<input type="file" accept="image/*"></label></div>`;
  const pv = d.querySelector('.pv'), url = d.querySelector('input[type=text]'), file = d.querySelector('input[type=file]');
  const show = () => { pv.classList.toggle('empty', !obj[k]); pv.style.backgroundImage = obj[k] ? `url("${obj[k]}")` : ''; };
  url.addEventListener('input', () => { obj[k] = url.value.trim(); show(); mark(); });
  file.addEventListener('change', async () => { const f = file.files[0]; if (!f) return; const fd = new FormData(); fd.append('file', f); $('[data-status]').textContent = 'Uploading…';
    try { const r = await fetch('/cms-api/upload.php', { method: 'POST', body: fd, headers: { Authorization: 'Bearer ' + token } }); const j = await r.json(); if (!j.ok) throw new Error(j.error);
      obj[k] = j.url; url.value = j.url; show(); mark(); toast(`Uploaded${j.w ? ` (${j.w} × ${j.h} px)` : ''}`); } catch (e) { toast('Upload failed: ' + e.message); $('[data-status]').textContent = ''; } file.value = ''; });
  show(); return d;
}
function strings(arr) {
  const d = document.createElement('div'); d.className = 'strs';
  const draw = () => { d.innerHTML = ''; arr.forEach((s, i) => { const r = document.createElement('div'); r.className = 's';
      r.innerHTML = `<input value="${esc(s)}"><button class="mini" data-u>↑</button><button class="mini" data-d>↓</button><button class="mini del" data-x>✕</button>`;
      r.querySelector('input').oninput = e => { arr[i] = e.target.value; mark(); };
      r.querySelector('[data-u]').onclick = () => { if (i) { [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; draw(); mark(); } };
      r.querySelector('[data-d]').onclick = () => { if (i < arr.length - 1) { [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]; draw(); mark(); } };
      r.querySelector('[data-x]').onclick = () => { arr.splice(i, 1); draw(); mark(); }; d.appendChild(r); });
    const a = document.createElement('button'); a.className = 'add'; a.textContent = '+ Add point'; a.onclick = () => { arr.push(''); draw(); mark(); d.querySelectorAll('input').forEach((x, j, all) => j === all.length - 1 && x.focus()); }; d.appendChild(a); };
  draw(); return d;
}
function list(def, arr) {
  const d = document.createElement('div');
  const draw = () => { d.innerHTML = ''; const L = document.createElement('div'); L.className = 'list';
    arr.forEach((it, i) => { const c = document.createElement('div'); c.className = 'item' + (def.closed ? ' closed' : '');
      c.innerHTML = `<div class="ih"><b>${esc(def.label ? def.label(it) : 'Item ' + (i + 1))}</b>${def.fixed ? '' : '<button class="mini" data-u>↑</button><button class="mini" data-d>↓</button><button class="mini del" data-x>Remove</button>'}<button class="mini" data-t>${def.closed ? 'Edit' : 'Hide'}</button></div><div class="ib"></div>`;
      const ib = c.querySelector('.ib'); def.item.forEach(f => ib.appendChild(field(f, it)));
      c.querySelector('[data-t]').onclick = () => { c.classList.toggle('closed'); c.querySelector('[data-t]').textContent = c.classList.contains('closed') ? 'Edit' : 'Hide'; };
      c.querySelector('.ih b').onclick = () => c.querySelector('[data-t]').click();
      if (!def.fixed) { c.querySelector('[data-u]').onclick = () => { if (i) { [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; draw(); mark(); } };
        c.querySelector('[data-d]').onclick = () => { if (i < arr.length - 1) { [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]; draw(); mark(); } };
        c.querySelector('[data-x]').onclick = () => { if (confirm('Remove this item?')) { arr.splice(i, 1); draw(); mark(); } }; }
      L.appendChild(c); });
    d.appendChild(L);
    if (!def.fixed) { const a = document.createElement('button'); a.className = 'add'; a.textContent = '+ Add'; a.onclick = () => { arr.push(structuredClone(def.blank)); draw(); mark(); }; d.appendChild(a); } };
  draw(); return d;
}
function renderPage(id) {
  const pg = S.pages.find(p => p.id === id); const m = $('[data-main]'); m.innerHTML = `<h2 class="pg">${esc(pg.title)}</h2><p class="pg-sub">${esc(pg.sub)}</p>`;
  pg.sections.forEach(sec => { const box = document.createElement('section'); box.className = 'sec'; box.innerHTML = `<h3>${esc(sec.title)}</h3><p class="hint">${esc(sec.hint || '')}</p>`;
    if (sec.type === 'list') { let arr = get(DATA, sec.key); if (!Array.isArray(arr)) { arr = []; set(DATA, sec.key, arr); } box.appendChild(list(sec, arr)); }
    else if (sec.type === 'object') { let o = get(DATA, sec.key); if (!o || typeof o !== 'object') { o = {}; set(DATA, sec.key, o); } sec.item.forEach(f => box.appendChild(field(f, o))); }
    else if (sec.type === 'image') { const parts = sec.key.split('.'); const holder = get(DATA, parts.slice(0, -1).join('.')); box.appendChild(image(sec, holder, parts.at(-1))); }
    m.appendChild(box); });
  document.querySelectorAll('[data-tabs] button').forEach(b => b.classList.toggle('on', b.dataset.p === id));
  try { localStorage.setItem('bwcms-tab', id); } catch (e) {}
}
async function save() {
  const bad = (DATA.blog || []).filter(p => !p.draft && (!p.slug || !p.title)); if (bad.length) { toast('Each published post needs a title and URL slug.'); return; }
  const seen = {}; for (const p of DATA.blog || []) { if (p.slug && seen[p.slug]) { toast('Two posts use the slug “' + p.slug + '”.'); return; } seen[p.slug] = 1; }
  $('[data-save]').disabled = true; $('[data-status]').textContent = 'Saving…';
  const { data } = await sb.auth.getSession(); token = data.session?.access_token || token;
  try { const r = await fetch('/cms-api/save.php', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }, body: JSON.stringify(DATA) }); const j = await r.json(); if (!j.ok) throw new Error(j.error);
    dirty = false; $('[data-status]').textContent = 'Saved ' + new Date().toLocaleTimeString(); toast('Saved — live on the website'); }
  catch (e) { $('[data-save]').disabled = false; $('[data-status]').textContent = 'Not saved'; toast('Save failed: ' + e.message); }
}
window.addEventListener('beforeunload', e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });
(async () => {
  const { data } = await sb.auth.getSession(); const u = data.session?.user;
  if (!u || !ADMINS.includes((u.email || '').toLowerCase())) { $('[data-gate-msg]').textContent = u ? 'This page is for the Brandweave admin account only.' : 'Please log in with your admin account to edit the website.'; $('[data-gate-login]').hidden = false; return; }
  token = data.session.access_token;
  DATA = await (await fetch('/cms-api/get.php?t=' + Date.now())).json();
  $('[data-tabs]').innerHTML = S.pages.map(p => `<button data-p="${p.id}">${esc(p.title)}</button>`).join('');
  document.querySelectorAll('[data-tabs] button').forEach(b => b.onclick = () => renderPage(b.dataset.p));
  $('[data-save]').onclick = save; let t = 'home'; try { t = localStorage.getItem('bwcms-tab') || 'home'; } catch (e) {} renderPage(t);
  $('[data-status]').textContent = DATA.updated_at ? 'Last saved ' + new Date(DATA.updated_at).toLocaleString() : 'Showing current site content';
})();
