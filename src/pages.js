// The reading pages (ideas for letters, the terms): the New Year band and the links to Vineet's other sites.
import { store } from "./store.js";
import { inSeason, greeting, moreOf } from "./season.js";
import { fireworks } from "./fireworks.js";
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
};
let band, foot, tick;
function draw(d) {
  band?.remove();
  foot?.remove();
  clearInterval(tick);
  band = foot = null;
  const on = inSeason(d.look, Date.now());
  document.documentElement.toggleAttribute("data-newyear", on);
  if (on) {
    const line = el("p"),
      sky = el("canvas"),
      say = () => {
        const s = greeting(d.look, Date.now());
        if (line.textContent !== s) line.textContent = s;
      };
    band = el("div", "ny");
    sky.setAttribute("aria-hidden", "true");
    band.append(sky, line);
    document.body.prepend(band);
    say();
    tick = setInterval(say, 1000);
    paint(sky);
  }
  const m = moreOf(d.text);
  if (m.on && m.sites.length) {
    foot = el("section", "more");
    foot.append(
      el("h2", "", m.title),
      ...m.sites.map((s) => {
        const a = el("a");
        a.href = s.url;
        a.target = "_blank";
        a.rel = "noopener";
        a.append(el("b", "", s.name), el("span", "", s.line));
        return a;
      })
    );
    document.querySelector("main").append(foot);
  }
}
function paint(sky) {
  const x = sky.getContext("2d"),
    still = matchMedia("(prefers-reduced-motion: reduce)").matches || store.get("bhai_calm") === "1",
    began = performance.now();
  let last = 0;
  const frame = (t) => {
    if (!sky.isConnected) return;
    if (!still) requestAnimationFrame(frame);
    if (document.hidden || scrollY > 200 || (!still && t - last < 30)) return;
    last = t;
    const k = Math.min(devicePixelRatio || 1, 1.5),
      w = Math.round(sky.clientWidth * k),
      h = Math.round(sky.clientHeight * k);
    if (sky.width !== w || sky.height !== h) {
      sky.width = w;
      sky.height = h;
    }
    x.clearRect(0, 0, w, h);
    fireworks(x, w, h, still ? 4.2 : (t - began) / 1000);
  };
  if (still) addEventListener("resize", () => frame(0));
  requestAnimationFrame(frame);
}
const css = el("style");
css.textContent = `
.ny { position: relative; overflow: hidden; background: linear-gradient(#0b1a3a, #24407a); color: #ffd76a; }
.ny canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.ny p { position: relative; max-width: 620px; margin: 0 auto; padding: 52px 20px; font: 400 clamp(25px, 7vw, 36px)/1.1 Rozha, Georgia, serif; font-variant-numeric: tabular-nums; text-shadow: 0 1px 10px #0b1a3a; }
[data-newyear] body::before { background: repeating-linear-gradient(115deg, #ffd76a 0 18px, #0b1a3a 18px 36px); }
.more { margin-top: 56px; }
.more a { display: block; margin-top: 10px; padding: 14px 16px; border: 1.5px solid #a7c3dc; border-radius: 4px; background: #edf4fa; text-decoration: none; }
.more a:hover { border-color: #16214d; }
.more b, .more span { display: block; }`;
document.head.append(css);
const kept = store.json("bhai_site", null) || {};
draw(kept);
fetch("/api/site", { signal: AbortSignal.timeout(9000) })
  .then((r) => (r.ok ? r.json() : null))
  .then((d) => d && JSON.stringify([d.look, d.text]) !== JSON.stringify([kept.look, kept.text]) && draw(d))
  .catch(() => {});
