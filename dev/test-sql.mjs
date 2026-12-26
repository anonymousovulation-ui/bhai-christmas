import { openDb } from "./pg.mjs";
process.on("uncaughtException", (e) => {
  console.error(String(e.message).slice(0, 400));
  process.exit(1);
});
let pass = 0,
  fail = 0;
const ok = (name, cond, extra) => {
  cond ? pass++ : fail++;
  console.log((cond ? "  ok   " : "  FAIL ") + name + (cond ? "" : "  -> " + JSON.stringify(extra)));
};
const throws = async (name, p, re) => {
  try {
    await p;
    ok(name, false, "no error");
  } catch (e) {
    ok(name, re.test(e.message), e.message);
  }
};

let code, giftA;
const D = await openDb({
  seed: async (db) => {
    // A tree and gifts made by the live 2026 site, with the old functions.
    code = (
      await db.query(
        "select public.create_tree('kabir-2026','Kabir','hello','desi','{\"env\":\"rooftop\"}'::jsonb) r"
      )
    ).rows[0].r.owner_code;
    giftA = (
      await db.query(
        "select public.submit_gift('kabir-2026','Meera',false,'Old letter one','velvet','gold','meme-drool-cat') r"
      )
    ).rows[0].r.id;
    await db.query("select public.submit_gift('kabir-2026','X',true,'Old letter two','obsidian','ice')");
    await db.query("select public.owner_mark_gift_opened('kabir-2026',$1,$2)", [code, giftA]);
  }
});
const tables = (await D.db.query("select count(*)::int n from gifts")).rows[0].n;
await D.upgrade();
await D.upgrade();
const { rpc, travel } = D;
const o = { p_slug: "kabir-2026", p_owner_code: code };
console.log("Upgrade");
ok(
  "ran twice, kept every gift",
  tables === 2 && (await D.db.query("select count(*)::int n from gifts where season=2026")).rows[0].n === 2
);
ok("backup copied", (await D.db.query("select count(*)::int n from private.backup_gifts_2026")).rows[0].n === 2);

console.log("Christmas 2026, today");
travel("2026-12-27T00:00:00+05:30");
let r = (await rpc("get_public_tree", { p_slug: "kabir-2026" })).data;
ok("public view: 2 gifts, open season 2026", r.gifts.length === 2 && r.season === 2026 && r.is_revealed, r);
ok(
  "public view leaks nothing",
  !/Old letter|hash|has_password/.test(JSON.stringify(r)) && r.gifts[1].sender_name === "Anonymous",
  r
);
r = (await rpc("owner_login", o)).data;
ok("old owner code still works, full letters for old page", r.gifts[0].message === "Old letter one");
r = (await rpc("owner_login", { ...o, p_light: true })).data;
ok(
  "light login sends previews only",
  r.gifts[0].message === null && r.gifts[0].preview === "Old letter one" && r.gifts[1].preview === null,
  r.gifts
);
r = await rpc("owner_login", { ...o, p_owner_code: "BHAI-0000-0000" }, "9.9.9.9");
ok("wrong code: 401 and counted", r.status === 401 && r.data.code === "bad_key");
for (let i = 0; i < 11; i++)
  await rpc(
    "owner_update_tree",
    { ...o, p_owner_code: "BHAI-0000-000" + i, p_display_name: "x", p_greeting: "", p_theme: "desi", p_config: {} },
    "9.9.9.9"
  );
r = await rpc("owner_login", { ...o, p_owner_code: code }, "9.9.9.9");
ok("guessing is blocked after 12 tries", r.status === 429, r);
r = await rpc("owner_login", o);
ok("the real owner elsewhere is not blocked", r.status === 200);

console.log("Letters");
const words = (n) => Array.from({ length: n }, (_, i) => "word" + (i % 7)).join(" ");
const send = (x) =>
  rpc("submit_gift", {
    p_slug: "kabir-2026",
    p_sender_name: "Ananya",
    p_is_anonymous: false,
    p_message: "hi",
    p_box_style: "candy",
    p_ribbon_color: "ruby",
    ...x
  });
const hindi = Array.from({ length: 1000 }, () => "भाई").join(" ");
let g = (await send({ p_message: words(1000), p_client_fp: "a", p_paper: "night", p_burst: "diyas" })).data;
ok("1,000 words accepted", g.season === 2026 && g.paper === "night" && g.receipt.length === 32, g);
await throws("1,001 words refused", send({ p_message: words(1001) }), /1,000 words/);
ok("1,000 Hindi words accepted", !!(await send({ p_message: hindi, p_client_fp: "h" })).data.id);
await throws("empty letter refused", send({ p_message: " \n " }), /Write something/);
await throws("honeypot refused", send({ p_honeypot: "x" }), /rejected/);
const far = (await send({ p_message: "See you in 2030", p_open_year: 2030, p_client_fp: "b" })).data;
ok("sealed until 2030", far.season === 2030 && String(far.opens_at).startsWith("2030-12-24T18:30"), far);
await throws("not beyond ten years", send({ p_open_year: 2040 }), /ten years/);
await throws("not into the past", send({ p_open_year: 2025 }), /ten years/);
await throws(
  "owner can't open 2030 early",
  rpc("owner_mark_gift_opened", { ...o, p_gift_id: far.id }),
  /25 December 2030/
);
r = (await rpc("owner_letters", o)).data;
ok(
  "export never includes sealed letters",
  r.letters.length === 4 && !JSON.stringify(r).includes("See you in 2030"),
  r.letters.length
);

console.log("Replies and receipts");
await throws(
  "reply needs an opened gift",
  rpc("owner_reply_gift", { ...o, p_gift_id: g.id, p_reply: "thanks" }),
  /Open the gift/
);
await rpc("owner_mark_gift_opened", { ...o, p_gift_id: g.id });
await rpc("owner_reply_gift", { ...o, p_gift_id: g.id, p_reply: "Crying. Thank you." });
r = (await rpc("get_gift_receipts", { p_receipts: [g.receipt, "nope"] })).data;
ok("sender sees opened + reply", r.length === 1 && r[0].is_opened && r[0].reply === "Crying. Thank you.");
await throws(
  "can't take back an opened gift",
  rpc("sender_withdraw_gift", { p_receipt: g.receipt }),
  /already Christmas/
);
ok("can take back a sealed one", (await rpc("sender_withdraw_gift", { p_receipt: far.receipt })).data.ok);

console.log("Next year");
await rpc("owner_set_passphrase", { ...o, p_pass: "chai at 4pm" });
travel("2027-01-06T23:59:00+05:30");
r = (await rpc("get_public_tree", { p_slug: "kabir-2026" })).data;
ok("6 Jan is still last Christmas", r.season === 2026);
travel("2027-01-07T00:00:00+05:30");
r = (await rpc("get_public_tree", { p_slug: "kabir-2026" })).data;
ok(
  "7 Jan: same tree, fresh year, 2026 counted in rings",
  r.season === 2027 &&
    r.gifts.length === 0 &&
    !r.is_revealed &&
    r.seasons[0].season === 2026 &&
    r.seasons[0].gifts === 4,
  r
);
travel("2027-11-20T12:00:00+05:30");
await rpc("owner_update_tree", {
  ...o,
  p_display_name: "Kabir",
  p_greeting: "2027!",
  p_theme: "midnight",
  p_config: { env: "aurora" }
});
r = (await rpc("owner_login", { p_slug: "kabir-2026", p_owner_code: "chai at 4pm", p_season: 2026, p_light: true }))
  .data;
ok(
  "password works; 2026 looks like 2026",
  r.theme === "desi" && r.config.env === "rooftop" && r.greeting === "hello" && r.gifts.length === 4 && r.is_revealed,
  r
);
r = (await rpc("owner_mark_gift_opened", { ...o, p_gift_id: giftA })).data;
ok("2026 letter opens again in 2027", r.message === "Old letter one");
g = (await send({ p_message: "New one", p_client_fp: "c" })).data;
ok("new gift goes to 2027, sealed", g.season === 2027);
r = (await rpc("owner_login", o)).data;
ok(
  "2027 letter hidden from owner",
  r.gifts[0].message === null && r.gifts[0].preview === null && r.gifts[0].words === null,
  r.gifts
);
await rpc("owner_delete_gift", { ...o, p_gift_id: giftA });
r = (await rpc("owner_login", { ...o, p_season: 2026 })).data;
const gone = r.gifts.length === 3;
await rpc("owner_restore_gift", { ...o, p_gift_id: giftA });
r = (await rpc("owner_login", { ...o, p_season: 2026 })).data;
ok("removed gift can be put back", gone && r.gifts.length === 4);
await rpc("owner_rename_link", { ...o, p_new_slug: "kabir" });
r = (await rpc("get_public_tree", { p_slug: "kabir-2026" })).data;
ok("old link leads to renamed tree", r.slug === "kabir");
ok("old link can't be stolen", (await rpc("check_slug_available", { p_slug: "kabir-2026" })).data === false);
travel("2027-12-25T00:00:00+05:30");
r = (await rpc("owner_login", o)).data;
ok("25 Dec 2027 midnight: 2027 opens", r.is_revealed && r.gifts[0].message === "New one");

console.log("Access");
travel("");
for (const t of ["trees", "gifts", "tree_seasons", "tree_aliases"])
  await throws(
    `visitors can't read ${t}`,
    D.db.transaction(async (tx) => {
      await tx.exec("set local role anon");
      await tx.query("select * from public." + t);
    }),
    /permission denied/
  );
await throws(
  "visitors can't call private helpers",
  D.db.transaction(async (tx) => {
    await tx.exec("set local role anon");
    await tx.query("select private.generate_owner_code()");
  }),
  /permission denied/
);
ok("heartbeat writes", (await rpc("heartbeat")).data.beats === 1);
const F = await openDb({ legacy: false });
await F.upgrade();
ok(
  "fresh project works too",
  /^BHAI-....-....-....$/.test(
    (await F.rpc("create_tree", { p_slug: "new-one", p_display_name: "New" })).data.owner_code
  )
);
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
