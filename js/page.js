/* Trang giới thiệu: màn mở đầu, hiện ảnh khi cuộn, thanh tiến độ, đầu trang. */
(function () {
  "use strict";
  var d = document, root = d.documentElement, body = d.body;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var opening = d.getElementById("opening");
  var edge = d.getElementById("curtain-edge");
  var hero = d.getElementById("hero");
  var heroImg = hero.querySelector(".hero-media img");

  /* ---------------- MÀN MỞ ĐẦU ----------------
     Chữ hiện dần (khoảng 3,8 giây) -> giữ yên HOLD mili giây -> kéo màn lên. */
  var SHOW = 3800, HOLD = 1600, LIFT = 1500;
  var lifted = false, t0 = 0, liftTimer = 0;
  // lần thứ hai mở trang trong cùng phiên thì vào thẳng, không chiếu lại màn mở đầu
  var seen = false;
  // (trang giả lập điện thoại thì luôn chiếu, để xem như khách mới)
  if (!/[?&]sim=/.test(location.search)) { try { seen = sessionStorage.getItem("sd-opening") === "1"; sessionStorage.setItem("sd-opening", "1"); } catch (e) {} }
  var skipOpening = location.hash === "#tour" || seen;

  function heroReady() {
    return new Promise(function (res) {
      if (heroImg.complete) return res();
      heroImg.addEventListener("load", res, { once: true });
      heroImg.addEventListener("error", res, { once: true });
      setTimeout(res, 4000);
    });
  }

  function lift() {
    if (lifted) return;
    lifted = true;
    clearTimeout(liftTimer);
    heroReady().then(function () {
      if (!reduce) {
        edge.classList.add("run");
        setTimeout(function () { edge.classList.add("end"); }, LIFT - 200);
      }
      opening.classList.add("lift");
      setTimeout(function () { hero.classList.add("in"); }, reduce ? 0 : 500);
      setTimeout(function () {
        opening.classList.add("gone");
        edge.remove();
        body.classList.remove("locked");
        onScroll();
      }, reduce ? 650 : LIFT + 50);
    });
  }

  function start() {
    t0 = performance.now();
    opening.classList.add("play");
    liftTimer = setTimeout(lift, reduce ? 1800 : SHOW + HOLD);
  }

  if (skipOpening) {
    opening.classList.add("gone");
    edge.remove();
    body.classList.remove("locked");
    hero.classList.add("in");
  } else {
    // đợi phông chữ Hán tải xong (tối đa 1,2 giây) để chữ không bị nhảy phông giữa chừng
    var fontsP = d.fonts && d.fonts.load ? Promise.all([
      d.fonts.load('600 64px "Noto Serif TC"', "崇德寺"),
      d.fonts.load('500 48px "Cormorant Garamond"', "Chùa Sùng Đức")
    ]) : Promise.resolve();
    Promise.race([fontsP, new Promise(function (r) { setTimeout(r, 1200); })]).then(function () {
      requestAnimationFrame(start);
    });
    // bấm, chạm hoặc nhấn phím để vào ngay (chỉ sau khi tên đã hiện được một lúc)
    var skip = function () { if (performance.now() - t0 > 900) lift(); };
    opening.addEventListener("click", skip);
    d.addEventListener("keydown", function (e) {
      if (!lifted && (e.key === "Enter" || e.key === " " || e.key === "Escape")) { e.preventDefault(); skip(); }
    });
  }

  /* ---------------- HIỆN ẢNH / CHỮ KHI CUỘN TỚI ---------------- */
  var targets = d.querySelectorAll(".reveal, [data-fade]");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add("on"); });
  }

  /* ---------------- THANH TIẾN ĐỘ, ĐẦU TRANG, ẢNH TRÔI NHẸ ---------------- */
  var bar = d.getElementById("progress");
  var top = d.getElementById("topbar");
  var floats = reduce ? [] : Array.prototype.slice.call(d.querySelectorAll("[data-speed]"));
  // trình duyệt có hoạt ảnh gắn với cuộn (CSS animation-timeline): thanh tiến độ và ảnh trôi do CSS lo, chạy ngoài luồng chính
  var cssScroll = !!(window.CSS && CSS.supports && CSS.supports("animation-timeline: scroll()"));
  floats.forEach(function (el) { el.style.setProperty("--spd", el.dataset.speed); });
  var rects = [];
  var lastY = 0, ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY, h = root.scrollHeight - innerHeight;
    if (!cssScroll) bar.style.transform = "scaleY(" + (h > 0 ? Math.min(1, y / h) : 0) + ")";
    top.classList.toggle("solid", y > 60);
    top.classList.toggle("away", y > lastY && y > innerHeight * 0.9);
    lastY = y;
    if (!cssScroll && innerWidth > 760) {
      // đọc hết vị trí trước rồi mới ghi, tránh bắt trình duyệt tính lại bố cục sau mỗi ảnh
      var i, vh = innerHeight;
      for (i = 0; i < floats.length; i++) rects[i] = floats[i].getBoundingClientRect();
      for (i = 0; i < floats.length; i++) {
        var r = rects[i];
        if (r.bottom < -200 || r.top > vh + 200) continue;
        var c = r.top + r.height / 2 - vh / 2;
        floats[i].style.transform = "translate3d(0," + (-c * parseFloat(floats[i].dataset.speed)).toFixed(1) + "px,0)";
      }
    }
  }
  addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();
})();
