/* Offers & promotions on the client dashboard: expanding image cards (click a card to open it). */
(function () {
  var root = document.querySelector("[data-xc]");
  if (!root) return;
  var cards = Array.prototype.slice.call(root.querySelectorAll("[data-xc-card]"));

  function open(i) {
    cards.forEach(function (c, n) {
      var on = n === i;
      c.dataset.active = on ? "true" : "false";
      var cta = c.querySelector(".xc__cta");
      if (cta) cta.tabIndex = on ? 0 : -1;
      c.querySelector("[data-xc-pick]").setAttribute("aria-expanded", on ? "true" : "false");
    });
  }

  cards.forEach(function (c, i) {
    var img = c.querySelector(".xc__cover");
    if (img && img.dataset.pos) img.style.objectPosition = img.dataset.pos;
    var pick = c.querySelector("[data-xc-pick]");
    pick.addEventListener("click", function () { open(i); });
    pick.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      var n = (i + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1) + cards.length) % cards.length;
      open(n);
      var cta = cards[n].querySelector(".xc__cta");
      (cta || cards[n].querySelector("[data-xc-pick]")).focus();
    });
  });
  open(Math.max(0, cards.findIndex(function (c) { return c.dataset.active === "true"; })));
})();
