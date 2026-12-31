(function () {
  var isPS4 = /PlayStation\s*4/i.test(navigator.userAgent || "");
  var brandSeen = (location.hash || "") === "#ajBrandSeen";
  if (brandSeen && window.history && history.replaceState) {
    try {
      history.replaceState(null, "", location.pathname + (location.search || ""));
    } catch (e) {}
  }

  var brandReady = !isPS4 || brandSeen;
  var brandQueue = [];
  var cover = null;
  window.__AJ_BRAND_READY = brandReady;
  window.__AJ_WHEN_BRAND_READY = function (fn) {
    if (typeof fn !== "function") return;
    if (brandReady) fn();
    else brandQueue.push(fn);
  };
  function releaseBrand() {
    if (brandReady) return;
    brandReady = true;
    window.__AJ_BRAND_READY = true;
    if (cover && cover.parentNode) cover.parentNode.removeChild(cover);
    var queue = brandQueue.slice(0);
    brandQueue.length = 0;
    for (var q = 0; q < queue.length; q++) {
      try { queue[q](); } catch (e) {}
    }
  }

  if (!brandReady && document.body) {
    cover = document.createElement("div");
    cover.id = "aj-brand-gate";
    cover.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:2147483647;width:100vw;height:100vh;display:-webkit-box;display:-webkit-flex;display:flex;-webkit-box-pack:center;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;overflow:hidden;background:#020817;";
    var img = document.createElement("img");
    img.alt = "AJ 14.05 - مكتب أحمد جاسم";
    img.src = window.__AJ_BRAND_IMAGE || "../artwork.jpg";
    img.style.cssText = "display:block;width:100%;height:100%;object-fit:contain;user-select:none;-webkit-user-select:none;-webkit-user-drag:none;";
    cover.appendChild(img);
    document.body.appendChild(cover);
    window.setTimeout(releaseBrand, 5000);
  }

  window.__AJ_WAIT_FOR_CACHE = function (onReady, onFail) {
    var ac = window.applicationCache;
    if (!ac || typeof ac.addEventListener !== "function") {
      if (typeof onReady === "function") onReady();
      return;
    }
    var idle = typeof ac.IDLE === "number" ? ac.IDLE : 1;
    var updated = typeof ac.UPDATEREADY === "number" ? ac.UPDATEREADY : 4;
    var done = false;
    var timer = 0;
    function finish() {
      if (done) return;
      done = true;
      if (timer) window.clearTimeout(timer);
      if (typeof onReady === "function") onReady();
    }
    function fail(message) {
      if (done) return;
      done = true;
      if (timer) window.clearTimeout(timer);
      if (typeof onFail === "function") onFail(message);
    }
    function reloadUpdatedCache() {
      if (done) return;
      done = true;
      if (timer) window.clearTimeout(timer);
      try { ac.swapCache(); } catch (e) {}
      /* The 14.05 child consumes this one-shot flag before its cache gate; restore it across a cache-refresh reload. */
      if (/\/host\/1405\/index\.html$/i.test(location.pathname || "")) {
        try { sessionStorage.setItem("fb_1405_run_once", "1"); } catch (e0) {}
      }
      try { window.location.reload(); } catch (e2) {}
    }
    if (ac.status === updated) {
      reloadUpdatedCache();
      return;
    }
    if (ac.status === idle) {
      finish();
      return;
    }
    ac.addEventListener("cached", finish, false);
    ac.addEventListener("noupdate", finish, false);
    ac.addEventListener("updateready", function () {
      /* The main host already handles this event and reloads after swapping its cache. */
      if (/\/host\/index\.html$/i.test(location.pathname || "")) return;
      reloadUpdatedCache();
    }, false);
    ac.addEventListener("error", function () {
      if (ac.status === idle) finish();
      else fail("لم يكتمل حفظ ملفات التشغيل. اتصل بالإنترنت مرة واحدة، ثم افتح AJ 14.05 مجدداً.");
    }, false);
    ac.addEventListener("obsolete", function () {
      fail("ملفات التخزين غير صالحة. اتصل بالإنترنت وأعد فتح AJ 14.05.");
    }, false);
    timer = window.setTimeout(function () {
      if (ac.status === idle) finish();
      else fail("انتهت مهلة تجهيز الملفات دون اكتمال التخزين. اتصل بالإنترنت مرة واحدة ثم أعد المحاولة.");
    }, 45000);
    if (ac.status === idle) finish();
  };

  window.__AJ_WAIT_FOR_START = function (onReady, onFail) {
    var brand = false;
    var cache = false;
    var ended = false;
    function check() {
      if (!ended && brand && cache) {
        ended = true;
        if (typeof onReady === "function") onReady();
      }
    }
    window.__AJ_WHEN_BRAND_READY(function () {
      brand = true;
      check();
    });
    window.__AJ_WAIT_FOR_CACHE(function () {
      cache = true;
      check();
    }, function (message) {
      if (ended) return;
      ended = true;
      if (typeof onFail === "function") onFail(message);
    });
  };
})();