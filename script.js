// =====================================================================
// Liwa Concept — interactions.
// No framework, no GSAP, no WebGL. Everything degrades to a readable page.
// =====================================================================

(function () {
  "use strict";

  // The page is complete without script; .js only enables what needs it
  // (the collapsed nav, the one reveal).
  document.documentElement.classList.add("js");

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  // ----------- the year in the footer -----------
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // ----------- the sticky bar's hairline, on scroll -----------
  var header = document.getElementById("siteHeader");
  if (header) {
    var ticking = false;
    var mark = function () {
      header.classList.toggle("scrolled", window.scrollY > 24);
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(mark); }
    }, { passive: true });
    mark();
  }

  // ----------- the menu -----------
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");
  if (menuBtn && nav) {
    var setOpen = function (open) {
      nav.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    };
    menuBtn.addEventListener("click", function () {
      setOpen(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        menuBtn.focus();
      }
    });
  }

  // ----------- the mode switch -----------
  // Light is the site's official surface; dark is a choice this remembers.
  // The <head> applies the stored choice before the first paint, so a reader
  // who picked dark never sees the light page flash past.
  var themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    var root = document.documentElement;
    var paint = function () {
      var dark = root.getAttribute("data-theme") === "dark";
      themeBtn.setAttribute("aria-pressed", dark ? "true" : "false");
    };
    themeBtn.addEventListener("click", function () {
      var dark = root.getAttribute("data-theme") === "dark";
      if (dark) root.removeAttribute("data-theme");
      else root.setAttribute("data-theme", "dark");
      try { localStorage.setItem("liwa-theme", dark ? "light" : "dark"); } catch (e) {}
      paint();
    });
    paint();
  }

  // ----------- language -----------
  var langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.addEventListener("click", function () {
      var cur = document.documentElement.dataset.lang;
      if (typeof applyLanguage === "function") {
        applyLanguage(cur === "ar" ? "en" : "ar");
      }
    });
  }

  // ----------- the one reveal -----------
  // Content is visible by default (styles.css scopes the hidden state under
  // .js); under reduced motion nothing is hidden at all.
  function initReveal() {
    var targets = document.querySelectorAll(".enters");
    if (!targets.length) return;

    if (reduced.matches || !("IntersectionObserver" in window)) {
      for (var i = 0; i < targets.length; i++) targets[i].classList.add("in");
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.1 });

    for (var k = 0; k < targets.length; k++) io.observe(targets[k]);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initReveal);
  } else {
    initReveal();
  }

  // ----------- the contact form goes to WhatsApp -----------
  window.sendWhatsApp = function (e) {
    if (e) e.preventDefault();
    var form = document.getElementById("contactForm");
    if (!form) return false;
    var lang = document.documentElement.dataset.lang || "ar";

    var val = function (n) {
      var el = form.elements[n];
      return el ? (el.value || "").trim() : "";
    };
    var name = val("name");
    var phone = val("phone");
    var email = val("email");
    var msg = val("message");

    var typeSel = form.elements["type"];
    var type = typeSel && typeSel.selectedIndex >= 0
      ? typeSel.options[typeSel.selectedIndex].text.trim()
      : "";

    var text = lang === "ar"
      ? "أهلاً، أنا " + name + "\nالجوال: " + phone +
        (email ? "\nالبريد: " + email : "") +
        "\nنوع المشروع: " + type + "\n\nتفاصيل المشروع:\n" + msg
      : "Hello, I'm " + name + "\nPhone: " + phone +
        (email ? "\nEmail: " + email : "") +
        "\nProject type: " + type + "\n\nProject details:\n" + msg;

    window.open("https://wa.me/966544668836?text=" + encodeURIComponent(text), "_blank");

    var status = document.getElementById("formStatus");
    if (status) {
      status.textContent = lang === "ar"
        ? "فتحنا واتساب برسالتك جاهزة. أرسلها ليصلنا طلبك."
        : "WhatsApp opened with your message ready. Send it and we have your request.";
    }
    return false;
  };

  document.addEventListener("DOMContentLoaded", function () {
    var cf = document.getElementById("contactForm");
    if (cf) cf.addEventListener("submit", window.sendWhatsApp);
  });
})();
