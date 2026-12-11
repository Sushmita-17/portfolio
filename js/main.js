/* Scroll reveal, sticky nav, progress bar, year. Small and dependency free. */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --- reveal on scroll --- */
  var items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

    items.forEach(function (el) { io.observe(el); });

    /* Fail-safe: never leave content hidden if the observer misses it. */
    window.setTimeout(function () {
      items.forEach(function (el) { el.classList.add("is-in"); });
    }, 4000);
  }

  /* --- nav state + progress bar --- */
  var nav = document.getElementById("nav");
  var bar = document.getElementById("progressBar");
  var ticking = false;

  function onScroll() {
    var top = window.scrollY || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle("is-stuck", top > 12);

    if (bar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(1, top / max) : 0;
      bar.style.width = (pct * 100).toFixed(2) + "%";
    }
    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  /* --- year --- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

})();
