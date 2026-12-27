// The dashboard's database rules, against a real Postgres. Nothing touches the live data.
import { openDb } from "./pg.mjs";
process.on("uncaughtException", (e) => { console.error(String(e.message).slice(0, 400), e.position || "", e.where || ""); process.exit(1); });
let pass = 0, fail = 0;
const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? "  ok   " : "  FAIL ") + n + (c ? "" : "  -> " + JSON.stringify(x))); };
const throws = async (n, p, re) => { try { const r = await p; ok(n, false, r); } catch (e) { ok(n, re.test(e.message), e.message); } };
const D = await openDb({ legacy: false });
await D.upgrade();
await D.upgrade(); // twice on purpose
const { rpc, db } = D;
const q = async (s, a) => (await db.query(s, a)).rows;
const act = async (tok, d, a = {}) => (await rpc("admin", { p_token: tok, p_do: d, p_args: a }));
const tree = (await rpc("create_tree", { p_slug: "rahul", p_display_name: "Rahul", p_config: { env: "rooftop" } })).data;
let mins = 0; const at = (m = mins) => D.travel(new Date(Date.now() + m * 6e4).toISOString());
const send = (n, fp, extra = {}) => (at((mins += 11)), rpc)("submit_gift", { p_slug: "rahul", p_sender_name: n, p_is_anonymous: false, p_message: "SECRET words from " + n, p_box_style: "obsidian", p_ribbon_color: "ice", p_sticker_id: null, p_pos_x: 40, p_pos_y: 50, p_scale: 1, p_rotation: 0, p_client_fp: fp, ...extra });
await send("Asha", "phone-a"); await send("Bilal", "phone-b");

// getting in
ok("no invite, no way in", (await rpc("admin_claim", { p_code: "AAAAA-BBBBB-CCCCC-DDDDD", p_handle: "vineet", p_pass: "longenough1" })).status === 401);
const [{ c }] = await q("select private.invite('Vineet','owner') c");
await throws("short passwords refused", rpc("admin_claim", { p_code: c, p_handle: "vineet", p_pass: "short" }), /10 characters/);
const own = (await rpc("admin_claim", { p_code: c.toLowerCase(), p_handle: "Vineet", p_pass: "correct horse 9" })).data;
ok("owner claims the invite", own.role === "owner" && own.token.length === 64, own);
ok("an invite works once", (await rpc("admin_claim", { p_code: c, p_handle: "other", p_pass: "correct horse 9" })).status === 401);
ok("wrong password refused", (await rpc("admin_login", { p_handle: "vineet", p_pass: "nope nope nope" })).status === 401);
ok("unknown name refused the same way", (await rpc("admin_login", { p_handle: "ghost", p_pass: "nope nope nope" })).data.message === (await rpc("admin_login", { p_handle: "vineet", p_pass: "x" })).data.message);
const T = (await rpc("admin_login", { p_handle: " VINEET ", p_pass: "correct horse 9", p_agent: "Phone" })).data.token;
ok("right password works", !!T);
for (let i = 0; i < 9; i++) await rpc("admin_login", { p_handle: "vineet", p_pass: "bad" + i }, "9.9.9.9");
ok("guessing gets locked out", (await rpc("admin_login", { p_handle: "vineet", p_pass: "correct horse 9" }, "9.9.9.9")).status === 429);
ok("made-up token refused", (await act("0".repeat(64), "me")).status === 401 && (await act("", "trees")).status === 401 && (await act(null, "trees")).status === 401);
ok("unknown job refused", (await act(T, "drop_everything")).status === 400);
const stored = await q("select token_hash from private.admin_sessions"); ok("tokens are stored hashed", !stored.some((r) => r.token_hash === T));

// roles
const mk = async (role) => { const code = (await act(T, "invite", { name: role, role })).data.code; return (await rpc("admin_claim", { p_code: code, p_handle: role + "1", p_pass: "correct horse 9" })).data.token; };
const E = await mk("editor"), V = await mk("viewer");
const OWN = ["people", "invite", "reinvite", "person", "log", "backups", "backup_now", "backup_restore", "tree_code", "letter"], EDIT = ["save", "history", "upload", "files", "file_drop", "tree_hide", "gift_remove", "reports", "report_done", "sender_block"];
let bad = []; for (const d of OWN) for (const t of [E, V]) if ((await act(t, d)).status !== 403) bad.push(d); for (const d of EDIT) if ((await act(V, d)).status !== 403) bad.push(d);
ok("viewers can't change, editors can't reach people or backups", !bad.length, bad);
ok("viewer can look", (await act(V, "overview", { days: 7 })).data.totals.trees === 1);

// letters stay private
const id = (await act(T, "trees", {})).data.rows[0].id;
const screens = async (t) => JSON.stringify([(await act(t, "tree", { id })).data, (await act(t, "letters", {})).data, (await act(t, "letters", { q: "secret" })).data, (await act(t, "trees", { q: "rah" })).data, (await act(t, "overview", {})).data, (await act(t, "backups")).data, (await act(t, "log")).data]);
for (const [n, t] of [["editor", E], ["viewer", V]]) ok(`an ${n}'s screens carry no letter's words`, !/SECRET/.test(await screens(t)));
ok("nor can they find a letter by its words", (await act(E, "letters", { q: "secret" })).data.total === 0);
const all = (await act(T, "letters", {})).data.rows, one = (await act(T, "letter", { id: all[0].id })).data;
ok("an owner sees how letters start", all.every((x) => /^SECRET/.test(x.start)));
ok("an owner can read a sealed letter in full", one.message === "SECRET words from Bilal" && one.opened === false && one.to === "Rahul", one);
ok("and find one by its words", (await act(T, "letters", { q: "from asha" })).data.total === 1);
ok("reading it leaves it sealed for its owner", (await q("select count(*)::int n from public.gifts where is_opened"))[0].n === 0);
await act(T, "letter", { id: all[1].id }); ok("reading is written down once an hour for each tree", (await act(T, "log")).data.filter((l) => l.did === "Read letters under a tree").length === 1);
ok("no screen carries keys or hashes", !/hash|BHAI-|\$2a|fingerprint|phone-a/.test((await screens(T)) + JSON.stringify(one)));
ok("letters are listed with their facts", (await act(T, "letters", { q: "asha" })).data.rows[0].words === 4);
await throws("a sealed letter can't be reported to get it read", rpc("report_gift", { p_slug: "rahul", p_owner_code: tree.owner_code, p_gift_id: (await q("select id from public.gifts limit 1"))[0].id }), /Open the letter/);

// house rules
await send("Asha", "phone-a"); await send("Asha", "phone-a");
await throws("a phone can leave three", send("Asha", "phone-a"), /left 3 gifts/);
const save = (key, value, x = {}) => act(T, "save", { key, value, ...x });
let s = (await save("rules", { perPhone: 5, maxWords: 1000 })).data; await send("Asha", "phone-a"); ok("the limit can be raised", true);
ok("stale edits are caught", (await save("rules", { perPhone: 1 }, { base: "2020-01-01T00:00:00+00:00" })).status === 409);
ok("fresh edits go through", (await save("rules", { perPhone: 5, gifts: false, giftsMsg: "Back at 9" }, { base: s.at })).status === 200);
await throws("letters can be paused", send("Bilal", "phone-b"), /Back at 9/);
await save("rules", { plant: false }); await throws("planting can be paused", rpc("create_tree", { p_slug: "newer", p_display_name: "N" }), /paused/);
await save("rules", {}); ok("history is kept", (await act(T, "history", { key: "rules" })).data.length >= 3);
await throws("only known parts can be saved", save("hack", {}), /check/);
ok("the site can read its settings", "rules" in (await rpc("get_site")).data && (await rpc("get_site")).data.v > 0);

// trees and letters
await act(T, "tree_hide", { id, on: true }); ok("a hidden tree is gone for visitors", (await rpc("get_public_tree", { p_slug: "rahul" })).data === null);
const L = (await rpc("owner_login", { p_slug: "rahul", p_owner_code: tree.owner_code })).data; ok("its owner still gets in", L.gifts.length === 5 && L.hidden === true, L.gifts?.length);
await throws("nobody can add to it", send("Z", "z"), /not found/i); await act(T, "tree_hide", { id, on: false });
const gid = (await q("select id from public.gifts where sender_name='Bilal'"))[0].id;
await act(T, "gift_remove", { id: gid, on: true }); await rpc("owner_restore_gift", { p_slug: "rahul", p_owner_code: tree.owner_code, p_gift_id: gid });
ok("a removed letter stays removed", (await rpc("get_public_tree", { p_slug: "rahul" })).data.gifts.length === 4);
D.travel("2028-01-01T00:00:00Z"); await rpc("owner_login", { p_slug: "rahul", p_owner_code: tree.owner_code }); at();
ok("and is never wiped", (await q("select count(*)::int n from public.gifts"))[0].n === 5);
await act(T, "gift_remove", { id: gid, on: false }); ok("until it is brought back", (await rpc("get_public_tree", { p_slug: "rahul" })).data.gifts.length === 5);
await act(T, "sender_block", { id: gid, on: true }); await throws("a blocked phone can't send", send("Bilal", "phone-b"), /rejected/); await act(T, "sender_block", { id: gid, on: false });
const nk = (await act(T, "tree_code", { id })).data; ok("a new key works, the old one stops", (await rpc("owner_login", { p_slug: "rahul", p_owner_code: nk.code })).data.notice?.kind === "new_key" && (await rpc("owner_login", { p_slug: "rahul", p_owner_code: tree.owner_code })).status !== 200);

// reports
await q("update public.gifts set is_opened=true where id=$1", [gid]);
await rpc("report_gift", { p_slug: "rahul", p_owner_code: nk.code, p_gift_id: gid, p_reason: "rude" });
const R = (await act(E, "reports")).data; ok("a reported letter can be read", R.length === 1 && /SECRET words from Bilal/.test(R[0].message) && R[0].reason === "rude");
ok("only that one", !/Asha/.test(JSON.stringify(R))); await act(E, "report_done", { id: R[0].id, on: true }); ok("and closed", (await act(T, "me")).data.reports === 0);

// traffic
const see = (ip, k = "tree", sl = "rahul") => rpc("track", { p_kind: k, p_slug: sl, p_device: "phone", p_from: "Instagram.com" }, ip);
await see("1.1.1.1"); await see("1.1.1.1"); await see("2.2.2.2"); await see("3.3.3.3", "home", ""); await see("3.3.3.3", "bogus"); await see("3.3.3.3", "tree", "nope");
const o = (await act(T, "overview", { days: 7 })).data, d = o.days.at(-1); ok("visits are counted", d.views === 4 && d.visitors === 3 && o.days.length === 7 && o.top[0].n === 3 && o.sources[0].k === "instagram.com", { d, top: o.top });
ok("no addresses are kept", !/1\.1\.1\.1/.test(JSON.stringify(await q("select * from private.visitors"))));

// uploads
const up = (await act(E, "upload", { kind: "stamp", ext: "webp", bytes: 5000, label: "x" })).data; ok("a ticket opens for one name", (await rpc("upload_ok", { p_name: up.name })).data === true && (await rpc("upload_ok", { p_name: "s-other.webp" })).data === false);
D.travel(new Date(Date.now() + (mins + 20) * 6e4).toISOString()); ok("and closes", (await rpc("upload_ok", { p_name: up.name })).data === false); at();
await throws("no html or svg", act(E, "upload", { kind: "stamp", ext: "svg", bytes: 10 }), /can’t be used/); await throws("no huge files", act(E, "upload", { kind: "sound", ext: "mp3", bytes: 99e6 }), /too big/);

// people
const me = (await act(T, "people")).data; ok("people are listed without secrets", me.length === 3 && !/hash/.test(JSON.stringify(me)));
await throws("the last owner can't be removed", act(T, "person", { id: me.find((x) => x.you).id, off: true }), /at least one owner/);
await act(T, "person", { id: me.find((x) => x.role === "viewer").id, off: true }); ok("removing someone signs them out", (await act(V, "me")).status === 401);
await act(T, "password", { old: "correct horse 9", new: "another horse 10" }); ok("a new password ends other sign-ins", (await act(own.token, "me")).status === 401 && (await act(T, "me")).status === 200);

// backups
await act(T, "backup_now"); const b = (await act(T, "backups")).data[0]; await q("delete from public.trees"); ok("everything deleted, for the test", (await q("select count(*)::int n from public.gifts"))[0].n === 0);
await save("rules", { plant: false, gifts: false }); const rs = (await act(T, "backup_restore", { id: b.id })).data; ok("a backup brings it all back, even while paused", rs.trees === 1 && rs.letters === 5, rs);
ok("and the key still works", (await rpc("owner_login", { p_slug: "rahul", p_owner_code: nk.code })).data.gifts.length === 5);
const n0 = (await act(T, "backups")).data.length; await rpc("heartbeat"); D.travel(new Date(Date.now() + 864e5).toISOString()); await rpc("heartbeat"); await rpc("heartbeat"); at(); ok("daily backups don't pile up copies", (await act(T, "backups")).data.length - n0 <= 1);

// locked doors
for (const t of ["admins", "admin_sessions", "site", "visitors", "snapshots", "reports", "uploads"]) await throws("no direct reading of " + t, db.transaction(async (tx) => { await tx.exec("set local role anon"); await tx.query("select * from private." + t); }), /permission denied/);
await throws("invites can't be made from outside", db.transaction(async (tx) => { await tx.exec("set local role anon"); await tx.query("select private.invite('x','owner')"); }), /permission denied/);
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
