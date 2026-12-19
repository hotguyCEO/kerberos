/* KERBEROS v3 — page behaviours (shared by the Next.js page and the standalone build) */
(function () {
  "use strict";
  var doc = document;
  doc.documentElement.classList.add("js");

  /* ---------- header: transparent over the hero film, white after it ---------- */
  var hd = doc.getElementById("site-header");
  var heroEl = doc.getElementById("top");
  var floatingCta = doc.getElementById("floating-cta");
  var contactEl = doc.getElementById("contact");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion && heroEl) {
    var heroVideo = heroEl.querySelector("video");
    if (heroVideo) {
      heroVideo.removeAttribute("autoplay");
      try { heroVideo.pause(); } catch (e) {}
    }
  }
  function onScroll() {
    if (!hd) return;
    var y = window.scrollY;
    hd.classList.toggle("is-stuck", y > 8);
    var over = false;
    if (heroEl && heroEl.classList.contains("hero")) {
      over = heroEl.getBoundingClientRect().bottom > hd.offsetHeight + 1;
    }
    hd.classList.toggle("over-hero", over);
    if (floatingCta) {
      var pastHero = heroEl ? heroEl.getBoundingClientRect().bottom < window.innerHeight * 0.72 : y > 600;
      var nearContact = contactEl ? contactEl.getBoundingClientRect().top < window.innerHeight * 0.82 : false;
      floatingCta.classList.toggle("is-visible", pastHero && !nearContact);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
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

  /* ---------- reveal on scroll (fade-up, staggered, once) ----------
     Elements without .rv in markup are tagged here so section titles,
     cards, images and list rows share one motion language. Without JS
     (or with reduced motion) everything stays visible: the hidden
     state only exists under the .js class added above. */
  var revealGroups = [
    ".pf-hist-list li",
    ".pgrid2 .tile",
    ".pf-hist-head",
    ".partners-head",
    ".spec",
    ".c-info > div",
    ".ft .wrap > *"
  ];
  revealGroups.forEach(function (sel) {
    [].slice.call(doc.querySelectorAll(sel)).forEach(function (el, i) {
      if (el.classList.contains("rv")) return;
      el.classList.add("rv");
      el.style.setProperty("--rv-delay", Math.min(i, 7) * 0.07 + "s");
    });
  });
  var items = [].slice.call(doc.querySelectorAll(".rv"));
  if (!reduceMotion && "IntersectionObserver" in window && items.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
    );
    items.forEach(function (el) {
      io.observe(el);
    });
    /* Safety net: never leave content hidden if observation stalls. */
    window.setTimeout(function () {
      items.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("in");
      });
    }, 2600);
  } else {
    items.forEach(function (el) {
      el.classList.add("in");
    });
  }

  /* ---------- hero parallax (desktop only, very subtle) ---------- */
  if (!reduceMotion && heroEl && window.matchMedia) {
    var mqDesktop = window.matchMedia("(min-width: 1025px)");
    var ticking = false;
    var applyParallax = function () {
      ticking = false;
      if (!mqDesktop.matches) {
        heroEl.style.removeProperty("--hero-shift");
        return;
      }
      var y = Math.min(window.scrollY, heroEl.offsetHeight);
      heroEl.style.setProperty("--hero-shift", (y * 0.055).toFixed(1) + "px");
    };
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(applyParallax);
        }
      },
      { passive: true }
    );
    applyParallax();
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
      var nv = doc.getElementById("video-native");
      if (nv) {
        try { nv.pause(); } catch (e) {}
        nv.removeAttribute("src");
        try { nv.load(); } catch (e) {}
      }
      m.classList.remove("is-native");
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
  var nativePlayer = doc.getElementById("video-native");
  var vTitle = doc.getElementById("video-title");
  var vMeta = doc.getElementById("video-meta");
  var vLink = doc.getElementById("video-link");
  var vBar = doc.getElementById("video-bar");
  var vInfo = doc.getElementById("video-info");
  var vRole = doc.getElementById("video-role");
  var vPoint = doc.getElementById("video-point");
  var vClient = doc.getElementById("video-client");
  var vClientRow = doc.getElementById("video-client-row");

  function showInfo(role, point, client) {
    if (!vInfo) return;
    if (vClientRow) {
      if (client) {
        if (vClient) vClient.textContent = client;
        vClientRow.hidden = false;
      } else {
        vClientRow.hidden = true;
      }
    }
    if (!role && !point) { vInfo.hidden = true; return; }
    if (vRole) vRole.textContent = role || "";
    if (vPoint) vPoint.textContent = point || "";
    vInfo.hidden = false;
  }

  [].slice.call(doc.querySelectorAll("[data-video], [data-src]")).forEach(function (btn) {
    btn.addEventListener("click", function () {
      var self = btn.getAttribute("data-src");
      if (!videoModal) return;
      var ratio = btn.getAttribute("data-orient");
      videoModal.classList.toggle("vertical", ratio === "vertical");
      videoModal.classList.toggle("square", ratio === "square");
      videoModal.classList.toggle("wide", ratio === "wide");
      if (vTitle) vTitle.textContent = btn.getAttribute("data-title") || "";
      if (vMeta) vMeta.textContent = btn.getAttribute("data-meta") || "";
      if (vBar) {
        vBar.textContent =
          btn.getAttribute("data-bar") || (self ? "실사 디렉팅 아카이브" : "브랜드 필름");
      }

      if (self) {
        /* 자체 호스팅 영상 (실사 디렉팅 아카이브) */
        videoModal.classList.add("is-native");
        if (frame) frame.src = "about:blank";
        if (nativePlayer) {
          nativePlayer.src = self;
          var pr = nativePlayer.play();
          if (pr && pr.catch) pr.catch(function () {});
        }
        if (vLink) vLink.hidden = true;
        showInfo(btn.getAttribute("data-role"), btn.getAttribute("data-point"), btn.getAttribute("data-client"));
      } else {
        var id = btn.getAttribute("data-video");
        if (!id) return;
        videoModal.classList.remove("is-native");
        if (nativePlayer) {
          try { nativePlayer.pause(); } catch (e) {}
          nativePlayer.removeAttribute("src");
        }
        if (vLink) {
          vLink.hidden = false;
          vLink.href = "https://drive.google.com/file/d/" + id + "/view";
        }
        if (frame) frame.src = "https://drive.google.com/file/d/" + id + "/preview";
        showInfo(null, null, null);
      }
      openModal("video-modal");
    });
  });

  /* ---------- 02 섹션 탭 (AI brand film ⇄ LIVE-ACTION · K-BEAUTY) ---------- */
  var showcase = doc.getElementById("film");
  if (showcase) {
    var tabBtns = [].slice.call(showcase.querySelectorAll("[data-tab-btn]"));
    var panels = [].slice.call(showcase.querySelectorAll("[data-panel]"));
    function setTab(name) {
      showcase.setAttribute("data-tab", name);
      tabBtns.forEach(function (b) {
        var on = b.getAttribute("data-tab-btn") === name;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      panels.forEach(function (p) {
        var on = p.getAttribute("data-panel") === name;
        p.classList.toggle("is-on", on);
        if (on) p.removeAttribute("hidden");
        else p.setAttribute("hidden", "");
      });
      /* 탭을 바꾸면 재생 중인 호버 프리뷰를 멈춥니다 */
      [].slice.call(showcase.querySelectorAll(".bcard.is-live")).forEach(function (c) {
        var v = c.querySelector(".bcard-video");
        if (v) { try { v.pause(); v.currentTime = 0; } catch (e) {} }
        c.classList.remove("is-live");
      });
    }
    tabBtns.forEach(function (b) {
      b.addEventListener("click", function () { setTab(b.getAttribute("data-tab-btn")); });
      b.addEventListener("keydown", function (e) {
        if (e.key !=="ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        var i = tabBtns.indexOf(b);
        var next = tabBtns[(i + (e.key === "ArrowRight" ? 1 : tabBtns.length - 1)) % tabBtns.length];
        next.focus(); setTab(next.getAttribute("data-tab-btn"));
      });
    });
  }

  /* ---------- 실사 디렉팅 카드 호버 프리뷰 ---------- */
  var canHover = window.matchMedia ? window.matchMedia("(hover: hover) and (pointer: fine)").matches : true;
  var calm = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
  function stopPreview(card) {
    var v = card.querySelector(".bcard-video");
    card.classList.remove("is-live");
    if (!v) return;
    try { v.pause(); v.currentTime = 0; } catch (e) {}
  }
  function startPreview(card) {
    if (!canHover || calm) return;
    var v = card.querySelector(".bcard-video");
    if (!v) return;
    [].slice.call(doc.querySelectorAll(".bcard.is-live")).forEach(function (c) {
      if (c !== card) stopPreview(c);
    });
    var src = v.getAttribute("data-preview");
    if (!src) return;
    if (!v.getAttribute("src")) { v.setAttribute("src", src); v.load(); }
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
    card.classList.add("is-live");
  }
  [].slice.call(doc.querySelectorAll(".bcard")).forEach(function (card) {
    card.addEventListener("mouseenter", function () { startPreview(card); });
    card.addEventListener("mouseleave", function () { stopPreview(card); });
    card.addEventListener("focus", function () { startPreview(card); });
    card.addEventListener("blur", function () { stopPreview(card); });
  });
  doc.addEventListener("visibilitychange", function () {
    if (doc.hidden) {
      [].slice.call(doc.querySelectorAll(".bcard.is-live")).forEach(function (c) {
        var v = c.querySelector(".bcard-video");
        if (v) { try { v.pause(); } catch (e) {} }
      });
    }
  });

  /* ---------- 01 사업영역 산업 루프 배경 영상 ----------
     섹션이 화면에 가까워질 때 내려받습니다. 데스크톱은 1920×1080 원본, 모바일은 960×540
     경량판을 뷰포트 크기에 맞춘 sticky 배경으로 재생합니다.
     동작 줄이기 · 데이터 절약 모드에서는 소스를 붙이지 않아 포스터가 배경이 됩니다. */
  var pillars = doc.getElementById("business");
  var bgVideo = pillars ? pillars.querySelector(".sec-bg[data-bg-src]") : null;
  if (bgVideo) {
    var mqNarrow = window.matchMedia ? window.matchMedia("(max-width: 768px)") : null;
    var mqCalm = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    var conn = navigator.connection || {};
    var bgCurrent = "";
    var bgInView = false;

    var bgSrcFor = function () {
      var narrow = mqNarrow && mqNarrow.matches;
      var src = narrow
        ? bgVideo.getAttribute("data-bg-src-mobile")
        : bgVideo.getAttribute("data-bg-src");
      return src || bgVideo.getAttribute("data-bg-src") || "";
    };
    var bgAllowed = function () {
      return !(mqCalm && mqCalm.matches) && !conn.saveData;
    };
    var bgUnload = function () {
      try { bgVideo.pause(); } catch (e) {}
      if (bgVideo.getAttribute("src")) {
        bgVideo.removeAttribute("src");
        try { bgVideo.load(); } catch (e) {}
      }
      bgCurrent = "";
    };
    var bgSync = function () {
      if (!bgAllowed()) { bgUnload(); return; }
      var want = bgSrcFor();
      if (!want) { bgUnload(); return; }
      if (bgCurrent !== want) {
        bgUnload();
        if (!bgInView) return;
        bgCurrent = want;
        bgVideo.preload = "auto";
        bgVideo.setAttribute("src", want);
        try { bgVideo.load(); } catch (e) {}
      }
      if (!bgInView) {
        try { if (!bgVideo.paused) bgVideo.pause(); } catch (e) {}
        return;
      }
      bgVideo.muted = true;
      var pr = bgVideo.play();
      if (pr && pr.catch) pr.catch(function () {});
    };

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        function (entries) { bgInView = entries[0].isIntersecting; bgSync(); },
        { rootMargin: "240px 0px" }
      ).observe(pillars);
    } else {
      bgInView = true;
      bgSync();
    }
    [mqNarrow, mqCalm].forEach(function (mq) {
      if (!mq) return;
      if (mq.addEventListener) mq.addEventListener("change", bgSync);
      else if (mq.addListener) mq.addListener(bgSync);
    });
    window.addEventListener("resize", bgSync, { passive: true });
    doc.addEventListener("visibilitychange", function () {
      if (doc.hidden) { try { bgVideo.pause(); } catch (e) {} }
      else bgSync();
    });
  }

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
    var top = target.getBoundingClientRect().top + window.pageYOffset - (hd ? hd.offsetHeight : 66) - 2;
    window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
    if (history.replaceState) history.replaceState(null, "", href);
    setNav(false);
  });
})();
