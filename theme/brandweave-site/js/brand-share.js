/* Per-file sharing. Each file gets its own 6-character password that resets every 24 hours.
   The share link (download.html#...) carries the file details encrypted with that password (AES-GCM), so the link
   alone opens nothing and the password never travels in the link. Stored files get a 24-hour signed URL. */
import { sb } from "./sb.js?v=a33f5ecefc";
import { signedUrl } from "./svc.js?v=c20261127";

const DAY = 24 * 60 * 60 * 1000;
const KEY = "bw_share_";
const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const abs = u => new URL(u, location.href).href;

const SAMPLES = [
  { id: "sample-logo", title: "Logo set", category: "Brand kits & logos", note: "Primary logo, wordmark and icon in vector and raster.", kind: "WEBP", img: "../assets/images/work-grotesks.webp" },
  { id: "sample-guidelines", title: "Brand guidelines", category: "Brand kits & logos", note: "Colours, typography and usage rules in one place.", kind: "WEBP", img: "../assets/images/journal-visual-language.webp" },
  { id: "sample-social", title: "Social media templates", category: "Social & graphic design", note: "Post and story layouts for Instagram, LinkedIn and X.", kind: "WEBP", img: "../assets/images/svc-social.webp" },
  { id: "sample-signature", title: "Email signatures", category: "Website assets", note: "Ready-to-use signature layouts for the whole team.", kind: "WEBP", img: "../assets/images/res-email-signature-generator.webp" },
  { id: "sample-palette", title: "Colour palette & fonts", category: "Brand kits & logos", note: "Brand colours and type pairings for print and web.", kind: "WEBP", img: "../assets/images/res-colour-palette.webp" }
];

function renderSamples() {
  const box = document.querySelector("[data-brand-items]");
  if (!box || !window.bwTile) return;
  box.innerHTML = SAMPLES.map((f, i) => window.bwTile({
    ...f, href: f.img, download: f.id + ".webp",
    share: { id: f.id, t: f.title, c: f.category, n: f.note, k: f.kind, img: abs(f.img), u: abs(f.img) }
  }, i)).join("");
  document.querySelector("[data-brand-lib]").hidden = false;
}

function makePassword() {
  const b = crypto.getRandomValues(new Uint8Array(6));
  return Array.from(b, x => ALPHA[x % ALPHA.length]).join("");
}

const b64url = bytes => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

async function encrypt(obj, password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: 150000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(JSON.stringify(obj))));
  const out = new Uint8Array(salt.length + iv.length + ct.length);
  out.set(salt); out.set(iv, 16); out.set(ct, 28);
  return b64url(out);
}

async function getShare(file) {
  const k = KEY + file.id;
  try {
    const saved = JSON.parse(localStorage.getItem(k) || "null");
    if (saved && Date.now() - saved.createdAt < DAY) return saved;
  } catch {}
  const createdAt = Date.now();
  let url = file.u;
  if (!url && file.p) url = await signedUrl(await sb(), "deliverables", file.p, DAY / 1000);
  const password = makePassword();
  const { id, p, ...rest } = file;
  const data = await encrypt({ ...rest, u: url, e: createdAt + DAY }, password);
  const share = { password, createdAt, link: new URL("../download.html", location.href).href + "#" + data };
  try { localStorage.setItem(k, JSON.stringify(share)); } catch {}
  return share;
}

function hoursLeft(createdAt) {
  const h = Math.max(0, Math.ceil((DAY - (Date.now() - createdAt)) / 3600000));
  return `${h} hour${h === 1 ? "" : "s"}`;
}

function toast(msg) {
  const t = document.querySelector("[data-toast]");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("is-on");
  setTimeout(() => t.classList.remove("is-on"), 2200);
}

async function copy(text, msg) {
  try { await navigator.clipboard.writeText(text); toast(msg); } catch { toast("Copy failed. Select the text and copy it."); }
}

function openModal(file, share, mode, opener) {
  document.querySelector("[data-share-modal]")?.remove();
  const m = document.createElement("div");
  m.className = "modal-overlay";
  m.setAttribute("data-share-modal", "");
  const body = mode === "pwd"
    ? `<p class="hint">Give this password to the person you send the link to.</p>
       <p class="pwd-big" aria-label="Password">${esc(share.password)}</p>
       <p class="pwd-reset"><span class="ms" aria-hidden="true">autorenew</span>The password resets automatically every 24 hours (next reset in ${hoursLeft(share.createdAt)}). The old link then stops working.</p>
       <div class="actions"><button type="button" class="btn btn--primary" data-copy-pwd><span class="ms" aria-hidden="true">content_copy</span>Copy password</button><button type="button" class="btn btn--ghost" data-go="link"><span class="ms" aria-hidden="true">link</span>Share link</button></div>`
    : `<p class="hint">Send the link and this password to the person who needs the file. The password is not in the link.</p>
       <p class="pwd-big" aria-label="Password">${esc(share.password)}</p>
       <p class="pwd-reset"><span class="ms" aria-hidden="true">autorenew</span>The password resets automatically every 24 hours (next reset in ${hoursLeft(share.createdAt)}). The old link then stops working.</p>
       <label class="f"><span>Share link</span><div class="input-copy"><input type="url" readonly value="${esc(share.link)}"><button type="button" class="btn btn--ghost btn--sm" data-copy-link aria-label="Copy link"><span class="ms" aria-hidden="true">content_copy</span></button></div></label>
       <div class="actions"><button type="button" class="btn btn--primary" data-copy-link><span class="ms" aria-hidden="true">content_copy</span>Copy link</button><button type="button" class="btn btn--ghost" data-copy-pwd><span class="ms" aria-hidden="true">key</span>Copy password</button></div>`;
  m.innerHTML = `<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="share-h">
    <div class="modal-head"><h3 id="share-h">${mode === "pwd" ? "Password" : "Share link"}: ${esc(file.t)}</h3>
    <button type="button" class="btn btn--ghost btn--icon" data-close aria-label="Close"><span class="ms" aria-hidden="true">close</span></button></div>
    <div class="modal-body">${body}</div></div>`;
  document.body.append(m);
  const close = () => { m.remove(); document.removeEventListener("keydown", onKey); opener?.focus(); };
  const onKey = e => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onKey);
  m.addEventListener("click", e => {
    if (e.target === m || e.target.closest("[data-close]")) return close();
    if (e.target.closest("[data-copy-link]")) return copy(share.link, "Link copied");
    if (e.target.closest("[data-copy-pwd]")) return copy(share.password, "Password copied");
    const go = e.target.closest("[data-go]");
    if (go) { document.removeEventListener("keydown", onKey); openModal(file, share, go.dataset.go, opener); }
  });
  m.querySelector(".modal-body .btn--primary").focus();
}

document.addEventListener("click", async e => {
  const btn = e.target.closest("[data-file-share],[data-file-pwd]");
  if (!btn) return;
  const file = JSON.parse(btn.dataset.fileShare || btn.dataset.filePwd);
  btn.disabled = true;
  try {
    openModal(file, await getShare(file), btn.dataset.filePwd ? "pwd" : "link", btn);
  } catch (err) {
    toast("Couldn't create the share link. Please try again.");
    console.error(err);
  } finally {
    btn.disabled = false;
  }
});

renderSamples();
