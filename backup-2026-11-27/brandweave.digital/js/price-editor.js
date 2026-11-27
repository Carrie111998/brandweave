/* Admin → Prices: edit the service packages in the Supabase `content` table.
   The website (js/cms.js) and the client request form (js/price-list.js) both read this table,
   so a save shows on both straight away. Only admins can save (database rule "admin update"). */
import { sb, esc } from "./sb.js?v=a33f5ecefc";

const SERVICES = [["development", "Website Development"], ["branding", "Branding"], ["seo-geo", "SEO & GEO"],
  ["startup-kit", "Startup Kit"], ["social-media", "Social Media"]];
const root = document.querySelector("[data-price-editor]");
const num = v => Number(String(v ?? "").replace(/[^\d.]/g, "")) || 0;
let db = null, row = null;

function pkgHtml(p, i) {
  const feats = (Array.isArray(p.features) ? p.features : []).filter(Boolean).join("\n");
  return `<fieldset class="pe-pkg" data-pkg="${i}"><legend>Package ${i + 1}</legend>
    <label class="f f--4"><span>Name</span><input name="name" required maxlength="60" value="${esc(p.name || "")}"></label>
    <label class="f f--8"><span>Who it is for</span><input name="for" maxlength="160" value="${esc(p.for || "")}"></label>
    <label class="f f--3"><span>Offer price (USD)</span><input name="offerPrice" inputmode="decimal" required value="${esc(p.offerPrice ?? "")}"></label>
    <label class="f f--3"><span>Regular price (USD)</span><input name="regularPrice" inputmode="decimal" value="${esc(p.regularPrice ?? "")}"></label>
    <p class="f f--6 pe-save" data-save-note></p>
    <label class="f f--12"><span>Features <span class="hint">One per line. Start a line with “Free ” to show the green Free tag.</span></span>
    <textarea name="features" rows="6">${esc(feats)}</textarea></label></fieldset>`;
}

function saveNote(fs) {
  const o = num(fs.querySelector('[name="offerPrice"]').value), r = num(fs.querySelector('[name="regularPrice"]').value);
  fs.querySelector("[data-save-note]").textContent = o && r > o ? `Shows as $${o.toLocaleString("en-US")} (was $${r.toLocaleString("en-US")}, save $${(r - o).toLocaleString("en-US")})` : o ? `Shows as $${o.toLocaleString("en-US")}` : "";
}

async function load(slug) {
  const box = root.querySelector("[data-pe-body]");
  box.innerHTML = '<p class="empty">Loading…</p>';
  const { data, error } = await db.from("content").select("*").eq("slug", slug).maybeSingle();
  if (error || !data || !Array.isArray(data.packages) || !data.packages.length) {
    row = null;
    box.innerHTML = `<p class="panel-note panel-note--warn">No price data saved for this service yet${error ? ` (${esc(error.message)})` : ""}. The website shows the prices built into its page.</p>`;
    return;
  }
  row = data;
  box.innerHTML = data.packages.map(pkgHtml).join("") +
    `<div class="actions"><button class="btn btn--primary" type="submit"><span class="ms" aria-hidden="true">save</span>Save prices</button>
     <a class="btn btn--ghost" href="../services/${esc(slug)}.html" target="_blank" rel="noopener noreferrer"><span class="ms" aria-hidden="true">open_in_new</span>View on website</a>
     <span class="msg" data-pe-msg role="status"></span></div>
     <p class="hint pe-stamp">Last saved ${data.updated_at ? esc(new Date(data.updated_at).toLocaleString()) : "—"}</p>`;
  box.querySelectorAll(".pe-pkg").forEach(fs => { saveNote(fs); fs.addEventListener("input", () => saveNote(fs)); });
}

async function save(e) {
  e.preventDefault();
  if (!row) return;
  const msg = root.querySelector("[data-pe-msg]"), btn = root.querySelector('button[type="submit"]');
  const packages = [...root.querySelectorAll(".pe-pkg")].map((fs, i) => {
    const v = n => fs.querySelector(`[name="${n}"]`).value.trim();
    // keep any other keys the website may use; only the edited fields change
    return { ...row.packages[i], name: v("name"), for: v("for"), offerPrice: num(v("offerPrice")),
      regularPrice: num(v("regularPrice")) || null, features: v("features").split("\n").map(s => s.trim()).filter(Boolean) };
  });
  const bad = packages.findIndex(p => !p.name || !p.offerPrice || (p.regularPrice && p.regularPrice < p.offerPrice));
  if (bad >= 0) { msg.className = "msg is-err"; msg.textContent = `Package ${bad + 1}: needs a name and an offer price, and the regular price can’t be lower than the offer.`; return; }
  btn.disabled = true; msg.className = "msg"; msg.textContent = "Saving…";
  const { error } = await db.from("content").update({ packages, updated_at: new Date().toISOString() }).eq("slug", row.slug);
  btn.disabled = false;
  if (error) { msg.className = "msg is-err"; msg.textContent = error.message; return; }
  row.packages = packages;
  msg.className = "msg is-ok"; msg.textContent = "Saved. The website and client dashboard show the new prices now.";
}

if (root) {
  root.innerHTML = `<form class="form pe" data-pe-form novalidate>
    <label class="f f--4"><span>Service</span><select name="slug" data-pe-slug>${SERVICES.map(([s, n]) => `<option value="${s}">${esc(n)}</option>`).join("")}</select></label>
    <div class="f--12" data-pe-body></div></form>`;
  sb().then(c => {
    db = c;
    if (!db) return;
    const sel = root.querySelector("[data-pe-slug]");
    sel.addEventListener("change", () => load(sel.value));
    root.querySelector("[data-pe-form]").addEventListener("submit", save);
    load(sel.value);
  });
}
