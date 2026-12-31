import {
  A,
  api,
  now,
  store,
  open,
  past,
  isSample,
  fmt,
  plural,
  possessive,
  left,
  nextReveal,
  revealOf,
  seasonOf,
  through,
  paint,
  play,
  buzz,
  egg,
  mood,
  linkOf
} from "./app.js";
import { THEMES, defaultConfig, trim } from "./data.js";
import { $, h, btn, icon, icoBtn, toast, fail, sheet, sheetOpen, hasLayer, dismiss, onPop, PREVIEW } from "./ui.js";
import { audio } from "./audio.js";
import { image, onGrown } from "./stamps.js";
import { local } from "./local.js";
import { online } from "./api.js";
import { giftFlow, tapGift, giftList, readAll } from "./gift.js";
import * as studio from "./studio.js";
import * as keep from "./keep.js";
import { SITE, say, notice, freshen } from "./site.js";
import { inSeason, greeting, newyearOf, moreOf } from "./season.js";
import "./typing.js";

if (!AbortSignal.timeout)
  AbortSignal.timeout = (ms) => {
    const c = new AbortController();
    setTimeout(() => c.abort(), ms);
    return c.signal;
  };
const ui = $("#ui"),
  body = document.body;
const festive = () => inSeason(SITE.look, now());
const moodNow = () => {
  const m = store.get("bhai_mood", "") || (festive() ? "midnight" : SITE.look.theme);
  return THEMES.some((t) => t.id === m) ? m : "classic";
};
let homeTheme = moodNow();
const homeLook = () => {
  // The dashboard can dress the home tree, but only while it wears the mood it was dressed for.
  const { theme, newyear, ...o } = SITE.look;
  // New Year: a silver tree with a mirror ball and warm lights, unless this person picked a mood of their own.
  if (festive() && !store.get("bhai_mood", "")) return { topper: "disco", garland: "gold-beads", lightColor: "tungsten" };
  return theme === homeTheme || (!theme && homeTheme === "classic") ? o : {};
};
const homeTree = () => ({
  slug: "",
  display_name: "",
  theme: homeTheme,
  config: { ...defaultConfig(homeTheme), ...homeLook(), decor: trim(homeTheme, 30) },
  gifts: [
    ["velvet", "gold", 42, 86],
    ["marigold", "ruby", 58, 80],
    ["midnight", "ice", 28, 70],
    ["candy", "emerald", 74, 72],
    ["obsidian", "marigold", 88, 50],
    ["linen", "ivory", 14, 50],
    ["velvet", "ivory", 51, 60]
  ].map(([b, r, x, y], i) => ({
    id: "h" + i,
    box_style: b,
    ribbon_color: r,
    sticker_id: i % 3 ? null : ["absolute-cinema", null, null, "chup-kar-bhai", null, null, "delulu-dept"][i],
    pos_x: x,
    pos_y: y,
    is_opened: false
  })),
  planted_season: seasonOf(now()),
  current_season: seasonOf(now()),
  seasons: []
});

/* ---------- What sits on the glass ---------- */
const mk = {
  top: h("header", { cls: "top" }),
  clock: h("button", { type: "button", cls: "stamp-clock", onclick: keep.clock }),
  moods: h("div", { cls: "moods", role: "group", "aria-label": "Mood" }),
  dock: h("main", { cls: "dock" })
};
// Dragging turns the tree. These do the same with a tap.
mk.turn = h(
  "div",
  { cls: "turn", role: "group", "aria-label": "Turn the tree" },
  icoBtn("Turn the tree left", "left", () => turn(-1)),
  icoBtn("Turn the tree right", "right", () => turn(1))
);
const turn = (d) => {
  if (!A.stage) return;
  A.stage.tTh += d * 0.6;
  A.stage.lastTouch = A.stage.time || 0;
};
// Vineet's other sites, under the words on a phone and in the corner of a wide screen.
mk.more = btn("morebtn", "", () => moreSheet(), "sites", { hidden: true });
mk.count = h("p", { cls: "season", role: "timer", "aria-live": "off" });
ui.append(mk.top, mk.clock, mk.moods, mk.turn, mk.dock, mk.more);
function moreSheet() {
  const m = moreOf(SITE.text);
  sheet({
    title: m.title,
    body: h(
      "div",
      { cls: "sites" },
      m.sites.map((s) =>
        h(
          "a",
          { cls: "site", href: s.url, target: "_blank", rel: "noopener" },
          h("i", { "aria-hidden": "true" }, [...s.name.replace(/^my /i, "")][0].toUpperCase()),
          h("span", {}, h("b", {}, s.name), s.line && h("small", {}, s.line))
        )
      )
    )
  });
}
function drawMore() {
  const m = moreOf(SITE.text);
  mk.more.hidden = !m.on || !m.sites.length;
  mk.more.lastChild.textContent = m.title;
  body.classList.toggle("has-more", !mk.more.hidden);
}
// The New Year theme: gold on the glass, a countdown, and fireworks in the sky.
function drawSeason() {
  const on = festive(),
    root = document.documentElement;
  if ((root.dataset.season === "newyear") !== on) on ? (root.dataset.season = "newyear") : delete root.dataset.season;
  mk.count.hidden = !on;
  const s = on ? greeting(SITE.look, now()) : "";
  if (mk.count.textContent !== s) mk.count.textContent = s;
}
let nextBurst = 0;
function skyburst() {
  const S = A.stage,
    t = Date.now();
  if (!festive() || A.calm || document.hidden || !S?.running || S.mode !== "tree" || S.env.indoor || hasLayer() || body.classList.contains("placing")) return;
  if (t < nextBurst) return;
  nextBurst = t + (S.tier ? 1800 : 3500) + Math.random() * 2500;
  S.sparkle();
}
let taps = 0,
  tapT;
const brand = h(
  "button",
  {
    type: "button",
    cls: "brand",
    "aria-label": "BHAI, home",
    onclick: () => {
      clearTimeout(tapT);
      taps++;
      if (taps >= 5) {
        taps = 0;
        A.stage?.setWord(true);
        play("found");
        egg("word") || toast("भाई भाई भाई");
        setTimeout(() => A.stage?.setWord(false), 26000);
        return;
      }
      tapT = setTimeout(() => {
        if (taps === 1 && A.view === "tree") home();
        taps = 0;
      }, 420);
    }
  },
  "BHAI"
);
A.icons = () =>
  mk.top.replaceChildren(
    brand,
    Object.assign(
      icoBtn(audio.playing ? "Stop the music" : "Play music", audio.playing ? "sound" : "mute", () => {
        audio.choose(!audio.playing);
        A.icons();
      }),
      { id: "music" }
    ),
    icoBtn("Hide the words", "eye", () => {
      body.classList.add("quiet");
      A.stage?.inset({ b: 30, r: 0 });
      toast("Tap the sky to bring the words back", { ms: 2600 });
    }),
    icoBtn("Menu", "menu", keep.menu)
  );
A.icons();
function drawClock() {
  const season = A.view === "tree" && A.tree ? A.season : nextReveal(now()),
    done = open(season),
    L = left(revealOf(season) - now()),
    was = past(),
    big = was ? "’" + String(season).slice(2) : done ? "OPEN" : L.d ? L.d : L.clock,
    small = was ? "kept" : done ? "till 6 Jan" : L.d === 1 ? "day to go" : L.d ? "days to go" : "to midnight",
    key = big + small + season;
  if (mk.clock.dataset.k === key) return;
  mk.clock.dataset.k = key;
  mk.clock.setAttribute(
    "aria-label",
    done ? `Christmas ${season} is open` : `${plural(L.d, "day")} until Christmas ${season}`
  );
  mk.clock.innerHTML = postmark(season, big, small, done ? 1 : 1 - Math.min(L.d, 365) / 365);
}
// A hand-cancelled postmark. Its ring of ticks fills up as Christmas gets closer.
function postmark(season, big, small, part) {
  const at = (r, a) => [60 + r * Math.cos(a), 60 + r * Math.sin(a)].map((v) => v.toFixed(2)).join(" "),
    arc = (r, a, b, cw) => `M${at(r, a)}A${r} ${r} 0 0 ${cw} ${at(r, b)}`,
    P = Math.PI,
    n = 60;
  let on = "",
    off = "";
  for (let i = 0; i < n; i++) {
    const a = -P / 2 + (i / n) * 2 * P,
      d = `M${at(50.4, a)}L${at(54.2, a)}`;
    (i + 0.5) / n <= part ? (on += d) : (off += d);
  }
  const L = String(big).length,
    size = L > 5 ? 20 : L > 3 ? 25 : 31;
  return `<svg viewBox="0 0 120 120"><defs>
    <path id="pm-t" d="${arc(39.5, P + 0.56, -0.56, 1)}"/><path id="pm-b" d="${arc(46.6, P - 0.36, 0.36, 0)}"/>
</defs>
    <g class="waves" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">${[24, 34, 86, 96].map((y, i) => `<path d="M${i % 3 ? 0 : 10} ${y}q-7 -6 -14 0t-14 0t-14 0"/>`).join("")}</g>
    <g fill="none" stroke="currentColor"><circle cx="60" cy="60" r="57.500" stroke-width="2.600"/><circle cx="60" cy="60" r="34" stroke-width="1.300"/><path d="${on}" stroke-width="1.900" stroke-linecap="round"/><path d="${off}" stroke-width="1.300" opacity=".38"/></g>
    <g class="ring" font-size="10.200" font-weight="800"><text textLength="76" lengthAdjust="spacing"><textPath href="#pm-t" startOffset="50%" text-anchor="middle">BHAI POST</textPath></text><text><textPath href="#pm-b" startOffset="50%" text-anchor="middle" letter-spacing="1.500">25 DEC ${season}</textPath></text></g>
    <rect x="-3" y="43" width="126" height="37" rx="2.500" fill="currentColor" /><g fill="#0c1636" text-anchor="middle"><text x="60" y="${L > 3 ? 64 : 66}" font-size="${size}" font-weight="800">${big}</text><text x="60" y="76" font-size="9.500" font-weight="700" letter-spacing=".4">${small}</text></g></svg>`.replace(/(\.\d)00/g, "$1");
}
const tools = (...l) =>
  h(
    "div",
    { cls: "tools" },
    l.filter(Boolean).map(([t, i, f]) => btn("", t, f, i))
  );
function fit() {
  requestAnimationFrame(() => {
    const wide = innerWidth >= 900;
    A.dockR = wide ? -Math.min(520, innerWidth * 0.3) : 0;
    A.dockH = wide
      ? 20
      : body.classList.contains("quiet")
        ? 30
        : Math.min(mk.dock.offsetHeight + 4, innerHeight * 0.46);
    if (!sheetOpen() && !body.classList.contains("placing"))
      A.stage?.inset({ t: 46, b: A.dockH, r: body.classList.contains("quiet") ? 0 : A.dockR });
  });
}
// On a wide screen a panel takes the right side, so the tree steps into the space that's left.
document.addEventListener("panel", () => {
  if (innerWidth < 900 || A.stage?.mode !== "tree" || body.classList.contains("placing") || body.classList.contains("quiet")) return;
  A.stage.inset({ r: sheetOpen() ? -56 : A.dockR });
});
A.dock = () => {
  drawClock();
  drawSeason();
  drawMore();
  $(".banner")?.remove();
  $(".notice")?.remove();
  const t = A.tree;
  mk.moods.hidden = !(A.view === "home" || isSample()) || past();
  const note = !past() && notice(now());
  if (note) {
    const el = h(
      "div",
      { cls: "notice " + note.tone, role: "note" },
      h("span", {}, note.text, note.link && h("a", { href: note.link, target: /^https/.test(note.link) ? "_blank" : null, rel: "noopener" }, note.label)),
      icoBtn("Hide this", "close", () => {
        note.close();
        el.remove();
      })
    );
    ui.append(el);
  }
  if (!mk.moods.hidden) {
    const cur = A.view === "home" ? homeTheme : t.theme;
    mk.moods.replaceChildren(
      ...shownMoods(cur).map((m) =>
        h(
          "button",
          {
            type: "button",
            "aria-label": m.name,
            "aria-pressed": String(m.id === cur),
            onclick: () => setMood(m.id)
          },
          h("span", { style: "background:" + m.dot })
        )
      ),
      h("button", { type: "button", cls: "moremoods", "aria-label": "More moods", onclick: () => allMoods(cur) }, icon("plus"))
    );
  }
  if (A.view === "home") {
    const mine = store.myTree();
    mk.dock.replaceChildren(
      mk.count,
      h("h1", {}, say("title", "A tree that remembers")),
      h(
        "p",
        { cls: "say" },
        say(
          "say",
          "Friends leave sealed letters under it. They open at midnight on Christmas, and every year’s letters are kept."
        )
      ),
      h(
        "div",
        { cls: "row" },
        mine ? btn("cta", "Go to my tree", () => go(mine)) : btn("cta", "Plant my tree", keep.plant),
        btn("alt", "See a sample", () => go("sample"))
      ),
      h(
        "div",
        { cls: "links" },
        btn("link", mine ? "Letters I’ve sent" : "I already have a tree", mine ? keep.sent : () => keep.login()),
        h("span", { cls: "by", style: "align-self:center" }, say("credit", "Made with love by Vineet Suthar"))
      )
    );
    return fit();
  }
  const live = open(A.season),
    n = t.gifts.length,
    sealed = t.gifts.filter((g) => !g.is_opened).length,
    was = past();
  let meta = was
    ? [h("span", {}, h("b", {}, plural(n, "letter")), " from that year")]
    : [
        h("span", {}, h("b", {}, n ? plural(n, "gift") : "No gifts yet")),
        n > 0 && h("span", {}, live ? (sealed ? `${sealed} still sealed` : "all opened") : "sealed until 25 December")
      ];
  if (was)
    ui.append(
      h(
        "div",
        { cls: "banner" },
        h("span", {}, `Christmas ${A.season}`),
        btn("link", `Back to ${t.current_season}`, () => season(null))
      )
    );
  const rings = Math.max(1, t.current_season - t.planted_season + 1),
    ringBtn = ["Rings", "rings", () => keep.rings()],
    main = was
      ? [btn("cta", "Read the letters", () => readAll(A.season)), btn("alt", "See the boxes", giftList)]
      : A.owner
        ? [
            live && sealed
              ? btn(
                  "cta",
                  sealed === 1 ? "Open the gift" : "Open my gifts",
                  () => {
                    const g = t.gifts.find((x) => !x.is_opened);
                    tapGift(g.id);
                  },
                  "gift"
                )
              : btn("cta", "Share my tree", keep.share, "share"),
            btn("alt", "Decorate", () => studio.studio("look"), "brush")
          ]
        : [
            btn("cta", "Leave a gift", giftFlow, "gift"),
            btn("alt", store.myTree() ? "Go to my tree" : "Plant my own", () =>
              store.myTree() ? go(store.myTree()) : keep.plant()
            )
          ];
  mk.dock.replaceChildren(
    was ? "" : mk.count,
    h("h1", { cls: "name" }, isSample() ? "A sample tree" : `${possessive(t.display_name)} tree`),
    t.greeting && h("p", { cls: "say two" }, t.greeting),
    h("div", { cls: "meta" }, meta, rings > 1 && h("span", {}, plural(rings, "ring"))),
    h("div", { cls: "row" }, main),
    was
      ? ""
      : tools(
          ["Gifts", "gift", giftList],
          ringBtn,
          A.owner ? ["Leave one", "pen", giftFlow] : ["Share", "share", keep.share],
          ["Photo", "photo", keep.photo],
          A.owner && !isSample()
            ? ["My key", "key", () => keep.keySheet()]
            : !A.owner && ["It’s mine", "key", () => keep.login(t.slug)]
        )
  );
  fit();
};
// Three moods within reach, and the rest a tap away.
const shownMoods = (cur) => {
  const L = THEMES.slice(0, 3);
  if (!L.some((m) => m.id === cur)) L[2] = THEMES.find((m) => m.id === cur) || L[2];
  return L;
};
function allMoods(cur) {
  sheet({
    title: "Moods",
    size: "half",
    body: [
      h("p", { cls: "soft" }, "Each one changes the sky, the light and how the tree is dressed."),
      h(
        "div",
        { cls: "moodgrid" },
        THEMES.map((m) =>
          h(
            "button",
            {
              type: "button",
              "aria-pressed": String(m.id === cur),
              onclick: (e) => {
                e.currentTarget.parentNode.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === e.currentTarget)));
                setMood(m.id);
              }
            },
            h("i", { style: "background:" + m.dot }),
            m.name
          )
        )
      )
    ]
  });
}
function setMood(id) {
  play("pick");
  if (A.view === "home") return homeMood(id);
  A.tree.theme = id;
  Object.assign(A.tree.config, defaultConfig(id));
  through(paint).then(A.dock);
}
function homeMood(id) {
  homeTheme = id;
  store.set("bhai_mood", id);
  if (A.view !== "home") return;
  through(() => {
    A.tree = homeTree();
    A.season = A.tree.current_season;
    paint();
    A.dock();
  });
}

/* ---------- Getting around ---------- */
const url = (p) => {
  try {
    if (!PREVIEW && location.pathname !== p) history.pushState({}, "", p);
  } catch {}
};
async function home(noUrl) {
  seen("home");
  studio.flush();
  studio.resetStudio();
  if (!noUrl) url("/");
  A.view = "home";
  A.owner = false;
  A.key = "";
  document.title = "BHAI — Free Online Christmas Tree for Secret Letters";
  await through(() => {
    A.tree = homeTree();
    A.season = A.tree.current_season;
    paint();
    A.dock();
  }, !A.booted);
}
async function show(t, owner) {
  studio.flush();
  studio.resetStudio();
  A.view = "tree";
  A.tree = t;
  A.season = t.season;
  A.owner = owner;
  A.pastView = false;
  url("/t/" + t.slug);
  document.title = `${isSample() ? "Sample" : possessive(t.display_name)} tree`;
  await through(() => {
    paint();
    A.dock();
  }, !A.booted);
  if (!owner) seen("tree", t.slug);
  if (owner) word(t);
  newYear();
}
// Count a visit once per opening of the site, not on every tap around it.
const counted = new Set();
function seen(kind, slug = "") {
  if (counted.has(kind + slug)) return;
  counted.add(kind + slug);
  fresh.then(() => setTimeout(() => api.track(kind, slug), 1200));
}
// Tell an owner about anything the site's team did to their tree.
function word(t) {
  if (t.hidden) toast("This tree has been taken off the site. You can still read your letters.", { bad: true, ms: 9000 });
  const n = t.notice;
  if (n?.kind !== "new_key" || store.get("bhai_told_" + t.slug) === n.at) return;
  store.set("bhai_told_" + t.slug, n.at);
  setTimeout(
    () =>
      sheet({
        title: "This tree has a new key",
        body: [
          h("p", {}, `The people who run BHAI made a new key for this tree on ${fmt(n.at)}. The old one stopped working.`),
          h("p", { cls: "soft" }, "If you didn’t ask for that, set a password of your own from “My key”, and tell them."),
          btn("cta wide", "Open My key", () => keep.keySheet())
        ]
      }),
    1500
  );
}
async function go(slug, noUrl) {
  if (slug === "sample") {
    A.key = "sample";
    return show(await api.login("sample", "sample"), true);
  }
  if (/^demo$/.test(slug) && !store.keyFor("demo")) {
    const d = await api.tree("demo").catch(() => null);
    if (!d) return go("sample");
    return show(d, false);
  }
  const key = store.keyFor(slug);
  let t = null,
    owner = false;
  try {
    if (key) {
      try {
        t = await api.login(slug, key);
        owner = true;
        A.key = key;
        if (t.slug !== slug) store.moveKey(slug, t.slug);
      } catch (e) {
        if (e.code === "bad_key") {
          store.dropKey(slug);
          toast("The key saved on this phone no longer fits this tree.", { bad: true });
        } else if (e.code === "old_db") return oldSite(slug);
        else if (e.code !== "no_tree") {
          toast("Couldn’t unlock your tree just now. Your key is still saved.", {
            bad: true,
            action: ["Retry", () => go(slug)]
          });
        }
      }
    }
    if (!t) t = await api.tree(slug);
  } catch (e) {
    if (e.code === "old_db") return oldSite();
    if (!A.booted) await home(true);
    return toast(e.message, { bad: true, action: ["Try again", () => go(slug)] });
  }
  if (!t) {
    await home();
    return sheet({
      title: "No tree here",
      body: [
        h(
          "p",
          {},
          `Nobody has planted a tree at ${linkOf(slug).replace(/^https?:\/\//, "")}. Check the link with your friend, or plant one there yourself.`
        ),
        btn("cta wide", "Plant my tree", keep.plant)
      ]
    });
  }
  if (!owner) A.key = "";
  await show(t, owner);
  if (t.stale) refresh(true);
}
const oldSite = async () => {
  await home(true);
  toast("The site is being upgraded. Try again in a few minutes.", { bad: true, ms: 8000 });
};
async function season(data) {
  studio.flush();
  studio.resetStudio();
  if (!data) data = A.owner ? await api.login(A.tree.slug, A.key) : await api.tree(A.tree.slug);
  A.tree = data;
  A.season = data.season;
  A.pastView = past();
  play("whoosh");
  await through(() => {
    paint();
    A.dock();
  });
}
A.go = { plant: keep.plant, login: keep.login, tree: go, show, season, home, homeMood };
const route = () => {
  const m =
      location.pathname.match(/^\/t\/([a-z0-9][a-z0-9-]{2,31})\/?$/i) ||
      location.hash.match(/^#\/?([a-z0-9][a-z0-9-]{2,31})$/i),
    q = new URLSearchParams(location.search).get("tree");
  return (m?.[1] || (q && /^[a-z0-9][a-z0-9-]{2,31}$/i.test(q) ? q : "")).toLowerCase();
};
onPop(() => {
  const s = route();
  if (s && s !== A.tree?.slug) go(s, true);
  else if (!s && A.view !== "home") home(true);
});
function newYear() {
  const t = A.tree;
  if (!A.owner || isSample()) return;
  const k = "bhai_seen_" + t.slug,
    seen = +store.get(k, 0);
  store.set(k, t.current_season);
  if (!seen || seen >= t.current_season) return;
  const last = t.seasons.filter((s) => s.season < t.current_season).at(-1);
  if (!last) return;
  setTimeout(
    () =>
      sheet({
        title: `Welcome to ${t.current_season}`,
        body: [
          h(
            "p",
            {},
            `Christmas ${last.season} and its ${plural(last.gifts, "letter")} are safe in your rings. Your tree is ready for a new year, on the same link.`
          ),
          t.greeting.includes(String(last.season)) &&
            h("p", { cls: "soft" }, `Your greeting still says ${last.season}: “${t.greeting}”`),
          t.greeting.includes(String(last.season))
            ? btn("cta wide", "Update my greeting", () => studio.studio("words"))
            : btn("cta wide", "Share my tree", keep.share),
          btn("alt wide", `Look back at ${last.season}`, () => keep.rings(last.season))
        ]
      }),
    1600
  );
}

/* ---------- Touching the scene ---------- */
let starTaps = 0,
  starT,
  trainTaps = 0,
  trainT,
  strums = [],
  spins = 0,
  spinT,
  lastRing = 0,
  party;
const ring = (it) => {
  const k = (it.height - 14) / 76;
  play("ring", k, it.itemId);
};
function charm(it) {
  const id = it.itemId,
    s = A.stage;
  s.decor.poke(it, 1.6);
  ring(it);
  buzz(8);
  const p = it.mid;
  if (id === "kulhad") {
    for (let i = 0; i < 7; i++) setTimeout(() => s.fx.steam({ x: p.x, y: p.y + 0.12, z: p.z }, 2, 0.22), i * 160);
    play("steam");
    egg("chai");
  } else if (id === "nazar") {
    s.fx.burst(p, "stars", 30, 0.5, 0.7);
    egg("nazar");
  } else if (id === "lantern") s.fx.burst(p, "fireflies", 26, 0.6);
  else if (id === "globe" || id === "icicle") s.fx.burst(p, "snow", 26, 0.4, 0.6);
  else if (id === "jhumka" || id === "starburst") s.fx.burst(p, "stars", 14, 0.4, 0.6);
  else if (id === "auto") play("auto");
}
const on = {
  sfx: (k) => play(k),
  wipe(w) {
    A.wipedAt = performance.now();
    if (Math.random() < 0.12) play("squeak");
    if (w > (A.fogged === "breath" ? 1.1 : 0.5)) unfog();
  },
  drip() {
    if (Math.random() < 0.6) play("drip");
  },
  lost() {
    toast("The picture stopped. Reloading brings it back.", {
      bad: true,
      action: ["Reload", () => location.reload()],
      ms: 9e5
    });
  },
  strum(it) {
    ring(it);
    const t = performance.now();
    strums = strums.filter((x) => t - x < 2600);
    strums.push(t);
    if (strums.length >= 12) {
      strums = [];
      concert();
    }
  },
  hold(hit) {
    if (hit.type === "sky" || hit.type === "moon") {
      buzz(20);
      keep.breathe();
    }
  },
  grab: (hit) => studio.grab(hit),
  drag: studio.drag,
  drop: studio.drop,
  fling(v) {
    spins++;
    clearTimeout(spinT);
    spinT = setTimeout(() => (spins = 0), 5200);
    A.stage.shake(0.7, Math.sign(v));
    if (spins === 1) audio.ready("baraat");
    if (spins >= 3) {
      spins = 0;
      baraat();
    } else egg("shake");
  },
  tap(hit, x, y) {
    audio.wake();
    if (body.classList.contains("quiet") && ["sky", "moon", "ground"].includes(hit.type)) {
      body.classList.remove("quiet");
      return fit();
    }
    if (hit.type === "ground" && A.onground) return A.onground(hit.p);
    if (hit.type === "hero") return A.onhero ? A.onhero() : A.stage.decor.jostle(0.3);
    if (body.classList.contains("placing")) return;
    if (A.owner && !past() && hit.type === "decor") {
      charm(hit.item);
      if (!sheetOpen()) studio.select(hit.item.id);
      return;
    }
    if (studio.selected()) studio.unselect();
    if (hit.type === "decor") return charm(hit.item);
    if (hit.type === "gift") {
      buzz(10);
      if (A.view === "home") return (A.stage.fx.burst(hitPos(hit.id), "stars", 26, 0.5, 0.7), play("open"));
      return tapGift(hit.id);
    }
    if (hit.type === "topper") {
      play("ring", 0.55 + starTaps * 0.09, "bell");
      A.stage.fx.burst({ x: 0, y: A.stage.tree.topY, z: 0 }, "stars", 18, 0.5, 0.8);
      A.stage.flash = 0.12;
      clearTimeout(starT);
      starT = setTimeout(() => (starTaps = 0), 2000);
      if (++starTaps >= 5) {
        starTaps = 0;
        store.set("bhai_unlocked_stickers_v1", "1");
        A.stage.fx.burst({ x: 0, y: A.stage.tree.topY, z: 0 }, "confetti", 160, 1.2);
        egg("star") || toast("The star is all out of stamps");
      }
      return;
    }
    if (hit.type === "train") {
      A.stage.train.boost = Math.min(2.4, A.stage.train.boost + 0.9);
      play("whistle");
      clearTimeout(trainT);
      trainT = setTimeout(() => (trainTaps = 0), 3500);
      if (++trainTaps >= 3) {
        trainTaps = 0;
        egg("train");
      }
      return;
    }
    if (hit.type === "moon") {
      if (A.stage.flyAuto()) {
        egg("auto");
        keep.santaSays();
      }
      return;
    }
    if (hit.type === "tree") {
      A.stage.touchF = 1.3;
      U(hit.p);
      play("shed");
      A.stage.fx.burst(hit.p, A.stage.env.indoor ? "stars" : "snow", 14, 0.35, 0.7);
    }
  }
};
const hitPos = (id) => {
    const s = A.stage.gifts.slots.find((q) => q.g.id === id);
    return { x: s.mid.x, y: s.mid.y + s.rad * 0.6, z: s.mid.z };
  },
  U = (p) => A.stage.touchAt(p);
function baraat() {
  if (party) return;
  party = true;
  egg("baraat") || toast("Baraat mode");
  const was = audio.playing;
  if (was) audio.stop();
  setTimeout(() => audio.baraat(), was ? 250 : 0);
  A.stage.setParty(true);
  buzz([60, 60, 60, 60, 60]);
  setTimeout(() => {
    A.stage.setParty(false);
    party = false;
    if (was) audio.play();
  }, 11500);
}
function concert() {
  if (concert.on) return;
  concert.on = true;
  egg("concert");
  audio.jump("jingle");
  A.icons();
  A.stage.setDecor(A.tree.config.decor);
  setTimeout(() => (concert.on = false), 30000);
}
audio.onfail = (why) => {
  A.icons();
  if (why === "touch") OPENERS.forEach((n) => addEventListener(n, music, true));
  if (why === "net")
    toast("The song didn’t load. Check your internet and try again.", {
      bad: true,
      action: ["Try again", () => (audio.play(), A.icons())]
    });
};
audio.onbeat = (d, m) =>
  setTimeout(
    () => {
      const S = A.stage;
      if (!S || !S.running) return;
      S.beat();
      if (!S.decor.items.length) return;
      const L = S.decor.items,
        it = L[(m * 7 + ((Math.random() * 3) | 0)) % L.length];
      S.decor.poke(it, 0.45);
    },
    Math.max(0, d * 1000)
  );
addEventListener(
  "devicemotion",
  (() => {
    let hits = [],
      quiet = 0;
    return (e) => {
      const a = e.accelerationIncludingGravity;
      if (!a || !A.stage || document.hidden) return;
      const m = Math.hypot(a.x || 0, a.y || 0, a.z || 0),
        t = Date.now();
      if (Math.abs(m - 9.8) > 13) {
        hits = hits.filter((x) => t - x < 900);
        hits.push(t);
        if (hits.length >= 4 && t > quiet) {
          quiet = t + 2200;
          hits = [];
          A.stage.shake(1, Math.sign(a.x) || 1);
          play("shed");
          buzz(25);
          egg("shake");
        }
      }
    };
  })()
);
addEventListener("keydown", (e) => {
  if (/INPUT|TEXTAREA/.test(e.target.tagName)) return;
  const S = A.stage;
  if (e.key === "Escape") {
    if (studio.selected()) studio.unselect();
    else if (hasLayer()) dismiss();
    else (body.classList.remove("quiet"), fit());
  }
  if (!S || hasLayer()) return;
  const k = {
    ArrowLeft: () => (S.tTh -= 0.25),
    ArrowRight: () => (S.tTh += 0.25),
    ArrowUp: () => (S.tEl = Math.min(1.1, S.tEl + 0.12)),
    ArrowDown: () => (S.tEl = Math.max(-0.03, S.tEl - 0.12)),
    "+": () => (S.tZoom = Math.max(0.42, S.tZoom * 0.88)),
    "-": () => (S.tZoom = Math.min(1.5, S.tZoom * 1.14))
  }[e.key];
  if (k) {
    k();
    S.lastTouch = S.time;
  }
});

/* ---------- The fogged window ---------- */
function unfog() {
  if (!A.fogged) return;
  A.fogged = null;
  A.stage?.frost.clear();
  const ask = $(".fog-ask");
  if (ask) {
    ask.classList.add("bye");
    setTimeout(() => ask.remove(), 600);
  }
  setTimeout(() => body.classList.remove("fogged"), 700);
  audio.wake();
}
// The glass stays while you're drawing on it, and thaws once you've stopped for a while.
A.watchGlass = () => {
  A.wipedAt = 0;
  const t0 = performance.now(),
    t = setInterval(() => {
      if (!A.fogged) return clearInterval(t);
      if (document.hidden) return;
      const now = performance.now(),
        door = A.fogged === "door";
      if (A.wipedAt ? now - A.wipedAt > (door ? 5500 : 8000) : now - t0 > 15000) unfog();
    }, 400);
};
A.unfog = unfog;
function greet() {
  const seen = store.get("bhai_wiped"),
    first = !seen && !A.calm;
  if (!first || !A.stage?.post) {
    A.stage?.frost.clear();
    body.classList.remove("fogged");
    return;
  }
  store.set("bhai_wiped", "1");
  A.fogged = "door";
  body.classList.add("fogged");
  const ask = h(
    "div",
    { cls: "fog-ask" },
    h("p", {}, "It’s cold out. Wipe the glass."),
    btn("link", "Just let me in", unfog)
  );
  ui.append(ask);
  A.watchGlass();
}

/* ---------- Staying up to date ---------- */
async function refresh(soft) {
  const t = A.tree;
  if (
    document.hidden ||
    A.view !== "tree" ||
    isSample() ||
    past() ||
    body.classList.contains("placing") ||
    $("#letter-root .letter") ||
    (sheetOpen() && !soft)
  )
    return;
  try {
    const d = A.owner ? await api.login(t.slug, A.key) : await api.tree(t.slug);
    if (!d || t !== A.tree) return;
    const more = d.gifts.length - t.gifts.length,
      ch = more || d.gifts.some((g, i) => g.is_opened !== t.gifts[i]?.is_opened);
    if (d.current_season !== t.current_season) return show(d, A.owner);
    if (!ch) return;
    t.gifts = d.gifts;
    t.seasons = d.seasons;
    A.stage?.setGifts(t.gifts);
    A.dock();
    if (more > 0 && !soft) {
      toast(more === 1 ? "Someone just left you a gift" : `${more} new gifts just arrived`);
      play("sent");
      A.stage && (A.stage.train.boost = 1.2);
    }
  } catch {}
}
setInterval(() => refresh(), 60000);
document.addEventListener("visibilitychange", () => !document.hidden && setTimeout(refresh, 400));
let waitingFor = nextReveal(now()),
  lastSec = 0;
setInterval(() => {
  drawClock();
  drawSeason();
  skyburst();
  const L = left(revealOf(waitingFor) - now());
  if (now() >= revealOf(waitingFor)) {
    $(".final")?.remove();
    waitingFor++;
    midnight();
  } else if (L.s <= 10 && L.s > 0 && L.s !== lastSec) {
    if (!lastSec) audio.ready("midnight");
    lastSec = L.s;
    $(".final")?.remove();
    ui.append(h("div", { cls: "final", "aria-hidden": "true" }, L.s));
    play("tick");
  }
  // 1 January, 00:00 in India: the sky goes off, once for each visit that day.
  const ist = new Date(now() + 5.5 * 3600e3),
    ny = ist.getUTCMonth() === 0 && ist.getUTCDate() === 1;
  if (!ny || document.hidden || !A.stage?.running || sheetOpen() || body.classList.contains("placing")) return;
  if (now() < nextSky) return;
  nextSky = Infinity;
  toast((festive() && newyearOf(SITE.look).text) || `Happy New Year ${ist.getUTCFullYear()}`, { ms: 7000 });
  audio.dip(12);
  if (!A.calm) A.stage.midnight();
}, 1000);
let nextSky = 0;
async function midnight() {
  const S = A.stage;
  if (S?.running) S.midnight();
  audio.dip(12);
  toast("Merry Christmas. The letters are open.", { ms: 8000 });
  if (A.view === "tree") {
    await new Promise((r) => setTimeout(r, 2500));
    await refresh(true);
    A.dock();
  }
}
document.addEventListener(
  "pointerdown",
  (e) => {
    if (e.target.closest("#gl")) body.classList.add("touching");
    audio.wake();
  },
  { passive: true }
);
for (const e of ["pointerup", "pointercancel"]) addEventListener(e, () => body.classList.remove("touching"));
// Music from the moment the site opens where the browser allows it, and from the first touch where it doesn't.
const slowNet = navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType || "");
function music(e) {
  if (e?.target?.closest?.("#music")) return hushOpen();
  if (!audio.welcome) return hushOpen();
  if (slowNet) audio.jump("silent"); // the song is 3 MB, the tunes a tenth of that
  else audio.play();
  A.icons();
  hushOpen();
}
const OPENERS = ["pointerup", "keydown", "click"],
  hushOpen = () => OPENERS.forEach((n) => removeEventListener(n, music, true));
OPENERS.forEach((n) => addEventListener(n, music, true));
// Ask with a blink of silence. Installed to the home screen, or a regular here, the answer is often yes.
// Only once the page has loaded: a sound still arriving would hold that up.
const ask = () =>
  audio.welcome &&
  new Audio("/m/hush.wav").play().then(
    () => audio.welcome && music(),
    () => {}
  );
document.readyState === "complete" ? ask() : addEventListener("load", ask, { once: true });
addEventListener("click", (e) => {
  if (e.target.closest("button")) play("tap");
});
let vw = innerWidth,
  vh = innerHeight;
addEventListener("resize", () => {
  const typing = /INPUT|TEXTAREA/.test(document.activeElement?.tagName),
    dw = innerWidth !== vw;
  if (typing && !dw) return;
  if (!dw && Math.abs(innerHeight - vh) < 90 && matchMedia("(pointer:coarse)").matches) return;
  vw = innerWidth;
  vh = innerHeight;
  A.stage?.resize();
  fit();
});

onGrown(() => A.stage?.sheet.refresh());
const fresh = freshen(() => {
  const m = moodNow();
  A.stage?.sheet.refresh();
  if (A.view === "home" && !hasLayer()) {
    if (m !== homeTheme) homeTheme = m;
    A.tree = homeTree();
    if (A.booted) paint();
  }
  if (A.tree && !past()) A.dock();
});

/* ---------- Begin ---------- */
(async () => {
  const slug = route(),
    data = slug ? null : home(true);
  api.time().catch(() => {});
  let tier = store.get("bhai_tier", null);
  // The words paint first. The 3D is the heavy part, so it's fetched once they're up.
  await new Promise((r) => {
    const go = () => ("requestIdleCallback" in window ? requestIdleCallback(r, { timeout: 200 }) : setTimeout(r, 0));
    requestAnimationFrame(() => requestAnimationFrame(go));
    setTimeout(r, 400);
  });
  const load = import("./gl/stage.js")
    .then((m) => {
      const g = m.guessTier();
      if (g < 0) throw new Error("no webgl2");
      const q = new URLSearchParams(location.search).get("q");
      A.stage = new m.Stage($("#gl"), { stamps: image, tier: q ? +q : tier !== null ? +tier : g, calm: A.calm, plain: !q && tier === null && m.modest(), on });
    })
    .catch((e) => {
      console.warn("3D unavailable:", e?.message);
      A.flat = true;
    });
  const tree = slug ? go(slug, true) : data;
  // Everything but the 3D is ready long before the 3D is, so it's yours to use straight away.
  await tree;
  body.classList.remove("booting");
  body.classList.add("arriving");
  const intro = $("#about");
  if (intro) {
    intro.hidden = true; // the app's own words take over; these stay for the menu
    if (slug) intro.remove();
  }
  mk.turn.hidden = true;
  fit();
  await load;
  if (A.tree) paint();
  A.booted = true;
  const S = A.stage,
    pane = $("#pane");
  if (S) {
    S.frost.fill();
    await S.warm();
    S.start();
    await document.fonts.load('60px "Kalam"', "भाई").catch(() => {});
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    await new Promise((r) => setTimeout(r, 120));
  } else {
    pane.style.background = "radial-gradient(120% 80% at 50% 40%, #33508f, #0c1636)";
    pane.style.zIndex = 0;
    toast(
      "This browser can’t draw the 3D tree, but everything else works. Chrome or Safari from the last few years will show it.",
      { ms: 9000 }
    );
  }
  body.classList.remove("arriving");
  mk.turn.hidden = !S;
  if (S) {
    // The drawn window and the real one are both fogged here, so one melts into the other.
    pane.classList.add("gone");
    setTimeout(() => pane.remove(), 1500);
    if (!store.get("bhai_wiped") && !A.calm) S.frost.fill("भाई");
    greet();
  }
  fit();
  window.__bhai = { A, local };
  if (
    "serviceWorker" in navigator &&
    location.protocol === "https:" &&
    !document.querySelector('meta[name="bhai-api"]')
  )
    navigator.serviceWorker.register("/sw.js").catch(() => {});
})();
