/* Services view: featured gallery (hover/focus widens a card) + scrub preview cards (move across the image). */
(function () {
  // featured gallery: the hovered or focused card expands, otherwise the first one
  var gal = document.querySelector("[data-fg]");
  if (gal) {
    var items = Array.prototype.slice.call(gal.querySelectorAll("[data-fg-card]"));
    var focused = null;
    var set = function (i) { items.forEach(function (c, n) { c.dataset.expanded = n === i ? "true" : "false"; }); };
    items.forEach(function (c, i) {
      c.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") set(i); });
      c.addEventListener("focusin", function () { focused = i; set(i); });
      c.addEventListener("focusout", function () { focused = null; });
    });
    gal.addEventListener("pointerleave", function () { set(focused === null ? 0 : focused); });
    set(0);
  }

  // scrub cards: mouse position (or a sideways drag) picks the image; arrow keys step through
  Array.prototype.forEach.call(document.querySelectorAll("[data-scrub]"), function (card) {
    var media = card.querySelector(".sc__media");
    var imgs = Array.prototype.slice.call(media.querySelectorAll("img"));
    var bars = Array.prototype.slice.call(media.querySelectorAll(".sc__bars i"));
    var count = media.querySelector("[data-sc-n]");
    var cur = 0, start = null, dragged = false;
    var show = function (i) {
      i = Math.max(0, Math.min(imgs.length - 1, i));
      if (i === cur) return;
      cur = i;
      imgs.forEach(function (im, n) { im.classList.toggle("is-on", n === i); });
      bars.forEach(function (b, n) { b.classList.toggle("is-on", n === i); });
      count.textContent = String(i + 1).padStart(2, "0");
    };
    var fromX = function (x) {
      var r = media.getBoundingClientRect();
      show(Math.floor(Math.max(0, Math.min(0.9999, (x - r.left) / Math.max(1, r.width))) * imgs.length));
    };
    media.addEventListener("pointerdown", function (e) { start = { x: e.clientX, y: e.clientY }; dragged = false; });
    media.addEventListener("pointermove", function (e) {
      if (e.pointerType === "mouse") return fromX(e.clientX);
      if (start && Math.abs(e.clientX - start.x) > 12 && Math.abs(e.clientX - start.x) > Math.abs(e.clientY - start.y)) { dragged = true; fromX(e.clientX); }
    });
    media.addEventListener("pointerup", function () { start = null; });
    media.addEventListener("pointercancel", function () { start = null; });
    card.addEventListener("click", function (e) { if (dragged) { e.preventDefault(); dragged = false; } });
    card.addEventListener("mouseleave", function () { show(0); });
    card.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); show(cur + (e.key === "ArrowRight" ? 1 : -1)); }
    });
  });
})();
