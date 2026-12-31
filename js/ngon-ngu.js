/* Anh - Việt cho trang giới thiệu (tour 360 giữ tiếng Việt).
   Chữ tiếng Anh nằm ngay cạnh chữ Việt trong index.html:
   data-en="..." thay ruột thẻ; data-en-alt, data-en-aria-label thay thuộc tính tương ứng.
   Sửa câu tiếng Việt thì sửa luôn data-en của thẻ đó. Mặc định tiếng Việt; ?lang=en mở thẳng tiếng Anh. */
(function () {
  "use strict";
  var d = document, KHOA = "ngon-ngu", THUOC = ["alt", "aria-label"];
  var mota = d.querySelector('meta[name="description"]');
  var TRANG = {
    vi: { title: d.title, mota: mota.content },
    en: {
      title: "Sùng Đức Pagoda · 崇德寺",
      mota: "Introducing Sùng Đức Pagoda (Thủ Đức Ward, Ho Chi Minh City), a city-level architectural and artistic heritage site, with a 360° virtual tour."
    }
  };
  var goc = new WeakMap(); // nội dung tiếng Việt, cất lại trước lần đổi đầu tiên
  var hienTai = "vi";

  function doi(ng) {
    if (ng === hienTai) return;
    hienTai = ng;
    var en = ng === "en";
    d.querySelectorAll("[data-en]").forEach(function (el) {
      var g = goc.get(el) || {}; goc.set(el, g);
      if (g.html === undefined) g.html = el.innerHTML;
      el.innerHTML = en ? el.getAttribute("data-en") : g.html;
    });
    THUOC.forEach(function (a) {
      d.querySelectorAll("[data-en-" + a + "]").forEach(function (el) {
        var g = goc.get(el) || {}; goc.set(el, g);
        if (g[a] === undefined) g[a] = el.getAttribute(a);
        el.setAttribute(a, en ? el.getAttribute("data-en-" + a) : g[a]);
      });
    });
    d.documentElement.lang = ng;
    d.title = TRANG[ng].title;
    mota.content = TRANG[ng].mota;
    d.querySelectorAll("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.lang === ng); });
    d.dispatchEvent(new Event("doi-ngon-ngu"));
  }

  d.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      var ng = b.dataset.lang;
      // giữ nguyên chỗ đang đọc: chữ Anh và chữ Việt dài ngắn khác nhau
      var moc = d.elementFromPoint(innerWidth / 2, innerHeight / 2);
      moc = moc && moc.closest("[data-en], figure, section, footer");
      var truoc = scrollY > 60 && moc ? moc.getBoundingClientRect().top : null;
      doi(ng);
      if (truoc !== null) window.scrollBy({ top: moc.getBoundingClientRect().top - truoc, behavior: "instant" });
      try { localStorage.setItem(KHOA, ng); } catch (e) {}
      var u = new URL(location.href);
      if (u.searchParams.has("lang")) { u.searchParams.set("lang", ng); history.replaceState(null, "", u); }
    });
  });

  var chon = (location.search.match(/[?&]lang=(en|vi)\b/) || [])[1];
  if (!chon) { try { chon = localStorage.getItem(KHOA); } catch (e) {} }
  if (chon === "en") doi("en");
})();
