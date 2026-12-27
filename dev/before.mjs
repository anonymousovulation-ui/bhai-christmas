// The new site on a database that doesn't have the dashboard yet. Run with NO_DASH=1.
import { serve } from "./server.mjs"; import { launch, phone } from "./page.mjs";
let bad = 0; const ok = (n, c, x) => { if (!c) bad++; console.log((c ? "  ok   " : "  FAIL ") + n + (c ? "" : " -> " + JSON.stringify(x))); };
const S = await serve(3116), D = S.D, B = "http://localhost:3116", br = await launch(), p = await phone(br);
const t = (await D.rpc("create_tree", { p_slug: "rahul", p_display_name: "Rahul" })).data;
for (const n of ["Aarav", "Diya"]) await D.rpc("submit_gift", { p_slug: "rahul", p_sender_name: n, p_is_anonymous: false, p_message: "Hello from " + n, p_box_style: "velvet", p_ribbon_color: "gold", p_sticker_id: null, p_pos_x: 40, p_pos_y: 60, p_scale: 1, p_rotation: 0, p_client_fp: n });
await D.db.query("update public.gifts set is_opened = true");
await p.addInitScript(() => { localStorage.setItem("bhai_wiped", "1"); localStorage.setItem("bhai_tier", "0"); Object.defineProperty(navigator, "webdriver", { get: () => false }); });
const ready = () => p.waitForFunction(() => window.__bhai && !document.querySelector("#pane"), null, { timeout: 90000 });
await p.goto(B + "/"); await ready(); await p.waitForTimeout(4000); ok("home opens", (await p.locator("#ui h1").textContent()) === "A tree that remembers"); ok("no counting is tried", !S.log.includes("track"), S.log);
await p.evaluate((c) => localStorage.setItem("bhai_owner_sessions_v1", JSON.stringify({ rahul: c })), t.owner_code); await p.goto(B + "/t/rahul"); await ready(); await p.waitForTimeout(700);
await p.locator(".tools button", { hasText: "Gifts" }).click(); await p.waitForTimeout(700); await p.locator(".gift .mini", { hasText: "Read" }).first().click(); await p.waitForSelector(".letter.on"); await p.waitForTimeout(700); ok("a letter opens, with no report link yet", (await p.locator(".letter").textContent()).includes("Hello from") && !(await p.getByText("Report this letter").count())); await p.goBack(); await p.waitForTimeout(700);
await p.locator(".tools button", { hasText: "Gifts" }).click(); await p.waitForTimeout(700); await p.getByText("The year, counted").click(); await p.waitForSelector(".recap.on"); ok("the recap works", true);
const errs = p.errs.filter((e) => !/503/.test(e)); ok("no errors", !errs.length, errs);
await p.goto(B + "/admin"); await p.waitForSelector(".ticket"); await p.fill("[name=username]", "x"); await p.fill("[name=password]", "y"); await p.getByRole("button", { name: "Sign in" }).click(); await p.waitForTimeout(700); ok("the dashboard says it isn't on yet", /isn’t switched on yet/.test(await p.locator(".ticket").textContent()));
console.log(bad ? "failed" : "all good"); await br.close(); process.exit(bad);
