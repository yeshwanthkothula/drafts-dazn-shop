/* Locked case studies: the body is AES-GCM encrypted; it is only decrypted in the browser
   after the right password is entered. The password is kept for this browser tab so the
   other case studies open without asking again. */
(function () {
  "use strict";
  var plain = document.querySelector("main[data-plain]");
  if (plain) {
    /* Open case study: same hydration, files served as they are. */
    var pb = plain.querySelector(".case__body");
    var load = function (url) { return Promise.resolve(url); };
    pb.querySelectorAll("img[data-enc]").forEach(function (im) { im.src = im.getAttribute("data-enc"); im.classList.add("is-ready"); });
    pb.querySelectorAll("[data-enc-download]").forEach(function (a) { a.href = a.getAttribute("data-enc-download"); a.classList.add("is-ready"); });
    if (window.YKProto && window.YKProto.fan) pb.querySelectorAll("[data-fan]").forEach(window.YKProto.fan);
    if (window.YKProto && window.YKProto.typer) pb.querySelectorAll("[data-typer]").forEach(window.YKProto.typer);
    if (window.YKProto && window.YKProto.tabs) pb.querySelectorAll("[data-tabs]").forEach(window.YKProto.tabs);
    if (window.YKProto) pb.querySelectorAll("[data-proto]").forEach(function (el) {
      var api = window.YKProto.init(el, load);
      if (api && el.hasAttribute("data-reel") && "IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { api.play(); io.disconnect(); } }, { threshold: .4 }); io.observe(el);
      }
    });
    return;
  }
  var main = document.querySelector("[data-cipher]"); if (!main) return;
  var lock = document.querySelector(".lock"), form = document.querySelector(".lock__form"), input = document.getElementById("pw");
  var hint = document.querySelector(".lock__hint"), body = document.querySelector(".case__body");
  var data = JSON.parse(main.getAttribute("data-cipher"));
  var KEY = "yk-case-pw";
  var unb64 = function (s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
  var caseKey = null;
  function decrypt(pw) {
    if (!window.crypto || !crypto.subtle) return Promise.reject(new Error("no-crypto"));
    return crypto.subtle.importKey("raw", new TextEncoder().encode(pw.trim().toLowerCase()), "PBKDF2", false, ["deriveKey"])
      .then(function (base) { return crypto.subtle.deriveKey({ name: "PBKDF2", salt: unb64(data.s), iterations: data.n, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]); })
      .then(function (key) { caseKey = key; return crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(data.i) }, key, unb64(data.c)); })
      .then(function (buf) { return new TextDecoder().decode(buf); });
  }
  /* Images are encrypted with the same key: first 12 bytes are the IV. Each file is fetched and unlocked once. */
  var assetCache = {};
  function loadAsset(url, type) {
    var ck = url + (type || "");
    if (!assetCache[ck]) assetCache[ck] = fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then(function (b) { var u = new Uint8Array(b); return crypto.subtle.decrypt({ name: "AES-GCM", iv: u.slice(0, 12) }, caseKey, u.slice(12)); })
      .then(function (plain) { return URL.createObjectURL(new Blob([plain], { type: type || "image/webp" })); });
    return assetCache[ck];
  }
  function hydrate() {
    body.querySelectorAll("img[data-enc]").forEach(function (im) {
      loadAsset(im.getAttribute("data-enc")).then(function (src) { im.src = src; im.classList.add("is-ready"); }).catch(function () {});
    });
    body.querySelectorAll("[data-enc-download]").forEach(function (a) {
      var ready = loadAsset(a.getAttribute("data-enc-download"), "application/pdf").then(function (u) { a.href = u; a.classList.add("is-ready"); return u; });
      a.addEventListener("click", function (e) { if (!a.classList.contains("is-ready")) { e.preventDefault(); ready.then(function () { a.click(); }); } });
    });
    if (window.YKProto && window.YKProto.fan) body.querySelectorAll("[data-fan]").forEach(window.YKProto.fan);
    if (window.YKProto && window.YKProto.typer) body.querySelectorAll("[data-typer]").forEach(window.YKProto.typer);
    if (window.YKProto && window.YKProto.tabs) body.querySelectorAll("[data-tabs]").forEach(window.YKProto.tabs);
    if (window.YKProto) body.querySelectorAll("[data-proto]").forEach(function (el) { window.YKProto.init(el, loadAsset); });
  }
  function open(htmlText, pw) {
    try { sessionStorage.setItem(KEY, pw); } catch (e) {}
    body.innerHTML = htmlText;
    hydrate();
    lock.classList.add("is-gone"); main.classList.add("is-open");
    setTimeout(function () { lock.remove(); }, 450);
  }
  function fail() {
    hint.textContent = "That password didn’t work. Check it and try again, or request access."; hint.classList.add("is-err");
    form.classList.remove("shake"); void form.offsetWidth; form.classList.add("shake");
    setTimeout(function () { hint.textContent = "If you already have a password, enter it above."; hint.classList.remove("is-err"); }, 2200);
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault(); var pw = input.value; if (!pw.trim()) { fail(); return; }
    decrypt(pw).then(function (t) { open(t, pw); }).catch(fail);
  });
  var saved = null; try { saved = sessionStorage.getItem(KEY); } catch (e) {}
  if (saved) decrypt(saved).then(function (t) { open(t, saved); }).catch(function () {});
  requestAnimationFrame(function () { lock.classList.add("is-in"); });
})();
