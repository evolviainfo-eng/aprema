/* ============================================================
   Aprema – puslapio interaktyvumas (vanilla JS)
   ============================================================ */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobili navigacija ---------- */
  var navToggle = document.getElementById("nav-toggle");
  var siteNav = document.getElementById("site-nav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var open = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Uždaryti meniu" : "Atidaryti meniu");
    });

    // Uždaryti paspaudus nuorodą
    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        siteNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Atidaryti meniu");
      });
    });
  }

  /* ---------- Antraštės šešėlis slenkant ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 16);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- D.U.K. – sklandus aukščio animavimas ---------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var summary = item.querySelector("summary");
    var body = item.querySelector(".faq-body");
    if (!summary || !body) return;

    summary.addEventListener("click", function (e) {
      e.preventDefault();
      if (reduceMotion) { item.toggleAttribute("open"); return; }

      if (item.open) {
        body.style.height = body.scrollHeight + "px";
        requestAnimationFrame(function () {
          body.style.height = "0";
          body.addEventListener("transitionend", function handler() {
            item.removeAttribute("open");
            body.style.height = "";
            body.removeEventListener("transitionend", handler);
          });
        });
      } else {
        item.setAttribute("open", "");
        var h = body.scrollHeight;
        body.style.height = "0";
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            body.style.height = h + "px";
            body.addEventListener("transitionend", function handler() {
              body.style.height = "";
              body.removeEventListener("transitionend", handler);
            });
          });
        });
      }
    });
  });

  /* ---------- Atsiradimas slenkant + stagger ---------- */
  // Stagger gretimiems .reveal elementams grupėse
  document.querySelectorAll(".services-list, .steps, .gallery-grid, .quotes").forEach(function (group) {
    group.querySelectorAll(".reveal").forEach(function (el, i) {
      el.style.setProperty("--stagger", (i * 80) + "ms");
    });
  });

  var revealEls = document.querySelectorAll(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Statistikos skaitiklis ---------- */
  var counters = document.querySelectorAll("[data-count]");
  if (counters.length && !reduceMotion && "IntersectionObserver" in window) {
    var counterIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseInt(el.getAttribute("data-count"), 10);
        var duration = 1300, start = null;

        var tick = function (ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / duration, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.floor(eased * target);
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = target;
        };
        requestAnimationFrame(tick);
        counterIO.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { counterIO.observe(el); });
  }

  /* ---------- Einamieji metai poraštėje ---------- */
  var metai = document.getElementById("metai");
  if (metai) metai.textContent = new Date().getFullYear();
})();
