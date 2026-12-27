// Loaded only when asked for: the story card with a code to scan, and the year's recap.
import qrcode from "qrcode-generator";
import { A, api, open, linkOf, fmt, plural, possessive, isSample, play, buzz } from "./app.js";
import { h, btn, icoBtn, sheet, shareFile, fail, pushLayer, dismiss } from "./ui.js";
import { image, perf, byId } from "./stamps.js";
import { words } from "./data.js";
import { pitch } from "./keep.js";
const NAVY = "#16214d",
  PAPER = "#edf4fa";
const fonts = () =>
  Promise.all(['80px "Rozha One"', "600 34px Anek", '40px "Kalam"'].map((f) => document.fonts.load(f, "Aअ").catch(() => {})));
function airmail(x, W, y, H, step = 176) {
  x.save();
  x.beginPath();
  x.rect(0, y, W, H);
  x.clip();
  ["#d3302a", PAPER, "#2a4c9b", PAPER].forEach((k, i) => {
    x.fillStyle = k;
    const s = step / 4;
    for (let p = -step; p < W + step; p += step) {
      x.beginPath();
      x.moveTo(p + i * s, y + H);
      x.lineTo(p + i * s + H * 0.55, y);
      x.lineTo(p + i * s + s + H * 0.55, y);
      x.lineTo(p + i * s + s, y + H);
      x.fill();
    }
  });
  x.restore();
}
function qr(x, text, px, py, size) {
  const q = qrcode(0, "M");
  q.addData(text);
  q.make();
  const n = q.getModuleCount(),
    s = Math.floor(size / (n + 8)), // whole pixels and a quiet edge, so every camera can read it
    o = Math.round((size - s * n) / 2);
  x.fillStyle = "#fff";
  x.fillRect(px, py, size, size);
  x.fillStyle = "#0c1636";
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) x.fillRect(px + o + c * s, py + o + r * s, s, s);
}
function wrap(x, text, w, most) {
  const out = [];
  let l = "";
  for (const t of text.split(/\s+/)) {
    const k = l ? l + " " + t : t;
    if (x.measureText(k).width > w && l) {
      out.push(l);
      l = t;
    } else l = k;
  }
  out.push(l);
  if (out.length > most) {
    out.length = most;
    out[most - 1] = out[most - 1].replace(/\W*$/, "") + "…";
  }
  return out;
}
const url = () => (isSample() ? location.origin : linkOf(A.tree.slug));

/* A tall picture for a WhatsApp status or an Instagram story. */
export async function storyCard() {
  await fonts();
  const W = 1080,
    H = 1920,
    c = document.createElement("canvas"),
    x = c.getContext("2d");
  c.width = W;
  c.height = H;
  x.fillStyle = "#0c1636";
  x.fillRect(0, 0, W, H);
  if (A.stage) x.drawImage(A.stage.photo(W, 1500), 0, 0);
  const g = x.createLinearGradient(0, 900, 0, 1500);
  g.addColorStop(0, "#0c163600");
  g.addColorStop(1, "#0c1636");
  x.fillStyle = g;
  x.fillRect(0, 900, W, 601);
  x.fillStyle = "#fff";
  x.textBaseline = "alphabetic";
  x.font = '400 112px "Rozha One", serif';
  const name = wrap(x, isSample() ? "A tree that remembers" : `${possessive(A.tree.display_name)} tree`, W - 160, 2),
    y0 = 1390 - (name.length - 1) * 112;
  name.forEach((l, i) => x.fillText(l, 80, y0 + i * 112, W - 160));
  x.fillStyle = PAPER;
  x.fillRect(0, 1470, W, 450);
  airmail(x, W, 1470, 26);
  x.fillStyle = "#fff";
  qr(x, url(), 80, 1536, 300);
  x.strokeStyle = "#a3bdd6";
  x.lineWidth = 3;
  x.strokeRect(80, 1536, 300, 300);
  x.fillStyle = NAVY;
  x.font = "700 52px Anek, sans-serif";
  const live = open(A.season),
    L = wrap(x, live ? "Leave me a letter under my tree" : "Leave me a letter. It stays sealed till midnight on Christmas", W - 520, 4);
  L.forEach((l, i) => x.fillText(l, 430, 1590 + i * 60));
  x.font = "500 36px Anek, sans-serif";
  x.fillStyle = "#4a5a86";
  x.fillText(url().replace(/^https?:\/\//, ""), 430, 1590 + L.length * 60 + 14, W - 500);
  api.track("story", A.tree.slug);
  await shareFile(c, `bhai-story-${A.tree.slug}.jpg`, pitch() + "\n" + url());
}

/* ---------- A year of letters, counted ---------- */
const hourOf = (iso) => (new Date(iso).getUTCHours() + 5 + (new Date(iso).getUTCMinutes() >= 30 ? 1 : 0)) % 24;
export function tally(L) {
  const by = {},
    st = {},
    per = L.map((g) => words(g.message));
  L.forEach((g) => {
    if (!g.is_anonymous) by[g.sender_name] = (by[g.sender_name] || 0) + 1;
    if (g.sticker_id && byId.has(g.sticker_id)) st[g.sticker_id] = (st[g.sticker_id] || 0) + 1;
  });
  const top = (o) => Object.entries(o).sort((a, b) => b[1] - a[1])[0],
    first = [...L].sort((a, b) => a.created_at.localeCompare(b.created_at))[0],
    long = L[per.indexOf(Math.max(...per))];
  return {
    n: L.length,
    words: per.reduce((a, b) => a + b, 0),
    first,
    long,
    longest: Math.max(...per),
    stamp: top(st),
    most: top(by),
    night: L.filter((g) => hourOf(g.created_at) >= 23 || hourOf(g.created_at) < 4).length,
    anon: L.filter((g) => g.is_anonymous).length,
    replies: L.filter((g) => g.reply).length
  };
}
const from = (g) => (g.is_anonymous ? "Someone who didn’t sign" : g.sender_name);
export async function recap(season = A.season) {
  let L;
  try {
    L = (await api.letters(A.tree.slug, A.key, season)).letters.filter((g) => g.is_opened);
  } catch (e) {
    return fail(e);
  }
  if (!L.length)
    return sheet({
      title: `Christmas ${season}, counted`,
      body: [h("p", {}, "Open a letter or two first, then come back. Letters that are still sealed aren’t counted, so nothing gets spoiled.")]
    });
  await fonts();
  const T = tally(L),
    mins = Math.max(1, Math.round(T.words / 180)),
    S = [
      [String(T.n), T.n === 1 ? "letter opened" : "letters opened", `under ${possessive(A.tree.display_name)} tree, Christmas ${season}`],
      [T.words.toLocaleString("en-IN"), T.words === 1 ? "word" : "words", `About ${plural(mins, "minute")} of people thinking of you.`],
      T.n > 1 && ["First!", from(T.first), `got here before everyone else, on ${fmt(T.first.created_at, { day: "numeric", month: "long" })}.`],
      T.n > 1 && T.longest > 20 && [T.longest.toLocaleString("en-IN"), "words in one letter", `${from(T.long)} had things to say.`],
      T.most?.[1] > 1 && [`${T.most[1]}×`, T.most[0], "couldn’t stop at one letter."],
      T.night > 0 && [String(T.night), T.night === 1 ? "letter after 11 at night" : "letters after 11 at night", "Somebody should have been asleep."],
      T.stamp && [null, byId.get(T.stamp[0]).name, T.stamp[1] > 1 ? `The stamp of the year, used ${T.stamp[1]} times.` : "The stamp of the year.", T.stamp[0]],
      T.anon > 0 && [String(T.anon), T.anon === 1 ? "letter with no name" : "letters with no name", "You probably know who."]
    ].filter(Boolean);
  let i = 0;
  const N = S.length + 1,
    bars = h("div", { cls: "rc-bars", "aria-hidden": "true" }, Array.from({ length: N }, () => h("i"))),
    face = h("div", { cls: "rc-face", role: "status" }),
    el = h("div", { cls: "recap", role: "dialog", "aria-modal": "true", "aria-label": `Christmas ${season}, counted`, tabindex: "-1" }, bars, icoBtn("Close", "close", () => dismiss()), face);
  const draw = () => {
    [...bars.children].forEach((b, k) => b.classList.toggle("on", k <= i));
    const s = S[i];
    face.replaceChildren(
      ...(s
        ? [
            s[3] ? h("div", { cls: "rc-stamp" }, perf(s[3])) : h("b", { cls: "rc-big" + (s[0].length > 5 ? " s" : "") }, s[0]),
            h("h2", {}, s[1]),
            h("p", {}, s[2]),
            i === 0 && h("p", { cls: "rc-hint" }, "Tap to go on")
          ]
        : [
            h("h2", {}, `Christmas ${season}, counted`),
            h(
              "ul",
              { cls: "rc-sum" },
              [[T.n, T.n === 1 ? "letter" : "letters"], [T.words.toLocaleString("en-IN"), "words"], [T.night, "late at night"], [T.replies, "written back to"]].map(([a, b]) => h("li", {}, h("b", {}, a), " " + b))
            ),
            btn("cta wide", "Share this", () => poster(T, season).catch(fail), "share"),
            btn("alt wide", "Start again", () => ((i = 0), draw()))
          ]
      ).filter(Boolean)
    );
    play(i === N - 1 ? "found" : "ring", i / N, "bell");
  };
  el.addEventListener("click", (e) => {
    if (e.target.closest("button")) return;
    i = Math.max(0, Math.min(N - 1, i + (e.clientX < innerWidth * 0.28 ? -1 : 1)));
    buzz(6);
    draw();
  });
  el.addEventListener("keydown", (e) => {
    const d = { ArrowRight: 1, " ": 1, ArrowLeft: -1 }[e.key];
    if (d && !e.target.closest("button")) {
      i = Math.max(0, Math.min(N - 1, i + d));
      draw();
    }
  });
  pushLayer(() => {
    el.classList.remove("on");
    A.stage?.start();
    setTimeout(() => el.remove(), 350);
  });
  document.querySelector("#letter-root").append(el);
  requestAnimationFrame(() => el.classList.add("on"));
  A.stage?.stop();
  el.focus({ preventScroll: true });
  draw();
}
// Only counts go on the picture. Nobody's name, and nobody's words.
async function poster(T, season) {
  const W = 1080,
    H = 1920,
    c = document.createElement("canvas"),
    x = c.getContext("2d");
  c.width = W;
  c.height = H;
  x.fillStyle = PAPER;
  x.fillRect(0, 0, W, H);
  airmail(x, W, 0, 40);
  airmail(x, W, H - 40, 40);
  x.fillStyle = NAVY;
  x.font = '400 104px "Rozha One", serif';
  wrap(x, `Christmas ${season}, counted`, W - 180, 2).forEach((l, i) => x.fillText(l, 90, 260 + i * 108));
  x.font = "500 40px Anek, sans-serif";
  x.fillStyle = "#4a5a86";
  x.fillText(`Under ${possessive(A.tree.display_name)} tree`, 90, 450, W - 180);
  let y = 640;
  for (const [a, b] of [
    [T.n, T.n === 1 ? "letter" : "letters"],
    [T.words.toLocaleString("en-IN"), "words"],
    [T.night, "after 11 at night"]
  ]) {
    x.fillStyle = "#d3302a";
    x.font = '400 190px "Rozha One", serif';
    x.fillText(String(a), 90, y + 90, 760);
    x.fillStyle = NAVY;
    x.font = "600 48px Anek, sans-serif";
    x.fillText(b, 94, y + 156);
    y += 290;
  }
  const im = T.stamp && (await image(T.stamp[0]));
  if (im?.img && A.stage) {
    const t = document.createElement("canvas");
    t.width = t.height = 340;
    A.stage.tools.drawStamp(t.getContext("2d"), 0, 0, 340, im.img, im.meme);
    x.save();
    x.translate(850, 760);
    x.rotate(0.14);
    x.drawImage(t, -170, -170);
    x.restore();
  }
  qr(x, location.origin, 90, 1500, 250);
  x.fillStyle = NAVY;
  x.font = "600 44px Anek, sans-serif";
  x.fillText("Plant a tree of your own", 380, 1610);
  x.font = "500 36px Anek, sans-serif";
  x.fillStyle = "#4a5a86";
  x.fillText(location.host, 380, 1664);
  await shareFile(c, `christmas-${season}-counted.jpg`);
}
