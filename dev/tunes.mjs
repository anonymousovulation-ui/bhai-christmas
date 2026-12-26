// Plays the site's own tunes once, in a browser, and saves them as small files in public/m.
// Run this only after changing a tune in src/audio.js. Needs Chrome, Playwright and ffmpeg:
//   node dev/tunes.mjs
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
const root = path.resolve(new URL("..", import.meta.url).pathname),
  req = createRequire(import.meta.url);
let pw;
try {
  pw = req("playwright");
} catch {
  pw = req("/opt/node22/lib/node_modules/playwright");
}
const js = (
  await build({
    stdin: { contents: 'export { workshop } from "./src/audio.js"', resolveDir: root },
    bundle: true,
    format: "iife",
    globalName: "B",
    write: false
  })
).outputFiles[0].text;
const br = await pw.chromium.launch({
    executablePath: process.env.CHROME || "/usr/bin/google-chrome",
    args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required"]
  }),
  p = await br.newPage();
await p.route("http://workshop.test/", (r) => r.fulfill({ contentType: "text/html", body: "<p>" }));
await p.goto("http://workshop.test/");
await p.addScriptTag({ content: js });
const jobs = [["x-baraat", "band"], ["x-midnight", "midnight"]];
for (const t of await p.evaluate(() => (B.workshop.start(), B.workshop.tunes))) jobs.push(["t-" + t, "perform", t]);
for (const [file, fn, arg] of jobs) {
  const r = await p.evaluate(
    async ([fn, arg]) => {
      const b = await B.workshop[fn](arg),
        n = b.length,
        pad = arg ? Math.round(B.workshop.PAD * 1.6 * b.sampleRate) : 0,
        L = [0, 1].map((c) => b.getChannelData(c)),
        out = new Int16Array((n + pad * 2) * 2);
      for (let i = 0; i < n + pad * 2; i++) for (let c = 0; c < 2; c++) out[i * 2 + c] = Math.max(-1, Math.min(1, L[c][(i - pad + n * 2) % n])) * 32767;
      let s = "";
      const u = new Uint8Array(out.buffer);
      for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768));
      return { rate: b.sampleRate, data: btoa(s), sec: n / b.sampleRate };
    },
    [fn, arg]
  );
  const raw = path.join(os.tmpdir(), file + ".pcm"),
    out = `${root}/public/m/${file}.m4a`;
  fs.writeFileSync(raw, Buffer.from(r.data, "base64"));
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "s16le", "-ar", String(r.rate), "-ac", "2", "-i", raw, "-c:a", "aac", "-b:a", "72k", "-movflags", "+faststart", out]);
  fs.rmSync(raw);
  console.log(file, r.sec.toFixed(1) + " s", Math.round(fs.statSync(out).size / 1024) + " KB");
}
await br.close();
