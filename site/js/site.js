/* Yeshwanth Kothula — portfolio. Plain JS, no build step. */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ───── Nav: shrink on scroll + mobile menu ───── */
  var nav = document.querySelector(".nav");
  var menu = document.querySelector(".menu");
  var toggle = document.querySelector(".nav__toggle");
  if (nav) {
    var onScroll = function () { nav.classList.toggle("is-scrolled", window.scrollY > 40); };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  }
  if (toggle && menu) {
    var setMenu = function (open) {
      nav.classList.toggle("is-open", open);
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.style.overflow = open ? "hidden" : "";
      if (open) { var first = menu.querySelector("a"); if (first) first.focus(); } else toggle.focus();
    };
    toggle.addEventListener("click", function () { setMenu(!menu.classList.contains("is-open")); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("is-open")) setMenu(false); });
    menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  }

  /* ───── Reveal on scroll ───── */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }) : null;
  document.querySelectorAll(".reveal").forEach(function (el) { io ? io.observe(el) : el.classList.add("is-in"); });

  /* ───── Logos: inline SVGs so hover can recolour them ───── */
  document.querySelectorAll("[data-svg]").forEach(function (el) {
    fetch(el.getAttribute("data-svg")).then(function (r) { return r.text(); }).then(function (t) {
      el.innerHTML = t;
      var s = el.querySelector("svg"); if (s) { s.setAttribute("aria-hidden", "true"); s.setAttribute("focusable", "false"); }
    }).catch(function () {});
  });

  /* ───── Stats: count up when visible ───── */
  var stats = document.querySelector(".stats");
  if (stats) {
    var nums = stats.querySelectorAll("[data-count]");
    var run = function () {
      stats.classList.add("is-in");
      if (reduce) { nums.forEach(function (n) { n.textContent = n.getAttribute("data-count"); }); return; }
      var start = performance.now(), D = 1400;
      var tick = function (now) {
        var k = Math.min(1, (now - start) / D), t = 1 - Math.pow(1 - k, 3);
        nums.forEach(function (n) { n.textContent = Math.round(+n.getAttribute("data-count") * t); });
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if ("IntersectionObserver" in window) {
      var so = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { so.disconnect(); run(); } }, { threshold: 0.35 });
      so.observe(stats);
    } else run();
  }

  /* ───── How I work: words light up as you scroll ───── */
  var how = document.querySelector("[data-words]");
  if (how) {
    var words = how.textContent.trim().split(/\s+/);
    how.innerHTML = words.map(function (w) { return '<span class="w">' + w + "</span>"; }).join(" ");
    var spans = how.querySelectorAll(".w");
    if (reduce) spans.forEach(function (s) { s.classList.add("is-on"); });
    else {
      var paint = function () {
        var r = how.getBoundingClientRect(), vh = window.innerHeight;
        var p = (vh * 0.85 - r.top) / (r.height + vh * 0.35);
        var n = Math.round(Math.max(0, Math.min(1, p)) * spans.length);
        spans.forEach(function (s, i) { s.classList.toggle("is-on", i < n); });
      };
      paint(); window.addEventListener("scroll", paint, { passive: true }); window.addEventListener("resize", paint);
    }
  }

  /* ───── Footer: copy email + back to top ───── */
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    var label = b.textContent;
    b.addEventListener("click", function () {
      var done = function () { b.textContent = "Copied ✓"; setTimeout(function () { b.textContent = label; }, 1800); };
      try { navigator.clipboard.writeText(b.getAttribute("data-copy")).then(done, done); } catch (e) { done(); }
    });
  });
  document.querySelectorAll("[data-top]").forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });
  });

  /* ───── Viewfinder cursor: dot + focus brackets that lock onto links, shutter flash, soft trail ───── */
  (function cursor() {
    if (!window.matchMedia("(pointer: fine)").matches || reduce) return;
    if (document.querySelector("main[data-cursor-native]")) return; // story case studies use the normal cursor
    var color = "#C6FF00", thickness = 1.5, trail = 0.5, count = 14;
    var SELECTOR = 'a, button, [role="button"], label, input, textarea, select, [data-cursor-lock]';
    var NS = "http://www.w3.org/2000/svg";
    var layer = document.createElement("div");
    layer.setAttribute("aria-hidden", "true");
    layer.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;mix-blend-mode:difference;visibility:hidden";
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("width", "100%"); svg.setAttribute("height", "100%");
    svg.style.cssText = "position:absolute;inset:0;overflow:visible";
    var paths = [];
    for (var i = 0; i < count; i++) {
      var p = document.createElementNS(NS, "path");
      p.setAttribute("fill", "none"); p.setAttribute("stroke", color);
      p.setAttribute("stroke-width", String(Math.max(0.3, thickness * (1 - i / (count + 1)))));
      p.setAttribute("stroke-linecap", "round"); p.setAttribute("stroke-linejoin", "round"); p.style.opacity = "0";
      svg.appendChild(p); paths.push(p);
    }
    layer.appendChild(svg);
    var flash = document.createElement("div");
    flash.style.cssText = "position:absolute;left:0;top:0;border-radius:50%;border:1px solid " + color + ";opacity:0;will-change:transform,opacity";
    layer.appendChild(flash);
    var frame = document.createElement("div");
    frame.style.cssText = "position:absolute;left:0;top:0;width:34px;height:34px;opacity:0;transform-origin:center;will-change:transform,width,height";
    var b = thickness + "px";
    [["left", "top"], ["right", "top"], ["left", "bottom"], ["right", "bottom"]].forEach(function (c) {
      var d = document.createElement("div");
      d.style.cssText = "position:absolute;width:9px;height:9px;border:0 solid " + color + ";" + c[0] + ":0;" + c[1] + ":0;border-" + c[0] + "-width:" + b + ";border-" + c[1] + "-width:" + b;
      frame.appendChild(d);
    });
    layer.appendChild(frame);
    var dot = document.createElement("div");
    dot.style.cssText = "position:absolute;left:0;top:0;width:6px;height:6px;border-radius:50%;background:" + color + ";opacity:0;will-change:transform";
    layer.appendChild(dot);
    document.body.appendChild(layer);

    var pts = []; for (var k = 0; k <= count; k++) pts.push({ x: 0, y: 0 });
    var mx = 0, my = 0, fx = 0, fy = 0, fw = 34, fh = 34, started = false, inside = false, last = 0, prev = 0;
    var lockEl = null, press = 1, pressTarget = 1, shot = -1, vis = 0, styleEl = null;

    window.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      mx = e.clientX; my = e.clientY; last = performance.now(); inside = true;
      if (!started) {
        pts.forEach(function (p) { p.x = mx; p.y = my; }); fx = mx; fy = my; started = true; layer.style.visibility = "visible";
        styleEl = document.createElement("style");
        styleEl.textContent = "@media (pointer: fine) { html, body, a, button, [role=button], label, [data-cursor-lock] { cursor: none !important; } }";
        document.head.appendChild(styleEl);
      }
      var t = e.target; lockEl = t && t.closest ? t.closest(SELECTOR) : null;
      // over an interactive prototype, hand over to the system pointer (finger) instead
      if (t && t.closest && t.closest(".proto__phone, [data-cursor-native]")) { inside = false; lockEl = null; }
    }, { passive: true });
    window.addEventListener("pointerdown", function () { pressTarget = 0.82; shot = performance.now(); });
    window.addEventListener("pointerup", function () { pressTarget = 1; });
    var leave = function () { inside = false; lockEl = null; };
    document.addEventListener("pointerleave", leave); window.addEventListener("blur", leave);

    var tick = function (time) {
      var dt = prev ? Math.min(3, (time - prev) / 16.667) : 1; prev = time;
      var kF = 1 - Math.pow(0.8, dt), kT = 1 - Math.pow(0.58, dt);
      var tx = mx, ty = my, tw = 34, th = 34;
      if (lockEl && lockEl.isConnected) {
        var r = lockEl.getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && r.width < window.innerWidth * 0.98) {
          var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
          tw = r.width + 20; th = r.height + 20; tx = cx + (mx - cx) * 0.06; ty = cy + (my - cy) * 0.12;
        }
      }
      fx += (tx - fx) * kF; fy += (ty - fy) * kF; fw += (tw - fw) * kF; fh += (th - fh) * kF;
      press += (pressTarget - press) * (1 - Math.pow(0.7, dt));
      vis += ((started && inside ? 1 : 0) - vis) * (1 - Math.pow(0.8, dt));
      var locked = !!lockEl && tw !== 34;
      frame.style.width = fw + "px"; frame.style.height = fh + "px";
      frame.style.transform = "translate3d(" + (fx - fw / 2) + "px," + (fy - fh / 2) + "px,0) scale(" + press + ")";
      frame.style.opacity = String(vis * (locked ? 1 : 0.85));
      dot.style.transform = "translate3d(" + (mx - 3) + "px," + (my - 3) + "px,0) scale(" + (locked ? 0.5 : 1) + ")";
      dot.style.opacity = String(vis);
      var fp = shot < 0 ? 1 : (time - shot) / 480;
      if (fp < 1) {
        var size = 18 + fp * 70;
        flash.style.width = size + "px"; flash.style.height = size + "px";
        flash.style.transform = "translate3d(" + (mx - size / 2) + "px," + (my - size / 2) + "px,0)";
        flash.style.opacity = String((1 - fp) * (1 - fp) * 0.8);
      } else flash.style.opacity = "0";
      pts.forEach(function (p, i) { var tg = i === 0 ? { x: mx, y: my } : pts[i - 1]; p.x += (tg.x - p.x) * kT; p.y += (tg.y - p.y) * kT; });
      var fade = started && inside ? Math.min(1, Math.max(0, 1 - (time - last - 60) / 380)) : 0;
      for (var j = 0; j < count; j++) {
        var p = pts[j], n = pts[j + 1];
        var bf = j === 0 ? p : { x: (pts[j - 1].x + p.x) / 2, y: (pts[j - 1].y + p.y) / 2 };
        var af = { x: (p.x + n.x) / 2, y: (p.y + n.y) / 2 };
        paths[j].setAttribute("d", "M " + bf.x + " " + bf.y + " Q " + p.x + " " + p.y + " " + af.x + " " + af.y);
        paths[j].style.opacity = String(trail * 0.6 * fade * Math.pow(1 - j / count, 1.8));
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  })();
})();

/* Work list: a thumbnail follows the cursor over rows that have one. */
(function () {
  var rows = document.querySelectorAll(".row[data-thumb]");
  if (!rows.length || !window.matchMedia("(hover: hover) and (min-width: 901px)").matches) return;
  var box = document.createElement("div"); box.className = "row-thumb"; box.setAttribute("aria-hidden", "true");
  var img = document.createElement("img"); img.alt = ""; box.appendChild(img); document.body.appendChild(box);
  var x = 0, y = 0, tx = 0, ty = 0, raf = 0, on = false;
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function tick() { x += (tx - x) * (still ? 1 : .16); y += (ty - y) * (still ? 1 : .16); box.style.left = x + "px"; box.style.top = y + "px"; raf = (on || Math.abs(tx - x) > .5) ? requestAnimationFrame(tick) : 0; }
  rows.forEach(function (r) {
    var src = r.getAttribute("data-thumb"); var pre = new Image(); pre.src = src;
    r.addEventListener("mouseenter", function (e) { img.src = src; tx = x = e.clientX + 200; ty = y = e.clientY; on = true; box.classList.add("is-on"); if (!raf) raf = requestAnimationFrame(tick); });
    r.addEventListener("mousemove", function (e) { tx = e.clientX + 200; ty = e.clientY; if (!raf) raf = requestAnimationFrame(tick); });
    r.addEventListener("mouseleave", function () { on = false; box.classList.remove("is-on"); });
  });
})();

/* Work index: hovering or focusing a row swaps the live preview. */
(function () {
  var list = document.querySelector(".ix__list"); if (!list) return;
  var rows = list.querySelectorAll(".ix__row"), slides = document.querySelectorAll(".ix__slide");
  function reelOf(s) { var p = s.querySelector(".ix__proto"); return p && p.__reel; }
  function set(k) {
    rows.forEach(function (r) { r.classList.toggle("is-active", r.getAttribute("data-ix") === k); });
    slides.forEach(function (s) {
      var on = s.getAttribute("data-ix") === k, was = s.classList.contains("is-active"), r = reelOf(s);
      s.classList.toggle("is-active", on);
      if (r) { if (on && !was) r.play(); else if (!on) r.stop(); }
    });
  }
  document.addEventListener("DOMContentLoaded", function () {
    if (!window.YKProto || !window.matchMedia("(min-width: 961px)").matches) return;
    document.querySelectorAll(".ix__proto").forEach(function (el) {
      var api = window.YKProto.init(el, function (u) { return Promise.resolve(u); });
      var s = el.closest(".ix__slide"); if (api && s.classList.contains("is-active")) api.play();
    });
  });
  rows.forEach(function (r) {
    var k = r.getAttribute("data-ix");
    r.addEventListener("mouseenter", function () { set(k); });
    r.addEventListener("focusin", function () { set(k); });
  });
})();

