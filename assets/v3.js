/* KERBEROS v3 — page behaviours (shared by the Next.js page and the standalone build) */
(function () {
  "use strict";
  var doc = document;
  doc.documentElement.classList.add("js");

  /* ---------- header: transparent over the hero film, white after it ---------- */
  var hd = doc.getElementById("site-header");
  var heroEl = doc.getElementById("top");
  function onScroll() {
    if (!hd) return;
    var y = window.scrollY;
    hd.classList.toggle("is-stuck", y > 8);
    var over = false;
    if (heroEl && heroEl.classList.contains("hero")) {
      over = heroEl.getBoundingClientRect().bottom > hd.offsetHeight + 1;
    }
    hd.classList.toggle("over-hero", over);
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
    window.scrollTo({ top: top, behavior: "smooth" });
    if (history.replaceState) history.replaceState(null, "", href);
    setNav(false);
  });

  /* ============================================================
     3D 페이지 효과 (feature/3d-effects)
     ① 히어로 3D 전환 ② 섹션 진입 클립 리빌 ③ 카드 틸트 ④ 라운드 커서
     ============================================================ */
  var mqWide = window.matchMedia ? window.matchMedia("(min-width: 901px)") : null;
  var mqMobile = window.matchMedia ? window.matchMedia("(max-width: 900px)") : null;
  var mqFine = window.matchMedia ? window.matchMedia("(hover: hover) and (pointer: fine)") : null;
  var mqCalm2 = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  function calmOn() { return !!(mqCalm2 && mqCalm2.matches); }
  function wideOn() { return !!(mqWide && mqWide.matches); }
  function mobileOn() { return !!(mqMobile && mqMobile.matches); }
  function fineOn() { return !!(mqFine && mqFine.matches); }
  /* sticky 를 못 쓰는 아주 오래된 브라우저에서는 핀을 걸지 않습니다 —
     핀 거리(--pin)는 01 섹션을 당기는 값이라, 고정이 안 되는데 당기면 섹션이 겹칩니다. */
  var stickyOK = !!(window.CSS && CSS.supports && CSS.supports("position", "sticky"));

  /* ---------- ① 히어로: 스크롤 진행값 ----------
     .hero-stage 높이를 (히어로 높이 + 핀 거리)로 잡아 sticky 로 고정하고, 그 사이
     스크롤 거리로 진행값을 냅니다. 핀 거리는 데스크톱 46vh(최대 460px),
     모바일 30vh(최대 260px) — 모바일은 한 화면짜리 히어로라 길게 잡으면 답답합니다.
     핀이 걸리지 않는 경우(히어로가 화면보다 큰 낮은 창 등)에는 스크롤한 거리로 진행값을 냅니다.
     `--hp`(0~1) 하나가 기울기·축소·명암·시차를 함께 움직입니다. */
  var stage = doc.querySelector(".hero-stage");
  var heroEl2 = stage ? stage.querySelector(".hero") : null;
  var heroTopEl = stage ? stage.querySelector(".hero-top") : null;
  var heroPin = 0;
  var heroSpan = 1; /* 핀 없이 스크롤 거리로 낼 때 --hp 가 1이 되는 거리 */
  var hp = -1;
  /* 주소창이 접히기 전·후 어느 쪽이든 판단이 흔들리지 않도록, 핀을 걸 수 있는지는
     "주소창이 숨겨진 큰 화면 높이"(100lvh)로 봅니다 — 로드 시점과 스크롤 중 판단이 달라지지 않습니다. */
  var lvhEl = null;
  function largeVh() {    if (!lvhEl && doc.body) {
      lvhEl = doc.createElement("div");
      lvhEl.setAttribute("aria-hidden", "true");
      lvhEl.style.cssText = "position:fixed;top:0;left:0;width:1px;height:100lvh;visibility:hidden;pointer-events:none;z-index:-1";
      doc.body.appendChild(lvhEl);
    }
    return (lvhEl && lvhEl.offsetHeight) || window.innerHeight;
  }
  function heroLayout() {
    if (!stage || !heroEl2) return;
    stage.style.height = "auto";
    var h = heroEl2.offsetHeight;
    var vh = window.innerHeight;
    var fit = (wideOn() ? vh : Math.max(vh, largeVh())) + (wideOn() ? 2 : 48);
    heroSpan = Math.max(160, Math.round(Math.min(h, vh) * 0.4));
    /* 히어로가 화면보다 크면(낮은 노트북 창 등) 고정하지 않습니다 —
       하단 정보가 가려지지 않도록, 이때는 스크롤에 따른 기울기만 남깁니다.
       모바일은 아래쪽 여백(48px)까지는 핀을 걸어도 정보가 가려지지 않습니다. */
    if (stickyOK && !calmOn() && h <= fit) {
      heroPin = wideOn() ? Math.round(Math.min(vh * 0.46, 460))
                         : Math.round(Math.min(vh * 0.30, 260));
      stage.style.height = h + heroPin + "px";
      doc.documentElement.style.setProperty("--pin", heroPin + "px");
    } else {
      heroPin = 0;
      stage.style.height = "";
      stage.style.removeProperty("--hp");
      doc.documentElement.style.setProperty("--pin", "0px");
    }
    hp = -1; /* 높이·모드가 바뀌면 진행값을 다시 계산 */
  }
  var heroRaf = 0;
  function heroPaint() {
    heroRaf = 0;
    if (!stage || !heroEl2) return;
    if (calmOn()) { if (heroTopEl) heroTopEl.classList.remove("is-hp"); return; }
    var p;
    if (heroPin > 0) {
      /* sticky 히어로는 화면에 고정되어 rect.top 이 0에 머물기 때문에,
         진행값은 스크롤되는 스테이지의 위쪽 좌표로 계산합니다. */
      p = -stage.getBoundingClientRect().top / heroPin;
    } else {
      /* 핀이 걸리지 않을 때: 히어로 높이의 40%를 스크롤하면 1 */
      p = (window.scrollY || window.pageYOffset || 0) / heroSpan;
    }
    p = Math.max(0, Math.min(1, p));
    if (Math.abs(p - hp) < 0.002) return;
    hp = p;
    stage.style.setProperty("--hp", p.toFixed(3));
    /* 합성 힌트는 스크롤 중(0<p<1)에만 잡고 끝나면 놓습니다 */
    if (heroTopEl) heroTopEl.classList.toggle("is-hp", p > 0.001 && p < 0.999);
  }
  function heroQueue() {
    if (!heroRaf) heroRaf = window.requestAnimationFrame(heroPaint);
  }
  if (stage && heroEl2) {
    heroLayout();
    heroPaint();
    window.addEventListener("scroll", heroQueue, { passive: true });
    window.addEventListener("resize", function () { heroLayout(); heroQueue(); }, { passive: true });
    window.addEventListener("load", function () { heroLayout(); heroQueue(); });
    if (doc.fonts && doc.fonts.ready && doc.fonts.ready.then) {
      doc.fonts.ready.then(function () { heroLayout(); heroQueue(); });
    }
  }

  /* ---------- ② 미디어 클립 리빌 ----------
     포트폴리오 대표 이미지·브랜드 필름 스틸·아카이브 카드가 아래에서 위로 열립니다.
     JS가 클래스를 붙이므로 스크립트가 없으면 컨텐츠는 처음부터 그대로 보입니다. */
  if ("IntersectionObserver" in window && !calmOn()) {
    var ioClip = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            var media = en.target.querySelector(".rvclip") || (en.target.classList.contains("rvclip") ? en.target : null);
            if (media) media.classList.add("in");
            en.target.classList.add("in");
            ioClip.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
    );
    /* clip-path:inset(0 0 100%) 는 IntersectionObserver 의 교차 영역을 0으로 만들어
       스스로를 영영 관찰하지 못합니다. 클립이 걸리지 않은 부모를 관찰하고,
       화면에 들어올 때 대상에 .in 을 붙입니다. */
    [].slice.call(doc.querySelectorAll(".pf-feat-media, .feature-media, .bcard-media")).forEach(function (el) {
      el.classList.add("rvclip");
      ioClip.observe(el.parentElement || el);
    });
  }

  /* ---------- ③ 카드 틸트 (마우스 위치 → 최대 6도) ----------
     내부 이미지는 반대 방향으로 조금 밀려 깊이를 만듭니다. 데스크톱 정밀 포인터만. */
  if (fineOn() && !calmOn()) {
    var tiltTargets = [
      { sel: ".pf-feat", deg: 6, move: 8 },
      { sel: ".feature", deg: 3.5, move: 0 },
    ];
    tiltTargets.forEach(function (t) {
      [].slice.call(doc.querySelectorAll(t.sel)).forEach(function (el) {
        el.addEventListener("pointermove", function (e) {
          if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
          var r = el.getBoundingClientRect();
          if (!r.width || !r.height) return;
          /* -1(왼쪽·위) ~ 1(오른쪽·아래) 로 정규화 — 가장자리에서 최대 각도 */
          var nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
          var ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
          el.classList.add("is-tilting");
          el.style.setProperty("--ty", (nx * t.deg).toFixed(2) + "deg");
          el.style.setProperty("--tx", (-ny * t.deg).toFixed(2) + "deg");
          if (t.move) {
            el.style.setProperty("--px", (-nx * t.move).toFixed(1) + "px");
            el.style.setProperty("--py", (-ny * t.move).toFixed(1) + "px");
          }
        });
        el.addEventListener("pointerleave", function () {
          el.classList.remove("is-tilting");
          el.style.setProperty("--ty", "0deg");
          el.style.setProperty("--tx", "0deg");
          if (t.move) {
            el.style.setProperty("--px", "0px");
            el.style.setProperty("--py", "0px");
          }
        });
      });
    });
  }

  /* ---------- ④ 라운드 커서 ----------
     기본 커서는 그대로 두고, 그 위를 작은 링이 살짝 늦게 따라옵니다.
     링크·버튼 위에서 링이 커집니다. 터치·동작 줄이기에서는 아예 만들지 않습니다. */
  if (fineOn() && !calmOn() && doc.body) {
    var cur = doc.createElement("div");
    cur.className = "cur";
    cur.setAttribute("aria-hidden", "true");
    cur.innerHTML = '<span class="cur-ring"></span><span class="cur-dot"></span>';
    doc.body.appendChild(cur);

    var curX = -200, curY = -200, curTX = -200, curTY = -200, curOn = false, curRaf = 0;
    function curLoop() {
      curRaf = 0;
      curX += (curTX - curX) * 0.16;
      curY += (curTY - curY) * 0.16;
      cur.style.transform = "translate3d(" + curX.toFixed(1) + "px," + curY.toFixed(1) + "px,0)";
      if (Math.abs(curTX - curX) > 0.15 || Math.abs(curTY - curY) > 0.15) {
        curRaf = window.requestAnimationFrame(curLoop);
      }
    }
    doc.addEventListener(
      "pointermove",
      function (e) {
        if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
        if (!curOn) {
          curOn = true;
          curX = e.clientX;
          curY = e.clientY;
          cur.classList.add("on");
        }
        curTX = e.clientX;
        curTY = e.clientY;
        if (!curRaf) curRaf = window.requestAnimationFrame(curLoop);
      },
      { passive: true }
    );
    doc.addEventListener(
      "pointerover",
      function (e) {
        var t = e.target;
        var hit = t && t.closest ? t.closest('a, button, [role="button"], .tile') : null;
        cur.classList.toggle("is-link", !!hit);
      },
      { passive: true }
    );
    doc.addEventListener("mouseleave", function () {
      cur.classList.remove("on");
      curOn = false;
    });
  }

  /* ---------- ⑤ 모바일: 01 사업영역 1회 라이즈 ----------
     좁은 화면에서는 요소별 .rv 스태거를 끄고(위 CSS), 섹션이 화면에 들어올 때
     내용 전체가 16px 떠오르며 한 번만 나타납니다. 한 번 보인 뒤에는 관찰을 끊습니다. */
  var pillarsWrap = doc.querySelector(".pillars .wrap");
  var pillarsRiseOn = false;
  var pillarsIo = null;
  function pillarsRise() {
    if (!pillarsWrap) return;
    var want = mobileOn() && !calmOn();
    if (want === pillarsRiseOn) return;
    pillarsRiseOn = want;
    if (pillarsIo) { pillarsIo.disconnect(); pillarsIo = null; }
    if (!want) {
      pillarsWrap.classList.remove("pillars-rise");
      pillarsWrap.classList.remove("in");
      return;
    }
    pillarsWrap.classList.add("pillars-rise");
    /* 앵커로 건너뛰었거나 이미 지나온 위치라면 기다리지 않고 바로 보여 줍니다 */
    var anchor = pillarsWrap.querySelector(".label") || pillarsWrap;
    if (anchor.getBoundingClientRect().top < window.innerHeight * 0.92) {
      pillarsWrap.classList.add("in");
      return;
    }
    if (!("IntersectionObserver" in window)) {
      pillarsWrap.classList.add("in");
      return;
    }
    pillarsIo = new IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            pillarsWrap.classList.add("in");
            pillarsIo.disconnect();
            pillarsIo = null;
            return;
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 }
    );
    pillarsIo.observe(anchor);
  }
  pillarsRise();
  [mqMobile, mqCalm2].forEach(function (mq) {
    if (!mq) return;
    var on = function () { pillarsRise(); heroQueue(); };
    if (mq.addEventListener) mq.addEventListener("change", on);
    else if (mq.addListener) mq.addListener(on);
  });

  /* ---------- ⑥ 제품 촬영 아카이브 실린더 캐러셀 ----------
     카드 12장이 원기둥면에 서 있고, 섹션이 화면을 지나가는 동안의 진행값(0~1)을
     360도 회전으로 옮깁니다(0.5 = 정면). 데스크톱 정밀 포인터에서는 마우스로 끌어
     각도를 더할 수 있습니다(±160도). 터치에서는 세로 스크롤을 막지 않도록 드래그를
     걸지 않고 스크롤 연동만 씁니다. 동작 줄이기에서는 정면에서 멈춥니다. */
  var cylStage = doc.querySelector("[data-cyl-stage]");
  var cylRing = cylStage ? cylStage.querySelector("[data-cyl]") : null;
  if (cylStage && cylRing) {
    var cylAngle = 0, cylDrag = 0, cylRaf = 0, cylIn = false, cylLast = -999;
    function cylPaint() {
      cylRaf = 0;
      var a = cylAngle + cylDrag;
      if (Math.abs(a - cylLast) < 0.05) return;
      cylLast = a;
      cylRing.style.setProperty("--ca", a.toFixed(2) + "deg");
    }
    function cylQueue() {
      if (!cylRaf) cylRaf = window.requestAnimationFrame(cylPaint);
    }
    function cylMeasure() {
      var r = cylStage.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      /* 0 = 스테이지 상단이 화면 하단에 닿는 순간, 1 = 스테이지가 화면 위로 다 빠진 순간 */
      var p = (vh - r.top) / (vh + r.height);
      p = p < 0 ? 0 : p > 1 ? 1 : p;
      cylAngle = (0.5 - p) * 360;
      cylQueue();
    }
    var cylBand = cylStage.closest ? cylStage.closest(".cyl-band") : null;
    function cylInit() {
      cylLast = -999;
      if (cylBand) cylBand.classList.toggle("is-calm", calmOn());
      if (calmOn()) {
        cylAngle = 0;
        cylDrag = 0;
        cylRing.style.setProperty("--ca", "0deg");
        cylStage.classList.remove("is-spin");
        return;
      }
      cylIn = cylStage.getBoundingClientRect().top < (window.innerHeight || 800) + 120;
      cylMeasure();
    }
    cylInit();
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        function (entries) {
          cylIn = entries[0].isIntersecting;
          cylStage.classList.toggle("is-spin", cylIn && !calmOn());
          if (cylIn && !calmOn()) cylMeasure();
        },
        { rootMargin: "160px 0px" }
      ).observe(cylStage);
    } else {
      cylIn = true;
    }
    window.addEventListener(
      "scroll",
      function () {
        if (!calmOn() && cylIn) cylMeasure();
      },
      { passive: true }
    );
    window.addEventListener(
      "resize",
      function () {
        if (!calmOn()) cylMeasure();
      },
      { passive: true }
    );
    if (mqCalm2) {
      var cylCalmOn = function () { cylInit(); };
      if (mqCalm2.addEventListener) mqCalm2.addEventListener("change", cylCalmOn);
      else if (mqCalm2.addListener) mqCalm2.addListener(cylCalmOn);
    }

    /* 마우스 드래그 — 포인터가 정밀한 데스크톱에서만 */
    var cylDown = null;
    cylStage.addEventListener("dragstart", function (e) { e.preventDefault(); });
    cylStage.addEventListener("pointerdown", function (e) {
      if (calmOn() || !fineOn()) return;
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      cylDown = { x: e.clientX, id: e.pointerId, base: cylDrag };
      cylStage.classList.add("is-drag");
      try { cylStage.setPointerCapture(e.pointerId); } catch (err) {}
      e.preventDefault();
    });
    cylStage.addEventListener("pointermove", function (e) {
      if (!cylDown || e.pointerId !== cylDown.id) return;
      var d = cylDown.base + (e.clientX - cylDown.x) * 0.22;
      cylDrag = d < -160 ? -160 : d > 160 ? 160 : d;
      cylQueue();
    });
    function cylRelease(e) {
      if (!cylDown) return;
      if (e && e.pointerId !== undefined && e.pointerId !== cylDown.id) return;
      cylDown = null;
      cylStage.classList.remove("is-drag");
    }
    cylStage.addEventListener("pointerup", cylRelease);
    cylStage.addEventListener("pointercancel", cylRelease);
    cylStage.addEventListener("lostpointercapture", cylRelease);
  }

})();
