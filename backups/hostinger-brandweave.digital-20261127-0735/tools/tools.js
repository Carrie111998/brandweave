/* Brandweave Tools: search, menu, phone carousel, auto-scrolling categories and "Recently used".
   Every link works without this file; it only adds behaviour. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const q = $("#q"), cards = $$(".tool"), empty = $("#empty");

  /* ---------- search: filters the tool cards on the page (home: the hidden full list shown as results) ---------- */
  function apply() {
    const term = (q.value || "").trim().toLowerCase();
    const words = term.split(/\s+/).filter(Boolean);        // every word must match: "pdf word" finds PDF to Word
    let shown = 0;
    for (const c of cards) {
      const ok = words.every(w => c.dataset.search.includes(w));
      c.hidden = !ok; if (ok) shown++;
    }
    $$(".group").forEach(g => { g.hidden = !g.querySelector(".tool:not([hidden])"); });
    document.body.classList.toggle("searching", !!term);
    if (empty) { empty.hidden = shown > 0; const eq = $("#empty-q"); if (eq) eq.textContent = `“${q.value.trim()}”`; }
  }
  if (q) {
    q.addEventListener("input", apply);
    addEventListener("keydown", e => {
      if (e.key === "/" && document.activeElement !== q && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); }
      if (e.key === "Escape") { if (document.activeElement === q && q.value) { q.value = ""; apply(); } closeMenu(); }
    });
  }

  /* ---------- sidebar drawer (phones and tablets) ---------- */
  const side = $("#side"), scrim = $(".scrim"), open = $("[data-menu-open]");
  function closeMenu() { side && side.classList.remove("is-open"); scrim && scrim.classList.remove("is-open"); open && open.setAttribute("aria-expanded", "false"); }
  open && open.addEventListener("click", () => { side.classList.add("is-open"); scrim.classList.add("is-open"); open.setAttribute("aria-expanded", "true"); const l = $(".side__link", side); l && l.focus(); });
  $$("[data-menu-close]").forEach(el => el.addEventListener("click", closeMenu));

  /* ---------- phone search sheet ---------- */
  const sOpen = $("[data-search-open]"), sClose = $("[data-search-close]");
  sOpen && sOpen.addEventListener("click", () => { document.body.classList.add("msearch"); q && q.focus(); scrollTo({ top: 0 }); });
  sClose && sClose.addEventListener("click", () => { document.body.classList.remove("msearch"); if (q) { q.value = ""; apply(); q.blur(); } });

  /* ---------- auto-advancing horizontal rows (featured carousel, categories) ---------- */
  function autoRow(track, { step, every, dots }) {
    if (!track) return;
    let hold = 0;
    const pos = () => Math.round(track.scrollLeft / Math.max(1, step()));
    const go = i => track.scrollTo({ left: i * step(), behavior: reduce ? "auto" : "smooth" });
    ["pointerdown", "touchstart", "wheel"].forEach(ev => track.addEventListener(ev, () => { hold = Date.now(); }, { passive: true }));
    if (dots && dots.length) {
      track.addEventListener("scroll", () => { const i = pos(); dots.forEach((d, k) => d.classList.toggle("is-on", k === i)); }, { passive: true });
      dots.forEach((d, k) => d.addEventListener("click", () => { hold = Date.now(); go(k); }));
    }
    if (reduce) return;
    setInterval(() => {
      if (document.hidden || Date.now() - hold < 8000 || !track.offsetParent || document.body.classList.contains("searching")) return;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      go(atEnd ? 0 : pos() + 1);
    }, every);
  }
  const mtrack = $("#mtrack");
  autoRow(mtrack, { step: () => mtrack.clientWidth, every: 5000, dots: $$("#mdots .mdot") });
  const ctrack = $("#mcats-track");
  autoRow(ctrack, { step: () => { const c = ctrack && ctrack.firstElementChild; return c ? c.getBoundingClientRect().width + 12 : 300; }, every: 3500 });

  /* ---------- "Recently used" (phone home): last tools opened, kept only in this browser ---------- */
  const KEY = "bw.tools.recent", recentBox = $("#recent"), recentList = $("#recent-list");
  const readRecent = () => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } };
  function renderRecent() {
    if (!recentBox || !recentList) return;
    const items = readRecent();
    recentList.textContent = "";
    for (const r of items) {
      const a = document.createElement("a"); a.className = "app"; a.href = r.h;
      const icon = document.createElement("span"); icon.className = "app__icon g-" + String(r.c).replace(/[^\w-]/g, "");
      icon.innerHTML = `<svg class="i" aria-hidden="true"><use href="#g-${String(r.g).replace(/[^\w-]/g, "")}"/></svg>`;
      const b = document.createElement("b"); b.textContent = r.n;
      a.append(icon, b); recentList.append(a);
    }
    recentBox.hidden = !items.length;
  }
  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-rn]"); if (!a) return;
    const item = { h: a.getAttribute("href"), n: a.dataset.rn, g: a.dataset.rg, c: a.dataset.rc };
    try { localStorage.setItem(KEY, JSON.stringify([item, ...readRecent().filter(r => r.h !== item.h)].slice(0, 12))); } catch (e2) {}
  });
  const clear = $("[data-recent-clear]");
  clear && clear.addEventListener("click", () => { try { localStorage.removeItem(KEY); } catch (e) {} renderRecent(); });
  renderRecent();
  addEventListener("pageshow", renderRecent);
})();
