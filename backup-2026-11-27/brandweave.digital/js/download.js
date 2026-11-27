/* Shared-file page: the link's #fragment is the file details encrypted with the password (see brand-share.js).
   Decrypting with the typed password is the password check, so nothing is checked against a value in the page. */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var form = $("[data-auth-form]"), input = form.elements.password, msg = $("[data-auth-msg]"), btn = form.querySelector("button");
  var data = location.hash.slice(1);

  if (!data) {
    $("[data-gate-sub]").textContent = "This link is incomplete. Ask the person who shared it for a new link.";
    form.hidden = true;
    return;
  }

  function bytes(b64) {
    var s = atob(b64.replace(/-/g, "+").replace(/_/g, "/"));
    return Uint8Array.from(s, function (c) { return c.charCodeAt(0); });
  }

  async function decrypt(password) {
    var raw = bytes(data), salt = raw.slice(0, 16), iv = raw.slice(16, 28), ct = raw.slice(28);
    var base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
    var key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: salt, iterations: 150000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: iv }, key, ct)));
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    var pwd = input.value.trim().toUpperCase();
    if (pwd.length < 6) { msg.textContent = "Enter the 6-character password."; input.focus(); return; }
    btn.disabled = true;
    msg.textContent = "Checking…";
    var f;
    try { f = await decrypt(pwd); } catch (err) { f = null; }
    btn.disabled = false;
    if (!f) { msg.textContent = "Incorrect password."; input.select(); return; }
    if (f.e && Date.now() > f.e) { msg.textContent = "This link has expired. Ask for a new link and password."; return; }
    msg.textContent = "";
    var left = Math.max(1, Math.ceil((f.e - Date.now()) / 3600000));
    $("[data-files] p").textContent = "This link works for " + left + " more hour" + (left === 1 ? "" : "s") + ".";
    $("[data-file-list]").innerHTML = window.bwTile({ title: f.t, category: f.c, note: f.n, kind: f.k, img: f.img, href: f.u, detail: "Shared by Brandweave" }, 0);
    $("[data-gate]").hidden = true;
    $("[data-files]").hidden = false;
    $("[data-files] h1").tabIndex = -1;
    $("[data-files] h1").focus();
  });
})();
