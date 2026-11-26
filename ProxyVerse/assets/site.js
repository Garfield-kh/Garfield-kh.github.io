(function () {
  "use strict";
  var MEDIA = window.MEDIA || {};
  var REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var H3_ON = typeof SHOW_H3 !== "undefined" && SHOW_H3 === true;
  var VIEWS_ON = typeof SHOW_VIEWS !== "undefined" && SHOW_VIEWS === true;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function byId(id) { return document.getElementById(id); }
  function meta(src) { return MEDIA[src] || { w: 16, h: 9, frames: 49, fps: 15 }; }
  function makeVideo(src, cls) {
    var v = document.createElement("video");
    v.muted = true; v.playsInline = true;
    v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
    v.setAttribute("preload", "none");
    v.dataset.src = V + src;
    var m = meta(src);
    v.style.aspectRatio = m.w + " / " + m.h;
    v.width = m.w; v.height = m.h;
    if (cls) v.className = cls;
    return v;
  }

  var SCOPE = null;
  function onDispose(fn) { if (SCOPE) SCOPE.push(fn); }
  function slot(host) {
    var items = [];
    function clear() { var d = items; items = []; d.forEach(function (f) { try { f(); } catch (e) {} }); host.innerHTML = ""; }
    onDispose(clear);
    return {
      show: function (build) {
        clear();
        var prev = SCOPE; SCOPE = items;
        try { build(host); } finally { SCOPE = prev; }
      }
    };
  }

  var GROUPS = [];
  function SyncGroup(root, videos, srcs, opts) {
    opts = opts || {};
    this.root = root; this.videos = videos; this.loaded = false; this.visible = false;
    this.userPaused = false; this.playing = false; this.scrubbing = false; this.disposed = false;
    var ms = srcs.map(meta);
    this.fps = ms[0].fps || 15;
    this.frames = Math.min.apply(null, ms.map(function (m) { return m.frames; }));
    this.duration = this.frames / this.fps;

    this.timeSync = !!opts.timeSync;
    if (this.timeSync) {
      this.duration = Math.min.apply(null, ms.map(function (m) { return m.frames / m.fps; }));
      this.fps = 10; this.frames = Math.round(this.duration * 10) + 1;
    }
    this.onWrap = opts.onWrap || null;
    this.ui = null;
    if (opts.controls === true) this.ui = this.buildControls(opts.controlsHost || root);
    var self = this, master = videos[0];
    this.vs = null;
    master.addEventListener("seeked", function () { self.updateUI(); });
    GROUPS.push(this);
    onDispose(function () { self.dispose(); });
  }
  SyncGroup.prototype.load = function () {
    if (this.loaded || this.disposed) return;
    this.loaded = true;
    this.videos.forEach(function (v) { v.preload = "auto"; v.src = v.dataset.src; });
  };
  SyncGroup.prototype.dispose = function () {
    if (this.disposed) return;
    this.disposed = true; this.playing = false;
    if (this.vs) this.vs.dispose();
    this.videos.forEach(function (v) { try { v.pause(); v.removeAttribute("src"); v.load(); } catch (e) {} });
    if (this.node) { nearObs.unobserve(this.node); visObs.unobserve(this.node); }
    var i = GROUPS.indexOf(this); if (i >= 0) GROUPS.splice(i, 1);
  };
  SyncGroup.prototype.frameOf = function (t) {
    if (this.timeSync) return Math.max(0, Math.min(this.frames - 1, Math.round(t * 10)));
    return Math.max(0, Math.min(this.frames - 1, Math.floor(t * this.fps + 1e-3)));
  };

  SyncGroup.prototype.play = function () {
    if (this.disposed) return;
    this.load();
    this.playing = true;
    if (!this.vs) {
      var self = this;
      this.vs = new VSync(this.videos, {
        onTick: function (t) { if (!self.scrubbing) self.showFrame(self.frameOf(t)); },
        onWrap: function () { if (self.onWrap) self.onWrap(); }
      });
      this.vs.restart();
    }
    this.vs.start();
    this.updateButton();
  };
  SyncGroup.prototype.pause = function () {
    this.playing = false;
    if (this.vs) this.vs.stop(); else this.videos.forEach(function (v) { v.pause(); });
    this.updateButton();
  };
  SyncGroup.prototype.seekFrame = function (f) {
    this.load();
    f = Math.max(0, Math.min(this.frames - 1, f));
    var t = this.timeSync ? Math.min(f / 10, this.duration - 0.03) : (f + 0.5) / this.fps;
    this.videos.forEach(function (v) {
      var d = isFinite(v.duration) && v.duration > 0 ? v.duration : t + 1;
      try { v.currentTime = Math.min(t, Math.max(0, d - 0.01)); } catch (e) {}
    });
    this.showFrame(f);
  };
  SyncGroup.prototype.buildControls = function (host) {
    var self = this;
    var c = el("div", "ctl");
    var bPlay = el("button", "btn play"); bPlay.type = "button"; bPlay.setAttribute("aria-label", "Play or pause");
    bPlay.innerHTML = '<span class="i-play" aria-hidden="true"></span>';
    var bPrev = el("button", "btn", "‹"); bPrev.type = "button"; bPrev.setAttribute("aria-label", "Previous frame");
    var bNext = el("button", "btn", "›"); bNext.type = "button"; bNext.setAttribute("aria-label", "Next frame");
    var r = el("input"); r.type = "range"; r.min = 0; r.max = this.frames - 1; r.value = 0;
    r.setAttribute("aria-label", "Frame");
    var lab = el("span", "fr", this.timeSync ? "0.0 s / " + ((this.frames - 1) / 10).toFixed(1) + " s" : "0 / " + (this.frames - 1));
    c.appendChild(bPlay); c.appendChild(bPrev); c.appendChild(bNext); c.appendChild(r); c.appendChild(lab);
    host.appendChild(c);
    bPlay.addEventListener("click", function () {
      if (self.playing) { self.userPaused = true; self.pause(); }
      else { self.userPaused = false; self.play(); }
    });
    function nudge(d) { self.userPaused = true; self.pause(); self.seekFrame(+r.value + d); }
    bPrev.addEventListener("click", function () { nudge(-1); });
    bNext.addEventListener("click", function () { nudge(1); });
    r.addEventListener("input", function () { self.scrubbing = true; self.userPaused = true; self.pause(); self.seekFrame(+r.value); });
    r.addEventListener("change", function () { self.scrubbing = false; });
    return { play: bPlay, range: r, label: lab };
  };
  SyncGroup.prototype.showFrame = function (f) {
    if (!this.ui) return;
    this.ui.range.value = f;
    this.ui.range.style.setProperty("--p", (100 * f / Math.max(1, this.frames - 1)) + "%");
    this.ui.label.textContent = this.timeSync ? (f / 10).toFixed(1) + " s / " + ((this.frames - 1) / 10).toFixed(1) + " s"
      : "frame " + f + " / " + (this.frames - 1);
  };
  SyncGroup.prototype.updateUI = function () {
    if (!this.scrubbing && !this.playing) this.showFrame(this.frameOf(this.videos[0].currentTime));
  };
  SyncGroup.prototype.updateButton = function () {
    if (this.ui) this.ui.play.classList.toggle("on", this.playing);
  };

  function activate(g, list, k) {
    list.forEach(function (v, i) {
      v.classList.toggle("on", i === k);
      v.__idle = i !== k;
      if (v.__idle) { v.pause(); return; }
      if (g && g.vs && g.vs.state === "run") g.vs.state = "hold";
    });
  }

  var nearObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting && en.target.__group) en.target.__group.load(); });
  }, { rootMargin: "0px" });

  var visObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var g = en.target.__group; if (!g) return;
      g.visible = en.isIntersecting && en.intersectionRatio >= 0.15;
      g.visArea = en.isIntersecting ? en.intersectionRect.height : 0;
    });
    arbitrate();
  }, { threshold: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1] });

  function arbitrate() {
    var best = null, bs = -1, bt = 0, H = window.innerHeight;
    GROUPS.forEach(function (g) {
      if (!g.visible || !g.node) return;
      var r = g.node.getBoundingClientRect(), vh = Math.min(r.bottom, H) - Math.max(r.top, 0);
      var sc = Math.round(20 * vh / Math.max(1, Math.min(r.height, H))) / 20;
      if (sc > bs || (sc === bs && r.top < bt)) { best = g; bs = sc; bt = r.top; }
    });
    GROUPS.forEach(function (g) {
      if (g === best) { if (!g.userPaused && !document.hidden && !g.playing) g.play(); }
      else if (g.playing) g.pause();
    });
  }
  function observe(node, group) {
    node.__group = group; group.node = node;
    nearObs.observe(node);
    visObs.observe(node);
  }

  function tabBar(host, labels, onSelect, cls) {
    var bar = el("div", "tabs" + (cls ? " " + cls : ""));
    bar.setAttribute("role", "tablist");
    var cur = -1;
    var btns = labels.map(function (l, i) {
      var b = el("button", "tab", l); b.type = "button"; b.setAttribute("role", "tab");
      b.addEventListener("click", function () { select(i, true); });
      bar.appendChild(b);
      return b;
    });
    function select(k, user) {
      btns.forEach(function (b, i) { b.classList.toggle("on", i === k); b.setAttribute("aria-selected", i === k ? "true" : "false"); });
      cur = k;
      onSelect(k, user);
    }
    host.appendChild(bar);
    return { select: select, btns: btns, cur: function () { return cur; } };
  }
  function tabSlot(host, groups, build, cls) {
    var head = el("div"); host.appendChild(head);
    var body = el("div", "tab-body"); host.appendChild(body);
    var s = slot(body);
    var t = tabBar(head, groups.map(function (g) { return g.tab; }), function (k) {
      s.show(function (h) { build(h, groups[k], k); });
    }, cls);
    t.select(0);
    return t;
  }

  function picker(host, groups, onPick) {
    var box = el("div", "picker");
    var pills = [];
    groups.forEach(function (g, gi) {
      var gEl = el("div", "pg");
      if (g.label) gEl.appendChild(el("span", "pg-label", g.label));
      if (g.label) gEl.setAttribute("data-group", g.label);
      g.items.forEach(function (it, ii) {
        var b = el("button", "pill" + (it.type ? " t-" + it.type : ""));
        b.type = "button";
        if (it.type) b.appendChild(el("i", "pill-dot"));
        b.appendChild(document.createTextNode(it.label));
        if (it.title) b.title = it.title;
        b.addEventListener("click", function () { select(gi, ii, true); });
        gEl.appendChild(b);
        pills.push({ gi: gi, ii: ii, b: b });
      });
      box.appendChild(gEl);
    });
    function select(gi, ii, user) {
      pills.forEach(function (p) { p.b.classList.toggle("on", p.gi === gi && p.ii === ii); });
      onPick(gi, ii, user);
    }
    host.appendChild(box);
    return { select: select };
  }
  function pickerPlayer(host, groups, build, prefix) {
    var ph = el("div"), pl = el("div", "player");
    host.appendChild(ph); host.appendChild(pl);
    var s = slot(pl);
    var p = picker(ph, groups, function (gi, ii, user) {
      s.show(function (h) { build(h, groups[gi], groups[gi].items[ii], gi, ii, user); });
    });
    p.select(0, 0, false);
    return p;
  }

  function cellCls(c) {
    return "cell" + (/^Baseline/.test(c.label) ? " ours" : "") + (/gold/i.test(c.label) ? " gold" : "") + (c.cls ? " " + c.cls : "");
  }
  function compareBlock(host, item, extraCls) {
    var n = item.cols.length;
    var b = el("figure", "cmp n" + n + (extraCls ? " " + extraCls : ""));
    if (item.title) b.appendChild(el("figcaption", "cmp-title", item.title));
    if (item.lead) b.appendChild(el("p", "cmp-lead", item.lead));
    var grid = el("div", "grid");
    var vids = [], srcs = [];
    item.cols.forEach(function (c) {
      var cell = el("div", cellCls(c));
      cell.appendChild(el("div", "lab", c.label));
      var v = makeVideo(c.src);
      cell.appendChild(v); grid.appendChild(cell);
      vids.push(v); srcs.push(c.src);
    });
    b.appendChild(grid);
    if (item.master) { vids.unshift(vids.splice(item.master, 1)[0]); srcs.unshift(srcs.splice(item.master, 1)[0]); }
    var g = new SyncGroup(b, vids, srcs, { timeSync: !!item.timeSync, controls: item.controls });
    if (item.caption) b.appendChild(el("p", "cap", item.caption));
    host.appendChild(b);
    observe(b, g);
    return b;
  }

  function stats(host) {
    STATS.forEach(function (s) {
      var c = el("div", "stat" + (s.text ? " stat-text" : ""));
      var n = el("div", "stat-num");
      n.textContent = s.text ? s.text : show(s.value, s.format) + (s.suffix || "");
      c.appendChild(n); c.appendChild(el("div", "stat-lab", s.label));
      host.appendChild(c);
    });
    function show(v, f) { return f === "int" ? Math.round(v).toLocaleString("en-US") : v.toFixed(+f); }
  }

  function wall(host) {
    if (typeof WALL === "undefined") return;
    var COLS = WALL.cols || 1, ROWS = WALL.rows || 1;
    var box = el("div", "wall-box");
    var vr = makeVideo(WALL.real, "wall-v"), vp = makeVideo(WALL.proxy, "wall-v wall-p");
    var cv = el("canvas", "wall-c"); cv.setAttribute("aria-hidden", "true");
    [vr, vp, cv].forEach(function (n) { box.appendChild(n); });
    host.appendChild(box);
    var leg = el("div", "wall-legend");
    leg.appendChild(el("span", "", "Real video")); leg.appendChild(el("i", "wall-legend-line")); leg.appendChild(el("span", "", "Proxy"));
    host.appendChild(leg);
    [vr, vp].forEach(function (v) { v.preload = "auto"; v.src = v.dataset.src; });
    var ws = new VSync([vr, vp]); ws.restart();
    window.__WALLSYNC = ws;
    var ctx = cv.getContext("2d");
    var MW = vr.width, MH = vr.height, TW = MW / COLS, TH = MH / ROWS;

    var PER = WALL.period || 7500, CD = WALL.colDelay || 0, RD = WALL.rowDelay || 0;
    var tiles = [];
    for (var i = 0; i < COLS * ROWS; i++) {
      var c = i % COLS, r = Math.floor(i / COLS);
      tiles.push({ c: c, r: r, T: PER, ph: (1 - ((c * CD + r * RD) % PER) / PER) % 1 });
    }
    var SK = 0.06;
    function ease(u) { return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
    function pos(ms, t) {
      if (REDUCED) return 0.5;
      var p = ((ms / t.T) + t.ph) % 1, lo = 0.15, hi = 0.85;
      if (p < .4) return lo + (hi - lo) * ease(p / .4);
      if (p < .5) return hi;
      if (p < .9) return hi - (hi - lo) * ease((p - .5) / .4);
      return lo;
    }
    var W = 0, H = 0, dpr = 1;
    function size() {
      var r = box.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.round(r.width * dpr); H = Math.round(r.height * dpr);
      if (cv.width !== W) cv.width = W;
      if (cv.height !== H) cv.height = H;
    }
    window.addEventListener("resize", size);
    var info = { frames: 0, u: [] };
    function draw(now) {
      if (vr.readyState < 2 || vp.readyState < 2 || !W || !H) return;
      var s = Math.max(W / MW, H / MH), ox = (W - MW * s) / 2, oy = (H - MH * s) / 2;
      ctx.drawImage(vr, 0, 0, MW, MH, ox, oy, MW * s, MH * s);
      var tw = TW * s, th = TH * s, lw = Math.max(1.5, 2 * dpr);
      info.u = [];
      for (var i = 0; i < tiles.length; i++) {
        var t = tiles[i], x0 = ox + t.c * tw, y0 = oy + t.r * th;
        if (x0 > W || x0 + tw < 0 || y0 > H || y0 + th < 0) { info.u.push(null); continue; }
        var u = pos(now, t), xt = x0 + (u + SK / 2) * tw, xb = x0 + (u - SK / 2) * tw;
        info.u.push(+u.toFixed(3));
        ctx.save();
        ctx.beginPath(); ctx.moveTo(xt, y0); ctx.lineTo(x0 + tw, y0); ctx.lineTo(x0 + tw, y0 + th); ctx.lineTo(xb, y0 + th); ctx.closePath();
        ctx.clip();
        ctx.drawImage(vp, t.c * TW, t.r * TH, TW, TH, x0, y0, tw, th);
        ctx.restore();
        ctx.save();
        ctx.beginPath(); ctx.rect(x0, y0, tw, th); ctx.clip();
        ctx.beginPath(); ctx.moveTo(xt, y0); ctx.lineTo(xb, y0 + th);
        ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = lw; ctx.shadowColor = "rgba(0,0,0,.35)"; ctx.shadowBlur = 4 * dpr;
        ctx.stroke();
        ctx.restore();
      }
      info.frames++;
    }
    var visible = false, raf = 0;
    function frame(now) {
      raf = 0;
      if (!visible || document.hidden) return;
      draw(now);
      raf = requestAnimationFrame(frame);
    }
    function start() { if (!raf) raf = requestAnimationFrame(frame); }
    function play() { ws.start(); }
    new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting;
      if (visible && !document.hidden) { size(); play(); start(); } else ws.stop();
    }).observe(box);
    document.addEventListener("visibilitychange", function () { if (document.hidden) ws.stop(); else if (visible) { play(); start(); } });
    size(); play();
    window.__WALL = info;
  }

  function dataset(host) {
    var top = el("div", "ds-top");
    var tabsHost = el("div", "ds-tabs"); top.appendChild(tabsHost);
    var nav = el("div", "ds-nav");
    var bPrev = el("button", "btn", "\u2039"); bPrev.type = "button"; bPrev.setAttribute("aria-label", "Previous example");
    var bNext = el("button", "btn", "\u203a"); bNext.type = "button"; bNext.setAttribute("aria-label", "Next example");
    var dots = el("div", "ds-dots");
    nav.appendChild(bPrev); nav.appendChild(dots); nav.appendChild(bNext);
    top.appendChild(nav);
    host.appendChild(top);
    var body = el("div", "ds-body"); host.appendChild(body);
    var s = slot(body), dom = 0, cur = 0, auto = true, loops = 0, dl = [];
    var tb = tabBar(tabsHost, DATASET.map(function (d) { return d.title; }), function (k, user) {
      if (user) auto = false;
      dom = k; buildDots(); show(0);
    }, "tabs-domain");
    tb.btns.forEach(function (b, i) { var d = el("i", "dot dom-" + DATASET[i].dom); b.insertBefore(d, b.firstChild); });
    function buildDots() {
      dots.innerHTML = "";
      dl = DATASET[dom].items.map(function (it, i) {
        var b = el("button", "ds-dot"); b.type = "button"; b.setAttribute("aria-label", "Example " + (i + 1));
        b.addEventListener("click", function () { auto = false; show(i); });
        dots.appendChild(b); return b;
      });
    }
    function show(k) {
      var d = DATASET[dom];
      cur = (k + d.items.length) % d.items.length; loops = 0;
      dl.forEach(function (b, i) { b.classList.toggle("on", i === cur); });
      body.className = "ds-body ds-" + d.dom;
      s.show(function (hh) {
        var blk = compareBlock(hh, { cols: d.items[cur].cols }, "ds");
        blk.__group.onWrap = function () {
          if (!auto || ++loops < 2) return;
          if (cur + 1 < d.items.length) show(cur + 1);
          else tb.select((dom + 1) % DATASET.length);
        };
      });
    }
    bPrev.addEventListener("click", function () { auto = false; show(cur - 1); });
    bNext.addEventListener("click", function () { auto = false; show(cur + 1); });
    tb.select(0);
  }

  var SHORT = { "Outdoor walking": "Outdoor", "Indoor egocentric": "Indoor" };
  function domName(t) { return SHORT[t] || t; }

  function resP2V(panel) {
    var groups = P2V_GROUPS.map(function (g) {
      return { label: domName(g.tab), note: g.note, domain: g.tab,
        items: g.items.map(function (it, i) {
          var item = it;
          if (!H3_ON) { item = {}; for (var k in it) item[k] = it[k];
            item.cols = it.cols.filter(function (c) { return c.label !== COL.h3; }); }
          return { label: String(i + 1), title: it.title, item: item }; }) };
    });
    pickerPlayer(panel, groups, function (h, g, it) {
      var o = { title: domName(g.domain) + " · " + it.item.title, cols: it.item.cols, caption: g.note };
      compareBlock(h, o, "p2v");
    }, "P");
  }
  function resH3(panel) {
    var groups = H3_GROUPS.map(function (g) {
      return { label: g.label, items: g.idx.map(function (j, i) { return { label: String(i + 1), title: H3_ITEMS[j].title, item: H3_ITEMS[j] }; }) };
    });
    pickerPlayer(panel, groups, function (h, g, it) {
      compareBlock(h, { title: it.item.title, caption: it.item.caption, cols: it.item.cols }, "h3");
    }, "H");
  }
  function resV2P(panel) {
    var groups = V2P_GROUPS.map(function (g) {
      return { label: domName(g.tab), domain: g.tab, items: g.items.map(function (it, i) { return { label: String(i + 1), title: it.title, item: it }; }) };
    });
    pickerPlayer(panel, groups, function (h, g, it) {
      compareBlock(h, { title: domName(g.domain) + " · " + it.item.title, cols: it.item.cols, caption: it.item.camOnly ? "" : V2P_CAPTION }, "v2p");
    }, "V");
  }

  function editCard(host, item) {

    var card = el("figure", "ed-card" + (item.h3 ? " h3-e" : "") + (item.original.h3 ? " h3-o" : ""));
    var vids = [], srcs = [];
    [["Original", item.original.proxy, item.original.gen, item.original.h3], ["Edit: " + item.label, item.proxy, item.gen, item.h3]].forEach(function (r, ri) {
      var row = el("div", "ed-row" + (ri ? " ed-edit" : ""));
      row.appendChild(el("div", "ed-rowlab", r[0]));
      var grid = el("div", "grid ed-grid2" + (r[3] ? " ed-grid3" : ""));
      var cs = [["Proxy (control)", r[1], ""], ["Baseline (multi-domain), generated", r[2], " ours"]];
      if (r[3]) cs.push([(ri && item.h3Label) || COL.h3, r[3], ""]);
      cs.forEach(function (c) {
        var cell = el("div", "cell" + c[2]);
        cell.appendChild(el("div", "lab", c[0]));
        var v = makeVideo(c[1]); cell.appendChild(v); grid.appendChild(cell);
        vids.push(v); srcs.push(c[1]);
      });
      row.appendChild(grid);
      if (ri && r[3] && item.h3Note) row.appendChild(el("p", "cap ed-h3note", item.h3Note));
      card.appendChild(row);
    });
    var g = new SyncGroup(card, vids, srcs);
    host.appendChild(card);
    observe(card, g);
  }
  function resEditing(panel) {
    var groups = EDIT_GROUPS.map(function (g) {
      return { label: g.label, items: g.items.map(function (it) { return { label: it.label, title: it.title, item: it }; }) };
    });
    pickerPlayer(panel, groups, function (h, g, it) { editCard(h, it.item); }, "E");
  }

  function loopCard(host, item, e) {
    var b = el("figure", "cmp n4 loop-card");
    var grid = el("div", "grid loop-grid");
    var vids = [], srcs = [];
    [["Real video", item.real, ""], ["Predicted proxy", item.proxy, ""], ["Edited proxy", e.eproxy, ""], ["Generated video", e.gen, " ours"]].forEach(function (c, i) {
      var cell = el("div", "cell" + c[2]);
      var lab = el("div", "lab"); lab.appendChild(el("i", "lk", String(i + 1))); lab.appendChild(el("span", null, c[0]));
      cell.appendChild(lab);
      var v = makeVideo(c[1]); cell.appendChild(v); grid.appendChild(cell);
      vids.push(v); srcs.push(c[1]);
    });
    b.appendChild(grid);
    var g = new SyncGroup(b, vids, srcs);
    host.appendChild(b);
    observe(b, g);
  }
  function resLoop(panel) {
    var groups = [], byTab = {};
    LOOP_ITEMS.forEach(function (it) {
      var g = byTab[it.tab]; if (!g) { g = byTab[it.tab] = { label: it.tab, items: [] }; groups.push(g); }
      it.endings.forEach(function (e) { g.items.push({ label: e.label, item: it, e: e }); });
    });
    pickerPlayer(panel, groups, function (h, g, it) { loopCard(h, it.item, it.e); }, "L");
  }
  function resViews(panel) {

    var groups = VIEWS_MODES.map(function (m) {
      return { label: m.tab, items: m.items.map(function (x, i) { return { label: String(i + 1), title: x.title, item: x }; }) };
    });
    pickerPlayer(panel, groups, function (hh, g, it) {
      compareBlock(hh, { title: it.item.title, cols: it.item.cols, master: 2, timeSync: true, caption: VIEWS_NOTE }, "nv3");
    }, "N");
  }

  var RES = [{ id: "p2v", title: "Proxy to video", desc: USE_TEXT.p2v, build: resP2V },
    { id: "editing", title: "Proxy editing", desc: USE_TEXT.editing, build: resEditing },
    { id: "loop", title: "Closing the loop", desc: USE_TEXT.loop, build: resLoop },
    { id: "v2p", title: "Video to proxy", desc: USE_TEXT.v2p, build: resV2P }];
  if (VIEWS_ON) RES.push({ id: "views", title: VIEWS_TAB.title, intro: VIEWS_TAB.intro, desc: VIEWS_TAB.use, build: resViews });
  if (H3_ON) RES.push({ id: "h3", title: "vs MiniMax-H3", desc: USE_TEXT.h3, build: resH3 });

  function results() {
    var host = byId("res-panel"), jump = byId("res-jump");
    RES.forEach(function (r) {
      var a = el("a", "res-jump-a", r.title); a.href = "#r-" + r.id; jump.appendChild(a);
      var sl = el("section", "res-slice"); sl.id = "r-" + r.id;
      sl.setAttribute("data-slice", r.id === "editing" ? "edit" : r.id);
      sl.appendChild(el("h3", "res-stitle", r.title));
      if (r.intro) sl.appendChild(el("p", "res-desc res-intro", r.intro));
      sl.appendChild(el("p", "res-desc", r.desc));
      var body = el("div", "res-sbody"); sl.appendChild(body);
      host.appendChild(sl);
      r.build(body);
    });
  }
  function hashTab(h) {
    h = (h || "").slice(1);
    for (var i = 0; i < RES.length; i++) if (RES[i].id === h) return i;
    return null;
  }
  function goHash() { var k = hashTab(location.hash); if (k != null) { var n = byId("r-" + RES[k].id); if (n) n.scrollIntoView(); } }

  stats(byId("stats"));
  wall(byId("wall"));

  results();
  window.addEventListener("hashchange", goHash);
  if (hashTab(location.hash) != null) setTimeout(goHash, 50);

  var arbT = 0;
  window.addEventListener("scroll", function () { if (!arbT) arbT = setTimeout(function () { arbT = 0; arbitrate(); }, 150); }, { passive: true });
  document.addEventListener("visibilitychange", function () {
    GROUPS.forEach(function (g) {
      if (document.hidden) { if (g.playing) { g.pause(); g.hiddenPause = true; } }
      else if (g.hiddenPause) { g.hiddenPause = false; }
    });
    if (!document.hidden) arbitrate();
  });
  window.__SUPP = { groups: GROUPS, reduced: REDUCED };
})();
