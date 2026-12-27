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
  wav: "audio/wav",
  jpg: "image/jpeg",
  svg: "image/svg+xml",
  xml: "application/xml",
  txt: "text/plain",
  webmanifest: "application/manifest+json",
  json: "application/json"
};
// Sound files are asked for in pieces, so a player can jump to any point.
const part = (req, res, b, type) => {
  const m = (req.headers.range || "").match(/bytes=(\d+)-(\d*)/);
  res.setHeader("Accept-Ranges", "bytes");
  const go = (code, x) => (res.writeHead(code, { "content-type": type, "content-length": x.length }), res.end(x));
  if (!m) return go(200, b);
  const from = +m[1],
    to = m[2] ? +m[2] : b.length - 1;
  res.setHeader("Content-Range", `bytes ${from}-${to}/${b.length}`);
  return go(206, b.subarray(from, to + 1));
};
export async function serve(port = 3000, { legacySeed } = {}) {
  const D = await openDb({ seed: legacySeed });
  await D.upgrade();
  const base = `http://localhost:${port}`;
  process.env.BHAI_API = base;
  const share = (await import("../api/share.js")).default,
    alive = (await import("../api/keepalive.js")).default;
  const settings = (await import("../api/site.js")).default,
    files = new Map(); // stands in for Supabase storage
  const S = { D, files, slow: 0, down: false, log: [] };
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
          return send(res, 400, JSON.stringify({ code: e.code === "42883" ? "PGRST202" : e.code || "P0001", message: e.message }), "application/json");
        }
      }
      const st = u.pathname.match(/^\/storage\/v1\/object\/media\/([\w.-]+)$/);
      if (st) {
        const bits = [];
        for await (const c of req) bits.push(c);
        const ok = (await D.rpc(req.method === "DELETE" ? "drop_ok" : "upload_ok", { p_name: st[1] })).data;
        if (!ok || (req.method === "POST" && files.has(st[1]))) return send(res, 403, '{"message":"not allowed"}', "application/json");
        req.method === "DELETE" ? files.delete(st[1]) : files.set(st[1], [Buffer.concat(bits), req.headers["content-type"]]);
        return send(res, 200, "{}", "application/json");
      }
      if (u.pathname.startsWith("/u/")) {
        const f = files.get(u.pathname.slice(3));
        if (!f) return send(res, 404, "not found");
        return part(req, res, f[0], f[1]);
      }
      if (u.pathname === "/admin") return send(res, 200, meta(fs.readFileSync(pub + "/admin.html", "utf8")), "text/html");
      if (/^\/(what-to-write|terms|terms\/full)$/.test(u.pathname)) return send(res, 200, fs.readFileSync(pub + u.pathname + ".html"), "text/html");
      const q = { query: Object.fromEntries(u.searchParams), headers: req.headers },
        m = u.pathname.match(/^\/t\/([^/]+)\/?$/);
      if (m) {
        q.query.slug = m[1];
        const end = res.end.bind(res);
        res.end = (b) => end(meta(b));
        return share(q, res);
      }
      if (u.pathname === "/api/site") return settings(q, res);
      if (u.pathname === "/api/keepalive") return alive(q, res);
      const f = path.join(pub, path.normalize(u.pathname));
      if (f.startsWith(pub) && fs.existsSync(f) && fs.statSync(f).isFile()) {
        let b = fs.readFileSync(f);
        if (/\.(m4a|wav)$/.test(f)) return part(req, res, b, T[f.split(".").pop()]);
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
