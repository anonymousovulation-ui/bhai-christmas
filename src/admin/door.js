// Talking to the database as a signed-in person.
import cfg from "../config.json";
import { store } from "../store.js";
const meta = document.querySelector('meta[name="bhai-api"]')?.content;
export const url = meta ?? cfg.supabaseUrl;
const key = cfg.publishableKey,
  TOKEN = "bhai_admin";
export const door = { token: store.get(TOKEN, ""), me: null, out: () => {} };
const oops = (m, code) => Object.assign(new Error(m), { code });
export function enter(s) {
  door.token = s.token;
  store.set(TOKEN, s.token);
}
export function leave() {
  store.set("bhai_admin_seen", null); // nothing from in here stays behind
  door.token = "";
  door.me = null;
  store.set(TOKEN, null);
}
export async function rpc(fn, args, ms = 20000) {
  let r;
  try {
    r = await fetch(`${url}/rest/v1/rpc/${fn}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: key },
      body: JSON.stringify(args),
      signal: AbortSignal.timeout(ms)
    });
  } catch {
    throw oops(navigator.onLine === false ? "You’re offline." : "The connection is slow right now. Try again in a moment.", "network");
  }
  const d = await r.json().catch(() => null);
  if (!r.ok || d?.error === true) {
    if (d?.code === "signed_out") {
      leave();
      door.out();
    }
    if (d?.code === "PGRST202") throw oops("The dashboard isn’t switched on yet. Its database step still needs an OK.", "old_db");
    throw oops(d?.message || `Something went wrong (${r.status}).`, d?.code || r.status);
  }
  return d;
}
export const ask = (p_do, p_args = {}, ms) => rpc("admin", { p_token: door.token, p_do, p_args }, ms);
export const agent = () => {
  const u = navigator.userAgent,
    os = /android/i.test(u) ? "Android" : /iphone|ipad/i.test(u) ? "iPhone or iPad" : /windows/i.test(u) ? "Windows" : /mac os/i.test(u) ? "Mac" : "Computer",
    b = /edg\//i.test(u) ? "Edge" : /firefox/i.test(u) ? "Firefox" : /chrome|crios/i.test(u) ? "Chrome" : /safari/i.test(u) ? "Safari" : "browser";
  return `${b} on ${os}`;
};
const MIME = { webp: "image/webp", png: "image/png", jpg: "image/jpeg", mp3: "audio/mpeg", m4a: "audio/mp4", ogg: "audio/ogg", wav: "audio/wav" };
// The database opens storage for one exact file name, for a few minutes. Then the file goes in.
export async function upload(blob, kind, ext, label) {
  const { name } = await ask("upload", { kind, ext, bytes: blob.size, label });
  let r;
  try {
    r = await fetch(`${url}/storage/v1/object/media/${name}`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": MIME[ext], "Cache-Control": "max-age=31536000", "x-upsert": "false" },
      body: new Blob([blob], { type: MIME[ext] })
    });
  } catch {
    throw oops("The upload was cut off. Check your internet and try again.", "network");
  }
  if (!r.ok) throw oops((await r.json().catch(() => null))?.message || "The upload didn’t go through.", r.status);
  return name;
}
export async function drop(name) {
  await ask("file_drop", { name });
  await fetch(`${url}/storage/v1/object/media/${name}`, { method: "DELETE", headers: { apikey: key, Authorization: `Bearer ${key}` } }).catch(() => {});
}

/* The site's settings. Each part carries the time it was last saved, so two people
   can't quietly undo each other. */
export const site = { parts: {} };
export const loadSite = async () => (site.parts = await ask("site"));
export const part = (k) => structuredClone(site.parts[k]?.value || {});
export async function save(k, change, did) {
  const v = part(k);
  change(v);
  const was = site.parts[k];
  try {
    const r = await ask("save", { key: k, value: v, did, ...(was ? { base: was.at } : {}) });
    site.parts[k] = { value: v, at: r.at, who: door.me?.name };
  } catch (e) {
    if (e.code === "changed") await loadSite().catch(() => {});
    throw e;
  }
  setTimeout(() => fetch("/api/site").catch(() => {}), 11000); // nudge the copy visitors get
  return v;
}
