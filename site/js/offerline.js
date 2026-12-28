/* Offerline case study: live desktop, the rewrite loop, the matcher and the filmstrip. */
(function () {
  "use strict";
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var el = function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };

  /* Desktop: a still until clicked, then the real product, scaled to the screen. */
  var desk = document.querySelector("[data-of-desk]");
  if (desk) {
    var scr = desk.querySelector(".of-desk__screen"), fr = null;
    var fit = function () { if (fr) fr.style.transform = "scale(" + scr.clientWidth / (+desk.getAttribute("data-w") || 1440) + ")"; };
    desk.querySelector(".of-desk__go").addEventListener("click", function () {
      if (fr) return;
      fr = el("iframe"); fr.title = "Offerline, working demo"; fr.src = "/offerline-demo/";
      fr.addEventListener("load", function () { desk.classList.add("is-live"); fr.focus(); });
      desk.classList.add("is-open"); scr.appendChild(fr); fit();
      this.firstElementChild.textContent = "Opening";
    });
    if ("ResizeObserver" in window) new ResizeObserver(fit).observe(scr); else addEventListener("resize", fit);
  }

  /* The old way: every job adds another version of the same resume. */
  var old = document.querySelector("[data-of-old]");
  if (old) {
    var stack = old.querySelector(".of-stack"), btn = old.querySelector(".of-btn"), out = old.querySelector(".of-count");
    var V = [
      ["resume.pdf", null, null, ""],
      ["resume_v2.pdf", "design systems", "mobile and web products", "The first one wants design systems. One new version."],
      ["resume_v3.pdf", "stakeholder management", "design systems", "This one wants stakeholder management. Rewrite it."],
      ["resume_fintech.pdf", "fintech experience", "stakeholder management", "Fintech this time. A new file, so you don’t lose the last one."],
      ["resume_fintech_final.pdf", "data-informed design", "fintech experience", "Now it’s data-informed design. Which file was the good one?"],
      ["resume_final_final.pdf", "cross-functional leadership", "data-informed design", "Five applications, six resumes, the same person."]
    ], n = 0;
    var add = function () {
      var v = V[n], d = el("div", "of-doc" + (n ? " is-new" : ""));
      d.appendChild(el("div", "file", v[0])); d.appendChild(el("div", "nm", "Priya")); d.appendChild(el("div", "rl", "Senior Product Designer"));
      var ul = el("ul"), a = el("li");
      if (v[1]) { a.append("7 years of "); a.appendChild(el("s", "", v[2])); a.append(" "); a.appendChild(el("mark", "", v[1])); }
      else a.textContent = "7 years of mobile and web products";
      ul.appendChild(a); ul.appendChild(el("li", "", "Led design from research to release")); ul.appendChild(el("li", "", "Figma, prototyping, user research")); d.appendChild(ul);
      stack.appendChild(d);
      var all = stack.children, m = all.length;
      for (var i = 0; i < m; i++) { var b = m - 1 - i; all[i].style.setProperty("--r", (b ? (b % 2 ? -1 : 1) * (2 + b * 1.6) : 0) + "deg"); all[i].style.setProperty("--x", (b % 2 ? -1 : 1) * b * 7 + "px"); all[i].style.setProperty("--y", -b * 5 + "px"); }
      out.textContent = v[3];
    };
    add();
    btn.addEventListener("click", function () {
      if (n === V.length - 1) { n = 0; stack.textContent = ""; add(); btn.textContent = "Apply to the next job"; return; }
      n++; add(); if (n === V.length - 1) btn.textContent = "Start over";
    });
  }

  /* Turned around: same weights as the product's score() function. */
  var nw = document.querySelector("[data-of-new]");
  if (nw) {
    var SK = ["Figma", "Prototyping", "Design systems", "User research", "Interaction design", "Accessibility", "Motion design", "UX writing"];
    var on = { "Figma": 1, "Prototyping": 1, "Design systems": 1, "User research": 1, "Accessibility": 1 };
    var J = [
      { t: "Senior Product Designer", c: "Okta", g: "okta", l: "Bengaluru", s: 1, ok: 1, y: [5, null], k: ["Figma", "Prototyping", "User research", "Interaction design", "Accessibility", "UX writing"] },
      { t: "Staff Product Designer", c: "Okta", g: "okta", l: "Bengaluru", s: 1, ok: 1, y: [8, null], k: ["Figma", "Prototyping", "User research", "Interaction design"] },
      { t: "Senior Product Designer, Design System", c: "Zscaler", g: "zscaler", l: "Hyderabad", s: 1, ok: 1, y: [6, null], k: ["Prototyping", "Design systems", "Accessibility"] },
      { t: "Senior Product Designer", c: "HackerRank", g: "hackerrank", l: "Bengaluru", s: 1, ok: 1, y: [5, null], k: ["Design systems"] },
      { t: "Staff Product Designer", c: "GetYourGuide", g: "getyourguide", l: "Zurich", s: 1, ok: 0, y: null, k: ["Figma", "Prototyping"] },
      { t: "Visual Designer", c: "Strava", g: "strava", l: "London", s: .5, ok: 0, y: [1, 3], k: ["Figma", "Motion design"] }
    ];
    var box = nw.querySelector(".of-sk"), rng = nw.querySelector("input"), yv = nw.querySelector(".yv"), ol = nw.querySelector(".of-jobs");
    J.forEach(function (j) {
      j.el = el("li"); j.f = el("div", "f"); var r = el("div"), lg = el("span", "lg"), im = el("img"); im.src = "../site/img/work/co/" + j.g + ".svg"; im.alt = j.c + " logo"; lg.appendChild(im); r.appendChild(el("h3", "", j.t)); j.p = el("p"); r.appendChild(j.p); j.el.appendChild(j.f); j.el.appendChild(lg); j.el.appendChild(r); ol.appendChild(j.el);
    });
    var draw = function (first) {
      var yrs = +rng.value, mine = SK.filter(function (s) { return on[s]; }); yv.textContent = yrs;
      J.forEach(function (j) {
        var hit = j.k.filter(function (s) { return on[s]; }), sk = mine.length ? Math.min(1, hit.length / mine.length) : .4, ys, w = "";
        if (!j.y) ys = .75;
        else if (yrs >= j.y[0] && (j.y[1] == null || yrs <= j.y[1] + 3)) ys = 1;
        else if (yrs < j.y[0]) { ys = Math.max(0, 1 - (j.y[0] - yrs) * .22); w = "Asks for " + j.y[0] + "+ years."; }
        else { ys = .7; w = "Below your level."; }
        if (/senior|lead/i.test(j.t) && yrs < 4) ys *= .8;
        if (!j.ok) w = (w ? w + " " : "") + "Based in " + j.l + ", not India.";
        j.fit = Math.max(5, Math.min(97, Math.round(100 * (.42 * j.s + .28 * sk + .18 * ys + .12 * (j.ok ? 1 : .15)))));
        j.f.textContent = j.fit; j.el.classList.toggle("low", j.fit < 60);
        j.p.textContent = j.c + ", " + j.l + ". " + (hit.length ? "Uses your " + hit.join(", ").toLowerCase().replace("figma", "Figma").replace("ux ", "UX ") + "." : "None of your skills are mentioned.") + (w ? " " + w : "");
      });
      var was = J.map(function (j) { return j.el.getBoundingClientRect().top; });
      J.slice().sort(function (a, b) { return b.fit - a.fit; }).forEach(function (j) { ol.appendChild(j.el); });
      if (first || still) return;
      J.forEach(function (j, i) { var d = was[i] - j.el.getBoundingClientRect().top; if (d && j.el.animate) j.el.animate([{ transform: "translateY(" + d + "px)" }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.2,.8,.2,1)" }); });
    };
    SK.forEach(function (s) { var b = el("button", "", s); b.type = "button"; b.setAttribute("aria-pressed", !!on[s]); b.addEventListener("click", function () { on[s] = !on[s]; b.setAttribute("aria-pressed", !!on[s]); draw(); }); box.appendChild(b); });
    rng.addEventListener("input", function () { draw(); }); draw(true);
  }

  /* The 45-listing test: eight real roles, three ways of ranking. Scores come from running the product's own code. */
  var ts = document.querySelector("[data-of-test]");
  if (ts) {
    var L = [["Senior Product Designer", "Bengaluru", 83, 85, 95], ["Staff Product Designer", "Bengaluru", 67, 87, 87], ["Principal Product Designer", "Bengaluru", 67, 73, 87], ["Senior Frontend Engineer", "Zurich", 67, 34, 34, 1], ["Product Designer", "Berlin", 50, 71, 71], ["Senior Product Designer", "Amsterdam", 33, 71, 71], ["Product Designer", "Hyderabad", 33, 71, 81], ["Senior Data Scientist", "Berlin", 33, 25, 25, 1]];
    var CO = ["Okta", "Okta", "Smartsheet", "Coopers Group", "Knowunity", "Polarsteps", "StarRez", "Vinted"];
    var T = ["Matching words alone puts a frontend engineer near the top, and scores a designer job in Hyderabad the same as a data scientist’s.",
      "Counting the title most sends the wrong jobs to the bottom. But Hyderabad still only ties with Berlin, for someone who lives in India.",
      "It hadn’t recognised Hyderabad as India, and it read a company’s “over 20 years” as the experience wanted. With both fixed, every role in India here ranks above every role in Europe."];
    var tl = ts.querySelector(".of-jobs"), tf = ts.querySelector(".oa-find"), tb = ts.querySelectorAll(".oa-pick button");
    L.forEach(function (r, i) { r.el = el("li"); r.f = el("div", "f"); var d = el("div"); d.appendChild(el("h3", "", r[0])); d.appendChild(el("p", "", CO[i] + ", " + r[1])); r.el.appendChild(r.f); r.el.appendChild(d); tl.appendChild(r.el); });
    var show = function (k, first) {
      var was = L.map(function (r) { return r.el.getBoundingClientRect().top; });
      L.slice().sort(function (a, b) { return b[k + 2] - a[k + 2]; }).forEach(function (r) { tl.appendChild(r.el); });
      L.forEach(function (r, i) {
        r.f.textContent = r[k + 2]; r.el.classList.toggle("low", r[k + 2] < 50);
        r.el.classList.toggle("odd", k === 0 && (!!r[5] || r[1] === "Hyderabad") || k === 1 && (r[1] === "Hyderabad" || r[1] === "Berlin" && !r[5]) || k === 2 && r[1] === "Hyderabad");
        var d = was[i] - r.el.getBoundingClientRect().top; if (!first && !still && d && r.el.animate) r.el.animate([{ transform: "translateY(" + d + "px)" }, { transform: "none" }], { duration: 560, easing: "cubic-bezier(.2,.8,.2,1)" });
      });
      tf.textContent = T[k]; tb.forEach(function (b, i) { b.setAttribute("aria-pressed", i === k); });
    };
    tb.forEach(function (b, i) { b.addEventListener("click", function () { show(i); }); }); show(0, true);
  }

  /* Tile rows: drag, swipe, keyboard, or the dots underneath. */
  document.querySelectorAll("[data-of-film]").forEach(function (film) {
    var x0 = null, s0 = 0, f = film.children, dots = film.nextElementSibling, ds = [];
    var off = function (i) { return Math.min(f[i].offsetLeft - f[0].offsetLeft, film.scrollWidth - film.clientWidth); };
    var near = function () { var b = 0, bd = 1e9; for (var i = 0; i < f.length; i++) { var d = Math.abs(off(i) - film.scrollLeft); if (d < bd - 2) { bd = d; b = i; } } return b; };
    var go = function (i) { film.scrollTo({ left: off(i), behavior: still ? "auto" : "smooth" }); };
    var build = function () {
      var n = 1; while (n < f.length && off(n) > off(n - 1) + 2) n++;
      if (n === ds.length) return; dots.textContent = ""; ds = [];
      for (var i = 0; n > 1 && i < n; i++) (function (i) { var b = el("button"); b.type = "button"; b.setAttribute("aria-label", "Show tile " + (i + 1)); b.addEventListener("click", function () { go(i); }); dots.appendChild(b); ds.push(b); })(i);
      mark();
    };
    var mark = function () { var k = near(); ds.forEach(function (b, i) { b.classList.toggle("on", i === k); if (i === k) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); }); };
    film.addEventListener("scroll", mark, { passive: true }); addEventListener("resize", function () { build(); mark(); }); build();
    film.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse" || e.button) return; e.preventDefault(); x0 = e.clientX; s0 = film.scrollLeft; film.classList.add("is-drag"); });
    addEventListener("pointermove", function (e) { if (x0 !== null) film.scrollLeft = s0 - (e.clientX - x0); });
    var end = function () { if (x0 === null) return; x0 = null; go(near()); setTimeout(function () { film.classList.remove("is-drag"); }, 450); };
    addEventListener("pointerup", end); addEventListener("pointercancel", end);
  });
})();
