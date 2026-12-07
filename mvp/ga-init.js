/**
 * PayTaxHub Privacy-Safe Google Analytics 4 Initializer (G-P0EMMVV0F3)
 * Captures calculator share parameters strictly in browser RAM (__PTH_SHARED_QUERY__)
 * and strips all non-UTM query parameters before gtag.js or adsbygoogle.js load
 * so zero financial inputs ever leave the browser.
 */
(function initPayTaxHubAnalytics() {
  var MEASUREMENT_ID = "G-P0EMMVV0F3";
  var rawSearch = window.location.search || "";
  window.__PTH_SHARED_QUERY__ = rawSearch;

  function buildSanitizedQuery(search) {
    if (!search) return "";
    try {
      var incoming = new URLSearchParams(search);
      var safeParams = new URLSearchParams();
      incoming.forEach(function (val, key) {
        if (/^utm_[a-z0-9_]+$/i.test(key)) {
          safeParams.set(key, val);
        }
      });
      var qs = safeParams.toString();
      return qs ? "?" + qs : "";
    } catch {
      return "";
    }
  }

  var safeSearch = buildSanitizedQuery(rawSearch);
  var sanitizedLocation = window.location.origin + window.location.pathname + safeSearch;

  if (rawSearch && safeSearch !== rawSearch && window.history && typeof window.history.replaceState === "function") {
    try {
      window.history.replaceState(null, "", window.location.pathname + safeSearch + (window.location.hash || ""));
    } catch {
      // Ignore restricted history contexts
    }
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  gtag("js", new Date());
  gtag("set", { page_location: sanitizedLocation });
  gtag("config", MEASUREMENT_ID, {
    page_location: sanitizedLocation,
    anonymize_ip: true
  });
})();
