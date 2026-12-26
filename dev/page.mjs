import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("/opt/node22/lib/node_modules/playwright");
export const launch = () =>
  chromium.launch({
    executablePath: "/usr/bin/google-chrome",
    args: [
      "--use-angle=swiftshader",
      "--enable-unsafe-swiftshader",
      "--ignore-gpu-blocklist",
      "--no-sandbox",
      "--autoplay-policy=no-user-gesture-required"
    ]
  });
export async function phone(br, o = {}) {
  const c = await br.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
      hasTouch: true,
      isMobile: true,
      ...o
    }),
    p = await c.newPage(),
    errs = [];
  p.on("pageerror", (e) => errs.push("PAGE " + e.message.slice(0, 400)));
  p.on("console", (m) => {
    const t = m.text();
    if (m.type() === "error" && !/favicon/.test(t)) errs.push("CON " + t.slice(0, 400));
    if (/Shader Error|not compiled/.test(t)) errs.push("SHADER " + t.slice(0, 600));
  });
  p.errs = errs;
  return p;
}
