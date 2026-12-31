// Words, rules, the home tree, the notice, people, backups and what happened.
import { h, btn, icon, item, toggle, toast, fail, busy, copy, sheet, dismiss, chips, lab } from "../ui.js";
import { THEMES, ENVS, SHAPES, FOLIAGE, TOPPERS, GARLANDS, LIGHTS, PATTERNS, WEATHER } from "../data.js";
import { newyearOf, inSeason, moreOf, address, MOST_SITES } from "../season.js";
import { ask, door, part, save, site, loadSite } from "./door.js";
import { num } from "./charts.js";
import { can, field, when, ago, day, panel, waiting, sorry, sure, size, leaveRoom, open } from "./admin.js";
const ta = (v, max, ph) => {
    const t = h("textarea", { cls: "in", maxlength: String(max), placeholder: ph || "", rows: "3" });
    t.value = v || "";
    return t;
  },
  line = (v, max, ph, o = {}) => {
    const t = h("input", { cls: "in", maxlength: String(max), placeholder: ph || "", ...o });
    t.value = v ?? "";
    return t;
  };
const PARTS = { text: "Words", rules: "Rules", look: "Home tree", notice: "Notice", stamps: "Stamps", sounds: "Sounds" };
const saver = (key, build, did, then) => {
  const b = btn("cta wide", "Save", () =>
    busy(b, async () => {
      try {
        const v = build();
        if (!v) return;
        await save(key, (o) => {
          for (const k of Object.keys(o)) delete o[k];
          Object.assign(o, v);
        }, typeof did === "function" ? did() : did);
        await dismiss();
        toast("Saved. It’s on the site within a minute.");
        then?.();
      } catch (e) {
        fail(e);
      }
    })
  );
  return b;
};
export default async function (page) {
  const ed = can("editor"),
    own = can("owner"),
    n = part("notice"),
    r = part("rules");
  page.replaceChildren(
    ...[
      h("div", { cls: "title" }, h("h1", {}, "More")),
      panel(
        "The site",
        h(
          "div",
          { cls: "list" },
          ed && item("Notice", n.on ? `On: ${n.text}` : "Put a message on everyone’s screen", "bell", noticeSheet),
          ed && item("New Year theme", nyNow(), "spark", newyearSheet),
          ed && item("More by Vineet", moreNow(), "sites", moreSheet),
          ed && item("Words", "The big title, the lines under it, the share message", "pen", wordsSheet),
          ed && item("Home tree", "How the tree on the front page is dressed", "tree", lookSheet),
          ed && item("Rules", r.gifts === false || r.plant === false ? "Something is paused" : "Limits, and pausing letters or new trees", "rule", rulesSheet),
          ed && item("Go back to an earlier version", "Undo any change to the site", "undo", historySheet),
          item("How the site is doing", "Space, backups and the database", "heart", healthSheet)
        )
      ),
      own &&
        panel(
          "The room",
          h(
            "div",
            { cls: "list" },
            item("People", "Give someone access, or take it back", "people", peopleSheet),
            item("Backups", "Copies of every tree and letter", "box", backupSheet),
            item("What happened", "Everything done from this dashboard", "list", logSheet)
          )
        ),
      panel(
        "You",
        h(
          "div",
          { cls: "list" },
          h("div", { cls: "item" }, icon("key"), h("span", {}, door.me.name, h("small", {}, `${door.me.handle}, ${ROLE[door.me.role][0].toLowerCase()}`))),
          item("Change my password", null, "lock", passSheet),
          item("Where I’m signed in", null, "eye", sessionSheet),
          item("Sign out", null, "out", leaveRoom)
        ),
        h("p", { cls: "soft" }, "Your own visits aren’t counted on phones that are signed in here.")
      )
    ].filter(Boolean)
  );
}
const again = () => open("more");
const nyNow = () => {
  const l = part("look"),
    s = newyearOf(l);
  return !s.on ? "Off" : !inSeason(l, Date.now()) ? "Finished. Pick a later last day to bring it back" : s.until ? `On until ${day(s.until)}` : "On";
};
const moreNow = () => {
  const m = moreOf(part("text"));
  return !m.on ? "Off" : m.sites.length ? `Links to ${m.sites.map((s) => s.name).join(", ")}` : "No sites added";
};
function newyearSheet() {
  const s = newyearOf(part("look")),
    u = h("input", { cls: "in", type: "date" }),
    g = line(s.text, 60, "Happy New Year 2027");
  u.value = s.until;
  let on = s.on;
  sheet({
    title: "New Year theme",
    size: "full",
    body: [
      toggle("New Year theme on the whole site", "Fireworks, a countdown to midnight in India, and gold on every page.", on, (x) => (on = x)),
      field("Last day", u, "Leave it empty for no end"),
      field("Greeting after midnight", g),
      h("p", { cls: "soft" }, "While it’s on, the front page has a silver New Year tree, unless someone picked a mood for themselves. Your own home tree comes back afterwards. People’s trees keep the look their owners gave them."),
      saver(
        "look",
        () => {
          const newyear = { on, until: u.value, text: g.value.trim() },
            v = { ...part("look"), newyear };
          if (on && !inSeason(v, Date.now())) return void toast("That last day has already passed. Pick a later one.", { bad: true });
          return v;
        },
        () => (on ? "Turned the New Year theme on" : "Turned the New Year theme off"),
        again
      )
    ]
  });
}
function moreSheet() {
  const m = moreOf(part("text")),
    t = line(part("text").more?.title, 40, "More by Vineet"),
    box = h("div", { cls: "rows" }),
    add = btn("alt wide", "Add a site", () => (row({}), box.lastChild.querySelector("input").focus()), "plus"),
    rows = new Set(),
    row = (s) => {
      const r = { n: line(s.name, 40, "My Travel Timeline"), l: line(s.line, 140, "What people can do there"), u: line(s.url, 200, "https://", { type: "url", inputmode: "url", autocapitalize: "none" }) },
        e = h(
          "div",
          { cls: "siterow" },
          field("Name", r.n),
          field("One line about it", r.l),
          field("Address", r.u),
          btn("mini", "Take this one out", () => (rows.delete(r), e.remove(), full()))
        );
      rows.add(r);
      box.append(e);
      full();
    },
    full = () => (add.hidden = rows.size >= MOST_SITES);
  let on = m.on;
  m.sites.forEach(row);
  sheet({
    title: "More by Vineet",
    size: "full",
    body: [
      toggle("Show the button", "It opens a list of your other sites.", on, (x) => (on = x)),
      field("Words on the button", t),
      box,
      add,
      saver(
        "text",
        () => {
          const sites = [];
          for (const r of rows) {
            const s = { name: r.n.value.trim(), line: r.l.value.trim(), url: r.u.value.trim() };
            if (!s.name && !s.url) continue;
            if (!s.name) return void toast("Every site needs a name.", { bad: true });
            if (!(s.url = address(s.url))) return void toast(`The address for ${s.name} has to start with https://`, { bad: true });
            sites.push(s);
          }
          return { ...part("text"), more: { on, title: t.value.trim(), sites } };
        },
        "Changed the links to other sites",
        again
      )
    ]
  });
}
function wordsSheet() {
  const v = part("text"),
    t = line(v.title, 60, "A tree that remembers"),
    s = ta(v.say, 220, "Friends leave sealed letters under it. They open at midnight on Christmas, and every year’s letters are kept."),
    c = line(v.credit, 60, "Made with love by Vineet Suthar"),
    p = ta(v.pitch, 240, "Leave a letter under my Christmas tree. It stays sealed until midnight on 25 December.");
  sheet({
    title: "Words",
    size: "full",
    body: [
      h("p", { cls: "soft" }, "Leave a box empty to use the words shown in grey."),
      field("Big title on the front page", t),
      field("The lines under it", s),
      field("Credit", c),
      field("Message when someone shares their tree", p, "The link is added by itself"),
      saver("text", () => ({ ...part("text"), title: t.value.trim(), say: s.value.trim(), credit: c.value.trim(), pitch: p.value.trim() }), "Changed the words on the site")
    ]
  });
}
function rulesSheet() {
  const v = part("rules"),
    pp = line(v.perPhone ?? 3, 2, "3", { type: "number", min: "1", max: "50", inputmode: "numeric" }),
    mw = line(v.maxWords ?? 1000, 4, "1000", { type: "number", min: "50", max: "1000", inputmode: "numeric" }),
    gm = line(v.giftsMsg, 140, "Letters are paused for a little while. Try again soon."),
    pm = line(v.plantMsg, 140, "New trees are paused for a little while. Try again soon.");
  let g = v.gifts !== false,
    p = v.plant !== false;
  const gb = field("What people are told", gm),
    pb = field("What people are told", pm);
  gb.hidden = g;
  pb.hidden = p;
  sheet({
    title: "Rules",
    size: "full",
    body: [
      field("Letters one phone can leave under a tree each Christmas", pp, "From 1 to 50. It has been 3."),
      field("Longest letter, in words", mw, "From 50 to 1,000"),
      toggle("People can leave letters", null, g, (x) => ((g = x), (gb.hidden = x))),
      gb,
      toggle("People can plant new trees", null, p, (x) => ((p = x), (pb.hidden = x))),
      pb,
      h("p", { cls: "soft" }, "These are enforced by the database, so nobody can get around them from their phone. Reading letters always works."),
      saver(
        "rules",
        () => {
          const a = +pp.value,
            b = +mw.value;
          if (!(a >= 1 && a <= 50)) return void toast("Letters per phone has to be from 1 to 50.", { bad: true });
          if (!(b >= 50 && b <= 1000)) return void toast("The longest letter has to be from 50 to 1,000 words.", { bad: true });
          return { perPhone: Math.round(a), maxWords: Math.round(b), gifts: g, plant: p, giftsMsg: gm.value.trim(), plantMsg: pm.value.trim() };
        },
        "Changed the rules",
        again
      )
    ]
  });
}
function lookSheet() {
  const v = part("look"),
    row = (name, key, list) => [
      lab(name),
      chips([{ id: "", name: "As the mood says" }, ...list], v[key] || "", (x) => (x ? (v[key] = x) : delete v[key]), true)
    ];
  sheet({
    title: "Home tree",
    size: "full",
    body: [
      h("p", { cls: "soft" }, "This is the tree people see before they open anyone’s. Someone who has picked a mood for themselves keeps it."),
      lab("Mood"),
      chips(THEMES, v.theme || "classic", (x) => (v.theme = x), true),
      ...row("Place", "env", ENVS),
      ...row("Shape", "shape", SHAPES),
      ...row("Colour", "foliage", FOLIAGE),
      ...row("On top", "topper", TOPPERS),
      ...row("Garland", "garland", GARLANDS),
      ...row("Lights", "lightColor", LIGHTS),
      ...row("How they blink", "lightPattern", PATTERNS),
      ...row("Weather", "snowMode", WEATHER),
      saver("look", () => ({ theme: "classic", ...v, newyear: part("look").newyear }), "Dressed the home tree")
    ]
  });
}
const local = (iso) => (iso ? new Date(new Date(iso) - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16) : "");
function noticeSheet() {
  const v = part("notice"),
    t = ta(v.text, 200, "Happy New Year! New stamps are in."),
    l = line(v.link, 300, "https://", { type: "url", inputmode: "url", autocapitalize: "none" }),
    lb = line(v.label, 40, "Have a look"),
    a = h("input", { cls: "in", type: "datetime-local" }),
    b = h("input", { cls: "in", type: "datetime-local" });
  a.value = local(v.from);
  b.value = local(v.until);
  let on = v.on ?? true,
    red = v.tone === "red",
    fresh = !v.text;
  sheet({
    title: "Notice",
    size: "full",
    body: [
      h("p", { cls: "soft" }, "A small paper note near the top of the site. Each person can close it, and then it stays closed for them."),
      toggle("Show the notice", null, on, (x) => (on = x)),
      field("What it says", t),
      field("Link", l, "If you’d like one"),
      field("Words on the link", lb),
      h("div", { cls: "pair" }, field("From", a), field("Until", b)),
      toggle("Make it red", "For something urgent", red, (x) => (red = x)),
      v.text && toggle("Show it again to people who closed it", null, false, (x) => (fresh = x)),
      saver(
        "notice",
        () => {
          const text = t.value.trim(),
            link = l.value.trim();
          if (on && !text) return void toast("Write what it should say.", { bad: true });
          if (link && !/^https:\/\/\S+$|^\/(?!\/)\S*$/.test(link)) return void toast("A link has to start with https://", { bad: true });
          const iso = (x) => (x.value ? new Date(x.value).toISOString() : ""),
            same = v.text === text && v.id && !fresh;
          if (iso(a) && iso(b) && iso(b) <= iso(a)) return void toast("It has to end after it starts.", { bad: true });
          return { on, text, link, label: lb.value.trim(), from: iso(a), until: iso(b), tone: red ? "red" : "", id: same ? v.id : Date.now().toString(36) };
        },
        "Changed the notice",
        again
      )
    ].filter(Boolean)
  });
}
function historySheet() {
  let k = "text";
  const box = h("div", { cls: "rows" }),
    load = async () => {
      box.replaceChildren(waiting());
      try {
        const H = await ask("history", { key: k });
        box.replaceChildren(
          ...(H.length
            ? H.map((x) => {
                const b = btn("mini", "Go back to this", () =>
                  sure(b, "Tap again", async () => {
                    await save(k, (o) => {
                      for (const z of Object.keys(o)) delete o[z];
                      Object.assign(o, x.value);
                    }, `Went back to earlier ${PARTS[k].toLowerCase()}`);
                    toast("Done. It’s on the site within a minute.");
                    load();
                  })
                );
                return h("div", { cls: "line" }, h("span", { cls: "lt" }, h("b", {}, `How it was on ${when(x.at)}`), h("small", {}, `Saved by ${x.who || "someone"}`), h("small", {}, gist(k, x.value))), b);
              })
            : [h("p", { cls: "soft" }, "No earlier versions yet. Each time you save, the one before is kept here.")])
        );
      } catch (e) {
        box.replaceChildren(sorry(e, load));
      }
    };
  sheet({ title: "Earlier versions", size: "full", body: [chips(Object.entries(PARTS).map(([id, name]) => ({ id, name })), k, (v) => ((k = v), load()), true), box] });
  load();
}
const gist = (k, v) =>
  k === "stamps"
    ? `${(v.added || []).length} added, ${(v.off || []).length} taken out, ${Object.keys(v.edits || {}).length} changed`
    : k === "sounds"
      ? `${(v.added || []).length} songs added, ${Object.keys(v.fx || {}).length} little sounds changed`
      : k === "rules"
        ? `${v.perPhone ?? 3} letters a phone, ${v.maxWords ?? 1000} words${v.gifts === false ? ", letters paused" : ""}${v.plant === false ? ", planting paused" : ""}`
        : k === "notice"
          ? `${v.on ? "On" : "Off"}: ${v.text || "empty"}`
          : k === "look"
            ? `${[v.theme, v.env, v.topper].filter(Boolean).join(", ") || "As the mood says"}. New Year theme ${newyearOf(v).on ? "on" : "off"}`
            : `${v.title || v.say || "The first words"}. Links to ${moreOf(v).on ? moreOf(v).sites.map((s) => s.name).join(", ") || "no sites" : "other sites hidden"}`;
async function healthSheet() {
  const S = sheet({ title: "How the site is doing", body: waiting() });
  try {
    const H = await ask("health"),
      fact = (b, s, ok) => h("div", { cls: "line" }, h("span", { cls: "lt" }, h("b", {}, b), h("small", {}, s)), h("em", { cls: "tag " + (ok ? "ok" : "red") }, ok ? "Good" : "Look at this"));
    const dbPart = H.db / 5e8,
      up = +H.uploads / 1e9,
      beat = H.beat && Date.now() - new Date(H.beat.at) < 26 * 36e5,
      back = H.backup && Date.now() - new Date(H.backup) < 30 * 36e5;
    S.body.replaceChildren(
      h(
        "div",
        { cls: "rows" },
        fact("Database", `${size(H.db)} used. The free plan has room for about 500 MB.`, dbPart < 0.75),
        fact("Stamps and songs you added", `${size(+H.uploads || 1)} used. The free plan has room for about 1 GB.`, up < 0.75),
        fact("Kept awake", H.beat ? `Last checked in ${ago(H.beat.at)}` : "Hasn’t checked in yet", beat),
        fact("Last backup", H.backup ? ago(H.backup) : "None yet", back)
      ),
      h("p", { cls: "soft" }, `${new Date(H.reveal) < new Date() ? `Letters for Christmas ${H.season} are open.` : `Letters for Christmas ${H.season} open on ${when(H.reveal)}.`}${H.blocked ? ` ${num(H.blocked)} ${H.blocked === 1 ? "phone is" : "phones are"} blocked.` : ""}`)
    );
  } catch (e) {
    S.body.replaceChildren(h("p", {}, e.message));
  }
}
const ROLE = {
  viewer: ["Viewer", "Sees the numbers, trees and letters list. Can’t change anything."],
  editor: ["Editor", "Also changes stamps, sounds and words, and deals with reported letters."],
  owner: ["Owner", "Everything, including reading letters, people, backups and new keys for trees."]
};
async function peopleSheet() {
  const S = sheet({ title: "People", size: "full", body: waiting() });
  const draw = async () => {
    try {
      const P = await ask("people");
      S.body.replaceChildren(
        btn("cta wide", "Give someone access", inviteSheet, "plus"),
        h(
          "div",
          { cls: "rows" },
          P.map((p) => {
            const st = p.off ? "No access" : p.waiting ? (new Date(p.invite_until) > new Date() ? `Invited, code works until ${day(p.invite_until)}` : "Invite ran out") : `Last here ${ago(p.seen_at)}`,
              code = btn("mini", p.waiting ? "New invite code" : "Lost password", () =>
                sure(code, "Tap again for a code", async () => showCode(p.name, (await ask("reinvite", { id: p.id })).code, !p.waiting))
              ),
              off = btn("mini", p.off ? "Give access back" : "Remove access", () => {
                const go = async () => {
                  await ask("person", { id: p.id, off: !p.off });
                  toast(p.off ? "They can sign in again" : "Removed, and signed out everywhere");
                  draw();
                };
                p.off ? go().catch(fail) : sure(off, "Tap again to remove", go);
              });
            return h(
              "div",
              { cls: "person" + (p.off ? " off" : "") },
              h("div", { cls: "line" }, h("span", { cls: "lt" }, h("b", {}, p.name + (p.you ? " (you)" : "")), h("small", {}, st)), h("em", { cls: "tag" }, ROLE[p.role][0])),
              !p.you &&
                h(
                  "div",
                  { cls: "acts" },
                  !p.off &&
                    chips(
                      Object.entries(ROLE).map(([id, [name]]) => ({ id, name })),
                      p.role,
                      (role) =>
                        ask("person", { id: p.id, role })
                          .then(() => (toast(`${p.name} is now ${role === "viewer" ? "a viewer" : role === "editor" ? "an editor" : "an owner"}`), draw()))
                          .catch((e) => (fail(e), draw()))
                    ),
                  !p.off && code,
                  off
                )
            );
          })
        )
      );
    } catch (e) {
      S.body.replaceChildren(sorry(e, draw));
    }
  };
  draw();
}
function inviteSheet() {
  const n = line("", 40, "Priya");
  let role = "viewer";
  const say = h("p", { cls: "soft" }, ROLE[role][1]),
    go = btn("cta wide", "Make an invite code", () =>
      busy(go, async () => {
        try {
          if (!n.value.trim()) return toast("Who is it for?", { bad: true });
          showCode(n.value.trim(), (await ask("invite", { name: n.value.trim(), role })).code);
        } catch (e) {
          fail(e);
        }
      })
    );
  sheet({
    title: "Give someone access",
    back: peopleSheet,
    body: [
      field("Their name", n),
      lab("What they can do"),
      chips(Object.entries(ROLE).map(([id, [name]]) => ({ id, name })), role, (v) => {
        role = v;
        say.textContent = ROLE[v][1];
      }),
      say,
      go
    ]
  });
}
const showCode = (name, code, lost) =>
  sheet({
    title: lost ? `A fresh start for ${name}` : `Invite for ${name}`,
    back: peopleSheet,
    body: [
      h("p", {}, `Send this only to ${name}. It works once, for 7 days${lost ? ", and lets them choose a new password" : ""}.`),
      h("div", { cls: "code" }, code),
      btn("cta wide", "Copy a message to send", () => copy(`Open ${location.origin}/admin, tap “I have an invite code”, and enter ${code}`, "Copied")),
      h("p", { cls: "soft" }, "It won’t be shown again.")
    ]
  });
async function backupSheet() {
  const S = sheet({ title: "Backups", size: "full", body: waiting() });
  const draw = async () => {
    try {
      const B = await ask("backups"),
        mk = btn("cta wide", "Make one now", () =>
          busy(mk, async () => {
            try {
              await ask("backup_now", {}, 60000);
              toast("Backed up");
              draw();
            } catch (e) {
              fail(e);
            }
          })
        );
      S.body.replaceChildren(
        h("p", {}, "Every day the site copies all trees and letters to a safe place in its own database. If nothing has changed since the last copy, it only notes the time."),
        mk,
        h(
          "div",
          { cls: "rows" },
          B.map((b) => {
            const r = btn("mini", "Restore", () =>
              sure(r, "Tap again to restore", async () => {
                const x = await ask("backup_restore", { id: b.id }, 60000);
                toast(x.trees || x.letters ? `Brought back ${num(x.trees)} ${x.trees === 1 ? "tree" : "trees"} and ${num(x.letters)} ${x.letters === 1 ? "letter" : "letters"}` : "Nothing was missing", { ms: 6000 });
                draw();
              })
            );
            return h("div", { cls: "line" }, h("span", { cls: "lt" }, h("b", {}, when(b.at)), h("small", {}, `${num(b.trees)} trees, ${num(b.gifts)} letters, ${size(b.bytes)}`), h("small", {}, `Still the same ${ago(b.checked_at)}`)), r);
          })
        ),
        h("p", { cls: "soft" }, "Restoring only puts back what’s missing. It never changes or replaces a tree or letter that’s there now.")
      );
    } catch (e) {
      S.body.replaceChildren(sorry(e, draw));
    }
  };
  draw();
}
async function logSheet() {
  const S = sheet({ title: "What happened", size: "full", body: waiting() });
  try {
    const L = await ask("log");
    S.body.replaceChildren(
      h("div", { cls: "rows" }, L.map((l) => h("div", { cls: "line" }, h("span", { cls: "lt" }, h("b", {}, l.did), h("small", {}, `${l.who}, ${when(l.at)}`), l.detail && h("small", {}, PARTS[l.detail] || l.detail)))))
    );
  } catch (e) {
    S.body.replaceChildren(h("p", {}, e.message));
  }
}
function passSheet() {
  const o = line("", 72, "", { type: "password", autocomplete: "current-password" }),
    n = line("", 72, "", { type: "password", autocomplete: "new-password" }),
    go = btn("cta wide", "Change it", () =>
      busy(go, async () => {
        try {
          await ask("password", { old: o.value, new: n.value });
          await dismiss();
          toast("Changed. Other phones have been signed out.");
        } catch (e) {
          fail(e);
        }
      })
    );
  sheet({ title: "Change my password", body: [field("Password now", o), field("New password", n, "At least 10 characters"), go] });
}
async function sessionSheet() {
  const S = sheet({ title: "Where I’m signed in", body: waiting() });
  const draw = async () => {
    try {
      const L = await ask("sessions"),
        b = btn("alt wide", "Sign out everywhere else", () =>
          busy(b, async () => {
            await ask("sessions_end").catch(fail);
            toast("Only this one is left");
            draw();
          })
        );
      S.body.replaceChildren(
        h("div", { cls: "rows" }, L.map((s) => h("div", { cls: "line" }, h("span", { cls: "lt" }, h("b", {}, s.agent || "Unknown"), h("small", {}, `Last used ${ago(s.seen_at)}`)), s.here && h("em", { cls: "tag ok" }, "This one")))),
        L.length > 1 ? b : ""
      );
    } catch (e) {
      S.body.replaceChildren(sorry(e, draw));
    }
  };
  draw();
}
