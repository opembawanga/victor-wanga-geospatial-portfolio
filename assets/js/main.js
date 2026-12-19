(function () {
  "use strict";

  // Mobile navigation toggle
  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      siteNav.classList.toggle("is-open", !expanded);
    });
  }

  // Map gallery category filter
  var filterButtons = document.querySelectorAll(".filter-btn");
  var plateCards = document.querySelectorAll(".plate-card[data-category]");
  if (filterButtons.length && plateCards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-filter");
        filterButtons.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        plateCards.forEach(function (card) {
          var cats = (card.getAttribute("data-category") || "").split(/\s+/);
          var match = target === "all" || cats.indexOf(target) !== -1;
          card.hidden = !match;
        });
      });
    });
  }

  // Accessible map lightbox dialog
  var lightbox = document.getElementById("mapLightbox");
  var lbImg = document.getElementById("lightboxImg");
  var lbTitle = document.getElementById("lightboxTitle");
  var lbCaption = document.getElementById("lightboxCaption");
  var lbRaw = document.getElementById("lightboxRaw");
  var lbClose = document.getElementById("lightboxClose");
  var lastFocused = null;

  function openLightbox(trigger) {
    if (!lightbox || !lbImg) return;
    lastFocused = trigger;
    lbImg.src = trigger.getAttribute("data-full-src") || "";
    lbImg.alt = trigger.getAttribute("data-title") || "Map preview";
    if (lbTitle) lbTitle.textContent = trigger.getAttribute("data-title") || "Map Preview";
    if (lbCaption) lbCaption.textContent = trigger.getAttribute("data-caption") || "";
    if (lbRaw) {
      lbRaw.href = trigger.getAttribute("data-download-src") || lbImg.src;
    }
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
    if (lbImg) lbImg.src = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  document.addEventListener("click", function (ev) {
    var trigger = ev.target.closest("[data-lightbox-trigger]");
    if (trigger) {
      ev.preventDefault();
      openLightbox(trigger);
      return;
    }
    if (lightbox && ev.target === lightbox) {
      closeLightbox();
    }
  });

  if (lbClose) {
    lbClose.addEventListener("click", closeLightbox);
  }

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") {
      closeLightbox();
    }
  });
})();
