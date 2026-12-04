// 26.x manual chain loader (lab)
// The main flow (index.html -> routers.js -> rce_loader.js) does NOT use this file.
// This is for driving the 26.x chain by hand from a page.
//
// Present in this tree:
//   rce_worker_26.5_fixed.js, sbx0_26x_agx_offsets.js, sbx0_26.js,
//   sbx1_main_26.js, pe_main.js
// Missing from this tree (upstream never shipped them here):
//   stage1_bug303879_inbounds_26.5.js, sbx1_26.js, pe_main_26.js
// Use rce_worker_26.5_fixed.js for the 26.5 stage1, and the 18.x sbx1/pe
// fallbacks below. Everything is served same-origin by serve.py.
(function () {
  var BASE = location.origin;
  function load(src) {
    var s = document.createElement("script");
    s.src = BASE + src + "?t=" + Date.now();
    s.async = false;
    document.head.appendChild(s);
  }
  load("/sbx0_26x_agx_offsets.js");
  load("/sbx0_26.js");
  load("/sbx1_main_26.js");
  load("/pe_main.js");
})();
