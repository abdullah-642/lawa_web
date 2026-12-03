// =====================================================================
// Liwa Concept — the scroll-scrubbed hero.
//
// Scroll through the pinned region maps 0..1 and drives the scene. When
// assets/hero-scrub.mp4 exists it drives the video's currentTime frame by
// frame, forward as you scroll down and backward as you scroll up. Until
// then the same 0..1 drives a built scene, so the page is cinematic either
// way and the video is a drop-in.
//
// Everything here is delta-gated: the rAF loop rests when it converges and
// when the hero leaves the screen, seeks never overlap, and the DOM is
// touched only when a value actually changes.
//
// NOT LINKED by any page: it belongs to the scroll-scrubbed hero, which the
// current brand build does not use. Kept in the repo at the user's call.
// =====================================================================

(function () {
  "use strict";

  var stage  = document.getElementById("stage");
  var hero   = document.getElementById("hero");
  var video  = document.getElementById("heroVideo");
  var built  = document.getElementById("built");
  var bands  = document.getElementById("bands");
  var ringWrap = document.getElementById("ringWrap");
  var cue    = document.getElementById("cue");
  if (!stage || !hero || !bands) return;

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var coarse  = window.matchMedia("(max-width: 60rem)");

  var VIDEO_URL = "assets/hero-scrub.mp4";
  var POSTER_URL = "assets/hero-poster.jpg";
  var VIDEO_BYTES = 6000000;

  // ---- the bands, parsed once -------------------------------------------
  var BANDS = [].map.call(bands.querySelectorAll(".cband"), function (el) {
    var r = (el.getAttribute("data-band") || "0,1").split(",");
    return { el: el, a: parseFloat(r[0]), b: parseFloat(r[1]), o: -1, k: -1 };
  });

  var smoothstep = function (p, e0, e1) {
    var t = Math.min(1, Math.max(0, (p - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };
  var clamp = function (v, lo, hi) { return Math.min(hi, Math.max(lo, v)); };

  // =====================================================================
  // The still path: phones and reduced motion get the settled hero at once.
  // Nothing loads, nothing scrubs, and the page reads top to bottom.
  // =====================================================================
  function settleStill() {
    stage.classList.add("is-still");
    hero.style.setProperty("--hero-scroll", "auto");
    BANDS.forEach(function (b, i) {
      b.el.style.opacity = i === BANDS.length - 1 ? "1" : "0";
      b.el.style.setProperty("--k", "1");
      if (i !== BANDS.length - 1) b.el.setAttribute("hidden", "");
    });
    stage.style.setProperty("--p", "1");
    if (ringWrap) ringWrap.hidden = true;
    if (cue) cue.hidden = true;
  }

  if (reduced.matches || coarse.matches) {
    settleStill();
    return;
  }

  stage.classList.add("is-scrub");

  // ---- scroll progress through the pinned region -------------------------
  function heroProgress() {
    var r = hero.getBoundingClientRect();
    var range = hero.offsetHeight - window.innerHeight;
    if (range <= 0) return 0;
    return clamp(-r.top / range, 0, 1);
  }

  // ---- seek gating: never write currentTime while a seek is in flight ----
  var seekBusy = false;
  var pendingTime = null;
  var videoReady = false;

  function requestSeek(t) {
    if (!videoReady || !video.duration || !isFinite(video.duration)) return;
    if (seekBusy) { pendingTime = t; return; }
    seekBusy = true;
    try { video.currentTime = t; } catch (e) { seekBusy = false; }
  }
  if (video) {
    video.addEventListener("seeked", function () {
      seekBusy = false;
      if (pendingTime !== null) {
        var t = pendingTime;
        pendingTime = null;
        requestSeek(t);
      }
    });
    video.addEventListener("error", function () {   // the deadlock escape
      seekBusy = false;
      pendingTime = null;
    });
  }

  // ---- the rAF loop that rests -------------------------------------------
  var target = 0, shown = 0, rafId = null, lastTick = 0, onScreen = true;

  function tick(now) {
    var dt = Math.min(100, now - (lastTick || now));
    lastTick = now;
    var k = 0.16;
    shown += (target - shown) * (1 - Math.pow(1 - k, dt / 16.667));

    if (Math.abs(target - shown) < 0.0005) {
      shown = target;
      rafId = null;
      lastTick = 0;
    } else {
      rafId = requestAnimationFrame(tick);
    }

    if (videoReady) requestSeek(shown * video.duration);
    paint(shown);
  }

  function kick() {
    if (rafId === null && onScreen) rafId = requestAnimationFrame(tick);
  }

  function onScroll() {
    target = heroProgress();
    kick();
  }

  // ---- paint: the bands, the scrim and the built scene -------------------
  var lastBuilt = -1;
  function paint(p) {
    for (var i = 0; i < BANDS.length; i++) {
      var b = BANDS[i];
      var f = Math.min(0.02, (b.b - b.a) / 3);
      var inFade  = i === 0 ? 1 : smoothstep(p, b.a, b.a + f);
      var outFade = i === BANDS.length - 1 ? 1 : (1 - smoothstep(p, b.b - f, b.b));
      var o = Math.round(inFade * outFade * 1000) / 1000;
      var kk = Math.round(clamp((p - b.a) / Math.min(0.025, (b.b - b.a) * 0.35), 0, 1) * 100) / 100;

      if (o !== b.o) { b.el.style.opacity = o; b.o = o; }          // only on change
      if (kk !== b.k) { b.el.style.setProperty("--k", kk); b.k = kk; }
      var pe = o > 0.5 ? "auto" : "none";
      if (b.el.style.pointerEvents !== pe) b.el.style.pointerEvents = pe;
    }

    var bp = Math.round(p * 200) / 200;       // ~200 steps, not every frame
    if (bp !== lastBuilt) {
      stage.style.setProperty("--p", bp);     // the scene AND the veil read it
      lastBuilt = bp;
    }

    if (cue) {
      var hide = p > 0.04;
      if (cue.hidden !== hide) cue.hidden = hide;
    }
  }

  // ---- the loop never runs while the hero is off screen ------------------
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      onScreen = es[0].isIntersecting;
      if (onScreen) kick();
    }, { threshold: 0 }).observe(hero);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();
  paint(0);

  // =====================================================================
  // The video, fetched as a Blob. Many hosts lack HTTP Range support, and
  // without it every seek clamps to zero: scrubbing works locally and dies
  // live. A Blob works everywhere.
  // =====================================================================
  var started = false;
  function startFetch() {
    if (started) return;
    started = true;
    loadBlob().catch(failVideo);
  }

  function failVideo() {
    // No video is not a failure state: the built scene carries the journey.
    if (ringWrap) ringWrap.hidden = true;
    stage.classList.add("video-absent");
  }

  async function loadBlob() {
    var head;
    try {
      head = await fetch(VIDEO_URL, { method: "HEAD" });
    } catch (e) { return failVideo(); }
    if (!head.ok) return failVideo();

    if (ringWrap) ringWrap.hidden = false;
    var ring = ringWrap && ringWrap.querySelector("circle");

    var ctrl = new AbortController();
    var watchdog = setTimeout(function () { ctrl.abort(); }, 20000);

    var res = await fetch(VIDEO_URL, { signal: ctrl.signal });
    var total = Number(res.headers.get("Content-Length")) || VIDEO_BYTES;
    var reader = res.body.getReader();
    var chunks = [], got = 0, lastRing = 0;

    for (;;) {
      var r = await reader.read();
      if (r.done) break;
      clearTimeout(watchdog);
      watchdog = setTimeout(function () { ctrl.abort(); }, 20000);
      chunks.push(r.value);
      got += r.value.length;
      var frac = Math.min(1, got / total);
      var now = performance.now();
      if (ring && (now - lastRing > 100 || frac === 1)) {
        lastRing = now;
        ring.style.setProperty("--ld", Math.round(126 * (1 - frac)));
      }
    }
    clearTimeout(watchdog);

    video.src = URL.createObjectURL(new Blob(chunks, { type: "video/mp4" }));
    video.load();
    video.addEventListener("canplay", function () {
      videoReady = true;
      if (ringWrap) ringWrap.hidden = true;
      stage.classList.add("video-ready");
      requestSeek(heroProgress() * video.duration);
    }, { once: true });
  }

  // The poster wins the bandwidth race: the blob starts once it is in.
  var poster = document.getElementById("poster");
  var pi = new Image();
  pi.onload = function () {
    if (poster) poster.style.backgroundImage = "url('" + POSTER_URL + "')";
    startFetch();
  };
  pi.onerror = startFetch;
  pi.src = POSTER_URL;
  setTimeout(startFetch, 4000);
})();
