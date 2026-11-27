/* Request a service as steps: 1 package -> one icon question per step -> details -> uploads -> review & submit.
   It only re-arranges the existing form (js/svc.js builds it, account.js validates and saves it), so the
   answers, checks and uploads are exactly the same as before. Choice questions keep their hidden <select>. */
import { serviceType } from "./svc.js?v=c20261127";
import { SLUG, packages, card } from "./price-list.js?v=3";
import { esc } from "./sb.js?v=a33f5ecefc";

const CAT_ICONS = { "Retail & e-commerce": "storefront", "Restaurants & cafés": "restaurant", "Healthcare & clinics": "local_hospital",
  "Real estate": "apartment", "Education & training": "school", "Technology & software": "memory", "Construction & contracting": "construction",
  "Professional services": "work", "Beauty & wellness": "spa", Automotive: "directions_car", "Logistics & trading": "local_shipping", Other: "more_horiz" };
const DETAIL_TYPES = ["text", "url", "textarea", "ownedDomain", "mailboxes"];
const box = document.querySelector("[data-svc-formbox]");

function build(form) {
  if (form.dataset.wz) return;
  const name = (form.querySelector(".svc-form__title h3")?.textContent || "").trim();
  const def = serviceType(name);
  const wraps = [...form.children].filter(c => c.classList.contains("f"));
  if (!def || wraps.length !== def.fields.length) return; // unexpected layout: keep the plain form
  form.dataset.wz = "1";
  const field = n => def.fields.findIndex(f => f.name === n);
  const actions = form.querySelector(".actions");
  const holder = document.createElement("div");
  holder.hidden = true; // original controls stay inside the form, so the normal submit still reads them
  const wz = document.createElement("div");
  wz.className = "wz";
  wz.innerHTML = '<div class="wz__head"><p class="wz__count" aria-live="polite"></p><div class="wz__bar" aria-hidden="true"><i></i></div></div><div class="wz__panes"></div>' +
    '<div class="wz__nav"><button type="button" class="wz__back" data-wz-back>← Back</button>' +
    '<p class="msg is-err wz__err" role="alert"></p><button type="button" class="wz__next" data-wz-next aria-label="Next"><span class="ms" aria-hidden="true">arrow_forward</span></button></div>';
  form.querySelector(".svc-form__title").after(wz);
  const panes = wz.querySelector(".wz__panes"), err = wz.querySelector(".wz__err");
  const steps = [];
  const pane = (title, html, check, onShow) => {
    const el = document.createElement("section");
    el.className = "wz__pane";
    el.hidden = true;
    el.innerHTML = `<h4 class="wz__q" tabindex="-1">${esc(title)}</h4>${html || ""}`;
    panes.append(el);
    steps.push({ title, el, check: check || (() => ""), onShow });
    return el;
  };
  const tiles = (opts, icons, value) => `<div class="wz-tiles" role="radiogroup">${opts.map((o, i) =>
    `<button type="button" class="wz-tile" role="radio" aria-checked="${o === value}" data-v="${esc(o)}"><span class="ms" aria-hidden="true">${esc(icons[i] || "check_circle")}</span><span>${esc(o)}</span></button>`).join("")}</div>`;
  const pick = (group, btn) => group.querySelectorAll("[role=radio]").forEach(b => b.setAttribute("aria-checked", b === btn));

  // 1) package (only services that have packages on the website)
  const pi = field("package");
  if (pi >= 0) {
    const input = wraps[pi].querySelector("input");
    holder.append(wraps[pi]);
    const el = pane("Choose a package", '<div class="wz-pkgs" role="radiogroup" aria-label="Packages"><p class="empty">Loading prices…</p></div>',
      () => (input.value ? "" : "Please choose a package, or “Not sure yet”."));
    const grid = el.querySelector(".wz-pkgs");
    packages(SLUG[name]).then(list => {
      grid.innerHTML = list.map((p, i) => `<div class="wz-pkg" role="radio" tabindex="0" aria-checked="false" data-v="${esc(`${p.name} — $${p.offer.toLocaleString("en-US")}/${p.term || "One-time"}`)}">${card(p, i)}</div>`).join("") +
        '<div class="wz-pkg wz-pkg--unsure" role="radio" tabindex="0" aria-checked="false" data-v="Not sure yet, please recommend one"><span class="ms" aria-hidden="true">help</span><h4>Not sure yet</h4><p>We’ll recommend the right package in your quote.</p></div>';
    });
    const choose = t => { input.value = t.dataset.v; pick(grid, t); go(1, true); };
    grid.addEventListener("click", e => { const t = e.target.closest(".wz-pkg"); if (t) choose(t); });
    grid.addEventListener("keydown", e => { const t = e.target.closest(".wz-pkg"); if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); choose(t); } });
  }

  // 2) one step per multiple-choice question
  def.fields.forEach((f, i) => {
    if (f.type !== "select") return;
    const sel = wraps[i].querySelector("select");
    holder.append(wraps[i]);
    const icons = f.icons || f.options.map(o => CAT_ICONS[o]);
    const el = pane(f.label, tiles(f.options, icons, sel.value) + (f.required ? "" : '<p class="hint">Optional</p>'),
      () => (f.required && !sel.value ? "Please choose one option." : ""));
    el.addEventListener("click", e => {
      const t = e.target.closest(".wz-tile");
      if (!t) return;
      sel.value = t.dataset.v;
      sel.dispatchEvent(new Event("change", { bubbles: true }));
      pick(el, t);
      setTimeout(() => go(1, true), 220);
    });
  });

  // 3) typed details, 4) uploads
  const detail = def.fields.map((f, i) => [f, wraps[i]]).filter(([f]) => DETAIL_TYPES.includes(f.type) && f.name !== "package");
  if (detail.length) {
    const el = pane("A few details");
    detail.forEach(([, w]) => el.append(w));
    el.classList.add("form");
    steps[steps.length - 1].check = () => {
      const miss = detail.filter(([f, w]) => f.required && (f.type === "mailboxes" ? ![...w.querySelectorAll('[name="mbx"]')].some(x => x.value.trim())
        : !(w.querySelector("input,select,textarea")?.value || "").trim()));
      return miss.length ? `Please fill in: ${miss.map(([f]) => f.label).join(", ")}.` : "";
    };
  }
  const uploads = def.fields.map((f, i) => [f, wraps[i]]).filter(([f]) => f.type === "files");
  if (uploads.length) {
    const el = pane(uploads.some(([f]) => f.required) ? "Upload files" : "Upload files (optional)", '<p class="hint wz__sub">Logo, photos, company profile or anything that helps us. You can skip this step.</p>');
    uploads.forEach(([, w]) => el.append(w));
    el.classList.add("form");
  }

  // 5) review & submit (the normal submit button and its messages live here)
  const review = pane("Review and send", '<dl class="wz-sum"></dl>', null, () => {
    review.querySelector(".wz-sum").innerHTML = def.fields.map((f, i) => {
      const w = wraps[i];
      let v = "";
      if (f.type === "files") v = [...(w.querySelector("input[type=file]")?.files || [])].map(x => x.name).join(", ");
      else if (f.type === "mailboxes") v = [...w.querySelectorAll('[name="mbx"]')].map(x => x.value.trim()).filter(Boolean).join(", ");
      else if (f.type === "ownedDomain") { const s = w.querySelector("select"); v = s && s.value === "__other" ? (w.querySelector('[name="domainOther"]')?.value || "") : s?.value || ""; }
      else v = (w.querySelector("input,select,textarea")?.value || "").trim();
      return v ? `<div><dt>${esc(f.label)}</dt><dd>${esc(v)}</dd></div>` : "";
    }).join("") || '<p class="empty">Nothing filled in yet.</p>';
  });
  review.append(actions);
  form.append(holder);

  let at = 0;
  const back = wz.querySelector("[data-wz-back]"), next = wz.querySelector("[data-wz-next]");
  function show(i, focus) {
    at = i;
    const dir = i < at ? "wz-back" : "wz-fwd";
    steps.forEach((s, n) => { s.el.hidden = n !== i; s.el.classList.remove("wz-fwd", "wz-back"); });
    void steps[i].el.offsetWidth;
    steps[i].el.classList.add(dir);
    const last = i === steps.length - 1;
    wz.querySelector(".wz__count").textContent = `Step ${i + 1} of ${steps.length} · ${steps[i].title}`;
    wz.querySelector(".wz__bar i").style.width = `${((i + 1) / steps.length) * 100}%`;
    back.style.visibility = i ? "visible" : "hidden";
    next.hidden = last;
    err.textContent = "";
    if (steps[i].onShow) steps[i].onShow();
    if (focus) steps[i].el.querySelector(".wz__q").focus({ preventScroll: true });
  }
  function go(d, auto) {
    if (d > 0) { const m = steps[at].check(); if (m) { if (!auto) err.textContent = m; return; } }
    const to = Math.max(0, Math.min(steps.length - 1, at + d));
    if (to !== at) { show(to, true); wz.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
  }
  back.onclick = () => go(-1);
  next.onclick = () => go(1);
  // Enter moves on from typed answers (not from text areas or buttons)
  panes.addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.shiftKey && e.target.matches("input:not([type=file]),select") && at < steps.length - 1) { e.preventDefault(); go(1); }
  });
  at = 0;
  show(0, false);
  openPopup(form, def.name);
}

// The whole request runs in a popup (SmoothTalk form layout). Closing it returns to the service picker.
let home = null, overlay = null;
function openPopup(form, name) {
  if (overlay) return;
  overlay = document.createElement("div");
  overlay.className = "stf-overlay";
  overlay.innerHTML = '<div class="stf" role="dialog" aria-modal="true" aria-label="Request ' + esc(name) + '"><button type="button" class="stf__x" data-stf-close aria-label="Close"><span class="ms" aria-hidden="true">close</span></button></div>';
  home = document.createComment("svc-formbox");
  box.before(home);
  overlay.firstChild.append(box);
  document.body.append(overlay);
  document.body.classList.add("stf-open");
  overlay.addEventListener("click", e => { if (e.target === overlay || e.target.closest("[data-stf-close]")) closePopup(true); });
  (form.querySelector(".wz__pane:not([hidden]) .wz__q") || form).focus({ preventScroll: true });
}
function closePopup(toPicker) {
  if (!overlay) return;
  home.replaceWith(box);
  overlay.remove();
  overlay = home = null;
  document.body.classList.remove("stf-open");
  if (toPicker) box.querySelector("[data-svc-back]")?.click();
}
document.addEventListener("keydown", e => { if (e.key === "Escape" && overlay && !document.querySelector("[data-share-modal]")) closePopup(true); });
window.addEventListener("hashchange", () => { if (!location.hash.startsWith("#request")) closePopup(false); });

if (box) new MutationObserver(() => { const f = box.querySelector("form[data-svc-form]"); if (f) build(f); }).observe(box, { childList: true });
