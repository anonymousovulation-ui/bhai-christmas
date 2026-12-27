import { h, btn, chips, toast } from "../ui.js";
import { byId, perforated, applyStamps } from "../stamps.js";
import { SHAPES, THEMES, ENVS } from "../data.js";
import { ask, part, door } from "./door.js";
import { bars, ranks, num } from "./charts.js";
import { panel, open, can, day, sorry, waiting, csv } from "./admin.js";
import { store } from "../store.js";
import { treeSheet } from "./trees.js";
const RANGE = [
    ["7", "7 days"],
    ["30", "30 days"],
    ["90", "3 months"],
    ["365", "A year"]
  ].map(([id, name]) => ({ id, name })),
  WHAT = [
    ["views", "Visits"],
    ["visitors", "Visitors"],
    ["trees", "New trees"],
    ["letters", "Letters"]
  ],
  DID = { sample: "Opened the sample", share: "Shared a tree", photo: "Took a photo", story: "Made a story card", song: "Played music", reminder: "Set a reminder" },
  DEV = { phone: "Phones", tablet: "Tablets", computer: "Computers", "": "Not known" };
let days = "30",
  what = "views";
let names;
const country = (c) => {
  try {
    names ||= new Intl.DisplayNames(["en"], { type: "region" });
    return c && c !== "XX" ? names.of(c) : "Not known";
  } catch {
    return c || "Not known";
  }
};
const nameOf = (list, id) => list.find((x) => x.id === id)?.name || id || "Not set";
export default async function (page, { alive }) {
  applyStamps(part("stamps"));
  const top = h("div", { cls: "now" }),
    body = h("div", { cls: "stack" });
  let D = null;
  let before = null;
  const load = async (quiet) => {
    // Last time's numbers straight away, then today's.
    const n = days,
      kept = !quiet && store.json("bhai_admin_seen", {})[n];
    if (kept) {
      D = kept;
      before = null;
      draw();
    } else if (!quiet) body.replaceChildren(waiting());
    try {
      const d = await ask("overview", { days: +n });
      if (!alive() || days !== n) return; // another stretch was chosen while this was on its way
      D = d;
      draw(quiet || !!kept);
      if (!quiet) {
        store.put("bhai_admin_seen", { [n]: d });
        compare();
      }
    } catch (e) {
      if (alive() && !quiet && days === n) kept ? toast(e.message, { bad: true }) : body.replaceChildren(sorry(e, () => load()));
    }
  };
  // How this compares with the same stretch of days just before it.
  async function compare() {
    const n = +days;
    if (n > 90) return;
    try {
      const d = await ask("overview", { days: n * 2 });
      if (!alive() || +days !== n) return;
      before = { since: d.since, from: d.days[0].d, rows: d.days.slice(0, n) };
      draw();
    } catch {}
  }
  const change = (k, was) => {
    if (!before || +days > 90) return "";
    if ((k === "views" || k === "visitors") && (!before.since || before.from < before.since)) return ""; // not counted back then
    const old = before.rows.reduce((a, r) => a + +r[k], 0);
    if (!old) return was ? "none in the days before" : "";
    const p = Math.round((was / old - 1) * 100);
    return p ? `${Math.abs(p)}% ${p > 0 ? "more" : "fewer"} than the ${days} days before` : `same as the ${days} days before`;
  };
  const chartRows = () => {
    const R = D.days;
    if (R.length <= 100) return R.map((r) => ({ k: day(r.d, { weekday: "short", day: "numeric", month: "short", year: "numeric" }), t: day(r.d), v: +r[what] }));
    // a year is easier to read week by week
    const out = [];
    for (let i = R.length; i > 0; i -= 7) {
      const w = R.slice(Math.max(0, i - 7), i);
      out.unshift({ k: `Week from ${day(w[0].d, { day: "numeric", month: "short", year: "numeric" })}`, t: day(w[0].d, { month: "short" }), v: w.reduce((a, r) => a + +r[what], 0) });
    }
    return out;
  };
  const chartBox = h("div");
  function chart() {
    const [, name] = WHAT.find((w) => w[0] === what),
      traffic = what === "views" || what === "visitors",
      late = traffic && (!D.since || D.days[0].d < D.since);
    chartBox.replaceChildren(
      bars(chartRows(), { name, table: "Day" }),
      btn("link", "Download these numbers", () =>
        csv(`bhai-${days}-days`, ["Day", ...WHAT.map((w) => w[1])], D.days.map((r) => [r.d, ...WHAT.map((w) => +r[w[0]])]))
      ),
      late || what === "visitors"
        ? h(
            "p",
            { cls: "soft" },
            [
              late && (D.since ? `Counting began on ${day(D.since, { day: "numeric", month: "long" })}. Before that, visits weren’t recorded.` : "Counting starts with the first visit from now."),
              what === "visitors" && "Someone who comes back on another day is counted again, because nobody is followed from day to day."
            ]
              .filter(Boolean)
              .join(" ")
          )
        : ""
    );
  }
  function draw(quiet) {
    const t = D.totals,
      sum = (k) => D.days.reduce((a, r) => a + +r[k], 0),
      td = D.days.at(-1);
    top.replaceChildren(h("i", { cls: D.live ? "on" : "" }), D.live ? `${num(D.live)} ${D.live === 1 ? "person" : "people"} on the site now` : "Nobody on the site right now");
    if (quiet && body.contains(document.activeElement) && document.activeElement !== document.body) return;
    const tiles = h("div", { cls: "tiles", role: "group", "aria-label": "Choose what the chart shows" });
    const dt = () =>
      tiles.replaceChildren(
        ...WHAT.map(([k, n]) =>
          h(
            "button",
            {
              type: "button",
              "aria-pressed": String(k === what),
              onclick: () => {
                what = k;
                dt();
                chart();
              }
            },
            h("span", {}, n),
            h("b", {}, num(sum(k))),
            h("small", {}, `${num(td[k])} today`),
            change(k, sum(k)) && h("small", { cls: "vs" }, change(k, sum(k)))
          )
        )
      );
    dt();
    chart();
    const kv = (k, v) => h("li", {}, h("b", {}, num(v)), h("span", {}, k));
    body.replaceChildren(
      ...[
        t.reports > 0 &&
          can("editor") &&
          h("button", { type: "button", cls: "alert", onclick: () => open("trees", "reported") }, h("b", {}, t.reports === 1 ? "1 letter was reported" : `${t.reports} letters were reported`), h("span", {}, "Have a look")),
        h("section", { cls: "panel" }, tiles, chartBox),
        panel(
          "Since the beginning",
          h("ul", { cls: "facts" }, kv("trees", t.trees), kv("letters", t.letters), kv("opened", t.opened), kv("written back to", t.replies), kv("sealed for a later Christmas", t.later), kv("trees with no letters yet", t.trees - t.with_letters), t.hidden > 0 && kv("trees hidden", t.hidden))
        ),
        panel("Most visited trees", ranks(D.top.map((r) => ({ k: r.name, n: r.n, on: () => treeSheet(r.id) })), "No tree has been visited in this time.")),
        panel("Where people came from", ranks(D.sources.map((r) => ({ k: r.k || "Straight to the link", n: r.n })), "Nobody yet in this time.")),
        h(
          "div",
          { cls: "two" },
          panel("Countries", ranks(D.countries.map((r) => ({ k: country(r.k), n: r.n })), "Nobody yet.")),
          panel("On what", ranks(D.devices.map((r) => ({ k: DEV[r.k] || r.k, n: r.n })), "Nobody yet."))
        ),
        panel("What people did", ranks(D.did.map((r) => ({ k: DID[r.k] || r.k, n: r.n })), "Sharing, photos and music show up here.")),
        panel("Favourite stamps", ranks(D.stamps.map((r) => ({ k: byId.get(r.k)?.name || r.k, n: r.n, art: byId.has(r.k) ? perforated(byId.get(r.k)) : null })))),
        panel("When letters are written", bars(D.hours.map((v, i) => ({ k: `${i % 12 || 12} ${i < 12 ? "am" : "pm"} to ${(i + 1) % 12 || 12} ${(i + 1) % 24 < 12 ? "am" : "pm"}`, t: i % 6 ? "" : `${i % 12 || 12} ${i < 12 ? "am" : "pm"}`, v })), { name: "Letters", H: 130, table: "Hour, India time" })),
        h("div", { cls: "two" }, panel("Moods picked", ranks(D.themes.map((r) => ({ k: nameOf(THEMES, r.k), n: r.n })))), panel("Places picked", ranks(D.places.map((r) => ({ k: nameOf(ENVS, r.k), n: r.n })))))
      ].filter(Boolean)
    );
  }
  page.replaceChildren(
    h("div", { cls: "title" }, h("h1", {}, "Today"), top),
    chips(
      RANGE,
      days,
      (v) => {
        days = v;
        load();
      },
      true
    ),
    body
  );
  await load();
  const t = setInterval(() => !document.hidden && load(true), 45000);
  return () => clearInterval(t);
}
