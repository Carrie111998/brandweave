/* Package prices for the request wizard: the same prices as the website.
   Same rules as js/cms.js on the service pages: start from the page's packages, then apply the live
   Supabase `content` row (name, for, offerPrice, regularPrice, features). Edit the row once -> both update. */
import { sb, esc } from "./sb.js?v=a33f5ecefc";

// request-form service name -> service page slug (services without packages get a quote only)
export const SLUG = { "Website Development": "development", Branding: "branding", SEO: "seo-geo", GEO: "seo-geo",
  "Social Media": "social-media", "Startup Kit": "startup-kit" };
const cache = {};
const num = v => Number(String(v ?? "").replace(/[^\d.]/g, "")) || 0;
const usd = n => "$" + n.toLocaleString("en-US");

export async function packages(slug) {
  if (cache[slug]) return cache[slug];
  // 1) the website page as published
  const html = await fetch(`../services/${slug}.html`).then(r => (r.ok ? r.text() : "")).catch(() => "");
  const doc = new DOMParser().parseFromString(html, "text/html");
  const list = [...doc.querySelectorAll(`[data-cms-pkg^="${slug}-"]`)].map(c => {
    const t = s => (c.querySelector(s)?.textContent || "").trim();
    const reg = num(c.querySelector(".pk-offer s")?.textContent);
    return { name: t(".pk-name"), for: t(".pk-for"), offer: num(t(".pk-num")), regular: reg, term: t(".pk-term").replace(/^\//, ""),
      features: [...c.querySelectorAll(".pk-list li")].map(li => ({ free: li.classList.contains("is-free"),
        text: (li.lastElementChild?.lastChild?.textContent || li.textContent).trim() })) };
  });
  // 2) the live CMS row on top, exactly like the website does
  try {
    const db = await sb();
    const { data } = db ? await db.from("content").select("packages").eq("slug", slug).maybeSingle() : { data: null };
    (Array.isArray(data?.packages) ? data.packages : []).forEach((p, i) => {
      if (!p || !list[i]) return;
      const o = list[i];
      if (p.name) o.name = p.name;
      if (p.for) o.for = p.for;
      if (num(p.offerPrice)) o.offer = num(p.offerPrice);
      if (num(p.offerPrice) && num(p.regularPrice)) o.regular = num(p.regularPrice);
      if (Array.isArray(p.features) && p.features.filter(Boolean).length)
        o.features = p.features.filter(Boolean).map(f => { f = String(f); const free = /^free\s+/i.test(f); const x = f.replace(/^free\s+/i, "");
          return { free, text: free ? x[0].toUpperCase() + x.slice(1) : f }; });
    });
  } catch (e) { /* offline or no row: the published page prices still show */ }
  return (cache[slug] = list);
}

const PK = ["light", "dark", "blue"];
const CHECK = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
// same markup and look as the package cards on the service pages (css: .pk in portal.css)
export function card(p, i = 0) {
  const save = p.regular > p.offer ? p.regular - p.offer : 0;
  return `<article class="pk pk--${PK[i % 3]}"><div class="pk-head"><h4 class="pk-name">${esc(p.name)}</h4></div>${p.for ? `<p class="pk-for">${esc(p.for)}</p>` : ""}
    <p class="pk-price"><span class="pk-cur">$</span><span class="pk-num">${p.offer.toLocaleString("en-US")}</span><span class="pk-term">/${esc(p.term || "One-time")}</span></p>
    ${p.regular ? `<p class="pk-offer"><s>${usd(p.regular)}</s>${save ? ` · Save ${usd(save)}` : ""} · First 5 customers</p>` : ""}
    <span class="pk-btn" aria-hidden="true">Choose package <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span>
    <p class="pk-feat-h">Features</p>
    <ul class="pk-list">${p.features.map(f => `<li${f.free ? ' class="is-free"' : ""}><span class="pk-check">${CHECK}</span><span>${f.free ? '<span class="pk-free">Free</span>' : ""}${esc(f.text)}</span></li>`).join("")}</ul></article>`;
}

// shown inside the request wizard (js/request-wizard.js), which imports these
