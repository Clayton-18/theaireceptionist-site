// Microsoft Clarity (heatmaps and visit recordings), project 102dlcym41s. Same setup as callieanswers.com.
// Loads 1.5 s after the page has finished loading so it doesn't slow the first paint. Skipped for European time zones.
// The calculator / checker carries data-clarity-mask so what people enter is never recorded. Only in live builds.
(function () {
  try { if (/^Europe\//.test(Intl.DateTimeFormat().resolvedOptions().timeZone || "")) return; } catch (e) {}
  function load() {
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", "102dlcym41s");
  }
  function later() { setTimeout(load, 1500); }
  document.readyState === "complete" ? later() : window.addEventListener("load", later);
})();
