(function () {
  "use strict";
  var busy = false;

  function domainOf(name) {
    var s = String(name || "").toLowerCase().replace(/\s+/g, " ").trim();
    if (!s) return null;
    if (/^driving/.test(s)) return ["driving", ""];
    if (/^outdoor/.test(s)) return ["outdoor", ""];
    if (/^indoor/.test(s)) return ["indoor", ""];
    if (/nuscenes/.test(s)) return ["driving", "1"];
    if (/waymo/.test(s)) return ["driving", "2"];
    if (/chase/.test(s)) return ["driving", "1"];
    if (/orbit/.test(s)) return ["driving", "2"];
    if (/bird/.test(s)) return ["driving", "3"];
    return ["other", ""];
  }
  function setAttr(el, k, v) {
    if (v) { if (el.getAttribute(k) !== v) el.setAttribute(k, v); }
    else if (el.hasAttribute(k)) el.removeAttribute(k);
  }
  function badge(host, after, n) {
    var b = host.querySelector(":scope > .ch-n");
    if (!b) { b = document.createElement("span"); b.className = "ch-n"; }
    var want = after ? after.nextSibling : host.firstChild;
    if (b !== want) host.insertBefore(b, want);
    var t = String(n); if (b.textContent !== t) b.textContent = t;
  }
  function run() {
    if (busy) return; busy = true;
    try {
      var jump = document.querySelector(".res-jump, #res-jump");
      [].forEach.call(document.querySelectorAll(".res-slice"), function (s) {
        var n = s.querySelectorAll(".picker .pill").length;
        if (!jump || !s.id || !n) return;
        var a = jump.querySelector('a[href="#' + s.id + '"]'); if (!a) return;
        var b = a.querySelector(":scope > .ch-n");
        if (!b) { b = document.createElement("span"); b.className = "ch-n"; a.appendChild(b); }
        if (b.textContent !== String(n)) b.textContent = String(n);
      });

      var groups = [].slice.call(document.querySelectorAll(".picker .pg, [data-group]"));
      groups.forEach(function (g) {
        if (!g.querySelector(".pill")) return;
        var lab = g.querySelector(":scope > .pg-label");
        var name = g.getAttribute("data-group") || (lab && lab.firstChild && lab.firstChild.textContent) || (lab && lab.textContent);
        var d = domainOf(name); if (!d) return;
        setAttr(g, "data-ch-domain", d[0]); setAttr(g, "data-ch-tone", d[1]);
        if (lab) badge(g, lab, g.querySelectorAll(".pill").length);
      });
    } catch (e) { }
    busy = false;
  }
  var t = 0;
  function sched() { if (busy) return; clearTimeout(t); t = setTimeout(run, 30); }
  function start() {
    run();
    try { new MutationObserver(sched).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
