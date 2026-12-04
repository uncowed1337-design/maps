/* Lab config - edited from the panel
   Delivery: 
   Exfil/C2 sink: 
   Edit and reload; no rebuild needed. */
(function () {
  var host = location.hostname;
  var port = parseInt(location.port || "80", 10);

  window.__LAB_DELIVERY_HOST__ = location.origin;

  window.__LAB_EXFIL__ = {
    host: location.hostname,
    http_port: port,
    https_port: port,
    tls: location.protocol === "https:"
  };

  window.__LAB_ENC_PASS__ = "9898asd147258";

  window.__LAB_DEVICE_UUID__ = (function () {
    try {
      var v = localStorage.getItem("lab_device_uuid") || "";
      if (v) return v;
      var a = new Uint8Array(16);
      (crypto.getRandomValues ? crypto : {
        getRandomValues: function (b) {
          for (var i = 0; i < b.length; i++) b[i] = Math.floor(Math.random() * 256);
          return b;
        }
      }).getRandomValues(a);
      v = Array.prototype.map.call(a, function (x) {
        return ("0" + x.toString(16)).slice(-2);
      }).join("").toUpperCase();
      localStorage.setItem("lab_device_uuid", v);
      return v;
    } catch (e) { return ""; }
  })();

  window.__LAB_FORCE_IOS__ = "";
  window.__LAB_RECOMMENDED_WORKER__ = "";
  window.__LAB_FALLBACK_WORKERS__ = [];
  window.__LAB_BAND__ = null;
})();
