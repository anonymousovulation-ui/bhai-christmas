// Wrapping a gift, writing the letter, and opening one.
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
  play,
  buzz,
  paint,
  left,
  revealOf
} from "./app.js";
import { BOXES, RIBBONS, BURSTS, PAPERS, words, MAX_CHARS } from "./data.js";
import { maxWords, perPhone, paused, ready } from "./site.js";
import {
  $,
  h,
  btn,
  icon,
  item,
  sheetOpen,
  icoBtn,
  sheet,
  dismiss,
  pushLayer,
  swapLayer,
  toast,
  fail,
  busy,
  pickRow,
  chips,
  lab,
  toggle,
  shareFile
} from "./ui.js";
import { STAMPS, available, byId, perf, perforated, image, ADULT, grown, setGrown } from "./stamps.js";
import { audio } from "./audio.js";

const DRAFT = "bhai_draft_v2",
  fresh = () => ({
    box: "velvet",
    ribbon: "gold",
    stamp: "absolute-cinema",
    burst: "snow",
    paper: "inland",
    msg: "",
    name: store.get("bhai_name", ""),
    anon: false,
    year: 0
  });
const inset = (b, r) => A.stage?.inset({ b: b || A.dockH || 0, r: r || (b ? 0 : A.dockR || 0) });
let D = null;
const keep = () => store.put(DRAFT, { slug: A.tree.slug, ...D });
const hold = (first) => A.stage?.holdGift({ box: D.box, ribbon: D.ribbon, sticker: D.stamp }, first);
export const boxImg = (id) => `/p/box-${id}.webp`;

export function giftFlow() {
  if (A.tree.slug === "") return;
  if (!isSample() && paused("gifts")) return toast(paused("gifts"), { bad: true, ms: 5200 });
  if (!isSample() && !store.left(A.tree.slug, A.tree.current_season, perPhone()))
    return toast(`You’ve left ${plural(perPhone(), "gift")} under ${possessive(A.tree.display_name)} tree. That’s the most one phone can leave each Christmas.`, {
      bad: true,
      ms: 5200
    });
  const old = store.json(DRAFT, null);
  D = old?.slug === A.tree.slug ? { ...fresh(), ...old } : fresh();
  hold(true);
  wrapStep();
}
const leave = (swapped) => {
  if (!swapped && A.stage) {
    A.stage.faceStamp = false;
    A.stage.dropHero();
  }
};
const steps = (n) =>
  h(
    "div",
    { cls: "tabs", role: "tablist" },
    ["Wrap", "Stamp", "Letter"].map((t, i) =>
      h(
        "button",
        {
          type: "button",
          role: "tab",
          "aria-selected": String(i === n),
          onclick: () => [wrapStep, stampStep, letterStep][i]()
        },
        t
      )
    )
  );
function wrapStep() {
  if (A.stage) {
    A.stage.faceStamp = false;
    A.stage.start();
  }
  const up = () => {
    hold(false);
    play("pick");
    keep();
  };
  sheet({
    title: "Wrap it",
    size: "half",
    tabs: steps(0),
    onsize: inset,
    onclose: leave,
    body: [
      h(
        "div",
        {},
        lab("Paper"),
        pickRow(
          BOXES,
          D.box,
          (v) => {
            D.box = v;
            up();
          },
          { img: (b) => boxImg(b.id) }
        )
      ),
      h(
        "div",
        {},
        lab("Ribbon"),
        pickRow(
          RIBBONS,
          D.ribbon,
          (v) => {
            D.ribbon = v;
            up();
          },
          { cls: "dot", dot: (r) => r.dot }
        )
      ),
      h(
        "div",
        {},
        lab("What flies out when it opens"),
        chips(
          BURSTS,
          D.burst,
          (v) => {
            D.burst = v;
            keep();
            const p = A.stage?.heroAt;
            if (p) A.stage.fx.burst({ x: p.x, y: 0.75, z: p.z }, v, 60, 0.7, 0.5);
            play("sent");
          },
          true
        )
      ),
      btn("cta wide", "Choose a stamp", stampStep)
    ]
  });
}
function stampStep() {
  if (A.stage) {
    A.stage.faceStamp = true;
    A.stage.tHeroSpin = 0.12;
    A.stage.start();
  }
  sheet({
    title: "Stick a stamp on it",
    size: "half",
    tabs: steps(1),
    onsize: inset,
    onclose: leave,
    body: [
      stampGrid(
        (id) => {
          D.stamp = id;
          hold(false);
          play("thud");
          buzz(12);
          keep();
        },
        D.stamp,
        true
      ),
      h("div", { style: "position:sticky;bottom:-8px" }, btn("cta wide", "Write the letter", letterStep))
    ]
  });
}
export function stampGrid(on, value, none) {
  let list = available();
  const some = [...new Set(list.filter((s) => s.meme && !s.adult).map((s) => s.category))],
    cats = ["All", "New", "Badges", ...some, ...(STAMPS.some((s) => s.adult) ? [ADULT] : [])],
    wrap = h("div", {}),
    grid = h("div", { cls: "stamps", style: "margin-top:12px" });
  let cat = "All",
    v = value;
  const draw = () => {
    if (cat === ADULT && !grown())
      return grid.replaceChildren(
        h(
          "div",
          { cls: "ask-age" },
          h("p", {}, "These have crude jokes and gaali. Are you 18 or older?"),
          btn("alt", "Yes, show them", () => {
            setGrown(true);
            list = available();
            draw();
          })
        )
      );
    grid.replaceChildren(
      ...[
        none &&
          h(
            "button",
            {
              type: "button",
              cls: "stamp",
              "aria-pressed": String(!v),
              onclick: () => {
                v = null;
                on(null);
                draw();
              }
            },
            h("span", { cls: "perf none" }, h("span", {}, "None")),
            "Plain"
          ),
        ...list
          .filter((s) =>
            cat === "All"
              ? !s.adult
              : cat === "New"
                ? s.fresh && !s.adult
                : cat === "Badges"
                  ? !s.meme
                  : s.meme && s.category === cat
          )
          .map((s) =>
            h(
              "button",
              {
                type: "button",
                cls: "stamp",
                "aria-pressed": String(v === s.id),
                onclick: () => {
                  v = s.id;
                  on(s.id);
                  if (value !== undefined)
                    grid
                      .querySelectorAll(".stamp")
                      .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.id === s.id)));
                },
                "data-id": s.id
              },
              perforated(s),
              s.name.length > 22 ? s.name.slice(0, 21) + "…" : s.name
            )
          )
      ].filter(Boolean)
    );
  };
  draw();
  wrap.append(
    chips(
      cats.map((c) => ({ id: c, name: c })),
      cat,
      (c) => {
        cat = c;
        draw();
      },
      true
    ),
    grid
  );
  return wrap;
}
function letterStep() {
  A.stage?.stop();
  const who = A.tree.display_name,
    cur = A.tree.current_season,
    live = open(cur),
    line = h("div", { cls: "wordline" }, h("span"), h("div", { cls: "bar" }, h("i"))),
    pad = h("div", { cls: "write " + D.paper });
  const ta = h("textarea", {
    "aria-label": "Your letter",
    maxlength: String(MAX_CHARS),
    placeholder: `Dear ${who},`,
    spellcheck: "true"
  });
  ta.value = D.msg;
  const MAX_WORDS = maxWords();
  const count = () => {
    const n = words(ta.value);
    line.children[0].textContent = `${n.toLocaleString("en-IN")} of ${MAX_WORDS.toLocaleString("en-IN")} words`;
    line.querySelector("i").style.width = Math.min(100, (n / MAX_WORDS) * 100) + "%";
    line.classList.toggle("over", n > MAX_WORDS);
    // Let the paper grow, without the page jumping back to the top on the way.
    const box = ta.closest(".compose"),
      at = box?.scrollTop;
    ta.style.height = "auto";
    ta.style.height = Math.max(ta.scrollHeight, 224) + "px";
    if (box) box.scrollTop = at;
    return n;
  };
  let t;
  ta.addEventListener("input", () => {
    D.msg = ta.value;
    count();
    clearTimeout(t);
    t = setTimeout(keep, 300);
  });
  pad.append(ta);
  pad.addEventListener("click", (e) => {
    if (e.target !== pad) return;
    ta.focus();
    ta.setSelectionRange(ta.value.length, ta.value.length);
  });
  const name = h("input", {
    cls: "in",
    id: "g-name",
    maxlength: "40",
    autocomplete: "name",
    placeholder: "Your name"
  });
  name.value = D.name;
  name.addEventListener("input", () => {
    D.name = name.value;
    keep();
  });
  const nameBox = h("label", { cls: "field", hidden: D.anon }, h("span", {}, "From"), name);
  const years = [
      { id: 0, name: live ? "Open right away" : `Christmas ${cur}` },
      ...[1, 2, 3, 5, 10].map((k) => ({ id: cur + k, name: `Christmas ${cur + k}` }))
    ],
    trap = h("input", {
      tabindex: "-1",
      autocomplete: "off",
      "aria-hidden": "true",
      style: "position:absolute;left:-9999px"
    });
  const more = h(
    "details",
    {},
    h("summary", { style: "padding:8px 0;font-weight:600;cursor:pointer" }, "Paper, and when it opens"),
    h(
      "div",
      { style: "display:grid;gap:12px;padding:4px 0 8px" },
      chips(
        PAPERS,
        D.paper,
        (v) => {
          D.paper = v;
          pad.className = "write " + v;
          play("paper");
          keep();
        },
        true
      ),
      h(
        "div",
        {},
        lab("Seal it until", "you can post one to the future"),
        chips(
          years,
          D.year,
          (v) => {
            D.year = v;
            keep();
          },
          true
        )
      )
    )
  );
  const go = btn("cta wide", "Fold and seal", () => {
    const n = count();
    if (!n) {
      ta.focus();
      return toast("Write something in the letter first.", { bad: true });
    }
    if (n > MAX_WORDS) return toast(`That's ${n - MAX_WORDS} words over. Trim it to ${MAX_WORDS.toLocaleString("en-IN")}.`, { bad: true });
    D.trap = trap.value;
    if (D.name) store.set("bhai_name", D.name.trim());
    keep();
    seal();
  });
  sheet({
    title: `To ${who}`,
    size: "full",
    onsize: inset,
    onclose: (sw) => {
      A.stage?.start();
      leave(sw);
    },
    back: () => stampStep(),
    raw: h(
      "div",
      { cls: "compose" },
      pad,
      line,
      h(
        "div",
        { cls: "foot" },
        trap,
        ideas(ta, () => {
          D.msg = ta.value;
          count();
          keep();
        }),
        nameBox,
        toggle("Send without a name", "They’ll only see “Anonymous”, even after opening.", D.anon, (v) => {
          D.anon = v;
          nameBox.hidden = v;
          keep();
        }),
        more,
        go
      )
    )
  });
  count();
  document.fonts.ready.then(count);
}
/* ---------- Something to start from ---------- */
const IDEAS = [
  "The moment I knew we’d be friends for a long time was ",
  "You showed up for me this year when ",
  "My favourite photo of us is the one where ",
  "If we could repeat one day from this year, I’d pick ",
  "One thing you do without noticing that makes my day better: ",
  "I was wrong about ",
  "Three things I hope you do next year: ",
  "Something you told me once that I still think about: ",
  "I never said thank you properly for ",
  "Yaad hai woh raat jab hum ",
  "Ek baat jo maine tujhe kabhi seedhe nahi boli: ",
  "Agle saal ka plan: ",
  "Sorry us din ke liye. ",
  "Is saal tune jo kiya, uspe mujhe proud hai. "
];
function ideas(ta, done) {
  let i = Math.floor(Math.random() * IDEAS.length);
  const t = h("p", { "aria-live": "polite" }),
    show = () => (t.textContent = IDEAS[i].trim() + (/[.]\s*$/.test(IDEAS[i]) ? "" : "…")),
    box = h(
      "div",
      { cls: "idea", hidden: true },
      t,
      h(
        "div",
        { cls: "row", style: "margin:10px 0 0" },
        btn("mini", "Another", () => ((i = (i + 1) % IDEAS.length), play("paper"), show())),
        btn("mini red", "Start with this", () => {
          const v = ta.value.replace(/\s+$/, "");
          ta.value = (v ? v + "\n\n" : "") + IDEAS[i];
          box.hidden = true;
          b.hidden = false;
          done();
          ta.focus();
          ta.setSelectionRange(ta.value.length, ta.value.length);
        })
      )
    ),
    b = btn("link", "Need an idea?", () => ((box.hidden = false), (b.hidden = true), show()));
  return h("div", {}, b, box);
}
/* Read aloud by a voice that lives on this phone. A voice that would send the letter somewhere else is never used. */
const voices = () => (window.speechSynthesis?.getVoices() || []).filter((v) => v.localService);
window.speechSynthesis?.getVoices();
function listen(g) {
  if (!voices().length) return null;
  const S = speechSynthesis,
    hindi = /[\u0900-\u097f]/.test(g.message),
    pick = (re) => voices().find((v) => re.test(v.lang)),
    v = (hindi ? pick(/^hi/i) : pick(/^en.IN/i) || pick(/^en/i)) || voices()[0];
  const b = btn("link", "Listen to it", () => {
    if (S.speaking) return S.cancel();
    const u = new SpeechSynthesisUtterance(g.message);
    u.voice = v;
    u.lang = v.lang;
    u.rate = 0.94;
    const off = () => (b.lastChild.textContent = "Listen to it");
    u.onend = u.onerror = off;
    audio.dip?.(Math.min(90, 3 + g.message.length / 13));
    b.lastChild.textContent = "Stop reading";
    S.cancel();
    S.speak(u);
  });
  return b;
}
const heartBtn = (g) => {
  const on = () => store.hearts(A.tree.slug).includes(g.id),
    say = () => (on() ? "In your favourites" : "Add to favourites"),
    b = btn("link", say(), () => {
      store.heart(A.tree.slug, g.id);
      b.lastChild.textContent = say();
      b.setAttribute("aria-pressed", String(on()));
      play("pick");
      buzz(10);
    });
  b.setAttribute("aria-pressed", String(on()));
  return b;
};
const WAX = `<svg viewBox="0 0 100 100"><path d="M50 3c9 0 11 6 19 8s15 0 20 8 1 13 4 21 6 12 3 20-9 8-13 15-2 14-10 18-13 0-21 3-13 5-21 1-7-10-14-14-14-2-17-11 2-12 0-20-6-13-2-21 11-7 17-13S20 7 29 6s13-3 21-3z" fill="#a81f1d"/><circle cx="50" cy="50" r="31" fill="#bd2a26"/><circle cx="50" cy="50" r="31" fill="none" stroke="#7d1412" stroke-width="2.5"/><path d="M50 26l5.5 10h-3.300l7 9h-3.700l8 11H53v9h-6v-9H36.500l8-11h-3.700l7-9h-3.300z" fill="#7d1412"/><path d="M25 32a31 31 0 0 1 30-13" stroke="#e8736a" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></svg>`;
export const wax = () => h("div", { cls: "wax", html: WAX });
async function seal() {
  const o = h("div", { cls: "seal", "aria-hidden": "true" }, h("div", { cls: "env" }, wax()));
  document.body.append(o);
  play("paper");
  setTimeout(
    () => {
      play("thud");
      buzz([30]);
    },
    A.calm ? 60 : 1000
  );
  await new Promise((r) => setTimeout(r, A.calm ? 500 : 1650));
  A.stage?.start();
  await placeStep();
  o.classList.add("away");
  play("whoosh");
  setTimeout(() => o.remove(), 520);
}
async function placeStep() {
  await dismiss();
  const S = A.stage;
  hold(true);
  if (!S) return post(50, 80);
  S.setMode("place");
  S.inset({ b: 150, r: 0 });
  S.hero.group.visible = false;
  document.body.classList.add("placing");
  let done = false;
  const end = () => {
    document.body.classList.remove("placing");
    bar.remove();
    A.onground = null;
    A.dock();
  };
  const cancel = () => {
    if (done) return;
    end();
    S.setMode("tree");
    toast("Your letter is saved here. Tap “Leave a gift” to finish it.");
  };
  const go = async (x, y, p) => {
    if (done) return;
    done = true;
    const mine = cancelLayer;
    cancelLayer = null;
    end();
    if (mine) await dismiss();
    post(x, y, p);
  };
  let cancelLayer = cancel;
  pushLayer(() => cancelLayer?.());
  const bar = h(
    "div",
    { cls: "placebar" },
    h("p", {}, "Tap where it should go"),
    h(
      "div",
      { cls: "row" },
      btn("alt", "Cancel", () => dismiss()),
      btn("cta", "Anywhere is fine", () => {
        const s = spot();
        go(s.x, s.y, s.p);
      })
    )
  );
  $("#ui").append(bar);
  A.onground = (p) => {
    const r = Math.hypot(p.x, p.z),
      a = Math.atan2(p.x, p.z),
      rr = Math.max(1.5, Math.min(2.9, r));
    go(Math.max(4, Math.min(96, 50 + (a / Math.PI) * 42)), Math.max(12, Math.min(97, 16 + ((rr - 1.5) / 1.4) * 78)), {
      x: Math.sin(a) * rr,
      y: 0,
      z: Math.cos(a) * rr
    });
  };
}
function spot() {
  let best = null;
  const S = A.stage,
    L = S.gifts.slots;
  for (let i = 0; i < 40; i++) {
    const a = S.th + (Math.random() - 0.5) * 2.4,
      r = 1.9 + Math.random() * 0.95,
      x = Math.sin(a) * r,
      z = Math.cos(a) * r,
      d = Math.min(9, ...L.map((s) => Math.hypot(s.x - x, s.z - z))) - Math.abs(a - S.th) * 0.12;
    if (!best || d > best.d) best = { d, a, r, p: { x, y: 0, z } };
  }
  let a = Math.atan2(best.p.x, best.p.z);
  return { x: 50 + (a / Math.PI) * 42, y: 16 + ((best.r - 1.5) / 1.4) * 78, p: best.p };
}
async function post(x, y, p) {
  const S = A.stage,
    body = { ...D, x, y },
    sent = api.send(A.tree.slug, body);
  sent.catch(() => {});
  if (S) {
    S.hero.group.visible = true;
    S.setMode("tree");
    await S.sendHero(p);
  }
  let g;
  try {
    g = await sent;
  } catch (e) {
    toast(e.message + " Your letter is safe on this phone.", {
      bad: true,
      ms: 7000,
      action: ["Try again", () => post(x, y, p)]
    });
    return;
  }
  store.set(DRAFT, null);
  if (g.receipt) store.addReceipt(g.receipt);
  if (!isSample()) store.countGift(A.tree.slug, A.tree.current_season);
  if (g.season === A.tree.current_season && !past()) {
    A.tree.gifts.push(g);
    S?.setGifts(A.tree.gifts);
  }
  const r = A.tree.seasons.find((q) => q.season === g.season);
  r ? r.gifts++ : A.tree.seasons.push({ season: g.season, gifts: 1, opened: 0, is_revealed: open(g.season) });
  play("sent");
  buzz([15, 40, 15]);
  A.dock();
  const n = A.tree.display_name,
    late = open(g.season);
  setTimeout(
    () =>
      sheet({
        title: "It’s under the tree",
        body: [
          h(
            "p",
            {},
            late
              ? `${n} can open it right away.`
              : `It stays sealed for ${n} until midnight on 25 December ${g.season}.`
          ),
          h(
            "p",
            { cls: "soft" },
            `A copy is in “Letters I’ve sent” on this phone. You’ll see there when ${n} opens it, and if they write back.`
          ),
          btn("cta wide", A.owner || store.myTree() ? "Back to the tree" : "Plant a tree of my own", async () => {
            await dismiss();
            if (!A.owner && !store.myTree()) A.go.plant();
          }),
          btn("alt wide", "Leave another one", async () => {
            await dismiss();
            giftFlow();
          })
        ]
      }),
    700
  );
}

/* ---------- Opening ---------- */
const giftOf = (id) => A.tree.gifts.find((g) => g.id === id);
const whoFrom = (g) => (g.is_anonymous ? "Anonymous" : g.sender_name);
export function tapGift(id) {
  const g = giftOf(id);
  if (!g) return;
  const s = g.season || A.season;
  if (A.owner && open(s)) return g.is_opened ? readLetter(g) : holdToOpen(g);
  const when = revealOf(s);
  sheet({
    title: whoFrom(g) === "Anonymous" ? "Someone left this" : `From ${whoFrom(g)}`,
    body: [
      h(
        "div",
        { style: "display:flex;gap:18px;align-items:center" },
        h("div", { style: "width:92px;flex:none" }, g.sticker_id ? perf(g.sticker_id) : wax()),
        h(
          "div",
          {},
          open(s)
            ? h(
                "p",
                {},
                g.is_opened
                  ? `${A.tree.display_name} has opened this one.`
                  : `Waiting for ${A.tree.display_name} to open it.`
              )
            : h(
                "p",
                {},
                `Sealed until midnight, 25 December ${s}. That’s ${plural(Math.max(1, left(when - now()).d), "day")} away.`
              ),
          h("p", { cls: "soft", style: "margin-top:4px" }, "Left on " + fmt(g.created_at))
        )
      ),
      !A.owner && h("p", { cls: "soft" }, "Is this your tree? Unlock it to open your letters."),
      !A.owner && btn("alt wide", "This is my tree", () => A.go.login())
    ]
  });
}
function holdToOpen(g) {
  const S = A.stage;
  if (!S) {
    pushLayer(() => {});
    return doOpen(g);
  }
  S.holdGift({ box: g.box_style, ribbon: g.ribbon_color, sticker: g.sticker_id, id: g.id });
  S.inset({ b: 170, r: 0 });
  document.body.classList.add("placing");
  const bar = h(
    "div",
    { cls: "placebar" },
    h("p", {}, whoFrom(g) === "Anonymous" ? "From someone who didn’t say" : `From ${whoFrom(g)}`),
    h(
      "div",
      { cls: "row" },
      btn("alt", "Not yet", () => dismiss()),
      btn("cta", "Untie the ribbon", () => run())
    )
  );
  $("#ui").append(bar);
  play("pick");
  let gone = false;
  const clean = () => {
    bar.remove();
    A.onhero = null;
  };
  pushLayer(() => {
    if (gone) return endHold();
    clean();
    endHold();
  });
  const run = () => {
    if (gone) return;
    gone = true;
    clean();
    doOpen(g);
  };
  A.onhero = run;
}
const endHold = () => {
  document.body.classList.remove("placing");
  if (A.stage?.hero.group.visible) A.stage.dropHero();
  A.dock();
};
async function doOpen(g) {
  const S = A.stage,
    T = A.tree,
    got = api.open(T.slug, A.key, g.id);
  got.catch(() => {});
  if (S) {
    S.inset({ b: 60 });
    await S.unwrap(g.burst || "snow");
  }
  buzz([25, 50, 25]);
  try {
    const o = await got;
    Object.assign(g, o, { preview: o.message.slice(0, 90) });
    const r = T.seasons.find((q) => q.season === g.season);
    if (r) r.opened++;
    readLetter(g, true);
  } catch (e) {
    fail(e);
    dismiss();
    endHold();
  }
}
const postmark = (iso) =>
  h("div", {
    cls: "pm",
    html: `<svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="38" cy="40" r="30"/><circle cx="38" cy="40" r="19"/><path d="M70 24c8-6 12 6 20 0s12 6 22 0M70 35c8-6 12 6 20 0s12 6 22 0M70 46c8-6 12 6 20 0s12 6 22 0M70 57c8-6 12 6 20 0s12 6 22 0"/><path id="pmc" d="M38 61.500a21.500 21.500 0 1 1 .1 0" stroke="none"/><text font-size="8" fill="currentColor" stroke="none" font-weight="700" textLength="131" lengthAdjust="spacing"><textPath href="#pmc" startOffset="1%">BHAI POST OFFICE ★ INDIA ★</textPath></text><text x="38" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor" stroke="none">${fmt(iso, { day: "numeric", month: "short" }).toUpperCase()}</text><text x="38" y="50" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor" stroke="none">${fmt(iso, { year: "numeric" })}</text></svg>`
  });
const leaf = (g) =>
  h(
    "article",
    { cls: `leaf write ${g.paper || "inland"}` },
    h("div", { cls: "edge" }),
    h(
      "div",
      { cls: "lhead" },
      h(
        "div",
        {},
        h("h2", {}, whoFrom(g) === "Anonymous" ? "No name on this one" : g.sender_name),
        h("p", {}, "Written " + fmt(g.created_at))
      ),
      h(
        "div",
        { cls: "sp" },
        g.sticker_id && byId.has(g.sticker_id) ? perf(g.sticker_id) : null,
        postmark(g.created_at)
      )
    ),
    h("div", { cls: "page", dir: "auto" }, g.message)
  );
export async function readLetter(g, fresh) {
  if (!g.message) {
    try {
      const o = await api.open(A.tree.slug, A.key, g.id);
      Object.assign(g, o);
    } catch (e) {
      return fail(e);
    }
  }
  const S = A.stage;
  play("paper");
  const L = h("div", {
    cls: "letter",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": `Letter from ${whoFrom(g)}`,
    tabindex: "-1"
  });
  const rest = A.tree.gifts.filter((x) => open(x.season || A.season)),
    i = rest.indexOf(g),
    nxt = rest.slice(i + 1).find((x) => !x.is_opened) || rest.find((x) => !x.is_opened && x !== g),
    rep = h("div", { cls: "reply" });
  const drawReply = (edit) => {
    if (g.reply && !edit)
      return rep.replaceChildren(
        h("b", {}, "You wrote back"),
        h("p", {}, g.reply),
        btn("link", "Change it", () => drawReply(true))
      );
    const t = h("textarea", {
      cls: "in",
      maxlength: "500",
      placeholder: "A line or two is enough",
      "aria-label": "Write back"
    });
    t.value = g.reply || "";
    const b = btn("mini red", "Send it back", () =>
      busy(b, async () => {
        try {
          const r = await api.reply(A.tree.slug, A.key, g.id, t.value);
          g.reply = r.reply;
          play("sent");
          toast(g.reply ? "Sent. They’ll see it on the phone they wrote from." : "Reply removed");
          drawReply(!g.reply);
        } catch (e) {
          fail(e);
        }
      })
    );
    rep.replaceChildren(h("b", {}, "Write back"), t, b);
  };
  drawReply(!g.reply);
  L.append(
    h(
      "div",
      { cls: "shut" },
      icoBtn("Put the letter away", "close", () => dismiss())
    ),
    h(
      "div",
      { cls: "fold" },
      leaf(g),
      h("div", { cls: `flap a write ${g.paper || "inland"}` }),
      h("div", { cls: `flap b write ${g.paper || "inland"}` })
    ),
    h(
      "div",
      { cls: "after" },
      A.owner && rep,
      h(
        "div",
        { cls: "row", style: "margin:0" },
        btn("alt", "Keep as a picture", () => letterPicture(g), "save"),
        nxt &&
          btn("cta", "Open the next one", async () => {
            await dismiss();
            holdToOpen(nxt);
          }),
        !nxt &&
          rest.length > 1 &&
          btn("cta", "The year, counted", async () => {
            await dismiss();
            import("./cards.js").then((m) => m.recap(g.season || A.season));
          })
      ),
      h(
        "div",
        { cls: "quietly" },
        A.owner && heartBtn(g),
        listen(g),
        A.owner &&
          !isSample() &&
          ready &&
          btn("link", "Report this letter", async () => {
            await dismiss();
            report(g);
          })
      )
    )
  );
  const shut = () => {
    window.speechSynthesis?.cancel();
    L.classList.remove("on");
    setTimeout(() => L.remove(), 420);
    S?.start();
    S?.setGifts(A.tree.gifts);
    endHold();
  };
  fresh ? swapLayer(shut) : pushLayer(shut);
  $("#letter-root").append(L);
  requestAnimationFrame(() => L.classList.add("on"));
  L.focus({ preventScroll: true });
  setTimeout(() => L.isConnected && S?.stop(), A.calm ? 100 : 1700);
}
function report(g) {
  const t = h("textarea", { cls: "in", maxlength: "300", placeholder: "What’s wrong with it?", "aria-label": "What’s wrong" }),
    go = btn("cta wide", "Report it", () =>
      busy(go, async () => {
        try {
          await api.report(A.tree.slug, A.key, g.id, t.value);
          await dismiss();
          toast("Reported. Someone will look at it.");
        } catch (e) {
          fail(e);
        }
      })
    );
  sheet({
    title: "Report this letter",
    body: [
      h("p", {}, "The people who run BHAI will look at this letter. They can remove it, and block the phone it came from."),
      t,
      go
    ]
  });
}
const TONE = {
  inland: ["#cfe2f0", "#1a2a6b", "#a7c3dc"],
  ruled: ["#fbfbf7", "#1b2b7a", "#bcd0ea"],
  night: ["#16214d", "#ffe7bd", "#ffffff1f"],
  marigold: ["#ffd991", "#6b1f14", "#d8973a80"]
};
async function letterPicture(g) {
  await document.fonts.load('40px "Kalam"', g.message);
  await document.fonts.load('60px "Rozha One"');
  const W = 1080,
    M = 84,
    c = document.createElement("canvas"),
    x = c.getContext("2d"),
    [bg, fg, rule] = TONE[g.paper] || TONE.inland,
    LH = 60,
    font = "400 38px Kalam, sans-serif",
    lines = [];
  x.font = font;
  for (const para of g.message.split("\n")) {
    let l = "";
    for (const w of para.split(" ")) {
      const t = l ? l + " " + w : w;
      if (x.measureText(t).width > W - M * 2 && l) {
        lines.push(l);
        l = w;
      } else l = t;
    }
    lines.push(l);
  }
  const cut = lines.slice(0, 230),
    H = Math.max(1350, 330 + cut.length * LH + 150);
  c.width = W;
  c.height = H;
  x.fillStyle = bg;
  x.fillRect(0, 0, W, H);
  x.save();
  x.beginPath();
  x.rect(0, 0, W, 22);
  x.rect(0, H - 22, W, 22);
  x.clip();
  ["#d3302a", "#edf4fa", "#2a4c9b", "#edf4fa"].forEach((k, i) => {
    x.fillStyle = k;
    for (let p = -60; p < W + 60; p += 120) {
      for (const y of [0, H - 22]) {
        x.beginPath();
        x.moveTo(p + i * 30, y + 22);
        x.lineTo(p + i * 30 + 12, y);
        x.lineTo(p + i * 30 + 42, y);
        x.lineTo(p + i * 30 + 30, y + 22);
        x.fill();
      }
    }
  });
  x.restore();
  x.fillStyle = fg;
  x.font = '400 66px "Rozha One", serif';
  x.fillText(whoFrom(g) === "Anonymous" ? "No name on this one" : g.sender_name, M, 142, W - 360);
  x.font = "500 30px Anek, sans-serif";
  x.globalAlpha = 0.8;
  x.fillText(`To ${A.tree.display_name}, Christmas ${g.season || A.season}`, M, 194);
  x.globalAlpha = 1;
  const im = g.sticker_id && (await image(g.sticker_id));
  if (im?.img && A.stage) {
    const { drawStamp } = A.stage.tools;
    const t = document.createElement("canvas");
    t.width = t.height = 200;
    drawStamp(t.getContext("2d"), 0, 0, 200, im.img, im.meme);
    x.drawImage(t, W - M - 180, 48, 190, 190);
  }
  x.font = font;
  cut.forEach((l, i) => {
    const y = 320 + i * LH;
    x.strokeStyle = rule;
    x.lineWidth = 2;
    x.beginPath();
    x.moveTo(M, y + 14);
    x.lineTo(W - M, y + 14);
    x.stroke();
    x.fillText(l, M, y);
  });
  x.font = "600 28px Anek, sans-serif";
  x.globalAlpha = 0.7;
  x.fillText("BHAI, a tree that remembers", M, H - 58);
  shareFile(c, `letter-${(g.sender_name || "friend").replace(/[^\w-]+/g, "-").toLowerCase()}.jpg`);
}
export async function giftList() {
  const s = A.season,
    seen = open(s),
    S = sheet({ title: past() ? `Christmas ${s}` : "Under the tree", size: "full", body: [] }),
    box = Object.fromEntries(RIBBONS.map((r) => [r.id, r.dot]));
  let find = "",
    show = "all";
  const listed = h("div", { cls: "list" });
  const fits = (g) =>
    (!find || whoFrom(g).toLowerCase().includes(find)) &&
    (show === "all" || (show === "sealed" ? !g.is_opened : show === "opened" ? g.is_opened : store.hearts(A.tree.slug).includes(g.id)));
  const refill = () => {
    const L = A.tree.gifts.filter(fits);
    listed.replaceChildren(...(L.length ? h("div", {}, L.map(row)).childNodes : [h("p", { cls: "soft", style: "padding:14px 0" }, show === "loved" && !find ? "No favourites yet. Open a letter and add it from there." : "No letter matches that.")]));
  };
  // A handful of gifts needs no sorting. A pile does.
  const finder = () => {
    const i = h("input", { cls: "in", type: "search", placeholder: "Find a name", "aria-label": "Find a name", autocapitalize: "none" });
    i.value = find;
    i.addEventListener("input", () => ((find = i.value.trim().toLowerCase()), refill()));
    return h(
      "div",
      { cls: "sift" },
      i,
      A.owner &&
        seen &&
        chips([["all", "All"], ["sealed", "Sealed"], ["opened", "Opened"], ["loved", "Favourites"]].map(([id, name]) => ({ id, name })), show, (v) => ((show = v), refill()), true)
    );
  };
  const draw = () => {
    const L = A.tree.gifts,
      un = L.filter((g) => !g.is_opened).length;
    S.body.replaceChildren(
      h(
        "p",
        { cls: "soft" },
        !L.length
          ? ""
          : A.owner
            ? seen
              ? un
                ? `${plural(un, "letter")} still sealed.`
                : "Every letter is open. They stay here for good."
              : `They open together at midnight, 25 December ${s}.`
            : `Gifts left for ${A.tree.display_name}.`
      ),
      A.owner && seen && L.length > 1
        ? h(
            "div",
            { cls: "row", style: "margin-top:14px" },
            btn("alt", "Read them all", () => readAll()),
            btn("alt", "The year, counted", () => import("./cards.js").then((m) => m.recap(s)), "star")
          )
        : "",
      L.length >= 6 ? finder() : "",
      L.length
        ? (refill(), listed)
        : h(
            "div",
            { cls: "list" },
            h(
              "div",
              { cls: "item" },
              h(
                "span",
                {},
                "Nothing here yet.",
                h(
                  "small",
                  {},
                  A.owner ? "Share your link and the first box will turn up." : "Be the first to leave something."
                )
              )
            )
      ),
      A.owner ? item("Bin", "Letters you moved out. Kept for 30 days.", "trash", binList) : ""
    );
  };
  const row = (g) => [
    h(
      "div",
      { cls: "gift" },
      h(
        "div",
        {
          cls: "box",
          style: `background-image:url(${boxImg(g.box_style)});--rb:${box[g.ribbon_color] || "#e2a83c"}`
        },
        g.sticker_id && byId.has(g.sticker_id) && perf(g.sticker_id)
      ),
      h(
        "div",
        { cls: "t" },
        h("b", {}, whoFrom(g)),
        h(
          "small",
          {},
          g.preview
            ? g.preview
            : g.is_opened
              ? "Opened"
              : seen && g.words
                ? `Sealed, ${plural(g.words, "word")}`
                : "Sealed, " + fmt(g.created_at, { day: "numeric", month: "short" })
        )
      ),
      A.owner &&
        Object.assign(
          icoBtn(`More for the letter from ${whoFrom(g)}`, "dots", (e) => {
            const b = e.currentTarget,
              m = b.closest(".gift").nextElementSibling,
              on = m.hidden;
            S.body.querySelectorAll(".gift-more").forEach((x) => (x.hidden = true));
            S.body.querySelectorAll(".gift [aria-expanded]").forEach((x) => x.setAttribute("aria-expanded", "false"));
            m.hidden = !on;
            b.setAttribute("aria-expanded", String(on));
          }),
          { ariaExpanded: "false" }
        ),
      h(
        "button",
        {
          type: "button",
          cls: "mini" + (A.owner && seen && !g.is_opened ? " red" : ""),
          onclick: async () => {
            await dismiss();
            tapGift(g.id);
          }
        },
        A.owner && seen ? (g.is_opened ? "Read" : "Open") : "Look"
      )
    ),
    A.owner &&
      h(
        "div",
        { cls: "gift-more", hidden: true },
        h("button", { type: "button", cls: "binit", onclick: () => toBin(g) }, icon("trash"), "Delete")
      )
  ];
  S.redraw = draw;
  draw();
}
/* ---------- The Bin ---------- */
const letterName = (g) => `Letter from ${whoFrom(g)} · ${g.season || A.season}`;
function toBin(g) {
  const go = btn("alt wide danger", "Move to Bin", () =>
    busy(go, async () => {
      try {
        await api.remove(A.tree.slug, A.key, g.id);
      } catch (e) {
        return fail(e);
      }
      A.tree.gifts = A.tree.gifts.filter((x) => x.id !== g.id);
      changed();
      giftList();
      toast("Moved to Bin", { ms: 10000, action: ["Undo", () => putBack(g)] });
    })
  );
  sheet({
    title: "Move to Bin?",
    body: [
      h("p", {}, `Move “${letterName(g)}” to Bin? You can restore it for 30 days.`),
      btn("cta wide", "Keep letter", giftList),
      go
    ]
  });
}
const changed = () => {
  A.stage?.setGifts(A.tree.gifts);
  A.dock();
};
async function putBack(g) {
  try {
    await api.restore(A.tree.slug, A.key, g.id);
  } catch (e) {
    return fail(e);
  }
  if ((g.season || A.season) === A.season && !A.tree.gifts.some((x) => x.id === g.id)) {
    A.tree.gifts.push(g);
    A.tree.gifts.sort((a, b) => Date.parse(a.created_at) - Date.parse(b.created_at));
    changed();
  }
  if (sheetOpen()?.redraw) sheetOpen().redraw();
  toast("Restored. It’s back under the tree.");
}
export async function binList() {
  const S = sheet({ title: "Bin", size: "full", back: giftList, body: h("p", { cls: "soft" }, "Looking…") });
  let L = [];
  const days = (g) => Math.max(1, Math.ceil((Date.parse(g.gone_at) - now()) / 864e5));
  const draw = () =>
    S.body.replaceChildren(
      h("p", { cls: "soft" }, L.length ? "Letters stay here for 30 days, then they’re gone for good." : "The Bin is empty."),
      ...L.map((g) =>
        h(
          "div",
          { cls: "binned" },
          h("b", {}, letterName(g)),
          h("small", {}, g.preview || "Not opened", h("br"), `Gone for good in ${plural(days(g), "day")}`),
          h(
            "div",
            { cls: "row" },
            btn("mini", "Restore", async (e) => {
              await busy(e.currentTarget, () => putBack(g));
              load();
            }),
            btn("mini danger", "Delete forever", () => forever(g))
          )
        )
      )
    );
  const load = async () => {
    try {
      L = (await api.bin(A.tree.slug, A.key)).gifts;
      draw();
    } catch (e) {
      S.body.replaceChildren(h("p", {}, e?.code === "old_db" ? "The Bin isn’t switched on yet. Nothing you delete is lost." : e?.message || "Couldn’t open the Bin."));
    }
  };
  load();
}
function forever(g) {
  const name = g.is_anonymous ? "" : g.sender_name,
    say = name ? `Type ${name} or DELETE to go on.` : "Type DELETE to go on.",
    box = h("input", { cls: "in", type: "text", autocomplete: "off", "aria-label": say }),
    go = btn("alt wide danger", "Delete forever", () =>
      busy(go, async () => {
        try {
          await api.forever(A.tree.slug, A.key, g.id, box.value);
        } catch (e) {
          return fail(e);
        }
        binList();
        toast("Deleted for good.");
      })
    );
  const fits = () => {
    const v = box.value.trim().toLowerCase();
    go.disabled = !(v === "delete" || (name && v === name.trim().toLowerCase()));
  };
  box.addEventListener("input", fits);
  fits();
  sheet({
    title: "Delete forever?",
    back: binList,
    body: [h("p", {}, `“${letterName(g)}” can’t be restored after this.`), h("p", { cls: "soft" }, say), box, btn("cta wide", "Keep letter", binList), go]
  });
}
export async function readAll(season = A.season) {
  const S = sheet({
    title: `Letters, ${season}`,
    size: "full",
    body: h("p", { cls: "soft" }, "Unfolding…"),
    onclose: () => A.stage?.start()
  });
  A.stage?.stop();
  try {
    const r = await api.letters(A.tree.slug, A.key, season, true);
    r.letters.forEach((o) => {
      const g = giftOf(o.id);
      if (g) Object.assign(g, o, { preview: o.message.slice(0, 90) });
    });
    const q = A.tree.seasons.find((x) => x.season === season);
    if (q) q.opened = q.gifts;
    S.body.replaceChildren(
      ...(r.letters.length
        ? r.letters.map((g) => h("div", { style: "box-shadow:0 6px 24px #0a123030" }, leaf(g)))
        : [h("p", {}, "No letters from this year.")])
    );
    S.body.style.background = "var(--paper-lo)";
    if (!past() || season === A.season) A.stage?.setGifts(A.tree.gifts);
    A.dock();
  } catch (e) {
    S.body.replaceChildren(h("p", {}, e.message));
  }
}
