/* File tiles (Framer "Component 01" layout), shared by the dashboard and the shared-download page.
   window.bwTile(file, index, {download, share}) returns the card HTML. */
(function () {
  var ACCENTS = ["#C9C2FF", "#BFD4FF", "#DFFF8F", "#FFC8A9"];
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var ARROW = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12H19M13 6L19 12L13 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  // f: {title, category, note, kind, size, detail, img, href, att, share}
  //   href: direct download/open link; att: "bucket|path" handled by the dashboard's [data-att] click handler;
  //   share: object passed (as JSON) to the Share link / View password buttons, or null to hide them.
  window.bwTile = function (f, i) {
    var n = String((i || 0) + 1).padStart(2, "0");
    var cta = f.att
      ? '<button type="button" class="st__cta" data-att="' + esc(f.att) + '"><span>Download</span><span class="st__arrow">' + ARROW + "</span></button>"
      : f.href
        ? '<a class="st__cta" href="' + esc(f.href) + '"' + (f.download ? ' download="' + esc(f.download) + '"' : ' target="_blank" rel="noopener noreferrer"') + "><span>Download</span><span class=\"st__arrow\">" + ARROW + "</span></a>"
        : "";
    var share = f.share ? esc(JSON.stringify(f.share)) : "";
    var more = f.share
      ? '<div class="st__more"><button type="button" class="st__btn" data-file-share="' + share + '"><span class="ms" aria-hidden="true">link</span>Share link</button>' +
        '<button type="button" class="st__btn" data-file-pwd="' + share + '"><span class="ms" aria-hidden="true">key</span>View password</button></div>'
      : "";
    return '<article class="st" style="--st-accent:' + ACCENTS[(i || 0) % ACCENTS.length] + '">' +
      '<div class="st__media">' + (f.img ? '<img class="st__img" src="' + esc(f.img) + '" alt="" loading="lazy" decoding="async" draggable="false">' : "") +
      '<span class="st__num" aria-hidden="true">' + n + "</span>" + (f.kind ? '<span class="st__type">' + esc(f.kind) + (f.size ? " · " + esc(f.size) : "") + "</span>" : "") + "</div>" +
      '<div class="st__body">' +
      '<h3 class="st__title">' + esc(f.title) + "</h3>" +
      (f.note ? '<p class="st__desc">' + esc(f.note) + "</p>" : "") +
      '<div class="st__foot">' + (f.detail ? '<p class="st__detail">' + esc(f.detail) + "</p>" : "") + cta + more + "</div></div></article>";
  };
})();
