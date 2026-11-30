/* Копия сайта для витрины: запись и звонок не уходят в студию,
   вместо этого окошко "это пример из портфолио" с контактами Сергея. */
(function () {
  var TG = "https://t.me/MatrosSMG";
  var WA = "https://wa.me/79643278050?text=" + encodeURIComponent("Здравствуйте! Посмотрел пример сайта на витрине - хочу такой же для своего бизнеса.");
  var SHOWCASE = "https://matros-smg.github.io/";
  var BLOCK = /^(tel:|sms:|whatsapp:|viber:|tg:|https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|t\.me|telegram\.me|vk\.com|vk\.me|m\.vk\.com|dikidi\.|n\d+\.yclients|yclients\.))/i;

  var css =
    ".pg-wrap{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(10,12,18,.62);backdrop-filter:blur(3px);font:16px/1.45 system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif}" +
    ".pg-box{position:relative;width:100%;max-width:400px;background:#151a24;color:#eef2f8;border:1px solid #2c3546;border-radius:18px;padding:26px 22px 20px;box-shadow:0 24px 60px rgba(0,0,0,.45);text-align:left}" +
    ".pg-box b{display:block;font-size:19px;line-height:1.3;margin:0 0 8px;color:#fff}" +
    ".pg-box p{margin:0 0 16px;color:#c6cfdd;font-size:15px}" +
    ".pg-btns{display:flex;gap:10px;flex-wrap:wrap}" +
    ".pg-btns a{flex:1 1 140px;display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 14px;border-radius:12px;font-weight:600;font-size:15px;text-decoration:none;color:#fff}" +
    ".pg-tg{background:#2a9bd8}.pg-wa{background:#22a35a}" +
    ".pg-all{display:block;margin-top:14px;color:#8fc3ff;font-size:14px;text-decoration:none}" +
    ".pg-x{position:absolute;top:8px;right:8px;width:40px;height:40px;border:0;border-radius:10px;background:transparent;color:#9aa6b8;font-size:26px;line-height:1;cursor:pointer}" +
    ".pg-x:hover{color:#fff;background:#232b39}";

  function show() {
    if (document.querySelector(".pg-wrap")) return;
    if (!document.getElementById("pg-css")) {
      var st = document.createElement("style"); st.id = "pg-css"; st.textContent = css; document.head.appendChild(st);
    }
    var w = document.createElement("div");
    w.className = "pg-wrap"; w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true");
    w.innerHTML =
      '<div class="pg-box"><button class="pg-x" type="button" aria-label="Закрыть">×</button>' +
      "<b>Это пример сайта из портфолио</b>" +
      "<p>Запись здесь не работает. Хотите такой же сайт для своего бизнеса? Напишите мне:</p>" +
      '<div class="pg-btns"><a class="pg-tg" data-pg-own href="' + TG + '" target="_blank" rel="noopener">Telegram</a>' +
      '<a class="pg-wa" data-pg-own href="' + WA + '" target="_blank" rel="noopener">WhatsApp</a></div>' +
      '<a class="pg-all" data-pg-own href="' + SHOWCASE + '">Все мои работы →</a></div>';
    function close() { w.remove(); document.removeEventListener("keydown", onKey, true); }
    function onKey(e) { if (e.key === "Escape") close(); }
    w.addEventListener("click", function (e) { if (e.target === w || e.target.closest(".pg-x")) close(); });
    document.addEventListener("keydown", onKey, true);
    document.body.appendChild(w);
    w.querySelector(".pg-x").focus();
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.hasAttribute("data-pg-own")) return;
    if (BLOCK.test(a.getAttribute("href") || "") || a.hasAttribute("data-msgr")) {
      e.preventDefault(); e.stopImmediatePropagation(); show();
    }
  }, true);

  var nativeOpen = window.open;
  window.open = function (url) {
    if (url && BLOCK.test(String(url))) { show(); return null; }
    return nativeOpen.apply(window, arguments);
  };

  window.portfolioGuard = show;
})();
