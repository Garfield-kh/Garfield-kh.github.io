(function () {
  "use strict";
  if (!("IntersectionObserver" in window) || !window.HTMLMediaElement) return;
  var ROOT_MARGIN = "300px 0px";
  var REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var P = HTMLMediaElement.prototype;
  var srcDesc = Object.getOwnPropertyDescriptor(P, "src");
  var nativePlay = P.play, nativePause = P.pause;
  if (!srcDesc || !srcDesc.set) return;

  function managed(v) { return v instanceof HTMLVideoElement && !v.controls; }

  var SYNCS = [];
  if (window.VSync) {
    var VS = window.VSync;
    var W = function (videos, opts) { VS.call(this, videos, opts); SYNCS.push(this); };
    W.prototype = VS.prototype;
    window.VSync = W;
  }

  var targets = new Map();
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var set = targets.get(en.target); if (!set) return;
      targets.delete(en.target); io.unobserve(en.target);
      set.forEach(attach);
    });
  }, { rootMargin: ROOT_MARGIN });

  function attach(v) {
    var u = v.__lzSrc; if (u == null) return;
    v.__lzSrc = null; v.__lzNear = true; trackNear(v);
    srcDesc.set.call(v, u);
    if (v.__lzPlay) { v.__lzPlay = false; v.play(); }
    SYNCS.forEach(function (s) { if (!s.disposed && s.want && s.videos.indexOf(v) >= 0) s.schedule(); });
  }

  function watch(v, tries) {
    if (v.__lzSrc == null) return;
    if (!v.isConnected) { if (tries < 600) requestAnimationFrame(function () { watch(v, tries + 1); }); return; }
    var t = v;
    while (t && t !== document.body && !(t.getClientRects().length && t.getBoundingClientRect().height > 0)) t = t.parentElement;
    t = t || v;
    var set = targets.get(t);
    if (!set) { set = new Set(); targets.set(t, set); io.observe(t); }
    set.add(v);
  }

  Object.defineProperty(P, "src", {
    configurable: true, enumerable: srcDesc.enumerable,
    get: function () { return this.__lzSrc != null ? this.__lzSrc : srcDesc.get.call(this); },
    set: function (u) {
      if (!managed(this)) { srcDesc.set.call(this, u); return; }

      if (this.__lzSrc == null && this.getAttribute("src") && this.__lzNear) { srcDesc.set.call(this, u); return; }
      this.__lzSrc = u; this.__lzPlay = false;
      if (this.hasAttribute("src")) { this.removeAttribute("src"); try { this.load(); } catch (e) {} }
      var self = this;
      requestAnimationFrame(function () { watch(self, 0); });
    }
  });

  var nearObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { en.target.__lzNear = en.isIntersecting; });
  }, { rootMargin: ROOT_MARGIN });
  var seen = new WeakSet();
  function trackNear(v) { if (!seen.has(v)) { seen.add(v); nearObs.observe(v); } }

  P.play = function () {
    if (managed(this)) {
      var gesture = navigator.userActivation ? navigator.userActivation.isActive : false;
      if (gesture) this.__lzUser = true;
      if (REDUCED && !this.__lzUser) return Promise.resolve();
      if (this.__lzSrc != null) { this.__lzPlay = true; return Promise.resolve(); }
    }
    return nativePlay.apply(this, arguments);
  };
  P.pause = function () {
    if (managed(this)) this.__lzPlay = false;
    return nativePause.apply(this, arguments);
  };
  window.__LAZY = { pending: function () { var n = 0; targets.forEach(function (s) { n += s.size; }); return n; } };
})();
