import memes from "./memes.json";
import badges from "./badges.json";
import { store } from "./store.js";
import { h, sheet, dismiss, btn } from "./ui.js";
const BUILT = [...badges.map((b) => ({ ...b, meme: false })), ...memes.map((m) => ({ ...m, meme: true }))];
export const STAMPS = [];
export const byId = new Map();
/* The dashboard can add stamps, rename them, or take them out of the book. One that is taken
   out still shows on letters that already wear it. */
export const UPLOAD = /^s-[0-9a-f]{18}\.(webp|png|jpg)$/;
export function applyStamps({ added = [], edits = {}, off = [] } = {}) {
  const mine = (Array.isArray(added) ? added : [])
      .filter((s) => UPLOAD.test(s?.file || ""))
      .map((s) => ({
        id: s.file.split(".")[0],
        url: "/u/" + s.file,
        name: String(s.name || "Stamp").slice(0, 60),
        category: String(s.category || "More").slice(0, 30),
        desc: "",
        w: +s.w || 300,
        h: +s.h || 300,
        adult: !!s.adult,
        fresh: !!s.fresh,
        meme: true
      })),
    gone = new Set(Array.isArray(off) ? off : []),
    all = [...mine, ...BUILT.map((s) => (edits?.[s.id] ? { ...s, ...tidy(edits[s.id]) } : s))];
  STAMPS.splice(0, STAMPS.length, ...all.filter((s) => !gone.has(s.id)));
  byId.clear();
  all.forEach((s) => byId.set(s.id, s));
  // Two stamps from the first year were retired. Letters that wear one show its replacement.
  for (const [was, now] of [
    ["meme-ek-baar-dikha", "meme-drool-cat"],
    ["meme-nobita-kaafi", "meme-padhne-wale"]
  ])
    if (byId.has(now)) byId.set(was, byId.get(now));
}
const tidy = (e) => {
  const o = {};
  if (typeof e.name === "string" && e.name.trim()) o.name = e.name.slice(0, 60);
  if (typeof e.category === "string" && e.category.trim()) o.category = e.category.slice(0, 30);
  if (typeof e.adult === "boolean") o.adult = e.adult;
  if (typeof e.fresh === "boolean") o.fresh = e.fresh;
  return o;
};
export const built = () => BUILT;
applyStamps();
export const unlocked = () => store.get("bhai_unlocked_stickers_v1", "") === "1";

/* Some stamps are crude. They stay face down until the person holding the phone
   says they are 18, wherever they turn up: the picker, the tree, or a letter. */
export const ADULT = "18+";
export const grown = () => store.get("bhai_18", "") === "1";
const covered = (s) => s?.adult && !grown();
const heard = new Set();
export const onGrown = (f) => (heard.add(f), () => heard.delete(f));
export function setGrown(v) {
  store.set("bhai_18", v ? "1" : null);
  heard.forEach((f) => f(v));
}
export const askAge = (then) =>
  sheet({
    title: "18+ stamps",
    body: [
      h("p", {}, "These have crude jokes and gaali. Are you 18 or older?"),
      btn("cta wide", "Yes, show them", async () => {
        setGrown(true);
        await dismiss();
        then?.();
      }),
      btn("alt wide", "No, keep them hidden", () => dismiss())
    ]
  });
const COVER =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="240" height="240"><rect width="120" height="120" fill="#16214d"/><g stroke="#ffffff24" stroke-width="7">' +
  [-60, -30, 0, 30, 60, 90].map((x) => `<path d="M${x} 130L${x + 70} -10"/>`).join("") +
  '</g><circle cx="60" cy="56" r="32" fill="#d3302a"/><text x="60" y="66" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="27" fill="#fff">18+</text></svg>';
const coverUrl = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(COVER);

export const available = () => STAMPS.filter((s) => (!s.secret || unlocked()) && !covered(s));
export const total = () => STAMPS.filter((s) => !covered(s)).length;
export const src = (id) => (typeof __INLINE__ !== "undefined" && __INLINE__["s/" + id]) || `/s/${id}.webp`;
export const art = (s) =>
  covered(s)
    ? h("img", { src: coverUrl, alt: "18+ stamp, hidden" })
    : s.meme
      ? h("img", { src: s.url || src(s.id), alt: "", loading: "lazy", decoding: "async" })
      : h("div", { html: s.svg.replace("<svg ", '<svg width="100%" height="100%" ') });
// Real stamps come in all shapes, so a wide picture gets a wide stamp and nothing is cut off.
const shape = (s) =>
  s?.meme && !covered(s) ? `aspect-ratio:${Math.max(0.7, Math.min(1.9, s.w / s.h || 1)).toFixed(3)}` : "";
export const perforated = (s) => h("span", { cls: "perf", style: shape(s) }, s ? art(s) : h("span"));
export const perf = (id) => {
  const s = byId.get(id),
    p = perforated(s);
  if (!covered(s)) return p;
  const b = h("button", { type: "button", cls: "unveil", "aria-label": "18+ stamp, tap to show" }, p);
  b.addEventListener("click", (e) => {
    e.stopPropagation();
    if (b.closest(".letter")) {
      // reading a letter: ask right here, the letter must not close
      if (b.dataset.sure) {
        setGrown(true);
        b.replaceWith(perf(id));
      } else {
        b.dataset.sure = "1";
        b.append(h("small", {}, "18 or older? Tap again"));
      }
    } else askAge();
  });
  return b;
};
const load = (u) =>
  new Promise((ok) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = () => ok(null);
    i.src = u;
  });
export async function image(id) {
  const s = byId.get(id);
  if (!s) return null;
  if (covered(s)) return { img: await load(coverUrl), meme: true };
  const img = await load(
    s.meme
      ? s.url || src(s.id)
      : "data:image/svg+xml;charset=utf-8," +
          encodeURIComponent(
            s.svg.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" ')
          )
  );
  return { img, meme: s.meme };
}
