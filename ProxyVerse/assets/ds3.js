var DS3_VIDEO_DIR = "videos/";
var DS3_LABELS = {"real":"Real video","proxy":"Proxy","view":"3D view"};
var DS3_MIN_SHOW = 9;
var DS3_DOMAINS = [
  { id: "driving", tab: "Driving", items: [
    {"k":"drv_11","ar":1.5,"vr":1.7777777777777777,"v":"drv_11_top.mp4"},
    {"k":"drv_06","ar":1.4970760233918128,"vr":1.7777777777777777,"v":"drv_06_top.mp4"},
    {"k":"drv_12","ar":1.7738095238095237,"vr":1.7777777777777777,"v":"drv_12_top.mp4"},
    {"k":"drv_04","ar":1.7777777777777777,"vr":1.7777777777777777,"v":"drv_04_top.mp4"},
    {"k":"drv_14","ar":1.7738095238095237,"vr":1.7777777777777777,"v":"drv_14_top.mp4"},
    {"k":"drv_10","ar":1.4970760233918128,"vr":1.7777777777777777,"v":"drv_10_top.mp4"},
    {"k":"drv_16","ar":1.5,"vr":1.7777777777777777,"v":"drv_16_top.mp4"},
    {"k":"drv_17","ar":1.5,"vr":1.7777777777777777,"v":"drv_17_top.mp4"},
    {"k":"drv_18","ar":1.7738095238095237,"vr":1.7777777777777777,"v":"drv_18_top.mp4"},
    {"k":"drv_20","ar":1.5,"vr":1.7777777777777777,"v":"drv_20_top.mp4"},
    {"k":"drv_22","ar":1.5023474178403755,"vr":1.7777777777777777,"v":"drv_22_top.mp4"},
    {"k":"drv_24","ar":1.5023474178403755,"vr":1.7777777777777777,"v":"drv_24_top.mp4"},
    {"k":"drv_25","ar":1.5023474178403755,"vr":1.7777777777777777,"v":"drv_25_top.mp4"},
    {"k":"drv_26","ar":1.5023474178403755,"vr":1.7777777777777777,"v":"drv_26_top.mp4"},
    {"k":"drv_28","ar":1.7777777777777777,"vr":1.7777777777777777,"v":"drv_28_top.mp4"} ] },
  { id: "outdoor", tab: "Outdoor", items: [
    {"k":"out_03","ar":1.7777777777777777,"vr":1.7777777777777777},
    {"k":"out_01","ar":1.7777777777777777,"vr":1.7777777777777777},
    {"k":"out_06","ar":1.7777777777777777,"vr":1.7777777777777777},
    {"k":"out_12","ar":1.7777777777777777,"vr":1.7777777777777777},
    {"k":"out_17","ar":1.893491124260355,"vr":1.7777777777777777},
    {"k":"out_18","ar":1.893491124260355,"vr":1.7777777777777777},
    {"k":"out_21","ar":1.893491124260355,"vr":1.7777777777777777},
    {"k":"out_29","ar":1.7777777777777777,"vr":1.7777777777777777},
    {"k":"out_31","ar":1.7777777777777777,"vr":1.7777777777777777},
    {"k":"out_32","ar":1.7777777777777777,"vr":1.7777777777777777},
    {"k":"out_37","ar":1.7777777777777777,"vr":1.7777777777777777},
    {"k":"out_39","ar":1.7777777777777777,"vr":1.7777777777777777},
    {"k":"out_40","ar":1.7777777777777777,"vr":1.7777777777777777},
    {"k":"out_41","ar":1.7777777777777777,"vr":1.7777777777777777},
    {"k":"out_43","ar":1.7777777777777777,"vr":1.7777777777777777} ] },
  { id: "indoor", tab: "Indoor", eq: true, items: [
    {"k":"in_03","ar":1.3333333333333333,"vr":1.7777777777777777},
    {"k":"in_01","ar":1.3333333333333333,"vr":1.7777777777777777},
    {"k":"in_05","ar":1.3333333333333333,"vr":1.7777777777777777},
    {"k":"in_02","ar":1.3333333333333333,"vr":1.7777777777777777},
    {"k":"in_07","ar":1.3333333333333333,"vr":1.7777777777777777},
    {"k":"in_08","ar":1.3333333333333333,"vr":1.7777777777777777},
    {"k":"in_09","ar":1.3333333333333333,"vr":1.7777777777777777},
    {"k":"in_11","ar":1.3333333333333333,"vr":1.7777777777777777},
    {"k":"in_06","ar":1.3333333333333333,"vr":1.7777777777777777},
    {"k":"in_14","ar":1.9047619047619047,"vr":1.9047619047619047},
    {"k":"in_16","ar":1.9047619047619047,"vr":1.9047619047619047},
    {"k":"in_17","ar":1.9047619047619047,"vr":1.9047619047619047},
    {"k":"in_18","ar":1.9047619047619047,"vr":1.9047619047619047},
    {"k":"in_19","ar":1.9047619047619047,"vr":1.9047619047619047},
    {"k":"in_20","ar":1.9047619047619047,"vr":1.9047619047619047} ] }
];
var DS3_SRC = {"drv_11":"Waymo","drv_06":"Waymo","drv_12":"nuScenes","drv_04":"PhysicalAI-AV","drv_14":"nuScenes","drv_10":"Waymo","drv_16":"Waymo","drv_17":"Waymo","drv_18":"nuScenes","drv_20":"Waymo","drv_22":"Waymo","drv_24":"Waymo","drv_25":"Waymo","drv_26":"Waymo","drv_28":"nuScenes","indoor":"Nymeria"};
(function () {
  var root = document.getElementById("ds3-player");
  if (!root) return;
  var tabsEl = root.querySelector(".ds3-tabs"), dotsEl = root.querySelector(".ds3-dots"), grid = root.querySelector(".ds3-grid");
  var dom = 0, idx = 0, shown = 0, visible = true;
  var cells = {};

  function mk(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }
  ["real", "proxy", "view"].forEach(function (r) {
    var f = mk("figure", "ds3-cell"), lab = mk("p", "ds3-lab"), box = mk("div", "ds3-vbox"), v = mk("video");
    v.muted = true; v.defaultMuted = true; v.playsInline = true; v.preload = "auto";
    v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
    lab.textContent = DS3_LABELS[r];
    box.appendChild(v); f.appendChild(lab); f.appendChild(box); grid.appendChild(f);
    cells[r] = { v: v, box: box };
  });
  var real = cells.real.v, proxy = cells.proxy.v, view = cells.view.v;

  var ARROW = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function step(k) { var n = DS3_DOMAINS[dom].items.length; if (n > 1) load((idx + k + n) % n); }
  function arrow(dir, where) {
    var b = mk("button", "ds3-arr ds3-arr-" + (dir < 0 ? "prev" : "next") + " ds3-arr-" + where); b.type = "button";
    b.setAttribute("aria-label", dir < 0 ? "Previous" : "Next"); b.innerHTML = ARROW;
    b.addEventListener("click", function () { step(dir); });
    return b;
  }
  var stage = mk("div", "ds3-stage");
  grid.parentNode.insertBefore(stage, grid); stage.appendChild(grid);
  var srcEl = mk("p", "ds3-src"); stage.parentNode.insertBefore(srcEl, stage);
  function srcOf(d, it) { var n = DS3_SRC[it.k] || DS3_SRC[d.id]; return d.tab + (n ? " \u00b7 " + n : ""); }
  stage.appendChild(arrow(-1, "side")); stage.appendChild(arrow(1, "side"));
  var pager = mk("div", "ds3-pager");
  dotsEl.parentNode.insertBefore(pager, dotsEl);
  pager.appendChild(arrow(-1, "bar")); pager.appendChild(dotsEl); pager.appendChild(arrow(1, "bar"));

  DS3_DOMAINS.forEach(function (d, i) {
    var b = mk("button", "ds3-tab"); b.type = "button"; b.dataset.d = d.id;
    b.innerHTML = "<i></i>"; b.appendChild(document.createTextNode(d.tab));
    b.addEventListener("click", function () { if (i !== dom) { dom = i; load(0); } });
    tabsEl.appendChild(b);
  });

  var sync = new VSync([real, proxy, view], { onWrap: function () {
    shown += real.duration || 0;
    if (shown >= DS3_MIN_SHOW && DS3_DOMAINS[dom].items.length > 1) { load((idx + 1) % DS3_DOMAINS[dom].items.length); return false; }
  } });
  function playAll() { if (visible && !document.hidden) sync.start(); }
  function pauseAll() { sync.stop(); }

  function load(i) {
    var d = DS3_DOMAINS[dom], it = d.items[i]; idx = i; shown = 0;
    srcEl.textContent = srcOf(d, it);
    Array.prototype.forEach.call(tabsEl.children, function (b, j) { b.classList.toggle("ds3-on", j === dom); });
    dotsEl.innerHTML = "";
    d.items.forEach(function (_, j) {
      var b = mk("button", "ds3-dot" + (j === i ? " ds3-on" : "")); b.type = "button";
      b.setAttribute("aria-label", d.tab + " " + (j + 1));
      b.addEventListener("click", function () { if (j !== idx) load(j); });
      dotsEl.appendChild(b);
    });

    grid.style.gridTemplateColumns = d.eq ? "1fr 1fr 1fr" : it.ar + "fr " + it.ar + "fr " + it.vr + "fr";
    grid.classList.toggle("ds3-eq", !!d.eq);
    cells.real.box.style.aspectRatio = cells.proxy.box.style.aspectRatio = String(it.ar);
    cells.view.box.style.aspectRatio = String(d.eq ? it.ar : it.vr);
    grid.classList.add("ds3-fade");
    real.src = DS3_VIDEO_DIR + it.k + "_real.mp4";
    proxy.src = DS3_VIDEO_DIR + it.k + "_proxy.mp4";
    view.src = DS3_VIDEO_DIR + (it.v || it.k + "_view.mp4");
    sync.restart();
    var n = 0; function ready() { if (++n === 2) grid.classList.remove("ds3-fade"); }
    real.addEventListener("loadeddata", ready, { once: true });
    proxy.addEventListener("loadeddata", ready, { once: true });
    playAll();
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      visible = es[0].isIntersecting;
      if (visible) playAll(); else pauseAll();
    }, { threshold: 0.15 }).observe(root);
  }
  document.addEventListener("visibilitychange", function () { if (document.hidden) pauseAll(); else playAll(); });

  load(0);
  window.__DS3 = sync;
})();
