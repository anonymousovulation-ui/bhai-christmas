// A small copy of the server that lives in the browser. It runs the sample
// tree, and the whole site when no database is connected.
import { seasonOf, revealOf, defaultConfig, trim, words, newId } from "./data.js";
import { store } from "./store.js";
const now = () => Date.now() + (local.shift || 0),
  KEY = "bhai_local_v2";
const G = (id, name, box, ribbon, stamp, x, y, message, o = {}) => ({
  id,
  sender_name: name,
  is_anonymous: name === "Anonymous",
  box_style: box,
  ribbon_color: ribbon,
  sticker_id: stamp,
  pos_x: x,
  pos_y: y,
  scale: 1,
  rotation: 0,
  burst: "snow",
  paper: "inland",
  message,
  is_opened: false,
  reply: null,
  ...o
});
function sample() {
  const s = seasonOf(now()),
    d = (y, m, day) => new Date(Date.UTC(y, m, day, 9)).toISOString(),
    c = (g, y, day) => ({ ...g, season: y, created_at: d(y, 11, day) });
  const cfg = defaultConfig("classic");
  cfg.decor = trim("classic", 24).map((x, i) =>
    i === 6
      ? { ...x, itemId: "auto" }
      : i === 9
        ? { ...x, itemId: "kulhad" }
        : i === 13
          ? { ...x, itemId: "nazar" }
          : i === 17
            ? { ...x, itemId: "jhumka" }
            : x
  );
  cfg.decor.push({ id: "st1", kind: "sticker", itemId: "absolute-cinema", angle: 14, height: 44, scale: 1, rot: -5 });
  return {
    slug: "sample",
    display_name: "Sample",
    greeting:
      "Have a look around. Touch the branches, open a letter, see what an old Christmas looks like in the rings.",
    theme: "classic",
    config: cfg,
    key: "sample",
    planted_season: s - 2,
    looks: {
      [s - 1]: { theme: "desi", config: defaultConfig("desi"), greeting: "Rooftop year. Best year." },
      [s - 2]: {
        theme: "midnight",
        config: { ...defaultConfig("midnight"), shape: "alpine" },
        greeting: "The first one."
      }
    },
    gifts: [
      c(
        G(
          "a1",
          "Aarav",
          "velvet",
          "gold",
          "absolute-cinema",
          40,
          84,
          "Bhai,\n\nStill can't believe we survived this year on chai and 2 a.m. voice notes. You picked up every single time I called, even when I only wanted to complain about the bus.\n\nI don't say it enough, so I'm hiding it inside a cardboard box under a pretend tree: you're the reason the bad months were funny.\n\nSame rooftop, same chai, next year.\n\nAarav",
          { burst: "stars" }
        ),
        s,
        18
      ),
      c(
        G(
          "a2",
          "Meera",
          "marigold",
          "ruby",
          "unhinged-deluxe",
          58,
          78,
          "Certified yapper award goes to you, with full honours.\n\nThank you for eleven voice notes a day. I listened to all of them. At 2x. But all of them.",
          { burst: "petals", paper: "marigold" }
        ),
        s,
        20
      ),
      c(
        G(
          "a3",
          "Anonymous",
          "obsidian",
          "gold",
          "academic-comeback",
          24,
          62,
          "Your academic comeback is officially rescheduled to January.\n\nI believe in it anyway.",
          { burst: "confetti", paper: "ruled" }
        ),
        s,
        21
      ),
      c(
        G(
          "a4",
          "Dadi",
          "linen",
          "ivory",
          "chai-overload",
          76,
          80,
          "मेरे बच्चे,\n\nसमय पर खाना खाया कर। ठंड में टोपी पहन। और रोज़ नहीं तो रविवार को फ़ोन कर दिया कर।\n\nखूब सारा प्यार,\nदादी",
          { burst: "diyas" }
        ),
        s,
        22
      ),
      c(
        G(
          "a5",
          "Kabir",
          "midnight",
          "ice",
          "situations-com",
          50,
          40,
          "This one is for reading outside, in the cold, with something hot in your other hand.\n\nLook up. Whatever the moon is doing tonight, it was doing over my roof when I wrote this.",
          { burst: "fireflies", paper: "night" }
        ),
        s,
        23
      ),
      c(
        G(
          "a6",
          "Zoya",
          "candy",
          "emerald",
          "lowkey-obsessed",
          90,
          60,
          "I made you a playlist and then lost the link. The first song was the one from the train.",
          { burst: "snow" }
        ),
        s,
        24
      ),
      c(
        G(
          "b1",
          "Aarav",
          "marigold",
          "marigold",
          "chup-kar-bhai",
          42,
          80,
          "First rooftop Christmas. Your uncle's speaker, my cousin's samosas, everyone's terrible dancing. Keep this one.",
          { is_opened: true, burst: "petals" }
        ),
        s - 1,
        20
      ),
      c(
        G(
          "b2",
          "Meera",
          "velvet",
          "gold",
          "delulu-dept",
          62,
          74,
          "You said you'd learn guitar this year. I'm writing it down so we can both laugh about it next year.",
          { is_opened: true, reply: "I learned one chord. ONE." }
        ),
        s - 1,
        22
      ),
      c(G("b3", "Dadi", "linen", "ruby", null, 26, 70, "खुश रहो, और टोपी पहनो।", { is_opened: true }), s - 1, 23),
      c(
        G(
          "c1",
          "Aarav",
          "midnight",
          "ivory",
          "character-dev",
          50,
          80,
          "Testing, testing. Is this how the tree works? If you can read this in a few years: hi. We made it.",
          { is_opened: true }
        ),
        s - 2,
        24
      ),
      c(G("z1", "Future Aarav", "obsidian", "ice", null, 50, 50, "Sealed for a while.", {}), s + 3, 24)
    ]
  };
}
const mem = {};
let db;
const load = () => db || (db = store.json(KEY, {})),
  save = () => store.put(KEY, db);
const tree = (slug) => (slug === "sample" ? mem.sample || (mem.sample = sample()) : load()[slug]);
const keep = (t) => {
  if (t.slug !== "sample") save();
};
const cur = () => seasonOf(now()),
  open = (s) => now() >= revealOf(s),
  bad = (m, code) => Object.assign(new Error(m), { code });
const pub = ({ message, receipt, reply, opened_at, ...g }) => g;
const view = (t, s) => {
  const L = (s < cur() && t.looks?.[s]) || {},
    by = {};
  t.gifts.forEach((g) => {
    const b = (by[g.season] ||= {
      season: g.season,
      gifts: 0,
      opened: 0,
      is_revealed: open(g.season),
      opens_at: new Date(revealOf(g.season)).toISOString()
    });
    b.gifts++;
    if (g.is_opened) b.opened++;
  });
  return {
    slug: t.slug,
    display_name: t.display_name,
    greeting: L.greeting || t.greeting,
    theme: L.theme || t.theme,
    config: structuredClone(L.config || t.config),
    season: s,
    current_season: cur(),
    planted_season: t.planted_season,
    has_password: !!t.pass,
    seasons: Object.values(by).sort((a, b) => a.season - b.season),
    is_revealed: open(s),
    server_now: new Date(now()).toISOString()
  };
};
const own = (slug, key) => {
  const t = tree(slug);
  if (!t) throw bad("Tree not found.", "no_tree");
  if (slug !== "sample" && t.key !== String(key).trim().toUpperCase().replace(/\s/g, "") && t.pass !== key)
    throw bad("Invalid owner code.", "bad_key");
  return t;
};
export const local = {
  shift: 0,
  get_server_time: () => ({ server_now: new Date(now()).toISOString(), season: cur() }),
  check_slug_available: ({ p_slug }) =>
    /^[a-z0-9][a-z0-9-]{2,31}$/.test(p_slug) && !load()[p_slug] && !["demo", "sample", "api"].includes(p_slug),
  create_tree(p) {
    if (!this.check_slug_available(p)) throw bad("That link is taken. Try another one.");
    const x = () => Math.random().toString(16).slice(2, 6).padEnd(4, "0").toUpperCase(),
      key = `BHAI-${x()}-${x()}-${x()}`,
      t = (load()[p.p_slug] = {
        slug: p.p_slug,
        display_name: p.p_display_name,
        greeting: p.p_greeting,
        theme: p.p_theme,
        config: p.p_config,
        key,
        planted_season: cur(),
        gifts: []
      });
    save();
    return { ...view(t, cur()), owner_code: key, gifts: [] };
  },
  get_public_tree({ p_slug }) {
    const t = tree(p_slug);
    return t ? { ...view(t, cur()), gifts: t.gifts.filter((g) => g.season === cur()).map(pub) } : null;
  },
  submit_gift(p) {
    const t = tree(p.p_slug);
    if (!t) throw bad("Tree not found.");
    if (words(p.p_message) > 1000) throw bad("A letter can be up to 1,000 words.");
    const s = p.p_open_year || cur(),
      g = {
        ...G(
          newId("g"),
          p.p_is_anonymous ? "Anonymous" : p.p_sender_name || "A Friend",
          p.p_box_style,
          p.p_ribbon_color,
          p.p_sticker_id,
          p.p_pos_x,
          p.p_pos_y,
          p.p_message
        ),
        burst: p.p_burst,
        paper: p.p_paper,
        season: s,
        created_at: new Date(now()).toISOString(),
        receipt: newId("r")
      };
    t.gifts.push(g);
    keep(t);
    return { ...pub(g), receipt: g.receipt, opens_at: new Date(revealOf(s)).toISOString() };
  },
  get_gift_receipts({ p_receipts }) {
    const all = [...Object.values(load()), ...(mem.sample ? [mem.sample] : [])];
    return p_receipts.flatMap((r) =>
      all.flatMap((t) =>
        t.gifts
          .filter((g) => g.receipt === r)
          .map((g) => ({
            ...g,
            slug: t.slug,
            display_name: t.display_name,
            opens_at: new Date(revealOf(g.season)).toISOString()
          }))
      )
    );
  },
  sender_withdraw_gift({ p_receipt }) {
    for (const t of [...Object.values(load()), tree("sample")]) {
      const i = t.gifts.findIndex((g) => g.receipt === p_receipt);
      if (i >= 0) {
        t.gifts.splice(i, 1);
        keep(t);
      }
    }
    return { ok: true };
  },
  owner_login({ p_slug, p_owner_code, p_season }) {
    const t = own(p_slug, p_owner_code),
      s = p_season || cur();
    return {
      ...view(t, s),
      gifts: t.gifts
        .filter((g) => g.season === s)
        .map((g) => ({
          ...pub(g),
          message: null,
          preview: open(s) && g.is_opened ? g.message.replace(/\s+/g, " ").slice(0, 90) : null,
          words: open(s) ? words(g.message) : null,
          reply: g.reply
        }))
    };
  },
  owner_update_tree(p) {
    const t = own(p.p_slug, p.p_owner_code);
    Object.assign(t, {
      display_name: p.p_display_name,
      greeting: p.p_greeting,
      theme: p.p_theme,
      config: structuredClone(p.p_config)
    });
    keep(t);
    return { ok: true };
  },
  owner_mark_gift_opened({ p_slug, p_owner_code, p_gift_id }) {
    const t = own(p_slug, p_owner_code),
      g = t.gifts.find((x) => x.id === p_gift_id);
    if (!g) throw bad("Gift not found.");
    if (!open(g.season)) throw bad(`This one stays sealed until 25 December ${g.season}, 00:00 IST.`);
    if (!g.is_opened) g.opened_at = new Date(now()).toISOString();
    g.is_opened = true;
    keep(t);
    return { ...g };
  },
  owner_letters({ p_slug, p_owner_code, p_season, p_open }) {
    const t = own(p_slug, p_owner_code),
      L = t.gifts.filter((g) => open(g.season) && (!p_season || g.season === p_season));
    if (p_open) L.forEach((g) => (g.is_opened = true));
    keep(t);
    return { display_name: t.display_name, slug: t.slug, letters: structuredClone(L) };
  },
  owner_reply_gift({ p_slug, p_owner_code, p_gift_id, p_reply }) {
    const t = own(p_slug, p_owner_code),
      g = t.gifts.find((x) => x.id === p_gift_id);
    g.reply = p_reply.trim() || null;
    keep(t);
    return { ok: true, reply: g.reply };
  },
  owner_delete_gift({ p_slug, p_owner_code, p_gift_id }) {
    const t = own(p_slug, p_owner_code),
      i = t.gifts.findIndex((x) => x.id === p_gift_id);
    if (i >= 0) (t.bin ||= []).push({ ...t.gifts.splice(i, 1)[0], deleted_at: now() });
    keep(t);
    return { ok: true };
  },
  owner_restore_gift({ p_slug, p_owner_code, p_gift_id }) {
    const t = own(p_slug, p_owner_code),
      i = (t.bin || []).findIndex((x) => x.id === p_gift_id);
    if (i >= 0) t.gifts.push(...t.bin.splice(i, 1));
    keep(t);
    return { ok: true };
  },
  owner_bin({ p_slug, p_owner_code }) {
    const t = own(p_slug, p_owner_code);
    t.bin = (t.bin || []).filter((g) => now() - (g.deleted_at ||= now()) < 30 * 864e5);
    keep(t);
    return {
      gifts: t.bin.map((g) => ({
        ...pub(g),
        gone_at: new Date(g.deleted_at + 30 * 864e5).toISOString(),
        preview: g.is_opened && open(g.season) ? g.message.replace(/\s+/g, " ").slice(0, 90) : null
      }))
    };
  },
  owner_delete_forever({ p_slug, p_owner_code, p_gift_id, p_typed }) {
    const t = own(p_slug, p_owner_code),
      g = (t.bin || []).find((x) => x.id === p_gift_id),
      s = String(p_typed || "").trim().toLowerCase();
    if (!g) throw bad("That letter isn’t in the Bin.");
    if (s !== "delete" && (g.is_anonymous || s !== g.sender_name.trim().toLowerCase())) throw bad("Type the sender’s name or DELETE to go on.");
    t.bin = t.bin.filter((x) => x !== g);
    keep(t);
    return { ok: true };
  },
  owner_rename_link({ p_slug, p_owner_code, p_new_slug }) {
    const t = own(p_slug, p_owner_code);
    if (!this.check_slug_available({ p_slug: p_new_slug })) throw bad("That link is taken. Try another one.");
    delete load()[p_slug];
    t.slug = p_new_slug;
    load()[p_new_slug] = t;
    save();
    return { ok: true, slug: p_new_slug };
  },
  owner_set_passphrase({ p_slug, p_owner_code, p_pass }) {
    const t = own(p_slug, p_owner_code);
    t.pass = p_pass;
    keep(t);
    return { ok: true };
  }
};
