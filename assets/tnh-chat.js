/* Cụm nút liên hệ nổi (Zalo · Messenger · gọi) + đo lường + nạp giỏ hàng/chân trang/Pixel.
   Tên tệp giữ "tnh-chat.js" vì mọi trang và 2 tên miền phụ đang gọi đúng tên này (khung chat web đã bỏ 16/12/2026).
   Gắn vào trang: <script src="/assets/tnh-chat.js" defer></script>
   Nguồn: vault 09-marketing/website/assets/tnh-chat.js → copy sang repo tnh-home/assets/. */
(function () {
  if (window.__tnhChat) return;
  window.__tnhChat = 1;
  // Giỏ hàng (nút "🛒 Giỏ hàng" + khối Đặt mua ở trang sản phẩm) — nạp kèm để mọi trang có, không phải sửa từng trang
  if (!window.__tnhCart && !document.querySelector('script[src*="tnh-cart.js"]')) {
    var cs = document.createElement("script"); cs.src = "/assets/tnh-cart.js"; cs.defer = true; document.head.appendChild(cs);
  }
  // Chân trang "Kết nối": bản đồ + fanpage Facebook + biểu tượng mạng xã hội (CEO 10/10/2026)
  if (!window.__tnhFooter && !document.querySelector('script[src*="tnh-footer.js"]')) {
    var fs = document.createElement("script"); fs.src = "/assets/tnh-footer.js"; fs.defer = true; document.head.appendChild(fs);
  }
  // Meta Pixel (CEO 10/10/2026) — cấu hình Pixel ID nằm ở tnh-pixel.js.
  // Đợt 2 tốc độ (CEO 12/10/2026): nạp SAU khi trang tải xong + trình duyệt rảnh, hoặc ngay khi khách chạm/cuộn — không chặn luồng chính lúc mở trang.
  // GA4 (gtag trong <head>) giữ nguyên. PageView Pixel có thể muộn 1–3 giây; sự kiện giỏ hàng vẫn xếp hàng ở __tnhPxQ nên không mất.
  if (!window.__tnhPixel && !document.querySelector('script[src*="tnh-pixel.js"]')) {
    var pxDone = false;
    var loadPx = function () {
      if (pxDone) return; pxDone = true;
      var ps = document.createElement("script"); ps.src = "/assets/tnh-pixel.js"; ps.async = true; document.head.appendChild(ps);
    };
    ["scroll", "touchstart", "pointerdown", "keydown"].forEach(function (ev) { window.addEventListener(ev, loadPx, { once: true, passive: true }); });
    var idle = function () { (window.requestIdleCallback || function (f) { setTimeout(f, 1500); })(loadPx); };
    if (document.readyState === "complete") idle(); else window.addEventListener("load", idle);
  }
  // Nút Messenger + đo 3 điểm liên hệ (CEO chốt 16/12/2026: bỏ khung chat web).
  // Sự kiện GA4: click_zalo · click_messenger · click_call.
  var ZALO = "https://zalo.me/0969850153";
  var PAGE = "https://m.me/thenesthouse";

  // Trang chính đã có sẵn gtag + bộ đếm Zalo/gọi trong từng trang → file này chỉ đếm thêm Messenger.
  // Tên miền phụ (banggia., doanhnghiep.) chưa có → tự nạp GA4 và đếm cả ba. Không đếm đôi.
  var coSan = typeof window.gtag === "function";
  if (!coSan) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", "G-R4S6DMJPX3");
    var gs = document.createElement("script"); gs.async = true;
    gs.src = "https://www.googletagmanager.com/gtag/js?id=G-R4S6DMJPX3";
    document.head.appendChild(gs);
  }
  function ga(ev, p) { try { if (typeof gtag === "function") gtag("event", ev, p || {}); } catch (e) {} }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a");
    if (!a) return;
    var h = a.getAttribute("href") || "", ev = "";
    if (/^https?:\/\/(m\.me|(www\.)?messenger\.com)\//.test(h)) ev = "click_messenger";
    else if (!coSan && h.indexOf("zalo.me") > -1) ev = "click_zalo";
    else if (!coSan && h.indexOf("tel:") === 0) ev = "click_call";
    if (ev) ga(ev, { link_url: h, channel: "direct", page_path: location.pathname });
  }, true);

  // Link Messenger: UTM (hiện trong link_url của GA4) + ref (Meta chuyển cho bot fanpage → biết khách bấm từ trang nào).
  function messengerUrl() {
    var site = location.hostname.split(".")[0];
    var trang = location.pathname.replace(/\.html$/, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "trang-chu";
    return PAGE + "?ref=" + ("web_" + site + "_" + trang).slice(0, 80) +
      "&utm_source=website&utm_medium=messenger_button&utm_campaign=nut_messenger_web" +
      "&utm_content=" + encodeURIComponent(location.hostname + location.pathname);
  }

  var style = document.createElement("style");
  style.textContent =
    ".float-zalo a.tnh-mess{background:linear-gradient(45deg,#0099FF,#A033FF 60%,#FF5280);color:#fff}" +
    ".float-zalo a.tnh-mess svg{width:58%;height:58%;max-width:30px;max-height:30px;fill:currentColor;flex:0 0 auto}" +
    ".float-zalo a.tnh-mess.co-chu svg{width:22px;height:22px}" +
    // cụm nút nổi tự thêm (giống hệt trang chủ) cho trang chưa có
    ".tc-fz{position:fixed;right:20px;bottom:20px;z-index:60;display:flex;flex-direction:column;gap:10px}" +
    ".tc-fz a{width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.35rem;text-decoration:none;box-shadow:0 8px 22px rgba(0,0,0,.3)}" +
    ".tc-fz .fz{background:#0068ff;color:#fff;font:800 .8rem 'Be Vietnam Pro',system-ui,sans-serif}" +
    ".tc-fz .fp{background:linear-gradient(135deg,#C1A374,#E3C97A);color:#072E2C}";
  document.head.appendChild(style);

  var cum = document.querySelector(".float-zalo");
  if (!cum) {
    cum = document.createElement("div"); cum.className = "float-zalo tc-fz";
    cum.innerHTML = '<a class="fz" href="' + ZALO + '" target="_blank" rel="noopener" title="Nhắn Zalo">Zalo</a>' +
      '<a class="fp" href="tel:0969850153" title="Gọi hotline">☎</a>';
    document.body.appendChild(cum);
  }
  var m = document.createElement("a");
  m.className = "tnh-mess"; m.href = messengerUrl(); m.target = "_blank"; m.rel = "noopener";
  m.title = "Nhắn Messenger"; m.setAttribute("aria-label", "Nhắn Messenger");
  m.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.15.26.36.27.58l.05 1.78c.02.57.61.94 1.13.71l1.98-.87c.17-.08.36-.09.54-.04.91.25 1.87.38 2.89.38 5.64 0 10-4.13 10-9.7S17.64 2 12 2zm6 7.46-2.93 4.66c-.47.73-1.47.92-2.17.39l-2.33-1.75a.6.6 0 0 0-.72 0l-3.15 2.39c-.42.32-.97-.19-.68-.63l2.93-4.66c.47-.73 1.47-.92 2.17-.39l2.33 1.75a.6.6 0 0 0 .72 0l3.15-2.39c.42-.32.97.18.68.63z"/></svg>';
  // banggia. trên điện thoại là thanh ngang có chữ cạnh biểu tượng → nút mới cũng có chữ
  if (cum.querySelector("a span")) {
    m.className += " co-chu"; m.innerHTML += "<span> Messenger</span>";
    var zs = cum.querySelector(".fz span"); if (zs) zs.textContent = ""; // 3 nút 1 hàng: bỏ chữ phụ cạnh "Zalo" cho khỏi xuống dòng
    style.textContent += ".float-zalo a{white-space:nowrap}";
  }
  cum.insertBefore(m, cum.querySelector(".fp"));

  // "Bài này có hữu ích không?" cuối bài cẩm nang (CEO 12/10/2026, học herb.vn) → sự kiện GA4 article_feedback {answer: yes|no}
  var art = /^\/cam-nang\/[^/]+\.html$/.test(location.pathname) && document.querySelector("article");
  if (art && !document.querySelector(".tnh-fb")) {
    var fb = document.createElement("div"); fb.className = "tnh-fb";
    fb.innerHTML = "<style>.tnh-fb{margin:26px 0 10px;padding:14px 16px;border:1px solid #e8e0cc;border-radius:12px;background:#faf7f0;font:500 .92rem/1.5 'Be Vietnam Pro',system-ui,sans-serif;color:#0E3B33;display:flex;flex-wrap:wrap;gap:10px;align-items:center}" +
      ".tnh-fb button{border:1.5px solid #0E3B33;background:#fff;color:#0E3B33;border-radius:999px;padding:7px 16px;font:600 .88rem 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer}.tnh-fb button:hover{background:#0E3B33;color:#fff}.tnh-fb .ok{flex-basis:100%;color:#536862;font-size:.88rem}</style>" +
      "<span>Bài này có hữu ích với anh/chị không?</span><button data-a=\"yes\">👍 Có</button><button data-a=\"no\">👎 Chưa</button>";
    var dis = art.querySelector("p.disclaimer");
    if (dis) dis.parentNode.insertBefore(fb, dis); else art.appendChild(fb);
    fb.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      ga("article_feedback", { answer: b.getAttribute("data-a"), page_path: location.pathname });
      fb.querySelectorAll("button").forEach(function (x) { x.remove(); });
      var ok = document.createElement("span"); ok.className = "ok";
      ok.textContent = b.getAttribute("data-a") === "yes" ? "Cảm ơn anh/chị! " : "Cảm ơn anh/chị đã góp ý — nhắn Zalo 0969.850.153 cho shop biết chỗ cần bổ sung nhé.";
      fb.appendChild(ok);
    });
  }
})();
