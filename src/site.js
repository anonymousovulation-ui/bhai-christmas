// What the dashboard can change: words, rules, the home tree, the notice, stamps and
// sounds. This phone keeps a copy, so nothing waits for it, and nothing breaks without it.
import { store } from "./store.js";
import { applyStamps } from "./stamps.js";
import { applySounds } from "./audio.js";
const EMPTY = { text: {}, rules: {}, look: {}, notice: {}, stamps: {}, sounds: {}, v: 0 };
export const SITE = { ...EMPTY };
const obj = (x) => (x && typeof x === "object" && !Array.isArray(x) ? x : {});
function use(d) {
  for (const k of Object.keys(EMPTY)) SITE[k] = k === "v" ? +d.v || 0 : obj(d[k]);
  // One bad setting must never stop the site from opening.
  for (const f of [() => applyStamps(SITE.stamps), () => applySounds(SITE.sounds)])
    try {
      f();
    } catch (e) {
      console.warn("setting skipped:", e.message);
    }
}
use(obj(store.json("bhai_site", null)));
// True once the database has the dashboard in it. Until then nothing asks it for more than it knows.
export let ready = store.get("bhai_site", "") !== "";
export async function freshen(changed) {
  try {
    const r = await fetch("/api/site", { cache: "no-cache", signal: AbortSignal.timeout(9000) });
    if (!r.ok) return;
    const d = await r.json();
    if (typeof d?.v !== "number" || (d.v === SITE.v && ready)) return;
    ready = true;
    store.put("bhai_site", d);
    use(d);
    changed?.();
  } catch {}
}
const num = (v, lo, hi, d) => (Number.isFinite(+v) && v !== null && v !== "" ? Math.max(lo, Math.min(hi, Math.round(+v))) : d);
export const say = (k, d) => (typeof SITE.text[k] === "string" && SITE.text[k].trim()) || d;
export const perPhone = () => num(SITE.rules.perPhone, 1, 50, 3);
export const maxWords = () => num(SITE.rules.maxWords, 50, 1000, 1000);
export const paused = (what) =>
  SITE.rules[what] === false
    ? SITE.rules[what + "Msg"] ||
      (what === "plant" ? "New trees are paused for a little while." : "Letters are paused for a little while.") 
    : "";
export function notice(t = Date.now()) {
  const n = SITE.notice;
  if (!n.on || !String(n.text || "").trim()) return null;
  if ((n.from && t < Date.parse(n.from)) || (n.until && t > Date.parse(n.until))) return null;
  const id = String(n.id || n.text);
  if (store.get("bhai_notice", "") === id) return null;
  return {
    text: String(n.text).slice(0, 200),
    link: /^https:\/\/|^\/(?!\/)/.test(n.link || "") ? n.link : "",
    label: n.label || "Have a look",
    tone: n.tone === "red" ? "red" : "",
    close: () => store.set("bhai_notice", id)
  };
}
