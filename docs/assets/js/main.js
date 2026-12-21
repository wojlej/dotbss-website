/* dotbss.dev — progressive enhancement: mobile menu, language switch, background code. */
(function () {
  "use strict";

  var lang = document.documentElement.lang === "en" ? "en" : "pl";

  var T = {
    pl: { menuOpen: "Otwórz menu", menuClose: "Zamknij menu" },
    en: { menuOpen: "Open menu", menuClose: "Close menu" }
  }[lang];

  /* ---- Mobile menu ------------------------------------------------------ */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");

  function setMenu(open) {
    if (!header || !toggle) return;
    header.classList.toggle("menu-open", open);
    document.body.classList.toggle("no-scroll", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? T.menuClose : T.menuOpen);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(!header.classList.contains("menu-open"));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("menu-open")) {
        setMenu(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 900px)").addEventListener("change", function (mq) {
      if (mq.matches) setMenu(false);
    });
  }

  /* ---- Language switch keeps the current section ------------------------ */
  document.querySelectorAll("[data-lang-switch]").forEach(function (a) {
    a.addEventListener("click", function () {
      if (location.hash && a.getAttribute("href").indexOf("#") === -1) {
        a.setAttribute("href", a.getAttribute("href") + location.hash);
      }
    });
  });

  /* ---- Background linker script: scroll it through the whole page ---- */
  var bgPre = document.querySelector(".bg-code pre");
  if (bgPre) {
    var bgTicking = false;
    var hero = document.querySelector(".hero");
    var bgWide = window.matchMedia("(min-width: 900px)");
    var bgCalm = window.matchMedia("(prefers-reduced-motion: reduce)");
    var bgUpdate = function () {
      bgTicking = false;
      /* Mobile keeps the code as a static strip in the hero; reduced motion keeps it still. */
      if (!bgWide.matches || bgCalm.matches) {
        bgPre.style.transform = "";
        bgPre.parentNode.style.opacity = "";
        return;
      }
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var range = bgPre.offsetHeight - bgPre.parentNode.clientHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bgPre.style.transform = "translate3d(0," + (-p * Math.max(0, range)).toFixed(1) + "px,0)";
      /* Full strength behind the hero, dimmed behind the rest of the content. */
      var heroH = hero ? hero.offsetHeight : window.innerHeight;
      var fade = 1 - 0.6 * Math.min(1, window.scrollY / Math.max(1, heroH * 0.8));
      bgPre.parentNode.style.opacity = fade.toFixed(3);
    };
    var bgRequest = function () {
      if (!bgTicking) { bgTicking = true; window.requestAnimationFrame(bgUpdate); }
    };
    window.addEventListener("scroll", bgRequest, { passive: true });
    window.addEventListener("resize", bgRequest);
    bgUpdate();
  }
})();
