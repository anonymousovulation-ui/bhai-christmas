// Renders every picker picture and the link-preview image from the real engine.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("/opt/node22/lib/node_modules/playwright");
import { build } from "esbuild";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const root = path.resolve(new URL("..", import.meta.url).pathname),
  out = "/tmp/thumbs";
fs.mkdirSync(out, { recursive: true });
const js = (
  await build({
    entryPoints: [root + "/dev/lab/lab.js"],
    bundle: true,
    format: "esm",
    write: false,
    loader: { ".json": "json" },
    logLevel: "error"
  })
).outputFiles[0].text;
const srv = http
    .createServer((q, s) => {
      const u = q.url.split("?")[0];
      if (u === "/lab.js") return (s.setHeader("content-type", "text/javascript"), s.end(js));
      s.setHeader("content-type", "text/html");
      s.end(fs.readFileSync(root + "/dev/lab/index.html"));
    })
    .listen(0),
  port = srv.address().port,
  br = await chromium.launch({
    executablePath: "/usr/bin/google-chrome",
    args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"]
  });
const page = async (q, w, h) => {
    const p = await br.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await p.goto(`http://localhost:${port}/?${q}`);
    await p.waitForFunction(() => window.ready);
    return p;
  },
  snap = async (p, name, f, a, n = 3) => {
    const u = await p.evaluate(
      async ([f, a, n]) => {
        await new Function("S", "go", "gifts", "a", f)(S, go, gifts, a);
        S.booted = false;
        S.scene.environment = null;
        S.scale = 1;
        for (let i = 0; i < n; i++) S.frame(0.05);
        S.post.dofU.uFocus.value = S.dist;
        S.frame(0.001);
        return S.r.domElement.toDataURL("image/png");
      },
      [f, a, n]
    );
    fs.writeFileSync(`${out}/${name}.png`, Buffer.from(u.split(",")[1], "base64"));
    console.log(name);
  },
  only = process.argv[2];
// `node dev/thumbs.mjs new` draws only the ones public/p/ doesn’t have yet.
const want = (L, pre) => (only === "new" ? L.filter((x) => !fs.existsSync(`${root}/public/p/${pre}${x}.webp`)) : L);
if (!only || only === "sets" || only === "new") {
  let p = await page("q=2&theme=classic", 222, 288);
  for (const e of want(["clearing", "aurora", "hearth", "home", "studio", "balcony"], "env-"))
    await snap(p, "env-" + e, "go({env:a});gifts(4);S.inset({t:0,b:0})", e);
  for (const s of want(["classic", "alpine", "spruce", "royal", "pencil", "round", "cake"], "shape-"))
    await snap(
      p,
      "shape-" + s,
      "go({env:'studio',shape:a,garland:'none',snowMode:'off',decor:[]});gifts(0);S.train.group.visible=false",
      s
    );
  await p.close();
  p = await page("q=2&theme=desi", 222, 288);
  for (const e of want(["rooftop", "courtyard"], "env-")) await snap(p, "env-" + e, "go({env:a});gifts(4);S.inset({t:0,b:0})", e);
  await p.close();
  p = await page("q=2&theme=classic", 222, 222);
  for (const t of want(["star", "halo", "crescent", "diya", "disco", "snowflake", "heart", "crown"], "top-"))
    await snap(
      p,
      "top-" + t,
      "go({env:'studio',topper:a,snowMode:'off',garland:'none',decor:[]});gifts(0);S.tZoom=S.zoom=.26;S.pan=3.72",
      t
    );
  for (const t of want(["none", "gold-beads", "marigold", "ribbon", "pearl", "silver-beads", "popcorn", "mirchi"], "gar-"))
    await snap(p, "gar-" + t, "go({env:'studio',garland:a,snowMode:'off',decor:[]});S.tZoom=S.zoom=.3;S.pan=.1", t);
  await p.close();
}
if (!only || only === "orn") {
  const p = await page("q=2&theme=classic", 222, 222);
  await p.evaluate(() => {
    go();
    S.frame(0.05);
    S.frame(0.05);
  });
  for (const id of await p.evaluate(() => ORN)) {
    fs.writeFileSync(
      `${out}/orn-${id}.png`,
      Buffer.from((await p.evaluate((i) => orn(i), id)).split(",")[1], "base64")
    );
  }
  for (const id of ["velvet", "midnight", "marigold", "candy", "linen", "obsidian"])
    fs.writeFileSync(
      `${out}/box-${id}.png`,
      Buffer.from((await p.evaluate((i) => wrapPng(i), id)).split(",")[1], "base64")
    );
  await p.close();
}
if (!only || only === "og") {
  const p = await page("q=3&theme=classic", 1200, 630);
  await p.evaluate(() => { go(); gifts(16); }); await p.waitForTimeout(2500); await snap(p, "og", "go();gifts(16);S.inset({t:14,b:0,r:-560});S.tEl=S.el=.07;S.tTh=S.th=.35", 0, 5);
  await p.close();
}
await br.close();
srv.close();
