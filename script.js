// Serminn Photography — arayüz etkileşimleri
(function () {
  "use strict";

  // Yıl
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobil menü
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("mainNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Kaydırma ile beliren öğeler
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }

  // Galeri lightbox
  var grid = document.getElementById("galleryGrid");
  var box = document.getElementById("lightbox");
  var boxImg = document.getElementById("lightboxImg");
  var btnClose = document.getElementById("lightboxClose");
  var btnPrev = document.getElementById("lightboxPrev");
  var btnNext = document.getElementById("lightboxNext");

  if (grid && box && boxImg) {
    var figures = Array.prototype.slice.call(grid.querySelectorAll("img"));
    var current = 0;

    function show(i) {
      current = (i + figures.length) % figures.length;
      var img = figures[current];
      boxImg.src = img.src;
      boxImg.alt = img.alt;
    }

    function open(i) {
      show(i);
      box.hidden = false;
      document.body.style.overflow = "hidden";
    }

    function close() {
      box.hidden = true;
      document.body.style.overflow = "";
    }

    figures.forEach(function (img, i) {
      img.parentElement.addEventListener("click", function () { open(i); });
    });

    if (btnClose) btnClose.addEventListener("click", close);
    if (btnPrev) btnPrev.addEventListener("click", function () { show(current - 1); });
    if (btnNext) btnNext.addEventListener("click", function () { show(current + 1); });

    box.addEventListener("click", function (e) {
      if (e.target === box) close();
    });

    document.addEventListener("keydown", function (e) {
      if (box.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
  }
})();
