import cfg from "./config.json";
import { store } from "./store.js";
import { local } from "./local.js";
import { cleanConfig, baseMood, THEMES, MAX_WORDS } from "./data.js";
const meta = document.querySelector('meta[name="bhai-api"]')?.content; // set only by the local test server
const url = meta ?? cfg.supabaseUrl,
  key = cfg.publishableKey;
if (/^sb_secret_/i.test(key)) throw new Error("A secret Supabase key is in config.json. Use the publishable key.");
export const online = Boolean(url && url !== "off");
let offset = 0;
export const now = () => Date.now() + offset + (local.shift || 0);
const wait = (ms) => new Promise((r) => setTimeout(r, ms)),
  oops = (m, code) => Object.assign(new Error(m), { code });
async function rpc(fn, args, { retry = 0, ms = 16000 } = {}) {
  for (let n = 0; ; n++) {
    let r;
    try {
      r = await fetch(`${url}/rest/v1/rpc/${fn}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: key },
        body: JSON.stringify(args || {}),
        signal: AbortSignal.timeout(ms)
      });
    } catch {
      if (n < retry) {
        await wait(700 * (n + 1));
        continue;
      }
      throw oops(
        navigator.onLine === false
          ? "You're offline. Check your connection and try again."
          : "The connection is slow right now. Try again in a moment.",
        "network"
      );
    }
    const d = await r.json().catch(() => null);
    if (!r.ok || d?.error === true) {
      if ((r.status >= 500 || (r.status === 401 && d?.code === "PGRST303")) && n < Math.max(retry, 1)) {
        await wait(700 * (n + 1));
        continue;
      }
      if (d?.code === "PGRST202")
        throw oops("The database hasn't been upgraded yet. Run upgrade_2027.sql in Supabase.", "old_db");
      throw oops(d?.message || `Something went wrong (${r.status}).`, d?.code || r.status);
    }
    if (d?.server_now) offset = Date.parse(d.server_now) - Date.now();
    return d;
  }
}
const call = async (slug, fn, args, o) =>
  slug === "sample" || !online ? (await wait(slug === "sample" ? 0 : 120), local[fn](args)) : rpc(fn, args, o);
const tidy = (t) => {
  if (t) {
    // Newer moods travel inside the tree's settings, next to the older mood they're closest to.
    const m = t.config?.mood;
    if (m && THEMES.some((x) => x.id === m) && baseMood(m) === baseMood(t.theme)) t.theme = m;
    t.config = cleanConfig(t.theme, t.config);
    t.gifts ||= [];
    t.seasons ||= [];
  }
  return t;
};
let inline = (() => {
  try {
    return JSON.parse(document.getElementById("tree-data")?.textContent || "null");
  } catch {
    return null;
  }
})();
export const api = {
  time: () => call("", "get_server_time", {}, { retry: 1 }),
  free: (p_slug) => call("", "check_slug_available", { p_slug }),
  plant: async (p) =>
    tidy(
      await call("", "create_tree", {
        p_slug: p.slug,
        p_display_name: p.name,
        p_greeting: p.greeting,
        p_theme: baseMood(p.theme),
        p_config: { ...p.config, mood: p.theme }
      })
    ),
  async tree(p_slug) {
    if (inline) {
      const t = inline;
      inline = null;
      if (t.slug === p_slug || t.asked === p_slug) return Object.assign(tidy(t), { stale: true });
    }
    return tidy(await call(p_slug, "get_public_tree", { p_slug }, { retry: 2 }));
  },
  send: (slug, p) =>
    call(slug, "submit_gift", {
      p_slug: slug,
      p_sender_name: p.name,
      p_is_anonymous: p.anon,
      p_message: p.msg,
      p_box_style: p.box,
      p_ribbon_color: p.ribbon,
      p_sticker_id: p.stamp || null,
      p_pos_x: p.x,
      p_pos_y: p.y,
      p_scale: 1,
      p_rotation: Math.round((Math.random() - 0.5) * 14),
      p_client_fp: store.fp(),
      p_honeypot: p.trap || "",
      p_burst: p.burst,
      p_paper: p.paper,
      p_open_year: p.year || null
    }),
  login: async (p_slug, p_owner_code, p_season = null) =>
    tidy(await call(p_slug, "owner_login", { p_slug, p_owner_code, p_season, p_light: true }, { retry: 1 })),
  save: (t, k) =>
    call(
      t.slug,
      "owner_update_tree",
      {
        p_slug: t.slug,
        p_owner_code: k,
        p_display_name: t.display_name,
        p_greeting: t.greeting,
        p_theme: baseMood(t.theme),
        p_config: { ...t.config, mood: t.theme }
      },
      { retry: 1 }
    ),
  open: (p_slug, p_owner_code, p_gift_id) =>
    call(p_slug, "owner_mark_gift_opened", { p_slug, p_owner_code, p_gift_id }, { retry: 1 }),
  letters: (p_slug, p_owner_code, p_season = null, p_open = false) =>
    call(p_slug, "owner_letters", { p_slug, p_owner_code, p_season, p_open }, { retry: 1, ms: 40000 }),
  reply: (p_slug, p_owner_code, p_gift_id, p_reply) =>
    call(p_slug, "owner_reply_gift", { p_slug, p_owner_code, p_gift_id, p_reply }),
  remove: (p_slug, p_owner_code, p_gift_id) => call(p_slug, "owner_delete_gift", { p_slug, p_owner_code, p_gift_id }),
  restore: (p_slug, p_owner_code, p_gift_id) =>
    call(p_slug, "owner_restore_gift", { p_slug, p_owner_code, p_gift_id }),
  bin: (p_slug, p_owner_code) => call(p_slug, "owner_bin", { p_slug, p_owner_code }, { retry: 1 }),
  forever: (p_slug, p_owner_code, p_gift_id, p_typed) =>
    call(p_slug, "owner_delete_forever", { p_slug, p_owner_code, p_gift_id, p_typed }),
  rename: (p_slug, p_owner_code, p_new_slug) =>
    call(p_slug, "owner_rename_link", { p_slug, p_owner_code, p_new_slug }),
  password: (p_slug, p_owner_code, p_pass) => call(p_slug, "owner_set_passphrase", { p_slug, p_owner_code, p_pass }),
  receipts: (p_receipts) => call("", "get_gift_receipts", { p_receipts }, { retry: 1 }),
  // One letter, shown to the site's team because its owner asked. Nothing else is shown.
  report: (p_slug, p_owner_code, p_gift_id, p_reason) =>
    call(p_slug, "report_gift", { p_slug, p_owner_code, p_gift_id, p_reason }),
  // Counts a visit. No name, no address, and never in anyone's way.
  track(p_kind, p_slug = "") {
    if (!online || meta === "off" || !store.get("bhai_site", "") || p_slug === "sample" || navigator.webdriver || store.get("bhai_admin", "")) return;
    const w = Math.min(screen.width, screen.height),
      coarse = matchMedia("(pointer: coarse)").matches;
    let from = "";
    try {
      from = new URLSearchParams(location.search).get("from") || (document.referrer && new URL(document.referrer).host) || "";
      if (from === location.host) from = "";
    } catch {}
    fetch(`${url}/rest/v1/rpc/track`, {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json", apikey: key },
      body: JSON.stringify({ p_kind, p_slug, p_device: coarse ? (w < 600 ? "phone" : "tablet") : "computer", p_from: from.replace(/^www\./, "") })
    }).catch(() => {});
  },
  takeBack: (p_receipt) => call("", "sender_withdraw_gift", { p_receipt })
};
export { MAX_WORDS };
