// Shared state and the few things every screen needs.
import { store } from "./store.js";
import { seasonOf, revealOf, nextReveal } from "./data.js";
import { now, api } from "./api.js";
import { h, toast, buzz, PREVIEW } from "./ui.js";
import { play } from "./audio.js";
export const A = {
  view: "home",
  tree: null,
  owner: false,
  key: "",
  season: 0,
  stage: null,
  dock: () => {},
  calm: matchMedia("(prefers-reduced-motion: reduce)").matches || store.get("bhai_calm") === "1"
};
export const past = () => A.tree && A.season < A.tree.current_season;
export const isSample = () => A.tree?.slug === "sample";
export const open = (s) => now() >= revealOf(s);
export const linkOf = (slug) => `${PREVIEW || location.origin}/t/${slug}`;
export const fmt = (iso, o = { day: "numeric", month: "long", year: "numeric" }) =>
  new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", ...o }).format(new Date(iso));
export const plural = (n, a, b = a + "s") => `${n} ${n === 1 ? a : b}`;
export function left(ms) {
  const s = Math.max(0, Math.floor(ms / 1000)),
    d = Math.floor(s / 86400),
    H = Math.floor(s / 3600) % 24,
    m = Math.floor(s / 60) % 60;
  return {
    s,
    d,
    H,
    m,
    sec: s % 60,
    clock: [Math.floor(s / 3600), m, s % 60].map((x) => String(x).padStart(2, "0")).join(":")
  };
}
export const possessive = (n) => n + (/s$/i.test(n) ? "’" : "’s");
export const mood = (t) => {
  document.documentElement.dataset.theme = t;
  document.querySelector('meta[name="theme-color"]').content =
    { desi: "#1a0d3a", midnight: "#040a20" }[t] || "#0c1636";
};

// Change what's outside the window while the glass is fogged over.
let turn = Promise.resolve();
export function through(fn, quick) {
  return (turn = turn
    .catch(() => {})
    .then(async () => {
      const S = A.stage;
      if (!S || quick || A.calm) {
        await fn();
        return;
      }
      S.frost.fill();
      S.frost.k = 0.01;
      S.frost.goal = 1;
      await new Promise((r) => setTimeout(r, 560));
      await fn();
      await new Promise((r) => setTimeout(r, 260));
      S.frost.clear();
    }));
}
export const paint = () => {
  const t = A.tree;
  if (!A.stage || !t) return;
  mood(t.theme);
  A.stage.setTree({
    theme: t.theme,
    config: t.config,
    years: Math.max(1, (A.season || t.season) - t.planted_season + 1)
  });
  A.stage.setGifts(t.gifts || []);
};

/* Small secrets. Finding one is remembered on this phone. */
const EGGS = {
  star: ["Star struck", "Two hidden stamps are now in your stamp book."],
  shake: ["First snowfall", "You shook the snow off. It settles again if you wait."],
  baraat: ["Baraat mode", "Someone had to start the dancing."],
  auto: ["Santa’s ride", "No reindeer. Meter is running."],
  breath: ["Breath on the glass", "Write something before it clears."],
  word: ["भाई भाई भाई", "Look closely at the snow."],
  train: ["Toy train express", "Next stop: the other side of the tree."],
  chai: ["Cutting chai", "Careful, it’s hot."],
  nazar: ["Nazar utar gayi", "Nothing bad gets near this tree now."],
  concert: ["The tree knows this one", "You played it well enough that it joined in."]
};
export const eggCount = () => [
  store.json("bhai_eggs_v1", []).filter((x) => EGGS[x]).length,
  Object.keys(EGGS).length
];
export const eggList = () => {
  const f = store.json("bhai_eggs_v1", []);
  return Object.entries(EGGS).map(([id, [t]]) => ({ id, name: t, found: f.includes(id) }));
};
export function egg(id) {
  const f = store.json("bhai_eggs_v1", []);
  if (f.includes(id)) return false;
  store.put("bhai_eggs_v1", [...f, id]);
  const [t, s] = EGGS[id],
    [n, N] = eggCount();
  buzz([20, 60, 20]);
  setTimeout(() => {
    play("found");
    toast("", {
      ms: 4600,
      el: h("div", { cls: "toast found" }, h("b", {}, t), h("span", {}, `${s} Secret ${n} of ${N}.`))
    });
  }, 500);
  return true;
}
export { now, api, store, seasonOf, revealOf, nextReveal, play, buzz };
