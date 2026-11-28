(function () {
  "use strict";
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var STAGE_MS = 3400;
  var FADE_LEAD = 0.82;

  var FW = 764.13, FH = 217.68, R = 2.6;
  var PANELS = [
    { x: 0.0, y: 0.0, w: 177.3, h: 217.2 },
    { x: 187.3, y: 0.0, w: 261.0, h: 217.2 },
    { x: 458.3, y: 0.0, w: 190.3, h: 217.2 },
    { x: 658.5, y: 0.0, w: 105.6, h: 217.2 }
  ];

  var ARROWS = [
    { x0: 173.4, xh: 184.3, x1: 191.3 },
    { x0: 444.3, xh: 455.3, x1: 462.3 },
    { x0: 644.6, xh: 655.5, x1: 662.5 }
  ];
  var AY0 = 109.1, AY1 = 122.1, SHAFT0 = 0.31, SHAFT1 = 0.69;

  var LOOP = [
    { x: 192.0, y: 58.6, w: 69.9, h: 44.0 },
    { x: 304.6, y: 58.6, w: 69.9, h: 44.0 },
    { x: 304.6, y: 112.4, w: 69.9, h: 44.0 },
    { x: 192.0, y: 112.4, w: 69.9, h: 44.0 }
  ];

  function pct(v, of) { return (v / of * 100).toFixed(3) + "%"; }
  function place(e, b) {
    e.style.left = pct(b.x, FW); e.style.top = pct(b.y, FH); e.style.width = pct(b.w, FW); e.style.height = pct(b.h, FH);
  }

  function notch(e, p) {
    var y0 = pct(AY0 - p.y - 0.6, p.h), y1 = pct(AY1 - p.y + 0.6, p.h), pts = ["0 0", "100% 0"];
    ARROWS.forEach(function (a) { if (a.x0 < p.x + p.w && a.x0 > p.x) { var xr = pct(a.x0 - p.x - 0.3, p.w); pts.push("100% " + y0, xr + " " + y0, xr + " " + y1, "100% " + y1); } });
    pts.push("100% 100%", "0 100%");
    ARROWS.forEach(function (a) { if (a.x1 > p.x && a.x1 < p.x + p.w) { var xl = pct(a.x1 - p.x + 0.3, p.w); pts.push("0 " + y1, xl + " " + y1, xl + " " + y0, "0 " + y0); } });
    if (pts.length > 4) e.style.clipPath = "polygon(" + pts.join(", ") + ")";
  }
  function div(cls) { var e = document.createElement("div"); e.className = cls; e.setAttribute("aria-hidden", "true"); return e; }

  function start() {
    var root = document.querySelector(".hd") || document;
    var fig = root.querySelector(".hd-fig");
    var img = fig && fig.querySelector("img");
    if (!fig || !img) return false;

    var layer = div("hd-anim-layer");
    var masks = [], rings = [], arrows = [], loop = [];
    PANELS.forEach(function (p, k) {
      var m = div("hd-anim-mask"); place(m, p); notch(m, p); layer.appendChild(m); masks.push(m);
      var r = div("hd-anim-ring hd-anim-c" + (k + 1)); place(r, p); layer.appendChild(r); rings.push(r);
    });
    ARROWS.forEach(function (a) {
      var w = div("hd-anim-arrow");
      place(w, { x: a.x0, y: AY0, w: a.x1 - a.x0, h: AY1 - AY0 });
      var h = ((a.xh - a.x0) / (a.x1 - a.x0) * 100).toFixed(2) + "%";
      var s0 = (SHAFT0 * 100) + "%", s1 = (SHAFT1 * 100) + "%";
      w.style.clipPath = "polygon(0 " + s0 + ", " + h + " " + s0 + ", " + h + " 0, 100% 50%, " + h + " 100%, " + h + " " + s1 + ", 0 " + s1 + ")";
      w.appendChild(div("hd-anim-sweep"));
      layer.appendChild(w); arrows.push(w);
    });
    LOOP.forEach(function (b) { var e = div("hd-anim-step"); place(e, b); layer.appendChild(e); loop.push(e); });
    fig.classList.add("hd-anim-on");
    fig.appendChild(layer);

    function fit() {
      var s = img.offsetWidth / FW;
      layer.style.left = img.offsetLeft + "px"; layer.style.top = img.offsetTop + "px";
      layer.style.width = img.offsetWidth + "px"; layer.style.height = img.offsetHeight + "px";
      layer.style.setProperty("--hd-anim-r", (R * s).toFixed(1) + "px");
    }
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(img); else window.addEventListener("resize", fit);
    img.addEventListener("load", fit);

    var CORNER = [[/^real video/i, "1"], [/^initial proxy/i, "1"], [/^verified gold/i, "2"], [/^automated/i, "3 4"]];
    function tileStages(t) {
      var ex = t.getAttribute("data-hd-stage");
      if (ex) return ex.split(/[\s,]+/);
      if (t.classList.contains("hd-perc")) return ["1"];
      if (t.classList.contains("hd-mosaic")) return ["4"];
      var c = t.querySelector(".hd-corner"), txt = c ? c.textContent.trim() : "";
      for (var i = 0; i < CORNER.length; i++) if (CORNER[i][0].test(txt)) return CORNER[i][1].split(" ");
      return [];
    }
    function tiles() {
      var list = [];
      Array.prototype.forEach.call(root.querySelectorAll(".hd-tile, [data-hd-stage]"), function (t) {
        if (t.closest(".hd-fig")) return;
        var st = tileStages(t);
        if (st.length) list.push({ el: t, st: st });
      });
      return list;
    }
    var crops = root.querySelectorAll(".hd-crop");

    var rollRaf = 0;
    function rollCount() {
      var b = root.querySelector(".hd-count b");
      if (!b) return;
      var final = b.getAttribute("data-hd-final") || b.textContent;
      b.setAttribute("data-hd-final", final);
      var n = parseInt(final.replace(/[^0-9]/g, ""), 10);
      if (!isFinite(n) || n <= 0) return;
      var t0 = 0, D = 1100;
      cancelAnimationFrame(rollRaf);
      b.style.minWidth = b.offsetWidth + "px"; b.style.display = "inline-block"; b.style.textAlign = "right";
      function step(now) {
        if (!t0) t0 = now;
        var f = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - f, 3);
        b.textContent = f < 1 ? Math.round(n * e).toLocaleString("en-US") : final;
        if (f < 1) rollRaf = requestAnimationFrame(step);
      }
      rollRaf = requestAnimationFrame(step);
    }

    var cur = -1, stepOn = -1;
    function setStage(k) {
      if (k === cur) return;
      cur = k;
      masks.forEach(function (m, i) { m.classList.toggle("hd-anim-dim", i !== k); });
      rings.forEach(function (r, i) { r.classList.toggle("hd-anim-cur", i === k); });
      Array.prototype.forEach.call(crops, function (c, i) { c.classList.toggle("hd-anim-crop-cur", i === k); c.classList.add("hd-anim-crop", "hd-anim-c" + (i + 1)); });
      var want = String(k + 1);
      tiles().forEach(function (t) {
        var on = t.st.indexOf(want) >= 0;
        t.el.classList.add("hd-anim-tile");
        t.el.classList.toggle("hd-anim-cur", on);
        t.el.classList.toggle("hd-anim-dim", !on);
        [1, 2, 3, 4].forEach(function (j) { t.el.classList.toggle("hd-anim-c" + j, on && j === k + 1); });
      });
      if (k === 3) rollCount();
      setStep(-1);
    }
    function setStep(j) {
      if (j === stepOn) return;
      stepOn = j;
      loop.forEach(function (e, i) { e.classList.toggle("hd-anim-cur", i === j); });
    }
    function sweep(i) {
      var a = arrows[i]; if (!a) return;
      a.classList.remove("hd-anim-go"); void a.offsetWidth; a.classList.add("hd-anim-go");
    }

    var running = false, hover = -1, tStart = 0, swept = false, raf = 0, inView = false;
    function frame(now) {
      if (!running) return;
      if (!tStart) tStart = now;
      var e = now - tStart;
      if (hover < 0) {
        if (e >= STAGE_MS) { setStage((cur + 1) % 4); tStart = now; swept = false; e = 0; }
        if (!swept && e >= STAGE_MS * FADE_LEAD && cur < 3) { sweep(cur); swept = true; }
      }
      if (cur === 1) {
        var q = (e - 250) / ((STAGE_MS - 450) / 4);
        setStep(q >= 0 && q < 4 ? Math.floor(q) : -1);
      }
      raf = requestAnimationFrame(frame);
    }
    function run() {
      var go = inView && !document.hidden;
      if (go === running) return;
      running = go;
      if (go) {
        if (cur < 0) setStage(0);
        tStart = 0; swept = false; raf = requestAnimationFrame(frame);
      } else cancelAnimationFrame(raf);
    }
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (en) {
        en.forEach(function (x) { inView = x.isIntersecting && x.intersectionRatio >= 0.2; });
        run();
      }, { threshold: [0, 0.2, 0.5] }).observe(fig.offsetParent ? fig : (root.querySelector(".hd-crops") || fig));
    } else { inView = true; }
    document.addEventListener("visibilitychange", run);

    function panelAt(clientX) {
      var r = img.getBoundingClientRect(); if (!r.width) return -1;
      var u = (clientX - r.left) / r.width * FW;
      for (var i = 0; i < PANELS.length; i++) if (u >= PANELS[i].x - 4 && u <= PANELS[i].x + PANELS[i].w + 4) return i;
      return -1;
    }
    fig.addEventListener("mousemove", function (ev) {
      var k = panelAt(ev.clientX);
      if (k < 0 || k === hover) return;
      hover = k; setStage(k); tStart = 0;
    });
    fig.addEventListener("mouseleave", function () {
      if (hover < 0) return;
      hover = -1; tStart = 0; swept = false;
    });
    run();
    return true;
  }

  function init() {
    if (start()) return;

    var host = document.getElementById("hd-flow") || document.body, mo = new MutationObserver(function () {
      if (document.querySelector(".hd-fig img")) { mo.disconnect(); start(); }
    });
    mo.observe(host, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
