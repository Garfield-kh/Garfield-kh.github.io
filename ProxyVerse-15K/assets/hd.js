(function () {
  "use strict";

  var DEFAULTS = {
    videoBase: "videos/",
    figure: "assets/pipeline.svg",
    figureDark: "assets/pipeline_wide2_dark.svg",
    sample: {
      real: "clip_real.mp4",
      perception: [
        { video: "percep_depth.mp4", label: "depth" },
        { video: "percep_seg.mp4", label: "segmentation" },
        { video: "percep_inst.mp4", label: "" },
        { video: "percep_boxes.mp4", label: "object boxes" }
      ],
      init: "clip_init.mp4",
      gold: "clip_gold.mp4",
      auto: "clip_auto.mp4"
    },
    mosaic: "scale_mosaic.mp4",
    mosaicRows: 1,
    mosaicGrid: 2,
    count: "14,923"
  };
  var CFG = window.HD_CONFIG || {};
  function opt(k) { return CFG[k] != null ? CFG[k] : DEFAULTS[k]; }
  var V = opt("videoBase"), FIG = (document.querySelector("#hd-flow") && document.querySelector("#hd-flow").closest("[data-hd-theme=\"dark\"]")) ? opt("figureDark") : opt("figure"), S = opt("sample");

  var FIG_W = 764.13, FIG_H = 217.68;
  var CROPS = [ { x: 0, w: 177.7 }, { x: 186.9, w: 261.8 }, { x: 457.9, w: 191.1 }, { x: 658.1, w: 106.0 } ];
  var TITLES = [ "Perception and initialization", "Human-guided RSI", "Distill reusable harness", "Scaling with open models" ];

  var REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function makeVideo(src) {
    var v = document.createElement("video");
    v.muted = true; v.playsInline = true;
    ["muted", "playsinline", "disablepictureinpicture"].forEach(function (a) { v.setAttribute(a, ""); });
    v.setAttribute("preload", "none");
    v.dataset.src = V + src;
    return v;
  }

  function SyncGroup(videos) {
    this.videos = videos; this.loaded = false; this.playing = false; this.visible = 0; this.vs = null;
  }
  SyncGroup.prototype.duration = function () {
    var d = Infinity;
    this.videos.forEach(function (v) { if (v.duration && isFinite(v.duration)) d = Math.min(d, v.duration); });
    return d;
  };
  SyncGroup.prototype.load = function () {
    if (this.loaded) return;
    this.loaded = true;
    this.videos.forEach(function (v) { v.preload = "auto"; v.src = v.dataset.src; });
  };

  SyncGroup.prototype.play = function () {
    this.load();
    if (REDUCED) return;
    this.playing = true;
    if (!this.vs) { this.vs = new VSync(this.videos); this.vs.restart(); }
    this.vs.start();
  };
  SyncGroup.prototype.pause = function () {
    this.playing = false;
    if (this.vs) this.vs.stop(); else this.videos.forEach(function (v) { v.pause(); });
  };

  var GROUPS = { sample: { videos: [], nodes: [] }, scale: { videos: [], nodes: [] } };
  var nearObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting && en.target.__hdGroup) en.target.__hdGroup.load(); });
  }, { rootMargin: "400px 0px" });
  var visObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var g = en.target.__hdGroup; if (!g) return;
      var on = en.isIntersecting && en.intersectionRatio >= 0.15;
      if (on !== !!en.target.__hdOn) { en.target.__hdOn = on; g.visible += on ? 1 : -1; }
      if (g.visible > 0 && !document.hidden) { if (!g.playing) g.play(); }
      else if (g.playing) g.pause();
    });
  }, { threshold: [0, 0.15, 0.5] });
  document.addEventListener("visibilitychange", function () {
    Object.keys(GROUPS).forEach(function (n) {
      var g = GROUPS[n];
      if (document.hidden) { if (g.playing) g.pause(); } else if (g.visible > 0) g.play();
    });
  });

  function tile(src, corner, group, cls) {
    var fr = el("div", "hd-tile" + (cls ? " " + cls : ""));
    var v = makeVideo(src); fr.appendChild(v);
    if (corner) fr.appendChild(el("span", "hd-corner", corner));
    GROUPS[group].videos.push(v); GROUPS[group].nodes.push(fr);
    return fr;
  }
  function percTile(list) {
    var fr = el("div", "hd-tile hd-perc");
    list.forEach(function (p) {
      var c = el("div", "hd-perc-cell"), v = makeVideo(p.video); c.appendChild(v);
      if (p.label) c.appendChild(el("span", "hd-tag", p.label));
      GROUPS.sample.videos.push(v); fr.appendChild(c);
    });
    if (list.length > 2) fr.classList.add("hd-perc-2x2");
    GROUPS.sample.nodes.push(fr);
    return fr;
  }
  function arrow(cls) {
    var a = el("div", "hd-arrow" + (cls ? " " + cls : "")); a.setAttribute("aria-hidden", "true");
    a.innerHTML = '<svg viewBox="0 0 22 14"><path d="M2 7H19M13 2L19 7L13 12"/></svg>';
    return a;
  }

  function crop(k) {
    var f = el("figure", "hd-crop"), inner = el("div", "hd-crop-in"), c = CROPS[k];
    inner.style.setProperty("--hd-fx", c.x); inner.style.setProperty("--hd-fw", c.w);
    inner.style.setProperty("--hd-fh", FIG_H); inner.style.setProperty("--hd-full", FIG_W);
    var img = el("img"); img.src = FIG; img.alt = TITLES[k]; img.decoding = "async";
    inner.appendChild(img); f.appendChild(inner);
    return f;
  }

  function init() {
    var host = document.getElementById("hd-flow");
    if (!host) return;
    var fig = el("figure", "hd-fig"), img = el("img");
    img.src = FIG; img.alt = TITLES.map(function (t, i) { return (i + 1) + " " + t; }).join(", "); img.decoding = "async";
    fig.appendChild(img); host.appendChild(fig);
    var crops = el("div", "hd-crops"); CROPS.forEach(function (c, k) { crops.appendChild(crop(k)); }); host.appendChild(crops);

    var items = [];
    if (S.real) items.push([tile(S.real, "Real video", "sample"), "arrow"]);
    if (S.perception && S.perception.length) items.push([percTile(S.perception), "arrow"]);
    if (S.init) items.push([tile(S.init, "Initial proxy", "sample"), "arrow"]);
    if (S.gold) items.push([tile(S.gold, "Verified gold", "sample"), "pair"]);
    if (S.auto) items.push([tile(S.auto, "Automated, after distillation", "sample"), "pair"]);
    var row = el("div", "hd-ex");
    row.style.setProperty("--hd-n", items.length);
    items.forEach(function (it, i) {
      if (i > 0) row.appendChild(it[1] === "pair" && items[i - 1][1] === "pair" ? el("div", "hd-gap") : arrow());
      row.appendChild(it[0]);
    });
    host.appendChild(row);

    var mw = el("div", "hd-mosaic-wrap"), mos = tile(opt("mosaic"), null, "scale", "hd-mosaic");
    mos.style.setProperty("--hd-mrows", opt("mosaicRows")); mos.style.setProperty("--hd-mgrid", opt("mosaicGrid"));
    mw.appendChild(mos);
    var count = el("p", "hd-count"); count.appendChild(el("b", null, opt("count"))); count.appendChild(document.createTextNode(" clips"));
    mw.appendChild(count);
    host.appendChild(mw);

    var clock = GROUPS.sample.videos[0];
    if (clock) clock.addEventListener("loadedmetadata", function () {
      if (clock.videoWidth && clock.videoHeight) row.style.setProperty("--hd-ar", clock.videoWidth + " / " + clock.videoHeight);
    });
    var mv = GROUPS.scale.videos[0];
    mv.addEventListener("loadedmetadata", function () {
      if (mv.videoWidth && mv.videoHeight) mos.style.setProperty("--hd-mar", mv.videoWidth + " / " + mv.videoHeight);
    });

    Object.keys(GROUPS).forEach(function (n) {
      var d = GROUPS[n], g = new SyncGroup(d.videos);
      GROUPS[n] = g; window.__HD = window.__HD || {}; window.__HD[n] = g;
      d.nodes.forEach(function (node) { node.__hdGroup = g; nearObs.observe(node); visObs.observe(node); });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
