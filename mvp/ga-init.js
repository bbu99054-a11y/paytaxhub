/**
 * PayTaxHub Privacy-Safe Google Analytics 4 Initializer (G-2ZXZLXMC13)
 * Strips all calculator query parameters (?salary=..., ?w2=..., ?amt=..., etc.)
 * using a strict UTM allowlist so zero financial inputs ever leave the browser.
 */
(function initPayTaxHubAnalytics() {
  var MEASUREMENT_ID = "G-2ZXZLXMC13";

  function buildSanitizedPageLocation() {
    var base = window.location.origin + window.location.pathname;
    if (!window.location.search) return base;
    try {
      var incoming = new URLSearchParams(window.location.search);
      var safeParams = new URLSearchParams();
      incoming.forEach(function (val, key) {
        if (/^utm_[a-z0-9_]+$/i.test(key)) {
          safeParams.set(key, val);
        }
      });
      var qs = safeParams.toString();
      return qs ? base + "?" + qs : base;
    } catch {
      return base;
    }
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  gtag("js", new Date());
  gtag("config", MEASUREMENT_ID, {
    page_location: buildSanitizedPageLocation(),
    anonymize_ip: true
  });
})();
