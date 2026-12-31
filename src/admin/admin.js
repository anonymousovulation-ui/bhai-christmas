// The sorting room: the private dashboard at /admin.
import { $, h, btn, icon, icoBtn, item, sheet, download, toast, fail, busy, addIcons, onPop, dismiss, hasLayer } from "../ui.js";
import { store } from "../store.js";
import { door, ask, rpc, enter, leave, agent, loadSite } from "./door.js";
if (!AbortSignal.timeout)
  AbortSignal.timeout = (ms) => {
    const c = new AbortController();
    setTimeout(() => c.abort(), ms);
    return c.signal;
  };
addIcons({
  today: '<path d="M5 20V11M10 20V5M15 20v-6M20 20V8"/>',
  tree: '<path d="M12 3l5 6h-3l4 5h-3.500l3.500 4H6l3.500-4H6l4-5H7zM12 18v3"/>',
  more: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.500"/>',
  play: '<path d="M8 5l11 7-11 7z"/>',
  stop: '<path d="M7 7h10v10H7z"/>',
  people: '<circle cx="9" cy="8" r="3.500"/><path d="M3 20c0-4 2.500-6 6-6s6 2 6 6M16 5a3.500 3.500 0 0 1 0 6.500M17.500 14.500c2.300.700 3.500 2.500 3.500 5.500"/>',
  box: '<path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  flag: '<path d="M6 21V4M6 5h11l-2.500 4L17 13H6"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.500-4.500"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20.500h4"/>',
  rule: '<path d="M5 7h9M18 7h1M5 17h1M10 17h9"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  out: '<path d="M10 5H5v14h5M14 8l4 4-4 4M18 12H9"/>'
});
export const can = (r) => ({ viewer: 1, editor: 2, owner: 3 })[door.me?.role] >= { viewer: 1, editor: 2, owner: 3 }[r];
export const day = (d, o = { day: "numeric", month: "short" }) =>
  d ? new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", ...o }).format(new Date(d)) : "date not recorded"; // an empty date would read as 1970
export const when = (d) => day(d, { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });
export const ago = (d) => {
  if (!d) return "never";
  const s = (Date.now() - new Date(d)) / 1000;
  return s < 90 ? "just now" : s < 3600 ? `${Math.round(s / 60)} min ago` : s < 86400 ? `${Math.round(s / 3600)} h ago` : s < 86400 * 30 ? `${Math.round(s / 86400)} days ago` : day(d, { day: "numeric", month: "short", year: "numeric" });
};
export const size = (b) => (b < 1e5 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1048576).toFixed(1)} MB`);
export const field = (label, el, note) => h("label", { cls: "field" }, h("span", {}, label), el, note && h("small", {}, note));
export const panel = (title, ...kids) => h("section", { cls: "panel" }, title && h("h2", {}, title), kids);
export const waiting = () => h("div", { cls: "wait", role: "status" }, h("span", { cls: "spin" }), "Loading");
export const sorry = (e, again) => h("div", { cls: "panel sorry" }, h("p", {}, e.message), btn("mini", "Try again", again));
// Ask twice before anything that is hard to undo.
export function sure(b, words, go) {
  if (b.dataset.sure) {
    delete b.dataset.sure;
    b.classList.remove("hot");
    b.lastChild.textContent = b.dataset.was;
    return busy(b, go).catch(fail);
  }
  b.dataset.sure = 1;
  b.dataset.was = b.lastChild.textContent;
  b.lastChild.textContent = words;
  b.classList.add("hot");
  setTimeout(() => {
    if (!b.dataset.sure) return;
    delete b.dataset.sure;
    b.classList.remove("hot");
    b.lastChild.textContent = b.dataset.was;
  }, 4000);
}

// A spreadsheet file. Anything that a spreadsheet could take for a formula is kept as plain words.
export function csv(name, head, rows) {
  const cell = (v) => {
    let s = String(v ?? "");
    if (typeof v !== "number" && /^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  download(new Blob(["\ufeff" + [head, ...rows].map((r) => r.map(cell).join(",")).join("\r\n")], { type: "text/csv" }), name + ".csv");
  toast("Saved to your downloads");
}

/* ---------- Getting in ---------- */
const room = $("#room");
function doorway(kids) {
  document.body.classList.add("out");
  room.replaceChildren(h("main", { cls: "door" }, h("div", { cls: "ticket" }, h("p", { cls: "mark" }, "BHAI"), kids)));
}
const input = (o) => h("input", { cls: "in", autocapitalize: "none", autocorrect: "off", spellcheck: "false", ...o });
function signIn(msg) {
  const n = input({ autocomplete: "username", name: "username" }),
    p = input({ type: "password", autocomplete: "current-password", name: "password" }),
    note = h("p", { cls: "note bad", role: "alert" }, msg || ""),
    go = btn("cta wide", "Sign in", null, null, { type: "submit" });
  doorway([
    h("h1", {}, "The sorting room"),
    h(
      "form",
      {
        onsubmit: (e) => {
          e.preventDefault();
          busy(go, async () => {
            note.textContent = "";
            try {
              enter(await rpc("admin_login", { p_handle: n.value, p_pass: p.value, p_agent: agent() }));
              await begin();
            } catch (x) {
              note.textContent = x.message;
              p.select();
            }
          });
        }
      },
      field("Sign-in name", n),
      field("Password", p),
      note,
      go
    ),
    btn("link", "I have an invite code", () => claim())
  ]);
  if (matchMedia("(pointer: fine)").matches) n.focus();
}
function claim() {
  const c = input({ autocomplete: "one-time-code", placeholder: "XXXXX-XXXXX-XXXXX-XXXXX", name: "code" }),
    n = input({ autocomplete: "username", placeholder: "vineet", name: "username" }),
    p = input({ type: "password", autocomplete: "new-password", minlength: "10", name: "password" }),
    p2 = input({ type: "password", autocomplete: "new-password", minlength: "10", name: "password2" }),
    note = h("p", { cls: "note bad", role: "alert" }),
    go = btn("cta wide", "Set up my sign-in", null, null, { type: "submit" });
  c.addEventListener("input", () => {
    const v = c.value.toUpperCase().replace(/[^0-9A-F]/g, "").slice(0, 20).replace(/(.{5})(?=.)/g, "$1-");
    if (v !== c.value) c.value = v;
  });
  doorway([
    h("h1", {}, "Set up your sign\u2011in"),
    h(
      "form",
      {
        onsubmit: (e) => {
          e.preventDefault();
          if (p.value !== p2.value) return (note.textContent = "The two passwords don’t match.");
          busy(go, async () => {
            note.textContent = "";
            try {
              enter(await rpc("admin_claim", { p_code: c.value, p_handle: n.value, p_pass: p.value, p_agent: agent() }));
              await begin();
            } catch (x) {
              note.textContent = x.message;
            }
          });
        }
      },
      field("Invite code", c),
      field("Choose a sign-in name", n, "Letters and numbers, no spaces"),
      field("Choose a password", p, "At least 10 characters. Don’t reuse one from somewhere else."),
      field("Type it again", p2),
      note,
      go
    ),
    btn("link", "I already have a sign-in", () => signIn())
  ]);
}

/* ---------- The room ---------- */
const TABS = [
  ["today", "Today", "today", () => import("./today.js")],
  ["trees", "Trees", "tree", () => import("./trees.js")],
  ["stamps", "Stamps", "stamp", () => import("./book.js")],
  ["sounds", "Sounds", "sound", () => import("./sounds.js")],
  ["more", "More", "more", () => import("./house.js")]
];
let cur = "",
  turn = 0,
  stopTab = null;
const page = h("main", { cls: "desk", tabindex: "-1" }),
  nav = h("nav", { cls: "bar", "aria-label": "Sections" });
export async function open(tab, sub) {
  const T = TABS.find((t) => t[0] === tab) || TABS[0],
    mine = ++turn;
  stopTab?.();
  stopTab = null;
  cur = T[0];
  store.set("bhai_admin_tab", cur);
  drawTabs();
  page.replaceChildren(waiting());
  scrollTo(0, 0);
  const again = () => open(tab, sub);
  try {
    const m = await T[3](),
      off = await m.default(page, { sub, alive: () => mine === turn, again });
    if (mine !== turn) off?.();
    else stopTab = off || null;
  } catch (e) {
    if (mine === turn && door.token) page.replaceChildren(sorry(e, again));
  }
}
export function drawTabs() {
  nav.replaceChildren(
    ...TABS.map(([id, name, ic]) =>
      h(
        "button",
        { type: "button", "aria-current": id === cur ? "page" : null, onclick: () => open(id) },
        icon(ic),
        h("span", {}, name),
        id === "trees" && door.me?.reports > 0 && can("editor") && h("em", { "aria-label": `${door.me.reports} reported` }, door.me.reports)
      )
    )
  );
}
export async function recount() {
  try {
    door.me = await ask("me");
    drawTabs();
  } catch {}
}
export const leaveRoom = async () => {
  await ask("logout").catch(() => {});
  leave();
  signIn();
};
/* ---------- Find anything: a tree, a letter, or a setting ---------- */
const PLACES = [
  ["Visits and numbers", "today"], ["Trees", "trees"], ["Reported letters", "trees", "reported"], ["Stamps", "stamps"], ["Sounds and music", "sounds"],
  ["Notice", "more", "Notice"], ["Words on the site", "more", "Words"], ["Home tree", "more", "Home tree"], ["Rules and limits", "more", "Rules"], ["Go back to an earlier version", "more", "Go back to an earlier version"], ["How the site is doing", "more", "How the site is doing"],
  ["People and access", "more", "People"], ["Backups", "more", "Backups"], ["New Year theme", "more", "New Year theme"], ["More by Vineet, other sites", "more", "More by Vineet"], ["What happened", "more", "What happened"], ["Change my password", "more", "Change my password"], ["Where I’m signed in", "more", "Where I’m signed in"]
];
export function finder() {
  const i = input({ type: "search", placeholder: "A name, a link, a setting", "aria-label": "Find anything" }),
    out = h("div", { cls: "list", role: "status" });
  let run = 0,
    t;
  const go = async (tab, sub) => {
    await dismiss();
    if (tab !== "more" || !sub) return open(tab, sub);
    await open("more");
    [...page.querySelectorAll(".item")].find((b) => b.textContent.startsWith(sub))?.click();
  };
  const draw = async () => {
    const q = i.value.trim(),
      mine = ++run,
      low = q.toLowerCase(),
      P = PLACES.filter((p) => p[0].toLowerCase().includes(low) || (p[2] || "").toLowerCase().includes(low)).slice(0, q ? 5 : 16),
      base = P.map((p) => item(p[0], null, p[1] === "more" ? "rule" : "today", () => go(p[1], p[2])));
    out.replaceChildren(...base);
    if (q.length < 2) return;
    const ask1 = (k, a) => ask(k, { q: q.replace(/[%_\\]/g, " "), skip: 0, ...a }).then((r) => r.rows.slice(0, 5), () => []),
      [T, L] = await Promise.all([ask1("trees", { sort: "new" }), ask1("letters", { show: "all" })]);
    if (mine !== run) return;
    const m = await import("./trees.js");
    out.replaceChildren(
      ...base,
      ...T.map((x) => item(x.name, `/t/${x.slug}, ${x.letters} ${x.letters === 1 ? "letter" : "letters"}`, "tree", () => m.treeSheet(x.id))),
      ...L.map((g) => item(`${g.from} to ${g.to}`, when(g.at), "gift", () => (can("owner") ? m.letterSheet(g.id, L.map((y) => y.id)) : m.treeSheet(g.tree))))
    );
    if (!out.children.length) out.append(h("p", { cls: "soft" }, "Nothing matches that."));
  };
  i.addEventListener("input", () => (clearTimeout(t), (t = setTimeout(draw, 220))));
  sheet({ title: "Find", size: "full", body: [i, out] });
  draw();
  setTimeout(() => i.focus(), 350);
}
addEventListener("keydown", (e) => {
  if (e.key === "/" && door.me && !hasLayer() && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) {
    e.preventDefault();
    finder();
  }
});
async function begin() {
  door.me = await ask("me");
  await loadSite();
  document.body.classList.remove("out");
  room.replaceChildren(
    h(
      "header",
      { cls: "head" },
      h("a", { cls: "mark", href: "/", "aria-label": "Open the site" }, "BHAI"),
      h("span", { cls: "place" }, "Sorting room"),
      icoBtn("Find anything", "search", finder),
      h("a", { cls: "mini", href: "/", target: "_blank", rel: "noopener" }, "Open the site")
    ),
    nav,
    page
  );
  open(store.get("bhai_admin_tab", "today"));
}
door.out = () => {
  while (hasLayer()) {
    dismiss();
    break;
  }
  stopTab?.();
  stopTab = null;
  signIn("You’ve been signed out. Sign in again to carry on.");
};
onPop(() => {});
if (door.token)
  begin().catch((e) => {
    if (door.token) {
      doorway([h("h1", {}, "The sorting room"), h("p", {}, e.message), btn("cta wide", "Try again", () => location.reload()), btn("link", "Sign out", leaveRoom)]);
    }
  });
else signIn();
