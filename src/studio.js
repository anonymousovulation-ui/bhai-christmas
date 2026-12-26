// Dressing the tree: every change shows on it straight away and saves itself.
import { A, api, through, paint, play, buzz, mood } from "./app.js";
import * as D from "./data.js";
import { $, h, btn, icoBtn, sheet, dismiss, toast, fail, pickRow, chips, lab } from "./ui.js";
import { stampGrid } from "./gift.js";
import { byId } from "./stamps.js";
let tab = "look",
  timer,
  state,
  undo = [],
  last = "",
  chain = Promise.resolve();
const snap = () => JSON.stringify([A.tree.theme, A.tree.config]);
const inset = (b, r) => A.stage?.inset({ b: b || A.dockH || 0, r: r || (b ? 0 : A.dockR || 0) });
const say = (t) => {
  state = t;
  const e = $("#save-state");
  if (e) e.textContent = t;
};
export function touch() {
  const s = snap();
  if (s !== last && last) {
    undo.push(last);
    if (undo.length > 40) undo.shift();
  }
  last = s;
  save();
}
export function save() {
  const t = A.tree,
    k = A.key;
  if (!A.owner || t.slug === "sample") return say("Just for you, not saved");
  say("Saving");
  clearTimeout(timer);
  const run = () => {
    pending = null;
    clearTimeout(timer);
    const copy = structuredClone({
      slug: t.slug,
      display_name: t.display_name,
      greeting: t.greeting,
      theme: t.theme,
      config: t.config
    });
    chain = chain
      .then(() => api.save(copy, k))
      .then(
        () => say("Saved"),
        (e) => {
          say("Not saved yet");
          fail(e);
        }
      );
  };
  pending = run;
  timer = setTimeout(run, 700);
}
let pending = null;
export const flush = () => pending?.();
addEventListener("pagehide", flush);
document.addEventListener("visibilitychange", () => document.hidden && flush());
const c = () => A.tree.config,
  S = () => A.stage;
const rebuild = (soft) => {
  const t = A.tree;
  if (soft) paint();
  else through(paint);
};
const thumb = (p) => (it) => `/p/${p}-${it.id}.webp`;
export function studio(open) {
  if (open) tab = open;
  if (!last) last = snap();
  const tabs = h(
    "div",
    { cls: "tabs", role: "tablist" },
    [
      ["look", "Look"],
      ["hang", "Hang"],
      ["stamps", "Stamps"],
      ["words", "Words"]
    ].map(([id, n]) =>
      h(
        "button",
        {
          type: "button",
          role: "tab",
          "aria-selected": String(tab === id),
          onclick: () => {
            tab = id;
            studio();
          }
        },
        n
      )
    )
  );
  sheet({
    title: "Decorate",
    size: "half",
    tabs,
    onsize: inset,
    onclose: (sw) => {
      if (!sw) A.dock();
    },
    actions: [
      h("span", { id: "save-state", cls: "soft", style: "margin-right:4px" }, state || ""),
      icoBtn("Undo", "undo", back),
      icoBtn("Surprise me", "shuffle", surprise)
    ],
    body: { look, hang, stamps, words }[tab]()
  });
}
function back() {
  const p = undo.pop();
  if (!p) return toast("Nothing to undo");
  const [t, cfg] = JSON.parse(p);
  A.tree.theme = t;
  A.tree.config = cfg;
  last = p;
  A.stage?.setDecor(cfg.decor);
  paint();
  save();
  studio();
  play("paper");
}
function surprise() {
  const r = (l) => l[Math.floor(Math.random() * l.length)].id,
    k = c();
  Object.assign(k, {
    env: r(D.ENVS),
    shape: r(D.SHAPES),
    foliage: r(D.FOLIAGE),
    topper: r(D.TOPPERS),
    garland: r(D.GARLANDS),
    lightColor: r(D.LIGHTS),
    snowMode: r(D.WEATHER)
  });
  play("found");
  rebuild();
  touch();
  studio();
}
const set = (k, v, full) => {
  c()[k] = v;
  play("pick");
  buzz(8);
  rebuild(!full);
  touch();
};
const look = () => [
  h(
    "div",
    {},
    lab("Mood"),
    chips(D.THEMES, A.tree.theme, (v) => {
      A.tree.theme = v;
      Object.assign(c(), D.lookOf(v));
      play("pick");
      rebuild();
      touch();
      setTimeout(() => studio(), 80);
    })
  ),
  h(
    "div",
    {},
    lab("Where it stands"),
    pickRow(D.ENVS, c().env, (v) => set("env", v, true), { cls: "tall", img: thumb("env") })
  ),
  h(
    "div",
    {},
    lab("Shape"),
    pickRow(D.SHAPES, c().shape, (v) => set("shape", v), { cls: "tall", img: thumb("shape") })
  ),
  h(
    "div",
    {},
    lab("Needles"),
    pickRow(D.FOLIAGE, c().foliage, (v) => set("foliage", v), { cls: "dot", dot: (f) => f.dot })
  ),
  h(
    "div",
    {},
    lab("On top"),
    pickRow(D.TOPPERS, c().topper, (v) => set("topper", v), { img: thumb("top") })
  ),
  h(
    "div",
    {},
    lab("Garland"),
    pickRow(D.GARLANDS, c().garland, (v) => set("garland", v), { img: thumb("gar") })
  ),
  h(
    "div",
    {},
    lab("Lights"),
    pickRow(D.LIGHTS, c().lightColor, (v) => set("lightColor", v), { cls: "dot", dot: (l) => l.dot }),
    chips(D.PATTERNS, c().lightPattern, (v) => set("lightPattern", v), true)
  ),
  h(
    "div",
    {},
    lab("Weather"),
    chips(D.WEATHER, c().snowMode, (v) => set("snowMode", v), true)
  ),
  (() => {
    const o = h("input", { type: "range", min: "80", max: "125", step: "5", "aria-label": "Fullness" });
    o.value = c().density;
    o.addEventListener("change", () => set("density", +o.value));
    return h("label", { cls: "vol" }, "Fullness", o);
  })()
];
const room = () =>
  c().decor.length >= 80 ? (toast("80 is all this tree can hold. Take something off first."), false) : true;
function add(kind, itemId) {
  // new things land where you're looking, then you drag them into place
  if (!room()) return;
  const s = S(),
    h0 = 62 - Math.random() * 34,
    a = Math.round(((((s ? s.th : 0) * 180) / Math.PI + (Math.random() - 0.5) * 50 + 540) % 360) - 180),
    d = {
      id: D.newId(kind === "sticker" ? "s" : "o"),
      kind,
      itemId,
      angle: a,
      height: Math.round(h0),
      scale: kind === "sticker" ? 0.95 : 1.1,
      rot: 0
    };
  c().decor.push(d);
  s?.setDecor(c().decor);
  const it = s?.decor.items.find((x) => x.id === d.id);
  if (it) {
    s.decor.poke(it, 1.2);
    s.fx.burst(it.mid, "stars", 14, 0.35, 0.6);
  }
  play("ring", 0.5, itemId);
  buzz(12);
  touch();
}
const hang = () => [
  h("p", { cls: "soft" }, "Tap one to hang it. Then drag it anywhere on the tree, or tap it to resize."),
  h(
    "div",
    { cls: "stamps" },
    D.ORNAMENTS.map((o) =>
      h(
        "button",
        { type: "button", cls: "pick", style: "width:100%", onclick: () => add("ornament", o.id) },
        h("i", { style: `width:100%;height:auto;aspect-ratio:1;background-image:url(/p/orn-${o.id}.webp)` }),
        o.name
      )
    )
  ),
  h(
    "div",
    { cls: "row" },
    btn("alt", "Dress it for me", () => {
      c().decor = [...D.trim(A.tree.theme), ...c().decor.filter((d) => d.kind === "sticker")];
      S()?.setDecor(c().decor);
      S()?.jingle(0.8);
      play("found");
      touch();
    }),
    btn("alt", "Take all off", () => {
      c().decor = c().decor.filter((d) => d.kind === "sticker");
      S()?.setDecor(c().decor);
      touch();
      toast("Ornaments off", { action: ["Undo", back] });
    })
  )
];
const stamps = () => [
  h("p", { cls: "soft" }, "Tap a stamp to hang it on the tree."),
  stampGrid((id) => add("sticker", id)),
  c().decor.some((d) => d.kind === "sticker") &&
    btn("alt wide", "Take all stamps off", () => {
      c().decor = c().decor.filter((d) => d.kind !== "sticker");
      S()?.setDecor(c().decor);
      touch();
    })
];
const words = () => {
  const n = h("input", { cls: "in", maxlength: "40", id: "w-name" }),
    g = h("textarea", { cls: "in", maxlength: "220", id: "w-greet" });
  n.value = A.tree.display_name;
  g.value = A.tree.greeting;
  n.addEventListener("input", () => {
    if (n.value.trim()) {
      A.tree.display_name = n.value.trim();
      save();
    }
  });
  g.addEventListener("input", () => {
    A.tree.greeting = g.value;
    save();
  });
  return [
    h("label", { cls: "field" }, h("span", {}, "Your name"), n),
    h("label", { cls: "field" }, h("span", {}, "What visitors read", h("small", {}, "up to 220 letters")), g)
  ];
};

/* Direct handling: grab an ornament and move it. */
let sel = null,
  bar = null;
export const selected = () => sel;
export const grab = (hit) =>
  A.owner && !A.pastView && hit.type === "decor" && !$("#letter-root .letter") && ($(".sheet.half") || sel)
    ? (select(hit.item.id), true)
    : false;
export function drag(hit, x, y) {
  const s = S(),
    p = s.treeHit(s.aim(x, y - 26));
  if (!p) return;
  const d = c().decor.find((q) => q.id === hit.item.id);
  if (!d) return;
  Object.assign(d, s.toDecor(p));
  const it = s.decor.items.find((q) => q.id === d.id);
  Object.assign(it, d);
  s.decor.place(it);
  s.decor.poke(it, 0.12);
}
export function drop(hit, moved) {
  if (moved) {
    play("ring", 0.4, hit.item.itemId);
    buzz(10);
    touch();
  }
}
export function select(id) {
  sel = id;
  const s = S();
  s.selected = s.decor.selected = id;
  const d = c().decor.find((q) => q.id === id);
  if (!d) return unselect();
  if ($(".sheet.half")) return;
  bar?.remove();
  const upd = () => {
      const it = s.decor.items.find((q) => q.id === id);
      Object.assign(it, d);
      s.decor.place(it);
      s.decor.pose(it);
    },
    rng = (l, k, a, b, st) => {
      const i = h("input", { type: "range", min: a, max: b, step: st });
      i.value = d[k];
      i.addEventListener("input", () => {
        d[k] = +i.value;
        upd();
      });
      i.addEventListener("change", touch);
      return h("label", {}, l, i);
    };
  bar = h(
    "div",
    { cls: "edit" },
    h(
      "div",
      { cls: "e1" },
      h(
        "b",
        {},
        d.kind === "sticker"
          ? byId.get(d.itemId)?.name || "Stamp"
          : D.ORNAMENTS.find((o) => o.id === d.itemId)?.name || "Ornament"
      ),
      btn("mini danger", "Take off", () => {
        c().decor = c().decor.filter((q) => q.id !== id);
        unselect();
        s.setDecor(c().decor);
        touch();
        play("shed");
      }),
      btn("mini red", "Done", unselect)
    ),
    rng("Size", "scale", "0.5", "1.7", "0.05"),
    rng("Tilt", "rot", "-60", "60", "2"),
    h("p", { cls: "soft" }, "Drag it on the tree to move it.")
  );
  $("#ui").append(bar);
  s.inset({ b: 200 });
}
export function unselect() {
  sel = null;
  bar?.remove();
  bar = null;
  const s = S();
  if (s) {
    const was = s.selected;
    s.selected = s.decor.selected = null;
    const it = s.decor.items.find((q) => q.id === was);
    if (it) s.decor.pose(it);
    if (!$(".sheet.half")) s.inset({ b: A.dockH || 0, r: A.dockR || 0 });
  }
}
export const resetStudio = () => {
  undo = [];
  last = "";
  state = "";
  unselect();
};
