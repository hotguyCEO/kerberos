/* KERBEROS v3 — page behaviours (shared by the Next.js page and the standalone build) */
(function () {
  "use strict";
  var doc = document;
  doc.documentElement.classList.add("js");

  /* ---------- header border on scroll ---------- */
  var hd = doc.getElementById("site-header");
  function onScroll() {
    if (!hd) return;
    if (window.scrollY > 8) hd.classList.add("is-stuck");
    else hd.classList.remove("is-stuck");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile nav ---------- */
  var menuBtn = doc.getElementById("menu-btn");
  var mnav = doc.getElementById("mobile-nav");
  function setNav(open) {
    doc.body.classList.toggle("nav-open", open);
    if (menuBtn) menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (menuBtn) menuBtn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  }
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      setNav(!doc.body.classList.contains("nav-open"));
    });
  }
  if (mnav) {
    mnav.addEventListener("click", function (e) {
      var t = e.target;
      if (t && t.closest && t.closest("a")) setNav(false);
    });
  }

  /* ---------- reveal on scroll ---------- */
  var items = [].slice.call(doc.querySelectorAll(".rv"));
  if ("IntersectionObserver" in window && items.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  } else {
    items.forEach(function (el) {
      el.classList.add("in");
    });
  }

  /* ---------- modal helpers ---------- */
  var lastFocus = null;
  function openModal(id) {
    var m = doc.getElementById(id);
    if (!m) return;
    lastFocus = doc.activeElement;
    m.classList.add("is-open");
    m.setAttribute("aria-hidden", "false");
    doc.body.classList.add("modal-open");
    var c = m.querySelector(".close");
    if (c) c.focus();
  }
  function closeModal(m) {
    m.classList.remove("is-open");
    m.setAttribute("aria-hidden", "true");
    doc.body.classList.remove("modal-open");
    if (m.id === "video-modal") {
      var f = doc.getElementById("video-frame");
      if (f) f.src = "about:blank";
    }
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function closeAll() {
    [].slice.call(doc.querySelectorAll(".modal.is-open")).forEach(closeModal);
  }
  doc.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var closer = t.closest("[data-close]");
    if (closer) {
      e.preventDefault();
      var m = closer.closest(".modal");
      if (m) closeModal(m);
    }
  });
  doc.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAll();
  });

  /* ---------- film modal ---------- */
  var videoModal = doc.getElementById("video-modal");
  var frame = doc.getElementById("video-frame");
  var vTitle = doc.getElementById("video-title");
  var vMeta = doc.getElementById("video-meta");
  var vLink = doc.getElementById("video-link");

  [].slice.call(doc.querySelectorAll("[data-video]")).forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-video");
      if (!id || !videoModal) return;
      var ratio = btn.getAttribute("data-orient");
      videoModal.classList.toggle("vertical", ratio === "vertical");
      if (vTitle) vTitle.textContent = btn.getAttribute("data-title") || "";
      if (vMeta) vMeta.textContent = btn.getAttribute("data-meta") || "";
      if (vLink) vLink.href = "https://drive.google.com/file/d/" + id + "/view";
      if (frame) frame.src = "https://drive.google.com/file/d/" + id + "/preview";
      openModal("video-modal");
    });
  });

  /* ---------- creative gallery ---------- */
  var gModal = doc.getElementById("gallery-modal");
  var gImg = doc.getElementById("g-img");
  var gTitle = doc.getElementById("g-title");
  var gCount = doc.getElementById("g-count");
  var gThumbs = doc.getElementById("g-thumbs");
  var gItems = [].slice.call(doc.querySelectorAll("[data-gallery]"));
  var gIndex = 0;
  var gBuilt = false;

  function imgSrc(el) {
    var im = el.querySelector("img");
    return im ? im.getAttribute("src") || "" : "";
  }

  function gRender() {
    var it = gItems[gIndex];
    if (!it) return;
    var src = it.getAttribute("data-image") || imgSrc(it);
    var title = it.getAttribute("data-title") || "";
    if (gImg) {
      gImg.src = src;
      gImg.alt = title;
    }
    if (gTitle) gTitle.textContent = title;
    if (gCount) gCount.textContent = gIndex + 1 + " / " + gItems.length;
    if (gThumbs) {
      [].slice.call(gThumbs.children).forEach(function (t, i) {
        t.classList.toggle("is-on", i === gIndex);
      });
    }
  }

  function gBuildThumbs() {
    if (!gThumbs || gBuilt) return;
    gItems.forEach(function (it, i) {
      var b = doc.createElement("button");
      b.type = "button";
      b.className = "gthumb";
      b.setAttribute("aria-label", it.getAttribute("data-title") || "컷 " + (i + 1));
      var im = doc.createElement("img");
      im.src = it.getAttribute("data-image") || imgSrc(it);
      im.alt = "";
      b.appendChild(im);
      b.addEventListener("click", function () {
        gIndex = i;
        gRender();
      });
      gThumbs.appendChild(b);
    });
    gBuilt = true;
  }

  function gOpen(i) {
    if (!gModal || !gItems.length) return;
    gIndex = i || 0;
    gBuildThumbs();
    gRender();
    openModal("gallery-modal");
  }
  function gStep(d) {
    if (!gItems.length) return;
    gIndex = (gIndex + d + gItems.length) % gItems.length;
    gRender();
  }

  gItems.forEach(function (it, i) {
    it.addEventListener("click", function (e) {
      e.preventDefault();
      gOpen(i);
    });
  });
  [].slice.call(doc.querySelectorAll("[data-gallery-open]")).forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      gOpen(0);
    });
  });
  var gPrev = doc.getElementById("g-prev");
  var gNext = doc.getElementById("g-next");
  if (gPrev) gPrev.addEventListener("click", function () { gStep(-1); });
  if (gNext) gNext.addEventListener("click", function () { gStep(1); });
  doc.addEventListener("keydown", function (e) {
    if (!gModal || !gModal.classList.contains("is-open")) return;
    if (e.key === "ArrowLeft") gStep(-1);
    if (e.key === "ArrowRight") gStep(1);
  });

  /* ---------- policy ---------- */
  [].slice.call(doc.querySelectorAll('[data-policy="open"]')).forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.preventDefault();
      openModal("policy-modal");
    });
  });

  /* ---------- inquiry form → Google Form ---------- */
  var form = doc.getElementById("inquiry-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = doc.getElementById("form-msg");
      var action = form.getAttribute("action");
      if (!action) return;

      if (!form.checkValidity()) {
        if (msg) msg.textContent = "필수 항목을 확인해 주세요.";
        return;
      }
      var iframe = doc.getElementById("kerberos_hidden_frame");
      if (!iframe) {
        iframe = doc.createElement("iframe");
        iframe.name = "kerberos_hidden_frame";
        iframe.id = "kerberos_hidden_frame";
        iframe.style.display = "none";
        doc.body.appendChild(iframe);
      }
      var poster = doc.createElement("form");
      poster.action = action;
      poster.method = "post";
      poster.target = "kerberos_hidden_frame";
      poster.style.display = "none";
      [].slice.call(form.querySelectorAll("[name]")).forEach(function (input) {
        var h = doc.createElement("input");
        h.type = "hidden";
        h.name = input.name;
        h.value = input.value;
        poster.appendChild(h);
      });
      doc.body.appendChild(poster);
      poster.submit();
      setTimeout(function () {
        if (poster.parentNode) poster.parentNode.removeChild(poster);
      }, 800);

      form.classList.add("is-sent");
      if (msg) msg.textContent = "";
      var done = form.querySelector(".done");
      if (done) done.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  /* ---------- smooth anchor offset for sticky header ---------- */
  doc.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var href = a.getAttribute("href");
    if (!href || href === "#") return;
    var target = doc.querySelector(href);
    if (!target) return;
    e.preventDefault();
    var top = target.getBoundingClientRect().top + window.pageYOffset - 66;
    window.scrollTo({ top: top, behavior: "smooth" });
    if (history.replaceState) history.replaceState(null, "", href);
    setNav(false);
  });
})();
