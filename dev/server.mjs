// The whole site on your own machine: the pages, both server functions, and a
// real Postgres running supabase/upgrade_2027.sql. Nothing touches the live data.
import http from "node:http";
import zlib from "node:zlib";
import fs from "node:fs";
import path from "node:path";
import { openDb } from "./pg.mjs";
const root = path.resolve(new URL("..", import.meta.url).pathname),
  pub = root + "/public",
  vercel = JSON.parse(fs.readFileSync(root + "/vercel.json", "utf8")),
  csp = vercel.headers.at(-1).headers;
const T = {
  html: "text/html",
  js: "text/javascript",
  css: "text/css",
  woff2: "font/woff2",
  webp: "image/webp",
  png: "image/png",
  m4a: "audio/mp4",
  jpg: "image/jpeg",
  webmanifest: "application/manifest+json",
  json: "application/json"
};
export async function serve(port = 3000, { legacySeed } = {}) {
  const D = await openDb({ seed: legacySeed });
  await D.upgrade();
  const base = `http://localhost:${port}`;
  process.env.BHAI_API = base;
  const share = (await import("../api/share.js")).default,
    alive = (await import("../api/keepalive.js")).default;
  const S = { D, slow: 0, down: false, log: [] };
  const meta = (h) => String(h).replace("<head>", `<head>\n<meta name="bhai-api" content="${base}">`);
  const send = (res, c, b, t) => {
    res.statusCode = c;
    if (t) res.setHeader("Content-Type", t);
    res.end(b);
  };
  const srv = http
    .createServer(async (req, res) => {
      const u = new URL(req.url, base);
      csp.forEach((k) =>
        res.setHeader(
          k.key,
          k.key.startsWith("Content-Sec") ? k.value.replace("https://*.supabase.co", base) : k.value
        )
      );
      if (S.slow) await new Promise((r) => setTimeout(r, S.slow));
      if (u.pathname.startsWith("/rest/v1/rpc/")) {
        if (S.down) return req.destroy();
        let b = "";
        for await (const c of req) b += c;
        const fn = u.pathname.split("/").pop();
        S.log.push(fn);
        try {
          const r = await D.rpc(fn, JSON.parse(b || "{}"), req.headers["x-test-ip"] || "7.7.7.7");
          return send(res, r.status, JSON.stringify(r.data), "application/json");
        } catch (e) {
          return send(res, 400, JSON.stringify({ code: e.code || "P0001", message: e.message }), "application/json");
        }
      }
      const q = { query: Object.fromEntries(u.searchParams), headers: req.headers },
        m = u.pathname.match(/^\/t\/([^/]+)\/?$/);
      if (m) {
        q.query.slug = m[1];
        const end = res.end.bind(res);
        res.end = (b) => end(meta(b));
        return share(q, res);
      }
      if (u.pathname === "/api/keepalive") return alive(q, res);
      const f = path.join(pub, path.normalize(u.pathname));
      if (f.startsWith(pub) && fs.existsSync(f) && fs.statSync(f).isFile()) {
        let b = fs.readFileSync(f);
        if (/\.(js|css|html)$/.test(f) && /br/.test(req.headers["accept-encoding"] || "")) {
          b = zlib.brotliCompressSync(b, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } });
          res.setHeader("Content-Encoding", "br");
        }
        return send(res, 200, b, T[f.split(".").pop()] || "application/octet-stream");
      }
      if (/^\/(a|f|s|p|api)\//.test(u.pathname)) return send(res, 404, "not found");
      send(res, 200, meta(fs.readFileSync(pub + "/index.html", "utf8")), "text/html");
    })
    .listen(port);
  S.close = () => srv.close();
  return S;
}
if (import.meta.url === "file://" + process.argv[1]) {
  await serve(+process.env.PORT || 3000);
  console.log("Open http://localhost:" + (process.env.PORT || 3000));
}
