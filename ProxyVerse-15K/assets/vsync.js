(function () {
  "use strict";
  function VSync(videos, opts) {
    opts = opts || {};
    this.videos = videos; this.want = false; this.state = "init"; this.raf = 0; this.disposed = false;
    this.onWrap = opts.onWrap || null; this.onTick = opts.onTick || null;
    this.single = videos.length === 1;
    videos.forEach(function (v) { v.loop = false; v.removeAttribute("loop"); v.autoplay = false; v.removeAttribute("autoplay"); });
    if (this.single) { videos[0].loop = true; videos[0].setAttribute("loop", ""); }
    var self = this;
    this._tick = function () { self.raf = 0; self.tick(); };
  }
  function act(g) { return g.videos.filter(function (v) { return !v.__idle && v.getAttribute("src"); }); }
  function dur(v) { return isFinite(v.duration) && v.duration > 0 ? v.duration : 0; }
  function play(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  VSync.prototype.target = function (v, t, D) {
    var d = dur(v) || D;
    if (!D || Math.abs(d - D) <= 0.07) return { t: Math.min(t, Math.max(0, d - 0.02)), base: 1 };
    return { t: Math.min(t * d / D, Math.max(0, d - 0.02)), base: d / D };
  };
  VSync.prototype.ready = function (vs) {
    for (var i = 0; i < vs.length; i++) if (vs[i].readyState < 3 || vs[i].seeking || vs[i].error) return false;
    return vs.length > 0;
  };
  VSync.prototype.hold = function (vs) { vs.forEach(function (v) { if (!v.paused) v.pause(); }); };
  VSync.prototype.align = function (vs) {
    var m = vs[0], D = dur(m), t = m.currentTime, self = this;
    vs.forEach(function (v, i) {
      if (i === 0) { v.playbackRate = 1; return; }
      var tg = self.target(v, t, D);
      v.playbackRate = tg.base;
      if (Math.abs(v.currentTime - tg.t) > 0.02) { try { v.currentTime = tg.t; } catch (e) {} }
    });
  };
  VSync.prototype.start = function () {
    if (this.disposed) return;
    this.want = true;
    if (this.single) { play(this.videos[0]); return; }
    if (this.state === "run") this.state = "hold";
    this.schedule();
  };
  VSync.prototype.stop = function () {
    this.want = false;
    this.videos.forEach(function (v) { if (!v.paused) v.pause(); });
    if (this.state === "run") this.state = "hold";
  };

  VSync.prototype.restart = function () {
    this.state = "init";
    this.videos.forEach(function (v) { if (!v.paused) v.pause(); v.playbackRate = 1; });
    this.schedule();
  };
  VSync.prototype.dispose = function () {
    this.disposed = true; this.want = false;
    if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0;
  };
  VSync.prototype.schedule = function () { if (!this.raf && !this.disposed) this.raf = requestAnimationFrame(this._tick); };
  VSync.prototype.tick = function () {
    if (this.disposed || this.single) return;
    var vs = act(this), m = vs[0];
    if (!this.want || !m) { if (this.onTick && m) this.onTick(m.currentTime); return; }
    this.schedule();
    var D = dur(m), self = this;
    if (this.state === "init" || this.state === "wrap") {

      this.hold(vs);
      var need = vs.some(function (v) { return v.currentTime > 0.001 && !v.seeking; });
      if (need) vs.forEach(function (v) { if (v.currentTime > 0.001 && !v.seeking) { try { v.currentTime = 0; } catch (e) {} } });
      if (need || !this.ready(vs)) return;
      vs.forEach(function (v, i) { v.playbackRate = i ? self.target(v, 0, D).base : 1; });
      this.state = "run"; vs.forEach(play);
      return;
    }
    if (this.state === "hold") {
      this.hold(vs);
      if (!this.ready(vs)) return;
      this.align(vs);
      if (!this.ready(vs)) return;
      this.state = "run"; vs.forEach(play);
      return;
    }

    var t = m.currentTime;
    if (this.onTick) this.onTick(t);
    if (m.ended || (D && t >= D - 0.035)) {
      this.state = "wrap"; this.hold(vs);
      if (this.onWrap && this.onWrap() === false) return;
      vs.forEach(function (v) { try { v.currentTime = 0; } catch (e) {} });
      return;
    }
    for (var i = 0; i < vs.length; i++) {
      var v = vs[i];
      if (v.readyState < 3 || v.seeking || (v.paused && !v.ended)) { this.state = "hold"; this.hold(vs); return; }
    }
    for (var j = 1; j < vs.length; j++) {
      var f = vs[j], tg = this.target(f, t, D), drift = f.currentTime - tg.t;
      if (Math.abs(drift) > 0.25) { try { f.currentTime = tg.t; } catch (e) {} f.playbackRate = tg.base; }
      else if (Math.abs(drift) > 0.04) f.playbackRate = tg.base * Math.max(0.8, Math.min(1.2, 1 - drift * 1.5));
      else if (f.playbackRate !== tg.base) f.playbackRate = tg.base;
    }
  };
  window.VSync = VSync;
})();
