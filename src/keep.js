// Planting, keys, sharing, sent letters, the rings, settings.
import {
  A,
  api,
  now,
  seasonOf,
  store,
  open,
  past,
  isSample,
  linkOf,
  fmt,
  plural,
  possessive,
  left,
  nextReveal,
  revealOf,
  through,
  paint,
  play,
  buzz,
  eggCount,
  eggList,
  egg
} from "./app.js";
import { THEMES, defaultConfig } from "./data.js";
import { fill,
  $,
  h,
  btn,
  icon,
  icoBtn,
  item,
  sheet,
  dismiss,
  toast,
  fail,
  busy,
  copy,
  chips,
  lab,
  toggle,
  download,
  shareFile,
  esc
} from "./ui.js";
import { audio, tracks } from "./audio.js";
import { drawSlice } from "./rings.js";
import { readAll, stampGrid } from "./gift.js";
import { STAMPS, available, total, perf, grown, setGrown, askAge } from "./stamps.js";
import { flush } from "./studio.js";
import { say, paused } from "./site.js";
const slugify = (s) =>
    s
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/[\s-]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 32),
  good = (s) => /^[a-z0-9][a-z0-9-]{2,31}$/.test(s);
const host = () => linkOf("").replace(/^https?:\/\/(www\.)?/, "");
function linkField(label, value) {
  const inp = h("input", {
      cls: "in",
      maxlength: "32",
      autocapitalize: "none",
      autocorrect: "off",
      spellcheck: "false",
      "aria-label": label
    }),
    note = h("p", { cls: "note" });
  inp.value = value || "";
  let t,
    n = 0;
  const F = {
    inp,
    ok: false,
    touched: false,
    el: h("div", { cls: "field" }, h("span", {}, label), h("div", { cls: "addr" }, h("span", {}, host()), inp), note),
    check() {
      const s = inp.value;
      F.ok = false;
      clearTimeout(t);
      if (!s) return (note.textContent = "");
      if (!good(s)) {
        note.className = "note bad";
        note.textContent = "Use 3 to 32 small letters, numbers or hyphens.";
        return;
      }
      note.className = "note";
      note.textContent = "Checking";
      const m = ++n;
      t = setTimeout(async () => {
        try {
          const f = await api.free(s);
          if (m !== n) return;
          F.ok = f;
          note.className = "note " + (f ? "good" : "bad");
          note.textContent = f ? "It’s free" : "Someone has that one. Try another.";
        } catch (e) {
          F.ok = true;
          note.textContent = "";
        }
      }, 320);
    }
  };
  inp.addEventListener("input", () => {
    F.touched = true;
    const p = inp.selectionStart,
      c = inp.value.toLowerCase().replace(/[^a-z0-9-]/g, "-");
    if (c !== inp.value) {
      inp.value = c;
      inp.setSelectionRange(p, p);
    }
    F.check();
  });
  return F;
}
export function plant() {
  if (paused("plant")) return toast(paused("plant"), { bad: true, ms: 5200 });
  const mine = store.myTree();
  if (mine && !plant.sure)
    return sheet({
      title: "You already have a tree",
      body: [
        h(
          "p",
          {},
          `This phone holds the key to ${linkOf(mine).replace(/^https?:\/\//, "")}. One tree is all you need: it keeps every Christmas.`
        ),
        btn("cta wide", "Go to my tree", async () => {
          await dismiss();
          A.go.tree(mine);
        }),
        btn("alt wide", "Plant another anyway", () => {
          plant.sure = true;
          plant();
        })
      ]
    });
  plant.sure = false;
  let theme = "classic";
  const name = h("input", { cls: "in", maxlength: "40", autocomplete: "given-name", placeholder: "Kabir" }),
    F = linkField("Your link"),
    greet = h("textarea", { cls: "in", maxlength: "220" });
  greet.value = open(seasonOf(now()))
    ? "Leave a letter under my tree."
    : "Leave a letter under my tree. It opens at midnight on Christmas.";
  name.addEventListener("input", () => {
    if (!F.touched) {
      const s = slugify(name.value);
      F.inp.value = s.length > 2 ? s : s ? s + "-tree" : "";
      F.check();
    }
  });
  const go = btn("cta wide", "Plant it", () =>
    busy(go, async () => {
      const n = name.value.trim(),
        slug = F.inp.value;
      if (!n) {
        name.focus();
        return toast("What should the tree call you?", { bad: true });
      }
      if (!good(slug)) {
        F.inp.focus();
        return toast("Pick a link for your tree.", { bad: true });
      }
      try {
        const t = await api.plant({
          slug,
          name: n,
          greeting: greet.value.trim(),
          theme,
          config: defaultConfig(theme)
        });
        store.saveKey(t.slug, t.owner_code);
        store.set("bhai_created_tree_v1", t.slug);
        A.key = t.owner_code;
        await dismiss();
        await A.go.show(t, true);
        play("open");
        buzz([20, 50, 20]);
        setTimeout(() => keySheet(true), 900);
      } catch (e) {
        fail(e);
      }
    })
  );
  sheet({
    title: "Plant your tree",
    body: [
      h("label", { cls: "field" }, h("span", {}, "Your name"), name),
      F.el,
      h(
        "div",
        {},
        lab("Mood to start with", "you can change everything later"),
        chips(THEMES, theme, (v) => {
          theme = v;
          if (A.view === "home") A.go.homeMood(v);
        })
      ),
      h("label", { cls: "field" }, h("span", {}, "What visitors read"), greet),
      go
    ]
  });
}
export function login(slug) {
  const s = h("input", {
      cls: "in",
      autocapitalize: "none",
      autocorrect: "off",
      spellcheck: "false",
      placeholder: "kabir"
    }),
    k = h("input", {
      cls: "in",
      autocomplete: "off",
      autocapitalize: "none",
      autocorrect: "off",
      spellcheck: "false",
      placeholder: "BHAI-XXXX-XXXX"
    });
  s.value = slug || (A.view === "tree" && !isSample() ? A.tree.slug : "");
  const go = btn("cta wide", "Unlock", () =>
    busy(go, async () => {
      const sl = s.value
          .trim()
          .toLowerCase()
          .replace(/^.*\/t\//, "")
          .replace(/\/.*$/, ""),
        key = k.value.trim();
      if (!sl || !key) return toast("Fill in both boxes.", { bad: true });
      try {
        const t = await api.login(sl, key);
        store.saveKey(t.slug, key);
        A.key = key;
        await dismiss();
        await A.go.show(t, true);
        play("open");
        toast(`Welcome back, ${t.display_name}`);
      } catch (e) {
        fail(
          e.code === "bad_key"
            ? new Error("That key doesn’t fit this tree. Check it and try again.")
            : e.code === "no_tree"
              ? new Error("There’s no tree at that link.")
              : e
        );
      }
    })
  );
  k.addEventListener("keydown", (e) => e.key === "Enter" && go.click());
  sheet({
    title: "Open my tree",
    body: [
      h("label", { cls: "field" }, h("span", {}, "Your tree’s link"), s),
      h("label", { cls: "field" }, h("span", {}, "Your key", h("small", {}, "the BHAI code, or your password")), k),
      go,
      h("p", { cls: "soft" }, "Keys from 2026 still work.")
    ]
  });
}
export function keySheet(first) {
  const t = A.tree,
    code = A.key,
    pw = h("input", {
      cls: "in",
      type: "text",
      autocomplete: "off",
      autocapitalize: "none",
      maxlength: "72",
      placeholder: "Something you’ll remember"
    }),
    set = btn("alt wide", t.has_password ? "Change my password" : "Set my password", () =>
      busy(set, async () => {
        if (pw.value.trim().length < 8) return toast("Use at least 8 characters.", { bad: true });
        try {
          await api.password(t.slug, A.key, pw.value.trim());
          t.has_password = true;
          pw.value = "";
          toast("Password set. Your link and this password open your tree on any phone.");
        } catch (e) {
          fail(e);
        }
      })
    ),
    F = linkField("New link");
  const ren = btn("alt wide", "Change my link", () =>
    busy(ren, async () => {
      if (!good(F.inp.value)) return toast("Pick a new link first.", { bad: true });
      try {
        const r = await api.rename(t.slug, A.key, F.inp.value);
        store.moveKey(t.slug, r.slug);
        t.slug = r.slug;
        try {
          history.replaceState(history.state, "", "/t/" + r.slug);
        } catch {}
        toast("Changed. The old link still works.");
        keySheet();
      } catch (e) {
        fail(e);
      }
    })
  );
  sheet({
    title: first ? "Your tree is planted" : "My key",
    body: [
      h(
        "p",
        {},
        first
          ? "This key opens your letters, this Christmas and every one after. Save it somewhere you’ll find it in a year."
          : "Whoever holds this key can read your letters. It works every year."
      ),
      h("div", { cls: "code" }, code),
      h(
        "div",
        { cls: "row", style: "margin-top:12px" },
        btn("alt", "Copy", () =>
          copy(`BHAI tree: ${linkOf(t.slug)}\nMy key (keep secret): ${code}`, "Link and key copied")
        ),
        btn("cta", "Save as picture", () => keyCard(t, code), "save")
      ),
      first ? btn("alt wide", "Share my tree", () => share()) : "",
      h(
        "details",
        { open: first ? null : true },
        h("summary", { style: "padding:8px 0;font-weight:600;cursor:pointer" }, "Add a password you’ll remember"),
        h(
          "div",
          { style: "display:grid;gap:10px;padding-top:4px" },
          h("p", { cls: "soft" }, "A second way in, in case you lose the key. Pick one you don’t use anywhere else."),
          pw,
          set
        )
      ),
      first
        ? ""
        : h(
            "details",
            {},
            h("summary", { style: "padding:8px 0;font-weight:600;cursor:pointer" }, "Change my link"),
            h("div", { style: "display:grid;gap:10px;padding-top:4px" }, F.el, ren)
          ),
      first
        ? ""
        : item("Lock this phone out", "Removes the key from this phone only", "lock", async () => {
            flush();
            store.dropKey(t.slug);
            A.owner = false;
            A.key = "";
            await dismiss();
            A.go.tree(t.slug);
            toast("Locked. You’ll need your key to get back in.");
          })
    ].filter(Boolean)
  });
}
async function keyCard(t, code) {
  await document.fonts.load('80px "Rozha One"');
  const c = document.createElement("canvas");
  c.width = 1080;
  c.height = 1350;
  const x = c.getContext("2d");
  x.fillStyle = "#dce9f4";
  x.fillRect(0, 0, 1080, 1350);
  const st = (y) => {
    x.save();
    x.beginPath();
    x.rect(0, y, 1080, 34);
    x.clip();
    ["#d3302a", "#edf4fa", "#2a4c9b", "#edf4fa"].forEach((k, i) => {
      x.fillStyle = k;
      for (let p = -80; p < 1160; p += 176) {
        x.beginPath();
        x.moveTo(p + i * 44, y + 34);
        x.lineTo(p + i * 44 + 18, y);
        x.lineTo(p + i * 44 + 62, y);
        x.lineTo(p + i * 44 + 44, y + 34);
        x.fill();
      }
    });
    x.restore();
  };
  st(0);
  st(1316);
  x.fillStyle = "#16214d";
  x.font = '400 104px "Rozha One", serif';
  x.fillText("The key to", 90, 260);
  x.fillText("my tree", 90, 372);
  x.font = "500 42px Anek, sans-serif";
  x.fillText("Planted by " + t.display_name, 90, 470);
  x.font = "500 34px Anek, sans-serif";
  x.fillStyle = "#4a5a86";
  x.fillText("Link", 90, 620);
  x.fillText("Key (keep it secret)", 90, 800);
  x.fillStyle = "#16214d";
  x.font = "650 50px Anek, sans-serif";
  x.fillText(linkOf(t.slug).replace(/^https?:\/\//, ""), 90, 684, 900);
  x.fillStyle = "#edf4fa";
  x.fillRect(90, 830, 900, 130);
  x.strokeStyle = "#4a5a86";
  x.setLineDash([12, 10]);
  x.lineWidth = 3;
  x.strokeRect(90, 830, 900, 130);
  x.fillStyle = "#a51f1c";
  x.font = "700 58px Anek, sans-serif";
  x.textAlign = "center";
  x.fillText(code, 540, 914, 860);
  x.textAlign = "left";
  x.fillStyle = "#16214d";
  x.font = "400 40px Kalam, sans-serif";
  [
    "Every Christmas, open the link,",
    "tap “This is my tree”, and type the key.",
    "All your letters will be there."
  ].forEach((l, i) => x.fillText(l, 90, 1070 + i * 60));
  shareFile(c, `bhai-key-${t.slug}.jpg`);
}
// The words the page itself arrives with, shown again in a sheet.
function about() {
  const box = h("div", { cls: "about" }, [...$("#about").children].filter((e) => e.tagName !== "H1").map((e) => e.cloneNode(true)));
  sheet({ title: "How BHAI works", body: box });
}
export const pitch = () =>
  isSample()
    ? "Have a look at this Christmas tree that keeps your friends’ letters"
    : say("pitch", "") && A.owner
      ? say("pitch")
      : A.owner && !A.tree.gifts.length
        ? "Meri tree abhi khali hai 🎄 ek chitthi chhod do"
      : `Leave a letter under ${A.owner ? "my" : possessive(A.tree.display_name)} Christmas tree. It stays sealed until midnight on 25 December.`;
export function share() {
  const u = isSample() ? location.origin : linkOf(A.tree.slug);
  sheet({
    title: "Share the tree",
    body: [
      h("div", { cls: "code", style: "font-size:17px;letter-spacing:0" }, u.replace(/^https?:\/\//, "")),
      h(
        "div",
        { cls: "row" },
        btn(
          "cta",
          "WhatsApp",
          () => {
            api.track("share", A.tree.slug);
            window.open("https://wa.me/?text=" + encodeURIComponent(pitch() + "\n" + u), "_blank", "noopener");
          },
          "wa"
        ),
        btn("alt", "Copy link", () => (api.track("share", A.tree.slug), copy(u, "Link copied")))
      ),
      navigator.share &&
        btn(
          "alt wide",
          "More ways to share",
          () => (api.track("share", A.tree.slug), navigator.share({ text: pitch(), url: u }).catch(() => {})),
          "share"
        ),
      btn(
        "alt wide",
        "WhatsApp Status or Instagram Story",
        (e) => busy(e.currentTarget, () => import("./cards.js").then((m) => m.storyCard()).catch(fail)),
        "stamp"
      ),
      btn(
        "alt wide",
        "Take a photo of the tree",
        async () => {
          await dismiss();
          photo();
        },
        "photo"
      ),
      A.stage &&
        window.MediaRecorder &&
        btn("alt wide", "Film it turning, 6 seconds", (e) => busy(e.currentTarget, () => import("./extra.js").then((m) => (m.canFilm() ? m.film() : toast("This browser can’t film. The photo works."))).catch(fail)), "film")
    ]
  });
}
export async function photo() {
  const S = A.stage;
  if (!S) return;
  await document.fonts.load('80px "Rozha One"');
  $("#shade").style.opacity = 1;
  S.flash = 0;
  play("tap");
  const c = S.photo(1080, 1440),
    x = c.getContext("2d"),
    g = x.createLinearGradient(0, 1080, 0, 1440);
  S.flash = 0.45;
  g.addColorStop(0, "#0c163600");
  g.addColorStop(1, "#0c1636cc");
  x.fillStyle = g;
  x.fillRect(0, 1080, 1080, 360);
  x.fillStyle = "#fff";
  x.font = '400 84px "Rozha One", serif';
  x.textAlign = "center";
  x.fillText(A.view === "tree" ? `${possessive(A.tree.display_name)} tree` : "Merry Christmas", 540, 1330, 980);
  x.font = "500 34px Anek, sans-serif";
  x.globalAlpha = 0.85;
  x.fillText(A.view === "tree" ? `Christmas ${A.season}` : "from BHAI", 540, 1388);
  $("#shade").style.opacity = "";
  api.track("photo", A.tree?.slug);
  shareFile(c, `bhai-tree-${A.tree?.slug || "home"}.jpg`);
}
export async function sent() {
  const R = store.receipts(),
    S = sheet({
      title: "Letters I’ve sent",
      size: "full",
      body: h(
        "p",
        { cls: "soft" },
        R.length
          ? "Asking the post office"
          : "Nothing yet. When you leave a letter from this phone, a copy waits here, and you’ll see when it’s opened."
      )
    });
  if (!R.length) return;
  try {
    const L = await api.receipts(R);
    S.body.replaceChildren(
      L.length
        ? h(
            "div",
            { cls: "list" },
            L.map((g) =>
              h(
                "div",
                { cls: "gift", style: "align-items:flex-start" },
                h("div", { style: "width:54px" }, perf(g.sticker_id)),
                h(
                  "div",
                  { cls: "t" },
                  h("b", {}, "To " + g.display_name),
                  h(
                    "small",
                    {},
                    g.is_opened
                      ? g.opened_at ? `Opened ${fmt(g.opened_at)}` : "Opened"
                      : open(g.season)
                        ? "Under the tree, not opened yet"
                        : `Sealed until 25 December ${g.season}`
                  ),
                  g.reply &&
                    h(
                      "div",
                      { cls: "reply", style: "margin-top:8px" },
                      h("b", {}, "They wrote back"),
                      h("p", {}, g.reply)
                    ),
                  h(
                    "div",
                    { style: "display:flex;gap:18px" },
                    btn("link", "Read it", () =>
                      sheet({
                        title: "To " + g.display_name,
                        size: "full",
                        back: sent,
                        body: h(
                          "div",
                          { cls: `write ${g.paper || "inland"}`, style: "padding-top:8px" },
                          h("div", { cls: "page", dir: "auto" }, g.message)
                        )
                      })
                    ),
                    !g.is_opened &&
                      !open(g.season) &&
                      btn("link danger", "Take it back", async (e) => {
                        const b = e.currentTarget;
                        if (b.textContent !== "Really take it back?") {
                          b.textContent = "Really take it back?";
                          return;
                        }
                        try {
                          await api.takeBack(g.receipt);
                          store.dropReceipt(g.receipt);
                          store.countGift(g.slug, seasonOf(now()), -1);
                          toast("Taken back. They won’t see it.");
                          sent();
                        } catch (x) {
                          fail(x);
                        }
                      })
                  )
                )
              )
            )
          )
        : h("p", {}, "These trees aren’t standing any more.")
    );
  } catch (e) {
    S.body.replaceChildren(h("p", {}, e.message), btn("alt", "Try again", sent));
  }
}
export function rings(sel) {
  const t = A.tree,
    cur = t.current_season,
    kept = t.seasons.filter((s) => s.season <= cur),
    later = t.seasons.filter((s) => s.season > cur),
    ys = [];
  for (let y = Math.min(t.planted_season, ...kept.map((s) => s.season)); y <= cur; y++)
    ys.push(kept.find((s) => s.season === y) || { season: y, gifts: 0, opened: 0, is_revealed: open(y) });
  let on = sel || (kept.filter((s) => s.season < cur).at(-1)?.season ?? cur);
  const cv = h("canvas", { role: "img", "aria-label": `A slice of the trunk with ${plural(ys.length, "ring")}` }),
    info = h("div", { style: "display:grid;gap:12px" }),
    yr = h("div", { cls: "years" });
  let at;
  const draw = () => {
      at = drawSlice(cv, { years: ys, active: on, future: later.length });
    },
    pick = (y) => {
      on = y;
      draw();
      show();
      play("ring", (y - ys[0].season) / Math.max(1, ys.length), "bell");
      buzz(8);
    };
  const show = () => {
    const y = ys.find((q) => q.season === on),
      here = on === A.season;
    yr.replaceChildren(
      ...ys.map((q) =>
        h(
          "button",
          { type: "button", "aria-pressed": String(q.season === on), onclick: () => pick(q.season) },
          q.season
        )
      )
    );
    fill(
      info,
      h(
        "p",
        {},
        !y.gifts
          ? on === cur
            ? "This year’s ring is still growing. No letters yet."
            : "A quiet year. No letters."
          : y.is_revealed
            ? `${plural(y.gifts, "letter")}, ${y.opened === y.gifts ? "all opened" : `${y.opened} opened`}.`
            : `${plural(y.gifts, "letter")} waiting for 25 December.`
      ),
      here
        ? btn("alt wide", "You’re looking at this one", () => dismiss())
        : A.owner || on === cur
          ? btn("cta wide", on === cur ? `Back to ${on}` : `Go back to Christmas ${on}`, async (e) => {
              const b = e.currentTarget;
              await busy(b, async () => {
                try {
                  const d = await api.login(t.slug, A.key, on);
                  await dismiss();
                  await A.go.season(d);
                } catch (x) {
                  fail(x);
                }
              });
            })
          : h("p", { cls: "soft" }, `Past letters are kept in ${possessive(t.display_name)} tree.`),
      A.owner && y.gifts > 0 && y.is_revealed && btn("alt wide", `Read the letters from ${on}`, () => readAll(on))
    );
  };
  cv.addEventListener("click", (e) => {
    const b = cv.getBoundingClientRect(),
      y = at((e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height);
    if (y) pick(y.season);
  });
  sheet({
    title: "The rings",
    size: "full",
    body: [
      h(
        "p",
        { cls: "soft" },
        "Cut a tree and you can count its years. This one grows a ring every Christmas, and keeps that year’s letters inside it."
      ),
      h("div", { cls: "slice" }, cv),
      yr,
      info,
      later.length > 0 &&
        h(
          "p",
          { cls: "soft" },
          `Sealed for later: ${later.map((l) => `${plural(l.gifts, "letter")} for ${l.season}`).join(", ")}.`
        ),
      A.owner &&
        kept.some((k) => k.gifts && k.is_revealed) &&
        item(
          "Download every letter",
          "One file that opens on any phone or computer, even without this site",
          "save",
          (e) => exportAll()
        )
    ]
  });
  document.fonts.load('30px "Rozha One"').then(draw);
  requestAnimationFrame(draw);
  show();
}
async function exportAll() {
  try {
    toast("Gathering your letters");
    const r = await api.letters(A.tree.slug, A.key),
      by = {};
    r.letters.forEach((g) => (by[g.season] ||= []).push(g));
    const n = esc(r.display_name),
      html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${n}: every Christmas letter</title><style>body{margin:0;background:#dce9f4;color:#16214d;font:18px/1.6 Georgia,"Noto Serif Devanagari",serif}main{max-width:660px;margin:auto;padding:32px 20px 80px}h1{font-size:40px;line-height:1.1}h2{margin:56px 0 12px;font-size:30px;border-bottom:3px solid #d3302a}article{background:#fff;padding:22px;margin:18px 0;break-inside:avoid}article b{font-size:21px}small{color:#4a5a86;display:block}p{white-space:pre-wrap;overflow-wrap:anywhere}.r{border-left:3px solid #2a4c9b;padding-left:14px}</style><main><h1>Letters to ${n}</h1><small>Saved ${esc(fmt(now()))} from ${esc(linkOf(r.slug))}</small>${Object.keys(
        by
      )
        .sort((a, b) => b - a)
        .map(
          (y) =>
            `<h2>Christmas ${y}</h2>${by[y].map((g) => `<article><b>${esc(g.is_anonymous ? "Anonymous" : g.sender_name)}</b><small>${esc(fmt(g.created_at))}</small><p>${esc(g.message)}</p>${g.reply ? `<p class="r">You wrote back: ${esc(g.reply)}</p>` : ""}</article>`).join("")}`
        )
        .join("")}</main></html>`;
    download(new Blob([html], { type: "text/html" }), `letters-${r.slug}.html`);
    toast(`${plural(r.letters.length, "letter")} saved to your downloads`);
  } catch (e) {
    fail(e);
  }
}
export function clock() {
  const y = A.view === "tree" ? A.tree.current_season : nextReveal(now()),
    done = open(y),
    big = h("p", { cls: "count" }),
    draw = () => {
      const L = left(revealOf(done ? y + 1 : y) - now());
      big.replaceChildren(
        `${L.d} `,
        h("small", {}, L.d === 1 ? "day " : "days "),
        [L.H, L.m, L.sec].map((v) => String(v).padStart(2, "0")).join(":")
      );
    };
  draw();
  const t = setInterval(draw, 1000);
  sheet({
    title: done ? `Until Christmas ${y + 1}` : `Until Christmas ${y}`,
    onclose: () => clearInterval(t),
    body: [
      big,
      h(
        "p",
        {},
        done
          ? `Christmas ${y} is open until 6 January, so late letters can still be read right away. From 7 January, new ones stay sealed until ${y + 1}, and this year’s move into the rings.`
          : "Letters open at midnight in India, when 25 December begins. The lock is on the server, so changing the time on your phone won’t help."
      ),
      btn("alt wide", "Remind me", () => remind(done ? y + 1 : y), "moon"),
      btn(
        "alt wide",
        "Show me what midnight looks like",
        async () => {
          await dismiss();
          A.stage?.midnight();
        },
        "star"
      )
    ]
  });
}
// Puts midnight on 25 December in the phone's calendar, with the tree's link in it.
function remind(y) {
  const at = new Date(revealOf(y)),
    z = (d) => d.toISOString().replace(/[-:]|\.\d+/g, ""),
    end = new Date(+at + 36e5),
    mine = store.myTree(),
    u = mine ? linkOf(mine) : location.origin,
    title = "The letters open",
    about = `Midnight in India. Your letters are waiting: ${u}`;
  api.track("reminder", mine);
  if (/android/i.test(navigator.userAgent))
    return window.open(
      `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${z(at)}/${z(end)}&details=${encodeURIComponent(about)}`,
      "_blank",
      "noopener"
    );
  download(
    new Blob(
      [
        [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "PRODID:-//BHAI//Christmas//EN",
          "BEGIN:VEVENT",
          `UID:bhai-${y}@bhai-christmas`,
          `DTSTAMP:${z(new Date())}`,
          `DTSTART:${z(at)}`,
          `DTEND:${z(end)}`,
          `SUMMARY:${title}`,
          `DESCRIPTION:${about}`,
          `URL:${u}`,
          "BEGIN:VALARM",
          "ACTION:DISPLAY",
          "DESCRIPTION:The letters open in an hour",
          "TRIGGER:-PT1H",
          "END:VALARM",
          "END:VEVENT",
          "END:VCALENDAR"
        ].join("\r\n")
      ],
      { type: "text/calendar" }
    ),
    "christmas-letters.ics"
  );
}
export function menu() {
  const [n, N] = eggCount(),
    S = A.stage;
  const vol = h("input", { type: "range", min: "0", max: "1", step: "0.05", "aria-label": "Volume" });
  vol.value = audio.vol;
  vol.addEventListener("input", () => audio.setVol(+vol.value));
  const mus = toggle("Music", "One song to start, then the quieter tunes", audio.playing, (v) => {
    audio.choose(v);
    A.icons();
  });
  sheet({
    title: "BHAI",
    size: "full",
    body: [
      h(
        "div",
        { cls: "list" },
        A.owner && !isSample() && item("My key", "The one thing to save before next year", "key", () => keySheet()),
        A.owner && !isSample() && item("Share my tree", null, "share", () => share()),
        !A.owner && item("Open my tree", null, "key", () => login()),
        A.owner &&
          !isSample() &&
          open(A.season) &&
          A.tree.gifts.length > 1 &&
          item(`Christmas ${A.season}, counted`, "Your year in letters, with a picture to share", "star", () =>
            import("./cards.js").then((m) => m.recap(A.season))
          ),
        item("Letters I’ve sent", "See what’s been opened, and who wrote back", "pen", sent),
        item("Stamp book", `${available().length} of ${total()} stamps`, "stamp", book),
        item("Sample tree", "Try everything, nothing is saved", "eye", async () => {
          await dismiss();
          A.go.tree("sample");
        }),
        item(`Secrets, ${n} of ${N} found`, null, "star", secrets),
        $("#about") && item("How BHAI works", "The steps, and a few questions answered", "eye", about),
        item("Terms & Conditions", null, "pen", () => window.open("/terms", "_blank", "noopener"))
      ),
      h(
        "div",
        { style: "display:grid;gap:12px" },
        h("h3", {}, "Sound"),
        mus,
        chips([{ id: "mix", name: "All of them" }, ...tracks], audio.mix ? "mix" : audio.track, (v) => {
          audio.setTrack(v);
          if (!audio.playing) {
            audio.choose(true);
            mus.setAttribute("aria-checked", "true");
            A.icons();
          }
        }),
        h("label", { cls: "vol" }, "Volume", vol),
        audio.story && item("Santa and the reindeer", "A 28 second story in Punjabi", "sound", async () => {
          await dismiss();
          A.stage?.flyAuto();
          santaSays();
        }),
        toggle("Little sounds", "Bells, paper, snow", audio.on, (v) => {
          audio.setOn(v);
          A.icons();
        })
      ),
      h(
        "div",
        { style: "display:grid;gap:12px" },
        h("h3", {}, "Picture"),
        S
          ? chips(
              [
                { id: "-1", name: "Automatic" },
                { id: "0", name: "Light" },
                { id: "1", name: "Balanced" },
                { id: "2", name: "Rich" },
                { id: "3", name: "Full" }
              ],
              store.get("bhai_tier", "-1"),
              (v) => {
                store.set("bhai_tier", v === "-1" ? null : v);
                flush();
                location.reload();
              }
            )
          : h("p", {}, "3D isn’t available in this browser."),
        S && speed(),
        toggle("18+ stamps", "Crude jokes and gaali. When off, they’re covered everywhere.", grown(), (v, b) => {
          if (!v) return setGrown(false);
          b?.setAttribute("aria-checked", "false");
          askAge();
        }),
        toggle("Calm mode", "Less movement", A.calm, (v) => {
          store.set("bhai_calm", v ? "1" : null);
          location.reload();
        }),
        S &&
          btn("alt wide", "Breathe on the glass", async () => {
            await dismiss();
            breathe();
          })
      ),
      h(
        "p",
        { cls: "soft" },
        say("credit", "Made with love by Vineet Suthar") + ", for friends who say it once a year and mean it all year."
      )
    ]
  });
}
// Santa's story, told while his auto flies past.
export async function santaSays() {
  if (!audio.on || audio.talking) return;
  const ok = await audio.clip("santa", () => $(".toast .story")?.closest(".toast")?.remove());
  if (ok) toast(h("span", { cls: "story" }, "Santa is telling a story"), { ms: 28000, action: ["Stop", () => audio.hush()] });
}
// What the picture is really doing at this moment, not just what was asked for.
function speed() {
  const p = h("p", { cls: "soft", role: "status" }),
    draw = () => {
      if (p.isConnected || !draw.ran) {
        draw.ran = true;
        const r = A.stage.report();
        p.textContent = `Right now: ${r.fps || "measuring"} frames a second, ${r.sharp}% sharpness, lens blur ${r.blur ? "on" : "off at this setting"}.`;
      } else clearInterval(t);
    },
    t = setInterval(draw, 1000);
  draw();
  return p;
}
export function breathe() {
  play("breath");
  A.stage.breathe();
  document.body.classList.add("fogged");
  A.fogged = "breath";
  A.watchGlass?.();
  if (!egg("breath")) toast("Draw on it");
}
const book = () =>
  sheet({
    title: "Stamp book",
    size: "full",
    back: menu,
    body: [
      stampGrid(() => play("pick")),
      available().length < total()
        ? h("p", { cls: "soft" }, "Two stamps are missing. The top of the tree knows where they are.")
        : ""
    ]
  });
const HINT = {
  star: "Something on top of the tree likes being tapped",
  shake: "Your phone isn’t glued to your hand",
  baraat: "Spin the tree like you mean it",
  auto: "The moon isn’t always empty",
  breath: "Hold a finger on the open sky",
  word: "Say the name at the top, over and over",
  train: "The engine driver gets impatient",
  chai: "One ornament is still hot",
  nazar: "Lemon, chillies, and a tap",
  concert: "Run your finger through many bells, quickly"
};
const secrets = () =>
  sheet({
    title: "Secrets",
    size: "full",
    back: menu,
    body: h(
      "div",
      { cls: "list" },
      eggList().map((e) =>
        h("div", { cls: "item" }, icon(e.found ? "star" : "lock"), h("span", {}, e.found ? e.name : HINT[e.id]))
      )
    )
  });
