import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
const root = path.resolve(new URL("..", import.meta.url).pathname),
  out = root + "/public",
  dev = process.argv.includes("--dev");
fs.mkdirSync(out + "/a", { recursive: true });
for (const f of fs.readdirSync(out + "/a")) fs.rmSync(out + "/a/" + f);
const r = await build({
  entryPoints: [root + "/src/main.js", root + "/src/pages.js", root + "/src/styles.css", root + "/src/admin/admin.js", root + "/src/admin/admin.css"],
  outbase: root + "/src",
  bundle: true,
  splitting: true,
  format: "esm",
  outdir: out + "/a",
  entryNames: "[name]-[hash]",
  chunkNames: "[name]-[hash]",
  minify: !dev,
  sourcemap: false,
  target: ["es2021", "chrome90", "safari15"],
  metafile: true,
  loader: { ".woff2": "file", ".json": "json" },
  external: ["/f/*"],
  legalComments: "none",
  logLevel: "warning",
  define: { __DEV__: String(dev) }
});
const files = Object.entries(r.metafile.outputs).map(([f, m]) => ({
  f: path.basename(f),
  e: m.entryPoint,
  b: m.bytes
}));
const js = files.find((x) => /src\/main\.js$/.test(x.e || "") && x.f.endsWith(".js")).f,
  css = files.find((x) => /src\/styles\.css$/.test(x.e || "")).f,
  gl = files.find((x) => /stage\.js$/.test(x.e || ""))?.f;
// Only what the site itself needs up front. The dashboard and the picture cards load when asked for.
const need = new Set(),
  walk = (f) => {
    if (need.has(f)) return;
    need.add(f);
    for (const i of r.metafile.outputs[f].imports) if (i.path && r.metafile.outputs[i.path] && i.kind === "import-statement") walk(i.path);
  };
walk(Object.keys(r.metafile.outputs).find((k) => /src\/main\.js$/.test(r.metafile.outputs[k].entryPoint || "")));
const lean = [...need].map((f) => path.basename(f)).filter((f) => f.endsWith(".js")),
  chunks = lean.filter((f) => f !== js);
const codes = JSON.parse(fs.readFileSync(root + "/src/verify.json", "utf8"));
let html = fs
  .readFileSync(root + "/src/index.html", "utf8")
  .replace("%VERIFY%", () =>
    // Paste the codes from Search Console and Bing into src/verify.json, then bundle.
    Object.entries({ "google-site-verification": codes.google, "msvalidate.01": codes.bing })
      .filter(([, v]) => /^[\w-]+$/.test(v || ""))
      .map(([k, v]) => `<meta name="${k}" content="${v}" />`)
      .join("\n    ")
  )
  .replace("%CSS%", "/a/" + css)
  .replace("%JS%", "/a/" + js)
  .replace("%PRELOAD%", chunks.map((c) => `<link rel="modulepreload" href="/a/${c}">`).join("\n"));
fs.writeFileSync(out + "/index.html", html);
const of = (e) => "/a/" + files.find((x) => (x.e || "").endsWith(e)).f;
fs.writeFileSync(
  out + "/admin.html",
  fs.readFileSync(root + "/src/admin/admin.html", "utf8").replace("%CSS%", of("admin/admin.css")).replace("%JS%", of("admin/admin.js"))
);
for (const f of ["what-to-write", "terms", "terms/full"]) {
  // These pages are written by hand; only the name of their script changes.
  const p = `${out}/${f}.html`;
  fs.writeFileSync(p, fs.readFileSync(p, "utf8").replace(/\/a\/pages-\w+\.js/, of("src/pages.js")));
}
const ver = crypto
  .createHash("sha1")
  .update(files.map((x) => x.f).join())
  .digest("hex")
  .slice(0, 8);
fs.writeFileSync(
  out + "/sw.js",
  fs
    .readFileSync(root + "/src/sw.js", "utf8")
    .replace("%VER%", ver)
    .replace(
      "%SHELL%",
      JSON.stringify([
        "/",
        ...lean.map((f) => "/a/" + f),
        "/a/" + css,
        "/icon.png",
        "/f/anek.woff2",
        "/f/rozha.woff2",
        "/f/kalam.woff2"
      ])
    )
);
for (const x of files) console.log((x.b / 1024).toFixed(1).padStart(8) + " KB  " + x.f);
