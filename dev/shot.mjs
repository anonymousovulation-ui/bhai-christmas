// node dev/shot.mjs out.jpg "url?query" WxH "js to run" frames
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("/opt/node22/lib/node_modules/playwright");
import { build } from "esbuild";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const root = path.resolve(new URL("..", import.meta.url).pathname);
const b = await build({
  entryPoints: [root + "/dev/lab/lab.js"],
  bundle: true,
  format: "esm",
  write: false,
  loader: { ".json": "json" },
  logLevel: "error"
});
const js = b.outputFiles[0].text;
const srv = http
  .createServer((q, s) => {
    const u = q.url.split("?")[0];
    if (u === "/lab.js") return (s.setHeader("content-type", "text/javascript"), s.end(js));
    const f = u === "/" ? root + "/dev/lab/index.html" : root + "/public" + u;
    try {
      const d = fs.readFileSync(f);
      s.setHeader("content-type", f.endsWith("html") ? "text/html" : "image/webp");
      s.end(d);
    } catch {
      s.statusCode = 404;
      s.end();
    }
  })
  .listen(0);
const port = srv.address().port;
const br = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"]
});
const jobs = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
let pg, lastQ, lastS;
for (const j of jobs) {
  const [w, h] = (j.size || "390x844").split("x").map(Number);
  if (j.q !== lastQ || j.size !== lastS || !pg) {
    await pg?.close();
    pg = await br.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: j.dpr || 1.5 });
    const seen = new Set();
    pg.on("console", (m) => {
      const t = m.text();
      if (/error|warn/i.test(m.type()) && !/GPU stall|useProgram|404/.test(t)) {
        const e = (t.match(/ERROR: .*|WARN.*/g) || [t.slice(0, 300)]).slice(0, 4).join(" | ");
        if (!seen.has(e) && seen.size < 12) {
          seen.add(e);
          console.log("  !", e.slice(0, 500));
        }
      }
    });
    pg.on("pageerror", (e) => console.log("PAGEERR", e.message.slice(0, 600)));
    await pg.goto(`http://localhost:${port}/?${j.q || ""}`);
    await pg.waitForFunction("window.ready", null, { timeout: 60000 });
    lastQ = j.q;
    lastS = j.size;
  }
  const t0 = Date.now();
  const info = await pg.evaluate(async (j) => {
    const f = new Function("S", "go", "gifts", "return (async()=>{" + (j.js || "go()") + "})()");
    await f(S, go, gifts);
    await new Promise((r) => setTimeout(r, 120));
    for (let i = 0; i < (j.frames || 3); i++) {
      S.frame(j.dt || 0.05);
    }
    const c = S.r.domElement;
    S.frame(0.001);
    return {
      url: c.toDataURL("image/jpeg", 0.92),
      calls: S.r.info.render.calls,
      tris: S.r.info.render.triangles,
      sprigs: S.tree.sprigs
    };
  }, j);
  fs.writeFileSync(j.out, Buffer.from(info.url.split(",")[1], "base64"));
  console.log(j.out, Date.now() - t0 + "ms", "sprigs", info.sprigs);
}
await br.close();
srv.close();
