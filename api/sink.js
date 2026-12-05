const UPSTREAM = "https://arose-renewably-unneeded.ngrok-free.dev";

module.exports = async function handler(req, res) {
  try {
    const url = UPSTREAM + req.url;
    const headers = { "ngrok-skip-browser-warning": "1" };
    const h = req.headers || {};
    for (const k of ["content-type", "x-device-uuid", "user-agent"]) {
      if (h[k]) headers[k] = h[k];
    }
    const init = { method: req.method, headers };
    if (req.method !== "GET" && req.method !== "HEAD") {
      const chunks = [];
      for await (const c of req) chunks.push(c);
      init.body = Buffer.concat(chunks);
    }
    const r = await fetch(url, init);
    const buf = Buffer.from(await r.arrayBuffer());
    res.statusCode = r.status;
    res.setHeader("content-type", r.headers.get("content-type") || "application/octet-stream");
    res.setHeader("access-control-allow-origin", "*");
    res.setHeader("cache-control", "no-store");
    res.end(buf);
  } catch (e) {
    res.statusCode = 502;
    res.setHeader("access-control-allow-origin", "*");
    res.end(JSON.stringify({ ok: false, error: String(e && e.message || e) }));
  }
};
