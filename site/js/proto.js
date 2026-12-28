/* Interactive phone prototype for case studies.
   Screens are images (exported from Figma) laid on a 375×812 grid; hotspots, timers and the
   micro-animations (rotating gradient edge, live clock, typing, thinking shimmer) are rebuilt in code
   so they move the way the Figma prototype does. Config comes from the decrypted case body. */
(function () {
  "use strict";
  var W = 375, H = 812;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var pct = function (v, of) { return (v / of * 100).toFixed(3) + "%"; };
  function box(el, b) {
    el.style.left = pct(b[0], W); el.style.top = pct(b[1], H);
    el.style.width = pct(b[2], W); el.style.height = pct(b[3], H);
  }

  function init(root, loadAsset) {
    if (root.__proto_ready) return; root.__proto_ready = true;
    var cfg = JSON.parse(root.getAttribute("data-proto"));
    var screenEl = root.querySelector(".proto__screen");
    var tip = root.querySelector(".proto__tip");
    var stepBtns = root.querySelectorAll("[data-step]");
    var byId = {}, current = null, timers = [], toastT = null;

    var toast = document.createElement("div"); toast.className = "pt-toast"; toast.setAttribute("role", "status");
    screenEl.appendChild(toast);
    function showToast(t) {
      toast.textContent = t; toast.classList.add("is-on");
      clearTimeout(toastT); toastT = setTimeout(function () { toast.classList.remove("is-on"); }, 2200);
    }

    cfg.screens.forEach(function (s) {
      var el = document.createElement("div"); el.className = "ps"; el.setAttribute("aria-hidden", "true");
      var img = document.createElement("img"); img.alt = s.alt || ""; img.width = 375; img.height = 812; img.draggable = false;
      el.appendChild(img);
      loadAsset(s.img).then(function (src) { img.src = src; }).catch(function () {});
      (s.fx || []).forEach(function (f) { el.appendChild(makeFx(f)); });
      (s.hot || []).forEach(function (h) {
        var b = document.createElement("button"); b.type = "button"; b.className = "hs" + (h.hint ? " is-hint" : "");
        b.setAttribute("aria-label", h.label || "Continue"); b.tabIndex = -1; box(b, h.box);
        if (h.r) b.style.borderRadius = h.r + "px";
        b.addEventListener("click", function (e) {
          e.stopPropagation();
          if (h.toast) showToast(h.toast);
          if (h.to) go(h.to, h.tr);
        });
        el.appendChild(b);
      });
      byId[s.id] = { cfg: s, el: el };
      screenEl.appendChild(el);
    });

    /* ── micro-animations ── */
    function makeFx(f) {
      var el = document.createElement("div"); el.className = "fx fx--" + f.type; box(el, f.box);
      if (f.r != null) el.style.setProperty("--r", (f.r / W * 100).toFixed(3) + "cqw");
      if (f.type === "ring") {
        el.style.setProperty("--spin", (f.loop || 2.4) + "s");
        el.innerHTML = '<span class="fx-ring__glow"></span><span class="fx-ring__line"></span>';
        if (f.from) el.__from = f.from;
      } else if (f.type === "clock") {
        el.textContent = f.start;
      } else if (f.type === "type") {
        el.innerHTML = '<span class="fx-type__txt"></span><span class="fx-type__caret"></span>';
      } else if (f.type === "shimmer") {
        el.innerHTML = '<span class="fx-shimmer__txt"></span>'; el.firstChild.textContent = f.text;
      }
      el.__cfg = f;
      return el;
    }
    function startFx(scr) {
      scr.el.querySelectorAll(".fx").forEach(function (el) {
        var f = el.__cfg;
        if (f.type === "ring" && el.__from && !reduce) {
          var to = f.box; el.classList.add("no-tr"); box(el, el.__from); void el.offsetWidth;
          el.classList.remove("no-tr"); box(el, to);
        }
        if (f.type === "clock") {
          var p = f.start.split(":"), sec = (+p[0]) * 60 + (+p[1]);
          el.textContent = f.start;
          timers.push(setInterval(function () { sec++; var m = Math.floor(sec / 60), s = sec % 60; el.textContent = m + ":" + (s < 10 ? "0" : "") + s; }, 1000));
        }
        if (f.type === "type") {
          var txt = el.querySelector(".fx-type__txt"), i = 0; txt.textContent = "";
          if (reduce) { go(f.then); return; }
          var tick = function () {
            if (current !== scr) return;
            i++; txt.textContent = f.text.slice(0, i);
            if (i < f.text.length) timers.push(setTimeout(tick, 70 + Math.random() * 60));
            else timers.push(setTimeout(function () { go(f.then, "none"); }, 380));
          };
          timers.push(setTimeout(tick, f.delay || 650));
        }
      });
    }

    function stepFor(id) { for (var i = 0; i < cfg.steps.length; i++) if (cfg.steps[i].screens.indexOf(id) > -1) return i; return -1; }

    function go(id, tr) {
      var next = byId[id]; if (!next || next === current) return;
      timers.forEach(function (t) { clearTimeout(t); clearInterval(t); }); timers = [];
      var prev = current; current = next;
      toast.classList.remove("is-on");
      var kind = reduce ? "none" : (tr || next.cfg.tr || "gentle");
      screenEl.setAttribute("data-tr", kind);
      next.el.classList.remove("is-leaving"); next.el.classList.add("is-on"); next.el.setAttribute("aria-hidden", "false");
      next.el.querySelectorAll(".hs").forEach(function (b) { b.tabIndex = 0; b.classList.remove("show-hint"); });
      if (prev) {
        prev.el.classList.remove("is-on"); prev.el.classList.add("is-leaving"); prev.el.setAttribute("aria-hidden", "true");
        prev.el.querySelectorAll(".hs").forEach(function (b) { b.tabIndex = -1; });
        setTimeout(function () { prev.el.classList.remove("is-leaving"); }, 1100);
      }
      startFx(next);
      // hint pulse on the expected tap after a short idle
      timers.push(setTimeout(function () { next.el.querySelectorAll(".hs.is-hint").forEach(function (b) { b.classList.add("show-hint"); }); }, next.cfg.auto ? 99999 : 1400));
      if (next.cfg.auto) timers.push(setTimeout(function () { go(next.cfg.auto.to, next.cfg.auto.tr); }, reduce ? 1200 : next.cfg.auto.ms));
      if (tip) tip.textContent = next.cfg.tip || "";
      var st = stepFor(id);
      stepBtns.forEach(function (b, i) { b.classList.toggle("is-on", i === st); b.setAttribute("aria-current", i === st ? "step" : "false"); });
    }

    stepBtns.forEach(function (b) {
      b.addEventListener("click", function () { go(cfg.steps[+b.getAttribute("data-step")].screens[0]); });
    });
    var restart = root.querySelector(".proto__restart");
    if (restart) restart.addEventListener("click", function () { current = null; go(cfg.start, "none"); });

    /* Scroll-driven mode: the phone stays pinned while chapters scroll past; each chapter sends the
       phone to its screen. The phone stays tappable in between. */
    if (cfg.chapters) {
      var texts = root.querySelectorAll(".sx__t"), dots = root.querySelectorAll(".sx__dot"), active = -1;
      var setChapter = function (i) {
        if (i === active) return; active = i;
        texts.forEach(function (t, k) { t.classList.toggle("is-on", k === i); });
        dots.forEach(function (d, k) { d.classList.toggle("is-on", k === i); d.setAttribute("aria-current", k === i ? "step" : "false"); });
        go(cfg.chapters[i], i === 0 && !current ? "none" : "gentle");
      };
      var onScroll = function () {
        var r = root.getBoundingClientRect(), vh = window.innerHeight;
        var n = cfg.chapters.length, i = Math.floor((-r.top + vh * 0.45) / vh);
        setChapter(Math.max(0, Math.min(n - 1, i)));
        root.classList.toggle("is-past", r.bottom < vh * 0.6);
      };
      dots.forEach(function (d) {
        d.addEventListener("click", function () {
          var i = +d.getAttribute("data-go"), top = root.getBoundingClientRect().top + window.scrollY + i * window.innerHeight;
          window.scrollTo({ top: top, behavior: reduce ? "auto" : "smooth" });
        });
      });
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      onScroll();
      return { go: go };
    }

    // reel: plays a set path on its own (work-page preview); any tap hands control to the visitor
    if (cfg.reel) {
      var reelT = null, ri = 0;
      var f0 = byId[cfg.reel[0][0]]; if (f0) { current = f0; f0.el.classList.add("is-on"); f0.el.setAttribute("aria-hidden", "false"); }
      var step = function () { var r = cfg.reel[ri % cfg.reel.length]; go(r[0], r[2]); reelT = setTimeout(function () { ri++; step(); }, r[1]); };
      var api = {
        play: function () { clearTimeout(reelT); if (reduce) return; ri = 0; step(); },
        stop: function () { clearTimeout(reelT); }
      };
      root.addEventListener("pointerdown", function () { clearTimeout(reelT); }, true);
      root.addEventListener("keydown", function () { clearTimeout(reelT); }, true);
      root.__reel = api;
      return api;
    }

    // start when the phone scrolls into view, so the intro animation isn't missed
    var started = false;
    function begin() { if (started) return; started = true; go(cfg.start, "none"); }
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { begin(); io.disconnect(); } }, { threshold: 0.35 });
      io.observe(root.querySelector(".proto__phone"));
    } else begin();
    // show the first screen straight away (static) even before it starts
    var first = byId[cfg.start]; if (first) { first.el.classList.add("is-on"); first.el.setAttribute("aria-hidden", "false"); }
  }

  /* Hero "Ask anything" bar: types real questions from the designs, one after another. */
  function typer(el) {
    if (el.__typer) return; el.__typer = true;
    var qs = JSON.parse(el.getAttribute("data-typer")), txt = el.querySelector(".cx-ask__txt"), qi = 0;
    if (reduce) { txt.textContent = qs[0]; return; }
    var type = function () {
      var q = qs[qi % qs.length], i = 0;
      var add = function () { i++; txt.textContent = q.slice(0, i); if (i < q.length) setTimeout(add, 45 + Math.random() * 55); else setTimeout(del, 1900); };
      var del = function () { i--; txt.textContent = q.slice(0, i); if (i > 0) setTimeout(del, 18); else { qi++; setTimeout(type, 420); } };
      add();
    };
    setTimeout(type, 700);
  }

  function fan(el) {
    if (el.__fan) return; el.__fan = true;
    if (!("IntersectionObserver" in window) || reduce) { el.classList.add("is-in"); return; }
    var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { el.classList.add("is-in"); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
  }

  /* Tabs: [data-tabs] holds buttons [data-k]; anything inside with [data-for] (space-separated keys) shows for its key. */
  function tabs(root) {
    if (root.__tabs) return; root.__tabs = true;
    var btns = [].slice.call(root.querySelectorAll(":scope > [role=tablist] [data-k], :scope > * > [role=tablist] [data-k]"));
    if (!btns.length) return;
    var parts = [].slice.call(root.querySelectorAll("[data-for]")).filter(function (el) { return el.closest("[data-tabs]") === root; });
    function set(k, focus) {
      btns.forEach(function (b) { var on = b.getAttribute("data-k") === k; b.setAttribute("aria-selected", on ? "true" : "false"); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
      parts.forEach(function (el) { el.classList.toggle("is-on", el.getAttribute("data-for").split(" ").indexOf(k) > -1); });
      root.setAttribute("data-sel", k);
    }
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () { set(b.getAttribute("data-k")); });
      b.addEventListener("keydown", function (e) {
        var d = (e.key === "ArrowRight" || e.key === "ArrowDown") ? 1 : (e.key === "ArrowLeft" || e.key === "ArrowUp") ? -1 : 0;
        if (!d) return; e.preventDefault(); var n = btns[(i + d + btns.length) % btns.length]; set(n.getAttribute("data-k"), true);
      });
    });
    var first = btns.filter(function (b) { return b.getAttribute("aria-selected") === "true"; })[0] || btns[0];
    set(first.getAttribute("data-k"));
  }
  window.YKProto = { init: init, typer: typer, fan: fan, tabs: tabs };
})();
