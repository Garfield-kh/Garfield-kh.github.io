(function () {
  "use strict";

  var VID = "videos/", AS = "assets/";
  var Y0 = 12.5, Y1 = 90.66;
  var FIGS = [
    { id: "a", title: "(a) Proxy-to-video", svg: AS + "arch_a_dark.svg", svgLight: AS + "arch_a.svg", x0: 0, x1: 228.6,
      ins: [
        { tag: "Proxy", src: VID + "p2v_driving_01_proxy.mp4", ar: 480 / 276, tail: [45.6, 33.1] },
        { tag: "First frame", img: AS + "p2v_driving_01_frame0.jpg", ar: 480 / 276, tail: [41.3, 61.0] }
      ],
      outs: [
        { tag: "Video", src: VID + "p2v_driving_01_multi.mp4", ar: 480 / 276, tip: [228.1, 61.0], note: "Baseline (multi-domain)" },
        { tag: "Real video", src: VID + "p2v_driving_01_real.mp4", ar: 480 / 276, gt: true }
      ] },
    { id: "b", title: "(b) Video-to-proxy", svg: AS + "arch_b_dark.svg", svgLight: AS + "arch_b.svg", x0: 279, x1: 446,
      ins: [
        { tag: "Frames", src: VID + "v2p_driving_03_input.mp4", ar: 400 / 226, tail: [324.5, 34.4] }
      ],

      outs: [
        { tag: "Proxy", src: VID + "v2p_driving_03_multi.mp4", ar: 400 / 227, half: true, tip: [444.6, 51.5], note: "Baseline (multi-domain)" },
        { tag: "Gold proxy", src: VID + "v2p_driving_03_gold.mp4", ar: 400 / 227, half: true, gt: true }
      ] }
  ];
  var CELL = 190, HGAP = 8, GAP_IN = 0, GAP_OUT = 4, VGAP = 10, NARROW = 760;

  var NS = "http://www.w3.org/2000/svg";
  function el(t, c) { var e = document.createElement(t); if (c) e.className = c; return e; }
  function mkVideo(src) {
    var v = el("video"); v.muted = true; v.loop = true; v.playsInline = true; v.preload = "auto";
    v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("loop", ""); v.setAttribute("autoplay", "");
    v.src = src; return v;
  }
  function cell(s, role) {
    var c = el("div", "ar-cell ar-" + role + (s.gt ? " ar-gt" : "") + (s.half ? " ar-half" : ""));
    var box = el("div", "ar-box"); box.style.aspectRatio = String(s.ar);
    var m;
    if (s.img) { m = el("img"); m.src = s.img; m.alt = s.tag; } else m = mkVideo(s.src);
    box.appendChild(m);
    box.appendChild(el("span", "ar-tag")).textContent = s.tag;
    c.appendChild(box);
    if (s.note) c.appendChild(el("div", "ar-note")).textContent = s.note;
    c._m = m; c._s = s; return c;
  }
  var host = document.getElementById("ar-figs");
  if (!host) return;
  var legend = el("div", "ar-legend");
  legend.innerHTML = '<span class="ar-key ar-trained"></span>trained<span class="ar-key ar-frozen"></span>frozen';
  host.appendChild(legend);

  var built = FIGS.map(function (f) {
    var fig = el("figure", "ar-card ar-fig-" + f.id);
    fig.appendChild(el("figcaption", "ar-title")).textContent = f.title;
    var stage = el("div", "ar-stage");
    var dia = el("img", "ar-dia"); dia.src = f.svg; dia.alt = f.title; stage.appendChild(dia);
    var wires = document.createElementNS(NS, "svg"); wires.setAttribute("class", "ar-wires"); stage.appendChild(wires);
    var ins = f.ins.map(function (s) { var c = cell(s, "in"); stage.appendChild(c); return c; });
    var outs = f.outs.map(function (s) { var c = cell(s, "out"); stage.appendChild(c); return c; });
    fig.appendChild(stage); host.appendChild(fig);
    var vids = ins.concat(outs).map(function (c) { return c._m; }).filter(function (m) { return m.tagName === "VIDEO"; });
    sync(fig, vids);
    return { f: f, fig: fig, stage: stage, dia: dia, wires: wires, ins: ins, outs: outs };
  });

  function layout() {
    var W = built[0].stage.clientWidth;
    if (!W) return;
    var narrow = W < NARROW;
    var S;
    if (narrow) S = W / (FIGS[0].x1 - FIGS[0].x0);

    var NOUT = Math.max.apply(null, FIGS.map(function (f) { return f.outs.length; }));
    var OUTL = W - NOUT * CELL - (NOUT - 1) * HGAP, MIDL = CELL + GAP_IN, MIDW = OUTL - GAP_OUT - MIDL;
    if (!narrow) S = Math.min.apply(null, FIGS.map(function (f) { return MIDW / (f.x1 - f.x0); }));
    built.forEach(function (b) {
      var f = b.f, dw = (f.x1 - f.x0) * S, dh = (Y1 - Y0) * S;
      b.stage.classList.toggle("ar-narrow", narrow);
      var cw = CELL, nO = f.outs.length;
      var X = function (x) { return (x - f.x0) * S; }, Y = function (y) { return (y - Y0) * S; };
      if (narrow) {
        b.dia.style.cssText = "position:relative;display:block;width:" + dw + "px;height:" + dh + "px;margin:0 auto";
        b.ins.concat(b.outs).forEach(function (c) { c.style.cssText = ""; });
        b.stage.style.height = ""; b.wires.style.display = "none";
        return;
      }
      var left = 0;
      var dx = MIDL + (MIDW - dw) / 2;

      var hs = b.ins.map(function (c) { return cw / c._s.ar + (c._s.note ? 22 : 0); });
      var colH = hs.reduce(function (a, h) { return a + h; }, 0) + VGAP * (hs.length - 1);
      var ym = b.ins.reduce(function (a, c) { return a + Y(c._s.tail[1]); }, 0) / b.ins.length;
      var top0 = ym - colH / 2;

      var outH = Math.max.apply(null, b.outs.map(function (c) { return cw / c._s.ar + (c._s.note ? 22 : 0); }));
      var oy = Y(b.outs[0]._s.tip[1]) - 0.5 * (cw / b.outs[0]._s.ar);
      var minY = Math.min(0, top0, oy), dy = -minY;
      var maxY = Math.max(dh, top0 + colH, oy + outH) + dy;
      b.stage.style.height = Math.ceil(maxY) + "px";
      b.dia.style.cssText = "position:absolute;left:" + dx + "px;top:" + dy + "px;width:" + dw + "px;height:" + dh + "px";
      var y = top0 + dy, path = "";
      b.ins.forEach(function (c, i) {
        c.style.cssText = "position:absolute;left:" + left + "px;top:" + y + "px;width:" + cw + "px";
        var cy = y + (cw / c._s.ar) / 2, cx = left + cw;
        var tx = dx + X(c._s.tail[0]), ty = dy + Y(c._s.tail[1]);
        var xm = cx + (tx - cx) * (b.ins.length > 1 ? (i ? 0.62 : 0.38) : 0.5);
        var ch = cw / c._s.ar;
        if (ty > y + 10 && ty < y + ch - 10) path += "M" + cx + " " + ty + "H" + (tx + 0.5);
        else path += "M" + cx + " " + cy + "H" + xm + "V" + ty + "H" + (tx + 0.5);
        y += hs[i] + VGAP;
      });
      b.outs.forEach(function (c, i) {
        c.style.cssText = "position:absolute;left:" + (OUTL + i * (cw + HGAP)) + "px;top:" + (oy + dy) + "px;width:" + cw + "px";
      });

      var px = dx + X(b.outs[0]._s.tip[0]), py = dy + Y(b.outs[0]._s.tip[1]);
      if (OUTL - px > 12) path += "M" + (px - 0.5) + " " + py + "H" + OUTL + "M" + (OUTL - 6) + " " + (py - 4) + "L" + OUTL + " " + py + "L" + (OUTL - 6) + " " + (py + 4);
      b.wires.style.display = "";
      b.wires.setAttribute("width", W); b.wires.setAttribute("height", Math.ceil(maxY));
      b.wires.innerHTML = '<path d="' + path + '" fill="none" style="stroke:var(--ar-wire)" stroke-width="' + Math.max(1.2, 0.6 * S).toFixed(2) + '"/>';
    });
  }
  layout();
  window.addEventListener("resize", layout);
  if ("ResizeObserver" in window) new ResizeObserver(layout).observe(host);

  function sync(root, vids) {

    if (!vids.length) return;
    var vs = new VSync(vids), on = false;
    vs.restart();
    function upd() { if (on && !document.hidden) vs.start(); else vs.stop(); }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { on = es[0].isIntersecting && es[0].intersectionRatio >= 0.05; upd(); }, { threshold: [0, 0.05, 0.2] }).observe(root);
    } else { on = true; }
    document.addEventListener("visibilitychange", upd);
    upd();
  }
})();
