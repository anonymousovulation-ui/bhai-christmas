import { h, btn, icon, busy, chips, toast, fail, copy, sheet, dismiss, item } from "../ui.js";
import { byId, perforated, applyStamps } from "../stamps.js";
import { THEMES, ENVS } from "../data.js";
import { ask, part, door } from "./door.js";
import { bars, num } from "./charts.js";
import { can, day, when, ago, field, waiting, sorry, sure, recount, csv } from "./admin.js";
const nameOf = (list, id) => list.find((x) => x.id === id)?.name || id || "Not set",
  plural = (n, a) => `${num(n)} ${n === 1 ? a : a + "s"}`,
  chip = (t, c = "") => h("em", { cls: "tag " + c }, t);
let view = "trees";
const tidyQ = (s) => s.replace(/[%_\\]/g, " ").trim();
export default async function (page, { sub, alive }) {
  if (sub === "reported") view = "reported";
  if (view === "reported" && !can("editor")) view = "trees";
  applyStamps(part("stamps"));
  const body = h("div", { cls: "stack" });
  const go = () => ({ trees, letters, reported })[view]();
  const list = (kind, args, row, empty) => {
    let skip = 0,
      run = 0;
    const box = h("div", { cls: "rows" }),
      count = h("p", { cls: "soft", role: "status" }),
      more = btn("alt wide", "Show more", () => load(true));
    const load = async (on) => {
      const mine = ++run;
      if (!on) {
        skip = 0;
        box.replaceChildren(waiting());
      }
      more.hidden = true;
      try {
        const r = await ask(kind, { ...args(), skip });
        if (mine !== run || !alive()) return;
        if (!on) box.replaceChildren();
        box.append(...r.rows.map(row));
        if (!on) me.ids.length = 0;
        me.ids.push(...r.rows.map((x) => x.id));
        skip += r.rows.length;
        count.textContent = r.total ? `${num(r.total)} found` : "";
        if (!r.total) box.replaceChildren(h("p", { cls: "soft" }, empty));
        more.hidden = skip >= r.total;
      } catch (e) {
        if (mine === run && alive()) box.replaceChildren(sorry(e, () => load()));
      }
    };
    const me = { load, ids: [], els: [count, box, more] };
    return me;
  };
  const finder = (label, on) => {
    let t;
    const i = h("input", { cls: "in", type: "search", placeholder: label, "aria-label": label, autocapitalize: "none" });
    i.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => on(tidyQ(i.value)), 260);
    });
    return h("div", { cls: "find" }, icon("search"), i);
  };
  function trees() {
    let q = "",
      sort = "new";
    const L = list(
      "trees",
      () => ({ q, sort }),
      (t) =>
        h(
          "button",
          { type: "button", cls: "line", onclick: () => treeSheet(t.id, () => L.load()) },
          h("span", { cls: "lt" }, h("b", {}, t.name), h("small", {}, `/t/${t.slug}`), h("small", {}, `Planted ${day(t.created_at, { day: "numeric", month: "short", year: "numeric" })}${t.last_letter ? `, last letter ${ago(t.last_letter)}` : ""}`)),
          h("span", { cls: "rt" }, h("b", {}, num(t.letters)), h("small", {}, t.letters === 1 ? "letter" : "letters"), t.hidden && chip("Hidden", "red"))
        ),
      "No tree matches that."
    );
    body.replaceChildren(
      finder("Search by name or link", (v) => ((q = v), L.load())),
      chips(
        [
          ["new", "Newest"],
          ["letters", "Most letters"],
          ["views", "Most visited"],
          ["name", "A to Z"]
        ].map(([id, name]) => ({ id, name })),
        sort,
        (v) => ((sort = v), L.load()),
        true
      ),
      ...L.els,
      btn("link", "Download the list of trees", (e) =>
        busy(e.currentTarget, async () => {
          const all = [];
          for (let skip = 0, r; skip < 5000; skip += r.rows.length) {
            r = await ask("trees", { q: "", sort: "new", skip });
            all.push(...r.rows);
            if (!r.rows.length || all.length >= r.total) break;
          }
          csv("bhai-trees", ["Name", "Link", "Planted", "Letters", "Last letter", "Hidden"], all.map((t) => [t.name, `${location.origin}/t/${t.slug}`, day(t.created_at, { day: "numeric", month: "short", year: "numeric" }), +t.letters, t.last_letter ? day(t.last_letter, { day: "numeric", month: "short", year: "numeric" }) : "", t.hidden ? "yes" : ""]));
        }).catch(fail)
      )
    );
    L.load();
  }
  function letters() {
    let q = "",
      show = "all";
    const L = list(
      "letters",
      () => ({ q, show }),
      (g) =>
        h(
          "button",
          { type: "button", cls: "line tall", "data-id": g.id, onclick: () => (can("owner") ? letterSheet(g.id, L.ids, () => L.load()) : treeSheet(g.tree, () => L.load())) },
          h("span", { cls: "lart" }, byId.has(g.stamp) ? perforated(byId.get(g.stamp)) : icon("gift")),
          h("span", { cls: "lt" }, h("b", {}, `${g.from} to ${g.to}`), g.start && h("span", { cls: "start", dir: "auto" }, g.start), h("small", {}, `${when(g.at)}, ${plural(g.words, "word")}`)),
          h("span", { cls: "rt" }, chip(g.gone ? "Removed" : g.opened ? "Opened" : "Sealed", g.gone ? "red" : g.opened ? "ok" : ""), g.replied && h("small", {}, "Replied"), h("small", {}, `Christmas ${g.season}`))
        ),
      "No letters here."
    );
    body.replaceChildren(
      finder(can("owner") ? "Search names, or words in letters" : "Search by sender, tree or link", (v) => ((q = v), L.load())),
      chips(
        [
          ["all", "All"],
          ["sealed", "Sealed"],
          ["opened", "Opened"],
          ["later", "For a later year"],
          ["gone", "Removed"]
        ].map(([id, name]) => ({ id, name })),
        show,
        (v) => ((show = v), L.load()),
        true
      ),
      h("p", { cls: "soft" }, can("owner") ? "Tap a letter to read it. Reading it here doesn’t open it for the person it’s for." : "Only owners of the dashboard can read letters. You can read the ones a tree’s owner reports."),
      ...L.els
    );
    L.load();
  }
  async function reported() {
    body.replaceChildren(waiting());
    let R;
    try {
      R = await ask("reports");
    } catch (e) {
      return alive() && body.replaceChildren(sorry(e, reported));
    }
    if (!alive()) return;
    recount();
    if (!R.length) return body.replaceChildren(h("p", { cls: "soft" }, "Nothing has been reported. When a tree’s owner reports a letter, it shows up here with its words, so you can decide what to do."));
    body.replaceChildren(
      ...R.map((r) => {
        const act = (d, a, said) => async () => {
          await ask(d, a);
          toast(said);
          reported();
        };
        const kill = btn("mini", r.gone ? "Bring the letter back" : "Remove the letter", () =>
            r.gone ? act("gift_remove", { id: r.gift, on: false }, "The letter is back")().catch(fail) : sure(kill, "Tap again to remove", act("gift_remove", { id: r.gift, on: true }, "Letter removed"))
          ),
          block = btn("mini", r.blocked ? "Unblock this phone" : "Block this phone", () =>
            r.blocked ? act("sender_block", { id: r.gift, on: false }, "Unblocked")().catch(fail) : sure(block, "Tap again to block", act("sender_block", { id: r.gift, on: true }, "That phone can’t send letters any more"))
          );
        return h(
          "section",
          { cls: "panel" + (r.done_at ? " done" : "") },
          h("h2", {}, `${r.from} to ${r.to}`),
          h("p", { cls: "soft" }, `Reported ${ago(r.at)}. Sent ${when(r.sent)}.`),
          r.reason && h("p", {}, h("b", {}, "Why: "), r.reason),
          h("blockquote", { dir: "auto" }, r.message),
          h("div", { cls: "acts" }, kill, block, btn("mini", r.done_at ? "Open again" : "Finished with this", () => act("report_done", { id: r.id, on: !r.done_at }, r.done_at ? "Opened again" : "Done")().catch(fail)))
        );
      })
    );
  }
  page.replaceChildren(
    h("div", { cls: "title" }, h("h1", {}, "Trees and letters")),
    chips(
      [
        { id: "trees", name: "Trees" },
        { id: "letters", name: "Letters" },
        ...(can("editor") ? [{ id: "reported", name: door.me.reports ? `Reported, ${door.me.reports}` : "Reported" }] : [])
      ],
      view,
      (v) => ((view = v), go()),
      true
    ),
    body
  );
  go();
}
export async function treeSheet(id, changed) {
  let T;
  const S = sheet({ title: "Tree", size: "full", body: waiting(), onclose: () => S.dirty && changed?.() });
  const load = async () => {
    try {
      T = await ask("tree", { id });
      draw();
    } catch (e) {
      S.body.replaceChildren(sorry(e, load));
    }
  };
  const link = () => `${location.origin}/t/${T.slug}`;
  function draw() {
    S.head.querySelector("h2").textContent = T.name;
    const live = T.letters.filter((g) => !g.gone),
      hide = btn("mini", T.hidden ? "Put it back on the site" : "Hide from the site", () =>
        T.hidden ? flip(false).catch(fail) : sure(hide, "Tap again to hide", () => flip(true))
      ),
      flip = async (on) => {
        T.hidden = (await ask("tree_hide", { id, on })).hidden;
        S.dirty = true;
        toast(on ? "Hidden. Its owner can still read their letters." : "Back on the site");
        draw();
      },
      key = btn("mini", "Make a new key", () =>
        sure(key, "Old key stops. Tap again", async () => {
          const r = await ask("tree_code", { id });
          newKey(T, r.code);
        })
      );
    S.body.replaceChildren(
      ...[
        T.hidden && h("p", { cls: "alert flat" }, "This tree is hidden. Visitors are told there’s no tree here."),
        h("p", { cls: "lead" }, T.greeting || "No greeting."),
        h("div", { cls: "acts" }, h("a", { cls: "mini", href: link(), target: "_blank", rel: "noopener" }, "Open the tree"), btn("mini", "Copy link", () => copy(link(), "Link copied")), can("editor") && hide, can("owner") && key),
        h(
          "ul",
          { cls: "facts" },
          [
            [num(live.length), live.length === 1 ? "letter" : "letters"],
            [num(live.filter((g) => g.opened).length), "opened"],
            [num(T.views), "visits"],
            [num((T.config?.decor || []).length), "decorations"]
          ].map(([a, b]) => h("li", {}, h("b", {}, a), h("span", {}, b)))
        ),
        h("div", {}, h("h3", {}, "Visits, last 30 days"), bars(T.days.map((r) => ({ k: day(r.d, { weekday: "short", day: "numeric", month: "short" }), t: day(r.d), v: +r.views })), { name: "Visits", H: 120, table: "Day" })),
        h("p", { cls: "soft" }, `Planted ${when(T.created_at)}. ${nameOf(THEMES, T.theme)} mood, ${nameOf(ENVS, T.config?.env).toLowerCase()}.${T.aliases.length ? ` Older links that still work: ${T.aliases.join(", ")}.` : ""}${T.password ? " The owner has set a password." : ""}`),
        h("h3", {}, "Letters"),
        T.letters.length
          ? h("div", { cls: "rows" }, T.letters.map(row))
          : h("p", { cls: "soft" }, "Nobody has left one yet.")
      ].filter(Boolean)
    );
  }
  const row = (g) => {
    const rm = btn("mini", g.gone === "team" ? "Bring back" : "Remove", () => {
      const go = (on) => async () => {
        await ask("gift_remove", { id: g.id, on });
        S.dirty = true;
        toast(on ? "Removed. You can bring it back any time." : "It’s back under the tree");
        await load();
      };
      g.gone === "team" ? go(false)().catch(fail) : sure(rm, "Tap again", go(true));
    });
    return h(
      "div",
      { cls: "line" },
      h("span", { cls: "lart" }, byId.has(g.stamp) ? perforated(byId.get(g.stamp)) : icon("gift")),
      h("span", { cls: "lt" }, h("b", {}, g.from), h("small", {}, when(g.at)), h("small", {}, `${plural(g.words, "word")}, Christmas ${g.season}${g.replied ? ", replied" : ""}`)),
      can("owner") && btn("mini", "Read", () => letterSheet(g.id, T.letters.map((x) => x.id), () => ((S.dirty = true), load()), () => treeSheet(id, changed))),
      h("span", { cls: "rt" }, chip(g.gone === "team" ? "Removed" : g.gone ? "Owner deleted" : g.opened ? "Opened" : "Sealed", g.gone ? "red" : g.opened ? "ok" : ""), can("editor") && g.gone !== "owner" && rm)
    );
  };
  load();
}
// One letter, in full, with the next and the one before it a tap away.
export async function letterSheet(id, ids, changed, back) {
  let G,
    dirty = false;
  const S = sheet({ title: "Letter", size: "full", back, body: waiting(), onclose: () => dirty && changed?.() });
  const load = async (to) => {
    id = to;
    S.body.replaceChildren(waiting());
    try {
      const got = await ask("letter", { id });
      if (id !== to || !S.el.isConnected) return;
      G = got;
      draw();
    } catch (e) {
      S.body.replaceChildren(sorry(e, () => load(to)));
    }
  };
  const act = (d, a, said) => async () => {
    await ask(d, { id, ...a });
    dirty = true;
    toast(said);
    G = await ask("letter", { id });
    draw();
  };
  function draw() {
    S.head.querySelector("h2").textContent = `${G.from} to ${G.to}`;
    const i = ids.indexOf(id),
      step = (k, name) => {
        const b = btn("alt", name, () => load(ids[i + k]));
        b.disabled = i < 0 || !ids[i + k];
        return b;
      },
      kill = btn("mini", G.gone === "team" ? "Bring it back" : "Remove it", () =>
        G.gone === "team" ? act("gift_remove", { on: false }, "It’s back under the tree")().catch(fail) : sure(kill, "Tap again to remove", act("gift_remove", { on: true }, "Removed. You can bring it back any time."))
      ),
      block = btn("mini", G.blocked ? "Unblock this phone" : "Block this phone", () =>
        G.blocked ? act("sender_block", { on: false }, "Unblocked")().catch(fail) : sure(block, "Tap again to block", act("sender_block", { on: true }, "That phone can’t send letters any more"))
      );
    S.body.replaceChildren(
      ...[
        h("p", { cls: "soft" }, `Sent ${when(G.at)}, for Christmas ${G.season}. ${plural(G.words, "word")}. ${G.gone === "team" ? "Removed by you." : G.gone ? "Deleted by the tree’s owner." : G.opened ? G.opened_at ? `Opened ${when(G.opened_at)}.` : "Opened. The site didn’t record the time back then." : `${G.to} hasn’t opened it yet.`}`),
        h("blockquote", { cls: "whole", dir: "auto" }, G.message),
        G.reply && h("h3", {}, `${G.to} wrote back`),
        G.reply && h("blockquote", { cls: "whole", dir: "auto" }, G.reply),
        ids.length > 1 && h("div", { cls: "row", style: "margin:0" }, step(-1, "Previous"), step(1, "Next")),
        h("div", { cls: "acts" }, G.gone !== "owner" && kill, G.can_block && block, btn("mini", "Copy the words", () => copy(G.message, "Copied")), btn("mini", "Open the tree", () => treeSheet(G.tree))),
        h(
          "details",
          { cls: "asrows" },
          h("summary", {}, "If a letter worries you"),
          h("p", {}, "Someone may hurt themselves: get a person who knows them to them now, and don’t leave it to a message. ", h("a", { href: "tel:14416" }, "Tele-MANAS, 14416"), " is free, day and night. In immediate danger, call ", h("a", { href: "tel:112" }, "112"), "."),
          h("p", {}, "Blackmail or threats: take a screenshot before you remove anything. Report it at ", h("a", { href: "https://cybercrime.gov.in", target: "_blank", rel: "noopener" }, "cybercrime.gov.in"), " or call ", h("a", { href: "tel:1930" }, "1930"), ".")
        )
      ].filter(Boolean)
    );
    S.body.scrollTop = 0;
  }
  load(id);
}
function newKey(T, code) {
  sheet({
    title: `New key for ${T.name}`,
    body: [
      h("p", {}, "Send this to the tree’s owner, and only to them. It won’t be shown again, and the old key has stopped working."),
      h("div", { cls: "code" }, code),
      btn("cta wide", "Copy it", () => copy(code, "Key copied")),
      h("p", { cls: "soft" }, "When they next open their tree, it tells them a new key was made.")
    ]
  });
}
