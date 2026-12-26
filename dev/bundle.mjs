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
  entryPoints: [root + "/src/main.js", root + "/src/styles.css"],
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
const js = files.find((x) => /main\.js$/.test(x.e || "") && x.f.endsWith(".js")).f,
  css = files.find((x) => x.f.endsWith(".css")).f,
  gl = files.find((x) => /stage\.js$/.test(x.e || ""))?.f;
const chunks = files.filter((x) => x.f.endsWith(".js") && x.f !== js).map((x) => x.f);
let html = fs
  .readFileSync(root + "/src/index.html", "utf8")
  .replace("%CSS%", "/a/" + css)
  .replace("%JS%", "/a/" + js)
  .replace("%PRELOAD%", chunks.map((c) => `<link rel="modulepreload" href="/a/${c}">`).join("\n"));
fs.writeFileSync(out + "/index.html", html);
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
        ...files.filter((x) => /\.(js|css)$/.test(x.f)).map((x) => "/a/" + x.f),
        "/icon.png",
        "/f/anek.woff2",
        "/f/rozha.woff2",
        "/f/kalam.woff2"
      ])
    )
);
for (const x of files) console.log((x.b / 1024).toFixed(1).padStart(8) + " KB  " + x.f);
