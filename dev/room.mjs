// Walks through the whole dashboard on a phone-sized screen, against a local copy of everything.
import fs from "node:fs";
import { serve } from "./server.mjs";
import { launch, phone } from "./page.mjs";
const out = process.argv[2] || "/tmp/room"; fs.mkdirSync(out, { recursive: true });
let pass = 0, fail = 0; const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? "  ok   " : "  FAIL ") + n + (c ? "" : " -> " + JSON.stringify(x))); };
const S = await serve(3111), D = S.D, B = "http://localhost:3111";
const q = async (s, a) => (await D.db.query(s, a)).rows;
// a small busy world
const names = ["Aarav", "Diya", "Kabir", "Meera", "Rahul", "Zoya", "Ishaan"], st = ["absolute-cinema", "meme-lenda", "chup-kar-bhai", null], keys = {};
for (const [i, n] of names.entries()) keys[n] = (await D.rpc("create_tree", { p_slug: n.toLowerCase(), p_display_name: n, p_greeting: "Leave a letter under my tree.", p_theme: ["classic", "desi", "midnight"][i % 3], p_config: { env: ["clearing", "rooftop", "aurora"][i % 3], decor: [] } })).data.owner_code;
let m = 0; for (let i = 0; i < 26; i++) { D.travel(new Date(Date.now() + (m += 3) * 6e4).toISOString()); await D.rpc("submit_gift", { p_slug: names[(i * i) % 7].toLowerCase(), p_sender_name: names[(i * 3 + 1) % 7], p_is_anonymous: i % 5 === 0, p_message: "Bhai, " + "this year was something else. ".repeat(1 + (i % 9)), p_box_style: "velvet", p_ribbon_color: "gold", p_sticker_id: st[i % 4], p_pos_x: 10 + i * 3, p_pos_y: 60, p_scale: 1, p_rotation: 0, p_client_fp: "p" + i }, "5.5.5." + i); }
D.travel("");
await q("update public.trees set created_at = created_at - (random()*20||' days')::interval"); await q("update public.gifts set created_at = created_at - (random()*20||' days')::interval, is_opened = random() < .5");
for (let d = 0; d < 24; d++) { await q("insert into private.traffic(day,kind,n) values (private.today()-$1::int,'home',$2),(private.today()-$1::int,'sample',3),(private.today()-$1::int,'share',2)", [d, 20 + Math.round(60 * Math.exp(-((d - 2) ** 2) / 9))]); for (let v = 0; v < 12 + (d % 5) * 4; v++) await q("insert into private.visitors(day,vid,country,device,source,views,first_at,last_at) values (private.today()-$1::int,$2,$3,$4,$5,2,pg_catalog.now()-interval '1 day',pg_catalog.now()-interval '1 day')", [d, "v" + v, ["IN", "IN", "IN", "AE", "GB"][v % 5], ["phone", "phone", "computer"][v % 3], ["", "instagram.com", "", "l.wl.co"][v % 4]]); }
const code = (await q("select private.invite('Vineet','owner') c"))[0].c;
const br = await launch(), p = await phone(br, { deviceScaleFactor: 2 });
const shot = (n, o = {}) => p.screenshot({ path: `${out}/${n}.jpg`, type: "jpeg", quality: 80, ...o });
const tab = async (n) => { await p.locator(".bar button", { hasText: n }).click(); await p.waitForFunction(() => !document.querySelector(".desk .wait")); await p.waitForTimeout(350); };
const wide = () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
await p.goto(B + "/admin"); await p.waitForSelector(".ticket"); await shot("01-door");
await p.getByText("I have an invite code").click(); await p.fill("[name=code]", code.replace(/-/g, "").toLowerCase()); ok("code tidies itself", (await p.inputValue("[name=code]")) === code);
await p.fill("[name=username]", "vineet"); await p.fill("[name=password]", "a long password 1"); await p.fill("[name=password2]", "a long password 1"); await shot("02-claim"); await p.getByRole("button", { name: "Set up my sign-in" }).click();
await p.waitForSelector(".tiles"); await p.waitForTimeout(500); await shot("03-today"); await shot("03-today-full", { fullPage: true }); ok("no sideways scroll on Today", (await wide()) <= 0, await wide());
await p.locator(".plot").first().focus(); await p.keyboard.press("ArrowLeft"); ok("a day can be read", /\d/.test(await p.locator(".tip b").first().textContent()));
await p.getByText("Letters", { exact: true }).first().click(); await p.getByText("A year").click(); await p.waitForSelector(".plot svg"); await p.waitForTimeout(500); await shot("04-year");
await tab("Trees"); await shot("05-trees"); await p.locator(".desk .line").first().click(); await p.waitForSelector(".sheet .facts"); await p.waitForTimeout(700); await shot("06-tree");
await p.locator(".sheet").getByText("Hide from the site").click(); await shot("07-sure"); await p.locator(".sheet").getByText("Tap again to hide").click(); await p.waitForSelector(".alert.flat"); ok("a tree can be hidden", (await q("select count(*)::int n from public.trees where hidden_at is not null"))[0].n === 1);
await p.locator(".sheet").getByText("Put it back on the site").click(); await p.waitForSelector(".alert.flat", { state: "detached" }); await p.goBack(); await p.waitForTimeout(700); ok("the back button closes a sheet, not the page", (await p.locator(".desk .title").count()) === 1 && !(await p.locator(".sheet.on").count()));
await p.locator(".chip", { hasText: /^Letters$/ }).click(); await p.waitForTimeout(500); await shot("08-letters"); await p.fill(".find input", "zoya"); await p.waitForTimeout(600); ok("search works", (await p.locator(".rows .lt b").allTextContents()).every((t) => /zoya/i.test(t)));
// stamps
await tab("Stamps"); await shot("09-stamps");
const pics = await p.evaluate(async () => { const o = []; for (const [w, h, c] of [[900, 700, "#d3302a"], [500, 900, "#2a4c9b"]]) { const k = document.createElement("canvas"); k.width = w; k.height = h; const x = k.getContext("2d"); x.fillStyle = c; x.fillRect(0, 0, w, h); x.fillStyle = "#fff"; x.font = "120px sans-serif"; x.fillText("BHAI", 60, 300); o.push(k.toDataURL("image/png").split(",")[1]); } return o; });
await p.locator("input[type=file][multiple]").setInputFiles(pics.map((b, i) => ({ name: ["chai_time.png", "IMG_2231.png"][i], mimeType: "image/png", buffer: Buffer.from(b, "base64") })));
await p.waitForSelector(".addrow"); await p.waitForTimeout(700); await shot("10-adding"); await p.getByRole("button", { name: "Add them" }).click(); await p.waitForTimeout(400); ok("a nameless stamp is caught", /name/i.test(await p.locator("#toasts").textContent()));
await p.locator(".addrow input").nth(1).fill("Second one"); await p.getByRole("button", { name: "Add them" }).click(); await p.waitForFunction(() => /added/.test(document.querySelector("#toasts").textContent)); await p.waitForTimeout(600); await shot("11-added");
const set = (await D.rpc("get_site")).data.stamps; ok("two stamps saved, shrunk to webp", set.added.length === 2 && set.added.every((a) => /webp$/.test(a.file) && Math.max(a.w, a.h) === 360), set); ok("files stored", S.files.size === 2);
await p.locator(".stamp", { hasText: "Lenda" }).click(); await p.waitForTimeout(600); await shot("12-edit"); await p.locator(".sheet").getByText("In the stamp book").click(); await p.locator(".sheet").getByRole("button", { name: "Save" }).click(); await p.waitForTimeout(700); ok("a stamp can be taken out", (await D.rpc("get_site")).data.stamps.off.includes("meme-lenda"));
// sounds
await tab("Sounds"); await shot("13-sounds", { fullPage: true });
const wav = (() => { const sr = 22050, n = sr * 6, b = Buffer.alloc(44 + n * 2); b.write("RIFF", 0); b.writeUInt32LE(36 + n * 2, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n * 2, 40); for (let i = 0; i < n; i++) b.writeInt16LE(Math.sin(i * 0.07) * 9000, 44 + i * 2); return b; })();
await p.locator("input[type=file]").first().setInputFiles({ name: "my_song.wav", mimeType: "audio/wav", buffer: wav }); await p.waitForFunction(() => /as loud as/.test(document.querySelector("#toasts").textContent), null, { timeout: 15000 });
await p.locator(".line", { hasText: "my song" }).getByRole("button", { name: "Change" }).click(); await p.waitForTimeout(700); await p.locator(".sheet input").nth(3).fill("0:01"); await p.locator(".sheet input").nth(4).fill("0:04"); await p.locator(".sheet").getByText("Play this one first").click(); await shot("14-song");
await p.locator(".sheet .go").click(); await p.waitForTimeout(3600); ok("it plays while being changed", await p.locator(".sheet .go.on").count() === 1); await p.locator(".sheet .go").click();
await p.locator(".sheet").getByRole("button", { name: "Save" }).click(); await p.waitForTimeout(900); const snd = (await D.rpc("get_site")).data.sounds; ok("song saved with its trim", snd.added[0].from === 1 && snd.added[0].to === 4 && snd.first === snd.added[0].file.split(".")[0], snd);
await p.locator(".line", { hasText: "Fireworks" }).getByRole("button", { name: "Change" }).click(); await p.waitForTimeout(600); await p.locator(".sheet input[type=range]").fill("0.5"); await p.locator(".sheet").getByText("Listen").click(); await p.waitForTimeout(900); await shot("15-fx"); await p.locator(".sheet").getByRole("button", { name: "Save" }).click(); await p.waitForTimeout(700); ok("little sounds change", (await D.rpc("get_site")).data.sounds.fx.boom.level === 0.5);
// site
await tab("More"); await shot("16-more", { fullPage: true });
const go = async (t) => { await p.locator(".desk .item", { hasText: new RegExp("^" + t) }).first().click(); await p.waitForTimeout(800); await p.waitForFunction(() => !document.querySelector(".sheet.on .wait")); }, saveIt = async () => { await p.locator(".sheet.on").getByRole("button", { name: "Save" }).click(); await p.waitForTimeout(900); };
await go("Notice"); await p.locator(".sheet textarea").fill("Happy New Year! New stamps are in the book."); await shot("17-notice"); await saveIt();
await go("Words"); await p.locator(".sheet input").first().fill("A tree with a good memory"); await shot("18-words"); await saveIt();
await go("Home tree"); await p.locator(".sheet").getByText("Desi rooftop").click(); await shot("19-look"); await saveIt();
await go("Rules"); await p.locator(".sheet input").first().fill("5"); await p.locator(".sheet").getByText("People can plant new trees").click(); await shot("20-rules"); await saveIt();
const sv = (await D.rpc("get_site")).data; ok("words, look, rules, notice saved", sv.text.title === "A tree with a good memory" && sv.look.env === "rooftop" && sv.rules.perPhone === 5 && sv.rules.plant === false && sv.notice.on, sv);
await go("Go back to an earlier"); await p.locator(".sheet .chip", { hasText: "Stamps" }).click(); await p.waitForTimeout(500); await shot("21-history"); await p.goBack(); await p.waitForTimeout(600);
await go("How the site"); await shot("22-health"); await p.goBack(); await p.waitForTimeout(600);
await go("People"); await p.locator(".sheet").getByText("Give someone access").click(); await p.waitForTimeout(700); await p.locator(".sheet.on input").fill("Priya"); await p.locator(".sheet.on .chip", { hasText: "Editor" }).click(); await shot("23-invite"); await p.getByRole("button", { name: "Make an invite code" }).click(); await p.waitForTimeout(900); const c2 = await p.locator(".sheet.on .code").textContent(); await shot("24-code"); await p.locator(".sheet.on [aria-label=Back]").click(); await p.waitForTimeout(900); await shot("25-people"); await p.goBack(); await p.waitForTimeout(600);
await go("Backups"); await p.getByRole("button", { name: "Make one now" }).click(); await p.waitForTimeout(900); await shot("26-backups"); await p.goBack(); await p.waitForTimeout(600);
await go("What happened"); await shot("27-log"); await p.goBack(); await p.waitForTimeout(600); await go("Where I’m"); await shot("28-sessions"); await p.goBack(); await p.waitForTimeout(600);
for (const t of ["Today", "Trees", "Stamps", "Sounds", "More"]) { await tab(t); ok("no sideways scroll on " + t, (await wide()) <= 0, await wide()); }
// the editor's view
const e = await phone(br); await e.goto(B + "/admin"); await e.getByText("I have an invite code").click(); await e.fill("[name=code]", c2); await e.fill("[name=username]", "priya"); await e.fill("[name=password]", "a long password 2"); await e.fill("[name=password2]", "a long password 2"); await e.getByRole("button", { name: "Set up my sign-in" }).click(); await e.waitForSelector(".tiles"); await e.locator(".bar button", { hasText: "More" }).click(); await e.waitForTimeout(600); const et = await e.locator(".desk").textContent(); ok("an editor can't see people or backups", /Words/.test(et) && !/Backups|People/.test(et)); ok("no errors for the editor", !e.errs.length, e.errs);
// desktop
const w = await phone(br, { viewport: { width: 1280, height: 860 }, isMobile: false, hasTouch: false, storageState: await p.context().storageState() }); await w.goto(B + "/admin"); await w.waitForSelector(".bar button"); await w.locator(".bar button", { hasText: "Today" }).click(); await w.waitForSelector(".tiles"); await w.waitForTimeout(700); await w.screenshot({ path: out + "/30-desktop.jpg", type: "jpeg", quality: 80 });
ok("no errors on the page", !p.errs.length, p.errs);
fs.writeFileSync(out + "/state.json", JSON.stringify(sv));
console.log(`\n${pass} passed, ${fail} failed`); await br.close(); process.exit(fail ? 1 : 0);
