// Dressing the tree: every change shows on it straight away and saves itself.
import { A, api, through, paint, play, buzz, mood } from "./app.js";
import { store } from "./store.js";
import * as D from "./data.js";
import { $, h, btn, icon, icoBtn, sheet, dismiss, toast, fail, pickRow, chips, lab } from "./ui.js";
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
      ["lights", "Lights"],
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
    body: { look, lights, hang, stamps, words }[tab]()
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
    lightPattern: r(D.PATTERNS.filter((p) => p.id !== "off")),
    snowMode: r(D.WEATHER),
    strips: Array.from({ length: Math.floor(Math.random() * 3) }, () => {
      const q = D.READY[Math.floor(Math.random() * D.READY.length)];
      return D.cleanStrip({ ...q, id: D.newId("l"), colors: q.colors.map(() => D.LED_COLORS[Math.floor(Math.random() * D.LED_COLORS.length)]), pat: r(D.MOVES) });
    })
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
/* Looks you want to come back to. Everything but what's hanging on the branches. */
function savedLooks() {
  const box = h("div");
  let sel = "";
  const draw = () => {
    const L = store.looks();
    box.replaceChildren(
      lab("Saved looks", L.length ? "" : `kept on this ${innerWidth < 900 ? "phone" : "device"}`),
      h(
        "div",
        { cls: "strip" },
        L.map((l) =>
          h(
            "button",
            {
              type: "button",
              cls: "chip",
              "aria-pressed": String(l.id === sel),
              onclick: () => {
                sel = l.id;
                A.tree.theme = l.theme;
                Object.assign(c(), structuredClone(l.look));
                play("pick");
                rebuild();
                touch();
                draw();
              }
            },
            l.name
          )
        ),
        h(
          "button",
          {
            type: "button",
            cls: "chip",
            onclick: () => {
              const { decor, mood, ...look } = structuredClone(c()),
                m = D.THEMES.find((t) => t.id === A.tree.theme)?.name || "Look",
                n = L.filter((l) => l.name.startsWith(m)).length;
              if (L.length >= 8) return toast("Eight looks is the most. Forget one first.", { bad: true });
              sel = D.newId("k");
              store.put("bhai_looks", [...L, { id: sel, name: n ? `${m} ${n + 1}` : m, theme: A.tree.theme, look }]);
              play("found");
              toast("Look saved");
              draw();
            }
          },
          "+ Save this one"
        )
      ),
      sel
        ? btn("link", "Forget this look", () => {
            store.put("bhai_looks", store.looks().filter((l) => l.id !== sel));
            sel = "";
            draw();
          })
        : ""
    );
  };
  draw();
  return box;
}
const look = () => [
  savedLooks(),
  h(
    "div",
    {},
    lab("Mood"),
    pickRow(
      D.THEMES,
      A.tree.theme,
      (v) => {
        // A mood brings its own strips, but never takes away ones you added yourself.
        const mine = c().strips.filter((s) => !/^m\d$/.test(s.id)),
          l = D.lookOf(v);
        A.tree.theme = v;
        Object.assign(c(), l, mine.length ? { strips: mine } : {});
        play("pick");
        rebuild();
        touch();
        setTimeout(() => studio(), 80);
      },
      { cls: "dot", dot: (t) => t.dot }
    )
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
    lab("Weather"),
    chips(D.WEATHER, c().snowMode, (v) => set("snowMode", v), true)
  ),
  h(
    "div",
    {},
    lab("Band round the pot"),
    pickRow(D.SASHES, c().sash || "", (v) => set("sash", v), { cls: "dot", dot: (s) => s.dot })
  ),
  h("div", { cls: "slides" }, slide("Fullness", "density", 80, 125, 5, 100), slide("Snow on the branches", "frost", 0, 100, 5, FROST[c().foliage] ?? 30))
];
// How much snow each kind of needle carries when nobody has said otherwise.
const FROST = { evergreen: 30, frosted: 85, emerald: 15, silver: 60, velvet: 25, champagne: 100, ivory: 50, blush: 20, gold: 10, ember: 10, plum: 25, onyx: 15 };
function slide(name, key, lo, hi, st, d, live) {
  const i = h("input", { type: "range", min: String(lo), max: String(hi), step: String(st), "aria-label": name });
  i.value = c()[key] ?? d;
  if (live) i.addEventListener("input", () => live(+i.value));
  i.addEventListener("change", () => set(key, +i.value));
  return h("label", { cls: "vol" }, name, i);
}

/* ---------- Lights: the tree's own string, then LED strips on top ---------- */
// Up to four colours. Tap a dot to choose it, then tap a colour for it.
function colours(list, on) {
  const box = h("div", { cls: "cols" });
  let at = 0;
  const draw = () => {
    const own = h("input", { type: "color", "aria-label": "Any colour you like" });
    own.value = list[at];
    own.addEventListener("input", () => {
      list[at] = own.value;
      box.querySelector('[aria-pressed="true"] i').style.background = own.value;
      on(true);
    });
    own.addEventListener("change", () => (on(), draw()));
    box.replaceChildren(
      h(
        "div",
        { cls: "slots" },
        list.map((k, i) =>
          h("button", { type: "button", "aria-pressed": String(i === at), "aria-label": `Colour ${i + 1}`, onclick: () => ((at = i), draw()) }, h("i", { style: "background:" + k }))
        ),
        list.length < 4 &&
          h("button", { type: "button", cls: "add", "aria-label": "Add a colour", onclick: () => (list.push(D.LED_COLORS[(list.length * 5 + 2) % D.LED_COLORS.length]), (at = list.length - 1), on(), draw()) }, icon("plus")),
        list.length > 1 && btn("mini", "Remove", () => (list.splice(at, 1), (at = Math.max(0, at - 1)), on(), draw()))
      ),
      h(
        "div",
        { cls: "inks" },
        D.LED_COLORS.map((k) =>
          h("button", { type: "button", "aria-label": k, "aria-pressed": String(list[at].toLowerCase() === k), style: "background:" + k, onclick: () => ((list[at] = k), play("pick"), on(), draw()) })
        ),
        h("label", { cls: "own", title: "Any colour" }, own)
      )
    );
  };
  draw();
  return box;
}
const lights = () => {
  const mineBox = h("div"),
    showMine = () => {
      if (c().lightColor !== "mine") return mineBox.replaceChildren();
      c().lightMine = c().lightMine?.length ? c().lightMine : ["#ffb352", "#ff2e9a"];
      mineBox.replaceChildren(
        colours(c().lightMine, (live) => {
          if (live) return;
          rebuild(true);
          touch();
        })
      );
    };
  showMine();
  return [
    h(
      "div",
      { style: "display:grid;gap:10px" },
      lab("The tree’s own lights"),
      pickRow([...D.LIGHTS, { id: "mine", name: "My colours", dot: "conic-gradient(#ff3b30,#ffe03a,#34e06a,#2f9bff,#c04bff,#ff3b30)" }], c().lightColor, (v) => (set("lightColor", v), showMine()), { cls: "dot", dot: (l) => l.dot }),
      mineBox,
      chips(D.PATTERNS, c().lightPattern, (v) => set("lightPattern", v), true),
      h("div", { cls: "slides" }, slide("Bulb size", "lightSize", 0.6, 2.2, 0.1, 1), slide("Speed", "lightSpeed", 0.25, 3, 0.05, 1))
    ),
    strips()
  ];
};
let openStrip = null;
function strips() {
  const box = h("div", { style: "display:grid;gap:12px" }),
    L = () => c().strips,
    push = (tint) => S()?.setStrips(L(), tint);
  const swatch = (s) => (s.pat === "rainbow" ? "linear-gradient(90deg,#ff3b30,#ffe03a,#34e06a,#2f9bff,#c04bff)" : s.colors.length > 1 ? `linear-gradient(90deg,${s.colors.map((k, i) => `${k} ${(i / s.colors.length) * 100}% ${((i + 1) / s.colors.length) * 100}%`).join(",")})` : s.colors[0]);
  const nameOf = (list, id) => list.find((x) => x.id === id)?.name;
  const add = (q) => {
    if (L().length >= D.MOST_STRIPS) return toast(`${D.MOST_STRIPS} strips is the most one tree can carry.`, { bad: true });
    const s = D.cleanStrip({ ...q, id: D.newId("l") });
    L().push(s);
    openStrip = s.id;
    play("found");
    buzz(12);
    push();
    touch();
    draw();
    box.querySelector(`[data-strip="${s.id}"]`)?.scrollIntoView({ block: "start", behavior: A.calm ? "auto" : "smooth" });
  };
  const range = (name, s, key, lo, hi, st, tint) => {
    const i = h("input", { type: "range", min: String(lo), max: String(hi), step: String(st), "aria-label": name });
    i.value = s[key];
    if (tint)
      i.addEventListener("input", () => {
        s[key] = +i.value;
        push(true);
      });
    i.addEventListener("change", () => {
      s[key] = +i.value;
      push(tint);
      touch();
    });
    return h("label", { cls: "vol" }, name, i);
  };
  const editor = (s) => {
    const col = h("div");
    const drawCol = () =>
      col.replaceChildren(
        s.pat === "rainbow"
          ? h("p", { cls: "soft" }, "Rainbow uses every colour.")
          : colours(s.colors, (live) => {
              push(true);
              if (!live) {
                touch();
                head();
              }
            })
      );
    const head = () => {
      const i = box.querySelector(`[data-strip="${s.id}"] .sw1`);
      if (i) i.style.background = swatch(s);
      const t = box.querySelector(`[data-strip="${s.id}"] small`);
      if (t) t.textContent = `${nameOf(D.LEDS, s.look)}, ${nameOf(D.MOVES, s.pat).toLowerCase()}`;
    };
    const wraps = range("Turns", s, "wraps", 1, 9, 1),
      count = range("How many lights", s, "n", 12, 120, 4);
    count.hidden = s.look === "tube";
    wraps.hidden = s.path === "pot";
    drawCol();
    return h(
      "div",
      { cls: "strip-ed" },
      lab("Colours"),
      col,
      lab("What they do"),
      chips(
        D.MOVES,
        s.pat,
        (v) => {
          const swap = (s.pat === "rainbow") !== (v === "rainbow");
          s.pat = v;
          play("pick");
          push(true);
          touch();
          if (swap) drawCol(); // otherwise the colour you were on stays chosen
          head();
        },
        true
      ),
      lab("Kind"),
      chips(D.LEDS, s.look, (v) => ((s.look = v), (count.hidden = v === "tube"), play("pick"), push(), touch(), head()), true),
      lab("How it’s wrapped"),
      chips(D.PATHS, s.path, (v) => ((s.path = v), (wraps.hidden = v === "pot"), play("pick"), push(), touch()), true),
      h("div", { cls: "slides" }, range("Speed", s, "speed", 0.25, 3, 0.05, true), range("Brightness", s, "bright", 0.25, 1.8, 0.05, true), wraps, count),
      h(
        "div",
        { cls: "row", style: "margin:0" },
        btn("alt", "Copy it", () => add({ ...s, colors: [...s.colors] })),
        btn("alt", "Take it off", () => {
          c().strips = L().filter((x) => x !== s);
          openStrip = null;
          play("shed");
          push();
          touch();
          draw();
        })
      )
    );
  };
  const draw = () =>
    box.replaceChildren(
      ...[
        lab("LED strips", L().length ? `${L().length} of ${D.MOST_STRIPS}` : "wrap as many as six"),
        ...L().map((s, i) =>
          h(
            "div",
            { cls: "led" + (openStrip === s.id ? " on" : ""), "data-strip": s.id },
            h(
              "button",
              {
                type: "button",
                cls: "ledhead",
                "aria-expanded": String(openStrip === s.id),
                onclick: () => {
                  openStrip = openStrip === s.id ? null : s.id;
                  draw();
                }
              },
              h("i", { cls: "sw1", style: "background:" + swatch(s) }),
              h("span", {}, `Strip ${i + 1}`, h("small", {}, `${nameOf(D.LEDS, s.look)}, ${nameOf(D.MOVES, s.pat).toLowerCase()}`)),
              icon(openStrip === s.id ? "close" : "pen")
            ),
            openStrip === s.id && editor(s)
          )
        ),
        L().length < D.MOST_STRIPS && h("p", { cls: "soft" }, "Tap one to wrap it on. You can change everything about it."),
        L().length < D.MOST_STRIPS &&
          h(
            "div",
            { cls: "strip" },
            D.READY.map((q) => h("button", { type: "button", cls: "pick dot", onclick: () => add(q) }, h("i", { style: "background:" + swatch(q) }), q.name))
          )
      ].filter(Boolean)
    );
  draw();
  return box;
}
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
  openStrip = null;
  state = "";
  unselect();
};
