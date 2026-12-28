/* About page: Aristotle bust, principles carousel, résumé viewer, book pile footer with in-page reader.
   Ported from the Framer components HowIWork, ResumeViewer and Bookshelf (footer mode). */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var h = function (html) { var t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
  var SERIF = "Denton, 'Denton Fill', Georgia, serif", OLD = "Georgia, 'Iowan Old Style', 'Times New Roman', serif", MONO = "'Geist Mono', ui-monospace, monospace";

  /* ───────── Bust: half marble, half red ───────── */
  (function bust() {
    var wrap = $(".bust"); if (!wrap) return;
    var cv = $("canvas", wrap), tiltEl = $(".bust__tilt", wrap), sheen = $(".bust__sheen", wrap);
    var img = new Image(); img.crossOrigin = "anonymous";
    img.onload = function () {
      var W = 420, H = Math.round(420 * img.height / img.width);
      cv.width = W; cv.height = H;
      var x = cv.getContext("2d", { willReadFrequently: true }); x.drawImage(img, 0, 0, W, H);
      var d; try { d = x.getImageData(0, 0, W, H); } catch (e) { wrap.classList.add("is-ready"); return; }
      var p = d.data, N = W * H, mid = W * 0.5;
      for (var q = 0; q < N; q++) {
        var k = q * 4, i = q % W;
        var L = (p[k] * 0.3 + p[k + 1] * 0.59 + p[k + 2] * 0.11) / 255;
        L = Math.pow(Math.min(1, Math.max(0, (L - 0.08) * 1.25)), 0.85);
        var t = Math.min(1, Math.max(0, (i - mid + 1.2) / 2.4));
        var wr = 24 + 222 * L, wg = 22 + 220 * L, wb = 20 + 214 * L;
        var rr = 40 + 215 * L, rg = 6 + 86 * Math.pow(L, 1.3), rb = 5 + 65 * Math.pow(L, 1.3);
        p[k] = wr * (1 - t) + rr * t; p[k + 1] = wg * (1 - t) + rg * t; p[k + 2] = wb * (1 - t) + rb * t; p[k + 3] = 255;
      }
      x.putImageData(d, 0, 0); wrap.classList.add("is-ready");
    };
    img.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Aristotle_Altemps_Inv8575.jpg/960px-Aristotle_Altemps_Inv8575.jpg";
    if (reduce) return;
    window.addEventListener("pointermove", function (e) {
      var r = wrap.getBoundingClientRect();
      var tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / window.innerWidth * 2));
      var ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / window.innerHeight * 2));
      tiltEl.style.transform = "rotateY(" + tx * 14 + "deg) rotateX(" + -ty * 8 + "deg)";
      sheen.style.background = "linear-gradient(" + (135 + tx * 30) + "deg, rgba(255,255,255,.14), rgba(255,255,255,0) 40%)";
    }, { passive: true });
  })();

  /* ───────── Principles carousel ───────── */
  (function carousel() {
    var rail = $(".hw-rail"); if (!rail) return;
    var cards = rail.children, n = cards.length;
    var count = $(".hw-count"), prev = $(".hw-prev"), next = $(".hw-next");
    var pad = function (v) { return String(v).padStart(2, "0"); };
    var step = function () { return cards[0].offsetWidth + 20; };
    var sync = function () {
      var atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
      var idx = atEnd ? n - 1 : Math.ceil(rail.scrollLeft / step() - 0.01);
      count.textContent = pad(idx + 1) + " / " + pad(n);
      prev.disabled = idx <= 0; next.disabled = idx >= n - 1;
    };
    var go = function (dir) { rail.scrollTo({ left: Math.max(0, Math.min(rail.scrollWidth - rail.clientWidth, rail.scrollLeft + dir * step())), behavior: reduce ? "auto" : "smooth" }); };
    prev.addEventListener("click", function () { go(-1); });
    next.addEventListener("click", function () { go(1); });
    rail.addEventListener("scroll", sync, { passive: true }); window.addEventListener("resize", sync); sync();
  })();

  /* ───────── Résumé viewer ───────── */
  (function resume() {
    var dlg = $("#resume"); if (!dlg) return;
    var lastFocus = null;
    var open = function () { lastFocus = document.activeElement; dlg.hidden = false; document.body.style.overflow = "hidden"; requestAnimationFrame(function () { dlg.classList.add("is-open"); $(".rv-close", dlg).focus(); }); };
    var close = function () { dlg.classList.remove("is-open"); document.body.style.overflow = ""; setTimeout(function () { dlg.hidden = true; }, 250); if (lastFocus) lastFocus.focus(); };
    document.querySelectorAll("[data-open-resume]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); open(); }); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) close(); });
    $(".rv-close", dlg).addEventListener("click", close);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !dlg.hidden) close(); });
    if (location.hash === "#resume") open();
  })();

  /* ───────── Books ───────── */
  var GILT = "#D2AE62";
  var cloth = function (c) { return "repeating-linear-gradient(45deg, rgba(255,255,255,.025) 0 1px, rgba(0,0,0,.03) 1px 3px), linear-gradient(90deg, rgba(0,0,0,.42) 0%, rgba(255,255,255,.07) 16%, rgba(0,0,0,0) 38%, rgba(0,0,0,.08) 72%, rgba(0,0,0,.45) 100%), " + c; };
  var BOOKS = [
    { id: "style", title: "The Elements of Style", author: "William Strunk Jr.", note: "Harcourt, Brace and Howe, 1920", spineBg: "#22304D", cover: { bg: "#5C7AA6", ink: "#14213A", kind: "boards" } },
    { id: "tao", title: "Tao Teh King", author: "Lao-Tse, tr. James Legge", note: "Sacred Books of the East, Vol. XXXIX, Oxford 1891", spineBg: "#1B2440", cover: { bg: "#1B2440", ink: GILT, kind: "series" } },
    { id: "prophet", title: "The Prophet", author: "Kahlil Gibran", note: "Alfred A. Knopf, 1923", spineBg: "#151311", cover: { bg: "#151311", ink: GILT, kind: "roundel" } },
    { id: "thinketh", title: "As a Man Thinketh", author: "James Allen", note: "First published 1903", spineBg: "#3D4426", cover: { bg: "#3D4426", ink: GILT, kind: "rules" } }
  ];
  var byId = function (id) { return BOOKS.filter(function (b) { return b.id === id; })[0]; };
  var rule = function (dbl) { return '<div style="width:100%;border-top:1px solid ' + GILT + ';' + (dbl ? "border-bottom:1px solid " + GILT + ";height:3px;" : "height:0;") + 'opacity:.9"></div>'; };

  function coverHTML(b, single, mini) {
    var c = b.cover, S = single ? 0.9 : 1;
    var bg = c.kind === "boards" ? "repeating-linear-gradient(0deg, rgba(255,255,255,.03) 0 1px, transparent 1px 3px), " + c.bg : cloth(c.bg).replace("90deg", "100deg");
    var wrap = "position:absolute;inset:0;background:" + bg + ";color:" + c.ink + ";display:flex;flex-direction:column;align-items:center;text-align:center;box-sizing:border-box;box-shadow:inset 10px 0 18px -10px rgba(0,0,0,.6);";
    var sub = mini ? "" : '<div style="position:absolute;bottom:16px;left:0;right:0;font:9.5px/1.6 ' + MONO + ';letter-spacing:.14em;text-transform:uppercase;opacity:.6;color:' + (c.kind === "boards" ? "#14213A" : "#E9E2D0") + '">' + esc(b.note) + "<br>Public domain, " + (single ? "swipe" : "click or use the arrow keys") + " to turn</div>";
    var f = function (size, ls, extra) { return "font:400 " + size + "px/" + (extra || "1.1") + " " + OLD + ";letter-spacing:" + ls; };
    if (c.kind === "boards") return '<div style="' + wrap + 'padding:70px 40px"><div style="border:1.5px solid ' + c.ink + ';padding:26px 18px;width:82%"><div style="' + f(30 * S, ".04em") + '">THE<br>ELEMENTS<br>OF STYLE</div><div style="margin:18px auto;width:40px;border-top:1px solid ' + c.ink + '"></div><div style="' + f(13, ".12em", "1.4") + '">WILLIAM STRUNK, JR.</div></div>' + sub + "</div>";
    if (c.kind === "series") return '<div style="' + wrap + 'padding:44px 34px;gap:16px">' + rule(true) + '<div style="' + f(13, ".16em", "1.5") + '">THE SACRED BOOKS OF THE EAST</div><div style="font:italic 400 13px/1 ' + OLD + ';opacity:.9">Vol. XXXIX</div><div style="flex:1"></div><div style="' + f(38 * S, ".06em", "1.05") + '">TAO TEH KING</div><div style="' + f(12, ".14em", "1.5") + '">LAO-TSE<br><span style="font-style:italic;letter-spacing:.04em">translated by James Legge</span></div><div style="flex:1.4"></div><div style="width:100%;margin-bottom:40px">' + rule(true) + "</div>" + sub + "</div>";
    if (c.kind === "roundel") return '<div style="' + wrap + 'padding:70px 30px;gap:26px"><div style="' + f(34 * S, ".1em", "1") + '">THE PROPHET</div><div style="' + f(12, ".24em", "1") + '">KAHLIL GIBRAN</div><div style="margin-top:26px;width:92px;height:92px;border-radius:6px;border:1.5px solid ' + GILT + ';box-shadow:inset 0 0 0 6px transparent, inset 0 0 0 7px ' + GILT + '"></div>' + sub + "</div>";
    return '<div style="' + wrap + 'padding:56px 34px;gap:18px;justify-content:center"><div style="position:absolute;inset:18px;border:1px solid ' + GILT + ';opacity:.75"></div><div style="position:absolute;inset:23px;border:1px solid ' + GILT + ';opacity:.45"></div><div style="' + f(34 * S, ".06em") + '">AS A MAN<br>THINKETH</div><div style="width:60px">' + rule(true) + '</div><div style="' + f(13, ".2em", "1") + '">JAMES ALLEN</div>' + sub + "</div>";
  }

  /* page-turn sound: recorded page turn (Wikimedia Commons), synthesised fallback */
  var AC = null, TURN_BUF = null, TURN_ON = 0, TURN_LOADING = null;
  var TURN_URLS = ["https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6b/Turning_a_page.ogg/Turning_a_page.ogg.mp3", "https://upload.wikimedia.org/wikipedia/commons/6/6b/Turning_a_page.ogg"];
  function loadTurn() {
    if (TURN_BUF || TURN_LOADING) return TURN_LOADING;
    try {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      AC = AC || new C();
      var tryUrl = function (i) {
        return fetch(TURN_URLS[i]).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); })
          .then(function (a) { return new Promise(function (res, rej) { AC.decodeAudioData(a, res, rej); }); })
          .catch(function (e) { if (i + 1 < TURN_URLS.length) return tryUrl(i + 1); throw e; });
      };
      TURN_LOADING = tryUrl(0).then(function (b) {
        var ch = b.getChannelData(0), mx = 0, on = 0, i;
        for (i = 0; i < ch.length; i++) { var v = Math.abs(ch[i]); if (v > mx) mx = v; }
        for (i = 0; i < ch.length; i++) { if (Math.abs(ch[i]) > mx * 0.06) { on = i; break; } }
        TURN_ON = Math.max(0, on / b.sampleRate - 0.03); TURN_BUF = b;
      }).catch(function () { TURN_LOADING = null; });
    } catch (e) {}
    return TURN_LOADING;
  }
  function synthTurn() {
    try {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      AC = AC || new C(); if (AC.state === "suspended") AC.resume();
      var sr = AC.sampleRate, d = 0.46, n = Math.floor(sr * d), buf = AC.createBuffer(1, n, sr), ch = buf.getChannelData(0), rate = 22 + Math.random() * 10;
      for (var i = 0; i < n; i++) {
        var t = i / sr, env = t < 0.025 ? t / 0.025 : Math.exp(-(t - 0.025) * 7.5);
        var flutter = 0.55 + 0.45 * Math.abs(Math.sin(Math.PI * rate * t * (1 + 1.6 * t)));
        var tail = t > 0.3 && t < 0.36 ? (1 - Math.abs(t - 0.33) / 0.03) * 0.9 : 0;
        ch[i] = (Math.random() * 2 - 1) * (env * flutter + tail * 0.5);
      }
      var src = AC.createBufferSource(); src.buffer = buf;
      var bp = AC.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 0.7;
      bp.frequency.setValueAtTime(3200, AC.currentTime); bp.frequency.exponentialRampToValueAtTime(900, AC.currentTime + d);
      var hp = AC.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 350;
      var g = AC.createGain(); g.gain.value = 0.32;
      src.connect(bp); bp.connect(hp); hp.connect(g); g.connect(AC.destination); src.start();
    } catch (e) {}
  }
  function pageSound() {
    try {
      if (TURN_BUF && AC) {
        if (AC.state === "suspended") AC.resume();
        var t = AC.currentTime, src = AC.createBufferSource(), g = AC.createGain();
        src.buffer = TURN_BUF; src.playbackRate.value = 0.94 + Math.random() * 0.14;
        g.gain.setValueAtTime(0.95, t); g.gain.setValueAtTime(0.95, t + 0.55); g.gain.linearRampToValueAtTime(0, t + 1.05);
        src.connect(g); g.connect(AC.destination); src.start(t, TURN_ON, 1.1); return;
      }
      loadTurn();
    } catch (e) {}
    synthTurn();
  }

  /* ───── Floor pile (footer) ───── */
  var DROP_STACK = { tao: { x: 1010, y: 1470, w: 206, h: 306, r: 5, t: 26, z: 0 }, prophet: { x: 1032, y: 1494, w: 190, h: 276, r: -8, t: 16, z: 26 }, style: { x: 1062, y: 1540, w: 150, h: 218, r: 13, t: 7, z: 42 }, thinketh: { x: 1290, y: 1560, w: 148, h: 212, r: 24, t: 9, z: 0 } };
  var DROP_FAN = { tao: { x: 940, y: 1540, w: 206, h: 306, r: -5, t: 26, z: 0 }, prophet: { x: 1110, y: 1590, w: 190, h: 276, r: 12, t: 16, z: 26 }, style: { x: 880, y: 1700, w: 150, h: 218, r: -19, t: 7, z: 26 }, thinketh: { x: 1370, y: 1640, w: 148, h: 212, r: 21, t: 9, z: 0 } };
  var EDGE = "repeating-linear-gradient(0deg, #EFE8D8 0 1px, #D9D0BC 1px 2px)";

  (function pile() {
    var foot = $(".bookfoot"); if (!foot) return;
    var stage = $(".bookfoot__stage", foot), title = $(".bookfoot__title", foot), hint = $(".bookfoot__hint", foot);
    var narrowQ = window.matchMedia("(max-width: 639px)");
    var scene = h('<div class="bf-scene"><div class="bf-persp"><div class="bf-floor"><div class="bf-glow"></div></div></div><div class="bf-vignette"></div></div>');
    var floor = $(".bf-floor", scene);
    stage.appendChild(scene);
    var spread = false, hover = null, leaveT = 0, els = {};
    ["thinketh", "tao", "prophet", "style"].forEach(function (id) {
      var b = byId(id), d = DROP_STACK[id];
      var cw = 320, ch = Math.round(320 * d.h / d.w), k = d.w / cw;
      var face = "position:absolute;backface-visibility:hidden;-webkit-backface-visibility:hidden;";
      var el = h('<div class="bf-book" style="width:' + d.w + "px;height:" + d.h + 'px">' +
        '<div class="bf-shadow" style="width:' + d.w + "px;height:" + d.h + 'px"></div>' +
        '<div class="bf-body" role="button" tabindex="0" aria-label="Read ' + esc(b.title) + '">' +
          '<div style="' + face + "left:0;top:" + (d.h - d.t) + "px;width:" + d.w + "px;height:" + d.t + "px;transform-origin:bottom;transform:rotateX(-90deg);background:" + EDGE + ";box-shadow:inset 0 1px 0 " + b.cover.bg + ", inset 0 -1px 0 " + b.cover.bg + '"></div>' +
          '<div style="' + face + "left:0;top:0;width:" + d.w + "px;height:" + d.t + "px;transform-origin:top;transform:rotateX(90deg);background:" + EDGE + '"></div>' +
          '<div style="' + face + "left:" + (d.w - d.t) + "px;top:0;width:" + d.t + "px;height:" + d.h + 'px;transform-origin:right;transform:rotateY(90deg);background:repeating-linear-gradient(90deg, #EFE8D8 0 1px, #D9D0BC 1px 2px)"></div>' +
          '<div style="' + face + "left:0;top:0;width:" + d.t + "px;height:" + d.h + "px;transform-origin:left;transform:rotateY(-90deg);background:" + cloth(b.spineBg) + '"></div>' +
          '<div style="' + face + "left:0;top:0;width:" + d.w + "px;height:" + d.h + "px;transform:translateZ(" + d.t + 'px);overflow:hidden;border-radius:1px 3px 3px 1px;box-shadow:inset 6px 0 10px -6px rgba(0,0,0,.6)">' +
            '<div style="position:absolute;left:0;top:0;width:' + cw + "px;height:" + ch + "px;transform-origin:0 0;transform:scale(" + k + ')">' + coverHTML(b, false, true) + "</div>" +
            '<div style="position:absolute;inset:0;background:linear-gradient(160deg, rgba(255,240,215,.16), rgba(255,255,255,0) 38%, rgba(0,0,0,.18));pointer-events:none"></div>' +
          "</div></div></div>");
      floor.appendChild(el); els[id] = el;
      var body = $(".bf-body", el);
      body.addEventListener("mouseenter", function () { setHover(id); });
      body.addEventListener("mouseleave", function () { setHover(null); });
      var act = function () { if (!spread) { setSpread(true); return; } pageSound(); openReader(b); };
      body.addEventListener("click", act);
      body.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); spread = true; layout(); pageSound(); openReader(b); } });
    });
    function layout() {
      var DROP = spread ? DROP_FAN : DROP_STACK;
      Object.keys(els).forEach(function (id) {
        var d = DROP[id], on = hover === id, el = els[id];
        el.style.transform = "translate3d(" + d.x + "px," + d.y + "px," + (d.z || 0) + "px) rotateZ(" + d.r + "deg)";
        $(".bf-body", el).style.transform = on ? "translateZ(46px) rotateZ(" + (d.r > 0 ? -3 : 3) + "deg)" : "translateZ(0)";
        var s = $(".bf-shadow", el); s.style.filter = "blur(" + (on ? 22 : 9) + "px)"; s.style.opacity = on ? ".55" : ".9"; s.style.transform = "translateZ(.5px) scale(" + (on ? 1.06 : 1) + ")";
      });
      var hb = hover && byId(hover), narrow = narrowQ.matches;
      title.textContent = hb ? hb.title : (spread ? "Take your pick." : "Before you go, take a book.");
      hint.textContent = hb ? hb.author + " · open it, read it here" : (spread ? "Old classics · free to read, cover to cover" : (narrow ? "You've reached the bottom · tap the pile" : "You've reached the bottom · hover the pile"));
    }
    function setHover(id) { hover = id; layout(); }
    function setSpread(v) { spread = v; layout(); }
    function fit() {
      var narrow = narrowQ.matches, VW = narrow ? 780 : 1200, VH = 420;
      var k = Math.min(stage.offsetWidth / VW, stage.offsetHeight / VH);
      scene.style.width = VW + "px"; scene.style.transform = "translate(-50%,-50%) scale(" + k + ")";
      $(".bf-persp", scene).style.left = -(1200 - VW) / 2 + "px";
    }
    scene.addEventListener("pointerenter", function (e) { loadTurn(); if (e.pointerType === "mouse") { clearTimeout(leaveT); setSpread(true); } });
    scene.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") { clearTimeout(leaveT); leaveT = setTimeout(function () { setSpread(false); }, 450); } });
    window.addEventListener("resize", fit); fit(); layout();
  })();

  /* ───── Reader ───── */
  var cache = {};
  function getText(id) { return cache[id] || (cache[id] = fetch("../site/books/" + id + ".json").then(function (r) { return r.json(); })); }
  function fmt(s) { return esc(s).replace(/_([^_\n]+)_/g, "<em>$1</em>").replace(/=([^=\n]+)=/g, "<strong>$1</strong>").replace(/_/g, "").replace(/\n/g, "<br>"); }
  function paraHtml(p, cont) { if (p.indexOf("# ") === 0) return '<h3 class="bs-h">' + fmt(p.slice(2)) + "</h3>"; return '<p class="bs-p' + (cont ? " bs-cont" : "") + '">' + fmt(p) + "</p>"; }
  function paginate(text, measure) {
    var pages = [], cur = [], carry = [];
    measure.innerHTML = "";
    var fits = function () { return measure.scrollHeight <= measure.clientHeight + 1; };
    var push = function () {
      while (cur.length > 1 && cur[cur.length - 1].indexOf("<h3") === 0) carry.unshift(cur.pop());
      pages.push(cur.join("")); cur = carry.splice(0); measure.innerHTML = cur.join("");
    };
    var add = function (html) { var el = h(html); measure.appendChild(el); if (fits()) { cur.push(html); return true; } measure.removeChild(el); return false; };
    for (var i = 0; i < text.length; i++) {
      var p = text[i], cont = false, guard = 0;
      while (p && guard++ < 400) {
        var html = paraHtml(p, cont);
        if (add(html)) { p = ""; break; }
        if (p.indexOf("# ") === 0) { if (cur.length) { push(); continue; } cur.push(html); measure.innerHTML = html; p = ""; break; }
        var words = p.split(" "), lo = 0, hi = words.length - 1;
        while (lo < hi) {
          var mid = Math.ceil((lo + hi) / 2), el = h(paraHtml(words.slice(0, mid).join(" "), cont));
          measure.appendChild(el); var ok = fits(); measure.removeChild(el);
          if (ok) lo = mid; else hi = mid - 1;
        }
        if (lo >= 6 || (lo > 0 && !cur.length)) { cur.push(paraHtml(words.slice(0, lo).join(" "), cont)); p = words.slice(lo).join(" "); cont = true; push(); }
        else if (cur.length) push();
        else { cur.push(html); p = ""; push(); }
      }
    }
    if (cur.length) pages.push(cur.join(""));
    return pages;
  }

  function openReader(book) {
    var vw = window.innerWidth, vh = window.innerHeight, single = vw <= 760;
    var pageW = single ? Math.min(440, vw - 28) : Math.min(450, Math.floor((vw - 80) / 2));
    var pageH = single ? Math.min(660, vh - 150) : Math.min(640, vh - 150);
    var fs = single ? 15 : 16, padX = single ? 26 : 38, padT = single ? 24 : 32, padB = single ? 22 : 28;
    var bodyH = pageH - padT - padB - 44, bodyW = pageW - padX * 2;
    var sound = true; try { sound = localStorage.getItem("bs-sound") !== "0"; } catch (e) {}
    var lastFocus = document.activeElement;
    var root = h('<div class="reader" role="dialog" aria-modal="true" aria-label="' + esc(book.title) + '">' +
      '<div class="reader__top"><button class="reader__btn" data-sound>' + (sound ? "Sound on" : "Sound off") + '</button><button class="reader__btn" data-close>Close ✕</button></div>' +
      '<div class="reader__book"><div class="reader__loading" style="width:' + (single ? pageW : pageW * 2) + "px;height:" + pageH + "px;background:" + book.cover.bg + ";color:" + book.cover.ink + '">OPENING…</div></div>' +
      '<div class="reader__nav"><button class="reader__btn" data-prev>Previous</button><span class="reader__count"></span><button class="reader__btn" data-next>Next</button></div>' +
      '<div class="bs-body reader__measure" aria-hidden="true" style="width:' + bodyW + "px;height:" + bodyH + "px;font-size:" + fs + 'px"></div></div>');
    document.body.appendChild(root); document.body.style.overflow = "hidden";
    requestAnimationFrame(function () { root.classList.add("is-open"); $("[data-close]", root).focus(); });
    loadTurn();
    var bookEl = $(".reader__book", root), count = $(".reader__count", root);
    var pages = null, idx = 0, busy = false, step = single ? 2 - 1 : 2;
    var pageHTML = function (i, side) {
      var c = pages && pages[i];
      var shadow = side === "left" ? "inset -18px 0 30px -18px rgba(60,40,20,.35)" : side === "right" ? "inset 18px 0 30px -18px rgba(60,40,20,.35)" : "inset 0 0 0 1px rgba(0,0,0,.04)";
      var base = "position:absolute;inset:0;background:#FAFAFA;box-sizing:border-box;padding:" + padT + "px " + padX + "px " + padB + "px;display:flex;flex-direction:column;overflow:hidden;box-shadow:" + shadow + ";";
      if (!c || c === "__blank" || c === "__inside") return '<div style="' + base + (c === "__inside" ? "background:" + book.cover.bg : "") + '"></div>';
      if (c === "__cover") return '<div style="' + base + 'padding:0">' + coverHTML(book, single) + "</div>";
      if (c === "__end") return '<div style="' + base + 'justify-content:center;align-items:center;text-align:center;gap:22px"><div style="font:400 30px/1 ' + SERIF + ';color:#1C1813">The End</div><div style="font:11px/1.6 ' + MONO + ';letter-spacing:.14em;color:#7A7062;text-transform:uppercase">' + esc(book.title) + ", " + esc(book.author) + '</div><button data-close style="margin-top:8px;padding:12px 18px;border-radius:6px;border:1px solid #2A251E;background:transparent;color:#2A251E;font:11px/1 ' + MONO + ';letter-spacing:.16em;cursor:pointer">BACK TO THE SHELF</button></div>';
      var pn = single ? i : i - 1;
      return '<div style="' + base + '"><div style="height:22px;font:9.5px/1 ' + MONO + ";letter-spacing:.18em;text-transform:uppercase;color:#9A8F7E;text-align:" + (side === "left" ? "left" : "right") + '">' + esc(side === "left" ? book.author : book.title) + '</div><div class="bs-body" style="flex:0 0 ' + bodyH + "px;height:" + bodyH + "px;overflow:hidden;font-size:" + fs + 'px;line-height:1.62">' + c + '</div><div style="height:22px;display:flex;align-items:flex-end;justify-content:' + (side === "left" ? "flex-start" : "flex-end") + ";font:10px/1 " + MONO + ';letter-spacing:.12em;color:#9A8F7E">' + pn + "</div></div>";
    };
    var render = function (anim) {
      var html;
      if (single) {
        var dir = anim || 0;
        html = '<div class="rd-stage" style="width:' + pageW + "px;height:" + pageH + 'px;perspective:1600px">' +
          '<div class="rd-pg" style="inset:0;border-radius:4px">' + pageHTML(dir === 1 ? idx + 1 : idx) + "</div>" +
          (dir ? '<div class="rd-pg" style="inset:0;border-radius:4px;transform-origin:left center;animation:' + (dir === 1 ? "bs-turnOut" : "bs-turnIn") + ' .42s cubic-bezier(.4,.1,.3,1) forwards;box-shadow:0 10px 40px rgba(0,0,0,.35)">' + pageHTML(dir === 1 ? idx : idx - 1) + "</div>" : "") +
          '<div class="rd-hit" data-prev style="left:0;width:30%"></div><div class="rd-hit" data-next style="right:0;width:70%"></div></div>';
      } else {
        var d2 = anim || 0, L = d2 === -1 ? idx - 2 : idx, R = d2 === 1 ? idx + 3 : idx + 1;
        html = '<div class="rd-stage" style="width:' + pageW * 2 + "px;height:" + pageH + 'px;perspective:2400px">' +
          '<div class="rd-pg" style="left:0;top:0;width:' + pageW + "px;height:" + pageH + 'px;border-radius:4px 0 0 4px">' + pageHTML(L, "left") + "</div>" +
          '<div class="rd-pg" style="left:' + pageW + "px;top:0;width:" + pageW + "px;height:" + pageH + 'px;border-radius:0 4px 4px 0">' + pageHTML(R, "right") + "</div>" +
          (d2 ? '<div style="position:absolute;top:0;left:' + (d2 === 1 ? pageW : 0) + "px;width:" + pageW + "px;height:" + pageH + "px;transform-style:preserve-3d;transform-origin:" + (d2 === 1 ? "left" : "right") + " center;animation:" + (d2 === 1 ? "bs-flipN" : "bs-flipP") + ' .64s cubic-bezier(.45,.05,.3,1) forwards;z-index:3">' +
            '<div class="rd-face">' + pageHTML(d2 === 1 ? idx + 1 : idx, d2 === 1 ? "right" : "left") + "</div>" +
            '<div class="rd-face" style="transform:rotateY(180deg)">' + pageHTML(d2 === 1 ? idx + 2 : idx - 1, d2 === 1 ? "left" : "right") + "</div></div>" : "") +
          '<div style="position:absolute;left:' + (pageW - 1) + "px;top:0;width:2px;height:" + pageH + 'px;background:rgba(0,0,0,.12);z-index:4;pointer-events:none"></div>' +
          '<div class="rd-hit" data-prev style="left:0;width:' + pageW + 'px;z-index:5"></div><div class="rd-hit" data-next style="left:' + pageW + "px;width:" + pageW + 'px;z-index:5"></div></div>';
      }
      bookEl.innerHTML = html;
      var atEnd = pages[idx] === "__end" || (!single && pages[idx + 1] === "__end");
      bookEl.querySelectorAll(".rd-hit").forEach(function (x) { x.style.pointerEvents = atEnd && x.hasAttribute("data-next") ? "none" : "auto"; });
      var at = single ? idx : idx + 1, textPages = pages.length - (single ? 2 : 3);
      count.textContent = pages[at] === "__cover" || pages[idx] === "__cover" ? "COVER" : pages[at] === "__end" || pages[idx] === "__end" ? "THE END" : idx + " / " + textPages;
      $("[data-prev].reader__btn", root).disabled = idx <= 0;
      $("[data-next].reader__btn", root).disabled = idx + step >= pages.length;
    };
    var turn = function (dir) {
      if (!pages || busy) return;
      if (dir === 1 && idx + step >= pages.length) return;
      if (dir === -1 && idx <= 0) return;
      if (sound) pageSound();
      if (reduce) { idx += dir * step; render(0); return; }
      busy = true; render(dir);
      setTimeout(function () { idx += dir * step; busy = false; render(0); }, single ? 420 : 640);
    };
    var close = function () {
      root.classList.remove("is-open"); document.removeEventListener("keydown", onKey);
      setTimeout(function () { root.remove(); document.body.style.overflow = ""; if (lastFocus && lastFocus.focus) lastFocus.focus(); }, 300);
    };
    var onKey = function (e) { if (e.key === "Escape") close(); if (e.key === "ArrowRight") turn(1); if (e.key === "ArrowLeft") turn(-1); };
    document.addEventListener("keydown", onKey);
    root.addEventListener("click", function (e) {
      var t = e.target.closest("[data-close],[data-prev],[data-next],[data-sound]"); if (!t) return;
      if (t.hasAttribute("data-close")) close();
      else if (t.hasAttribute("data-prev")) turn(-1);
      else if (t.hasAttribute("data-next")) turn(1);
      else { sound = !sound; try { localStorage.setItem("bs-sound", sound ? "1" : "0"); } catch (er) {} t.textContent = sound ? "Sound on" : "Sound off"; }
    });
    var tx = null;
    root.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
    root.addEventListener("touchend", function (e) { if (tx == null) return; var dx = e.changedTouches[0].clientX - tx; tx = null; if (dx < -40) turn(1); else if (dx > 40) turn(-1); });
    var fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.all([getText(book.id), fontsReady]).then(function (r) {
      var t0 = paginate(r[0], $(".reader__measure", root));
      var all = ["__cover"].concat(t0).concat(["__end"]);
      pages = single ? all : ["__inside"].concat(all);
      if (!single && pages.length % 2) pages.push("__blank");
      idx = 0; render(0);
    }).catch(function () { bookEl.innerHTML = '<div class="reader__loading" style="width:' + pageW + "px;height:200px;background:" + book.cover.bg + ";color:" + book.cover.ink + '">Couldn’t load this book. Check your connection, then open it again.</div>'; });
  }
})();
