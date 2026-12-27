// Songs, Santa's story, and every little sound.
import { h, btn, icoBtn, icon, toggle, toast, fail, busy, sheet, dismiss } from "../ui.js";
import { builtTracks, applySounds, play as ping, audio, UPLOAD } from "../audio.js";
import { part, save, upload, drop } from "./door.js";
import { can, field, sure, size } from "./admin.js";
const LITTLE = {
  tap: ["Tapping a button", []],
  pick: ["Picking something", []],
  ring: ["Bells on the ornaments", [0.6, "bell"]],
  paper: ["Paper", []],
  thud: ["The wax seal", []],
  ribbon: ["Untying a ribbon", []],
  lid: ["Lifting the lid", []],
  open: ["A gift opening", []],
  sent: ["A letter sent", []],
  land: ["A gift landing", []],
  found: ["Finding a secret", []],
  whoosh: ["Changing screens", []],
  shed: ["Snow falling off the tree", []],
  whistle: ["The train’s whistle", []],
  auto: ["Santa’s auto", []],
  steam: ["Steam from the chai", []],
  breath: ["Breathing on the glass", []],
  squeak: ["Wiping the glass", []],
  drip: ["Water dripping", []],
  tick: ["The last ten seconds", []],
  midnight: ["Midnight bells", []],
  boom: ["Fireworks", []]
};
const pct = (v) => `${Math.round((v ?? 1) * 100)}%`,
  mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`,
  secs = (t) => {
    const s = String(t).trim();
    if (!s) return 0;
    const m = s.match(/^(?:(\d+):)?(\d+(?:\.\d+)?)$/);
    return m ? (+m[1] || 0) * 60 + +m[2] : NaN;
  };
/* A little player for trying things out here, at the loudness and speed they'll have on the site. */
let ac, now;
export function hush() {
  now?.el.pause();
  now?.off?.();
  now = null;
}
async function listen(src, { gain = 1, from = 0, to = 0, rate = 1 } = {}, off) {
  hush();
  ac ||= new (window.AudioContext || window.webkitAudioContext)();
  ac.resume().catch(() => {});
  const el = new Audio(src),
    g = ac.createGain();
  g.gain.value = gain * 0.7;
  ac.createMediaElementSource(el).connect(g).connect(ac.destination);
  el.playbackRate = el.defaultPlaybackRate = rate;
  const me = (now = { el, g, off });
  el.addEventListener("loadedmetadata", () => from && (el.currentTime = from), { once: true });
  el.addEventListener("timeupdate", () => to > from + 1 && el.currentTime >= to && (el.currentTime = from));
  el.addEventListener("ended", () => now === me && hush());
  try {
    await el.play();
  } catch (e) {
    if (now === me) {
      hush();
      if (e.name !== "AbortError") toast("That didn’t play. Try again.", { bad: true });
    }
  }
  return me;
}
// Reads the length and loudness of a new file, so it can start out level with the others.
async function inspect(file) {
  ac ||= new (window.AudioContext || window.webkitAudioContext)();
  const b = await ac.decodeAudioData(await file.arrayBuffer()).catch(() => null);
  if (!b) throw new Error("This phone can’t play that file. Use an MP3, M4A, OGG or WAV.");
  const d = b.getChannelData(0),
    hop = Math.max(1, Math.floor(d.length / 200000));
  let s = 0,
    n = 0,
    top = 0;
  for (let i = 0; i < d.length; i += hop) {
    s += d[i] * d[i];
    n++;
    top = Math.max(top, Math.abs(d[i]));
  }
  const rms = Math.sqrt(s / n) || 0.1,
    level = Math.max(0.2, Math.min(2, Math.min(0.12 / rms, 0.95 / (top || 1))));
  return { len: b.duration, level: Math.round(level * 20) / 20 };
}
const EXT = (f) => {
  const e = f.name.split(".").pop().toLowerCase(),
    m = { "audio/mpeg": "mp3", "audio/mp3": "mp3", "audio/mp4": "m4a", "audio/x-m4a": "m4a", "audio/aac": "m4a", "audio/ogg": "ogg", "audio/wav": "wav", "audio/x-wav": "wav" }[f.type];
  return ["mp3", "m4a", "ogg", "wav"].includes(e) ? e : m || "";
};
const chooser = (on) => {
  const i = h("input", { type: "file", accept: "audio/*,.mp3,.m4a,.ogg,.wav", hidden: true });
  i.addEventListener("change", () => {
    const f = i.files[0];
    i.value = "";
    if (f) on(f).catch(fail);
  });
  return i;
};
async function bring(f, most = 12e6) {
  const ext = EXT(f);
  if (!ext) throw new Error("Use an MP3, M4A, OGG or WAV file.");
  if (f.size > most) throw new Error(`That file is ${size(f.size)}. The most it can be is ${size(most)}.`);
  const i = await inspect(f);
  return { ...i, file: await upload(f, "sound", ext, f.name) };
}
export const slider = (label, v, lo, hi, step, show, on) => {
  const out = h("b", {}, show(v)),
    i = h("input", { type: "range", min: String(lo), max: String(hi), step: String(step), "aria-label": label });
  i.value = v;
  i.addEventListener("input", () => {
    out.textContent = show(+i.value);
    on(+i.value);
  });
  return h("label", { cls: "slide" }, h("span", {}, label, out), i);
};
export default async function (page, { alive }) {
  const ro = !can("editor"),
    songsBox = h("div", { cls: "rows" }),
    santaBox = h("div", {}),
    fxBox = h("div", { cls: "rows" });
  const playBtn = (label, get) => {
    const b = icoBtn(`Listen to ${label}`, "play", () => {
      if (b.classList.contains("on")) return hush();
      const [src, o] = get();
      listen(src, o, () => {
        b.classList.remove("on");
        b.replaceChildren(icon("play"));
      });
      b.classList.add("on");
      b.replaceChildren(icon("stop"));
    });
    b.classList.add("go");
    return b;
  };
  const shape = (o, base = 1) => ({ gain: base * (o.level ?? 1), from: o.from || 0, to: o.to || 0, rate: o.rate || 1 });
  const all = () => {
    const v = part("sounds");
    return {
      v,
      list: [
        ...builtTracks.map((t) => ({ id: t.id, src: t.src, base: t.gain, made: t.name, o: v.songs?.[t.id] || {} })),
        ...(v.added || []).filter((a) => UPLOAD.test(a.file || "")).map((a) => ({ id: a.file.split(".")[0], file: a.file, src: "/u/" + a.file, base: 1, made: "Song", o: a }))
      ]
    };
  };
  const patch = (s, f, did) =>
    save(
      "sounds",
      (v) => {
        if (s.file) v.added = v.added.map((a) => (a.file === s.file ? { ...a, ...f } : a));
        else v.songs = { ...(v.songs || {}), [s.id]: { ...(v.songs?.[s.id] || {}), ...f } };
      },
      did
    );
  function songs() {
    const { v, list } = all(),
      on = (id) => list.some((s) => s.id === id && !s.o.off),
      first = on(v.first) ? v.first : on("balle") ? "balle" : list.find((s) => !s.o.off)?.id;
    songsBox.replaceChildren(
      ...list.map((s) => {
        const name = s.o.name || s.made;
        return h(
          "div",
          { cls: "line" + (s.o.off ? " off" : "") },
          playBtn(name, () => [s.src, shape(s.o, s.base)]),
          h("span", { cls: "lt" }, h("b", {}, name), h("small", {}, [s.o.off ? "Off" : s.id === first ? "Plays first" : "In the menu", pct(s.o.level), s.o.len && mmss(s.o.len)].filter(Boolean).join(", "))),
          !ro && btn("mini", "Change", () => change(s, s.id === first))
        );
      })
    );
  }
  function change(s, isFirst) {
    const o = { ...s.o },
      n = h("input", { cls: "in", maxlength: "60" }),
      a = h("input", { cls: "in", inputmode: "numeric", placeholder: "0:00" }),
      z = h("input", { cls: "in", inputmode: "numeric", placeholder: s.o.len ? mmss(s.o.len) : "The end" }),
      tape = !!s.file || s.id === "balle";
    n.value = o.name || s.made;
    a.value = o.from ? mmss(o.from) : "";
    z.value = o.to ? mmss(o.to) : "";
    let first = isFirst;
    const live = () => {
        o.from = secs(a.value);
        o.to = secs(z.value);
        return shape(o, s.base);
      },
      nudge = () => {
        if (!now) return;
        now.g.gain.value = s.base * (o.level ?? 1) * 0.7;
        now.el.playbackRate = o.rate || 1;
      };
    const go = btn("cta wide", "Save", () =>
        busy(go, async () => {
          live();
          if ([o.from, o.to].some(Number.isNaN)) return toast("Write times like 0:45.", { bad: true });
          if (o.to && o.to < o.from + 2) return toast("The end has to come after the start.", { bad: true });
          const f = { name: n.value.trim() || s.made, level: o.level ?? 1, off: !!o.off, ...(tape ? { from: o.from, to: o.to, rate: o.rate || 1 } : {}) };
          try {
            await patch(s, f, `Changed the song “${f.name}”`);
            if (first && !f.off && !isFirst) await save("sounds", (v) => (v.first = s.id), `Made “${f.name}” play first`);
            await dismiss();
            toast("Saved. It’s on the site within a minute.");
            songs();
          } catch (e) {
            fail(e);
          }
        })
      ),
      del =
        s.file &&
        btn("mini", "Delete this song", () =>
          sure(del, "Tap again to delete", async () => {
            await save("sounds", (v) => (v.added = v.added.filter((x) => x.file !== s.file)), `Deleted the song “${n.value}”`);
            await drop(s.file);
            await dismiss();
            toast("Deleted");
            songs();
          })
        );
    sheet({
      title: o.name || s.made,
      onclose: hush,
      body: [
        h("div", { cls: "listen" }, playBtn("it", () => [s.src, live()]), h("p", { cls: "soft" }, "Listen while you change things.")),
        field("Name", n),
        slider("Loudness", o.level ?? 1, 0.1, 2, 0.05, pct, (v) => ((o.level = v), nudge())),
        tape && slider("Speed", o.rate || 1, 0.6, 1.4, 0.05, (v) => `${v.toFixed(2)}×`, (v) => ((o.rate = v), nudge())),
        tape && h("div", { cls: "pair" }, field("Start at", a), field("Stop at", z)),
        tape && h("p", { cls: "soft" }, "Leave both empty to play the whole song."),
        toggle("In the site’s music menu", null, !o.off, (v) => (o.off = !v)),
        toggle("Play this one first", "It plays once when the site opens, then the others follow", first, (v) => (first = v)),
        go,
        del
      ].filter(Boolean)
    });
  }
  const pickSong = chooser((f) =>
    busy(addBtn, async () => {
      const r = await bring(f),
        name = f.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim().slice(0, 60) || "New song";
      await save("sounds", (v) => (v.added = [...(v.added || []), { file: r.file, name, level: r.level, len: Math.round(r.len) }]), `Added the song “${name}”`);
      toast(`Added, and set to ${pct(r.level)} so it’s as loud as the others.`, { ms: 5000 });
      songs();
    })
  );
  const addBtn = btn("mini red", "Add a song", () => pickSong.click(), "plus");
  function santa() {
    const o = part("sounds").santa || {},
      src = o.file && UPLOAD.test(o.file) ? "/u/" + o.file : "/m/santa-reindeer.m4a",
      put = (f, did) => save("sounds", (v) => (v.santa = { ...(v.santa || {}), ...f }), did).then(santa),
      pick = chooser((f) =>
        busy(swap, async () => {
          const r = await bring(f);
          await put({ file: r.file, level: r.level }, "Swapped Santa’s story");
          toast("Santa has a new story");
        })
      ),
      swap = btn("mini", "Use another recording", () => pick.click()),
      back = o.file && btn("mini", "Use the first one", () => busy(back, () => put({ file: "", level: 1 }, "Put Santa’s first story back")).catch(fail));
    let t;
    santaBox.replaceChildren(
      h("div", { cls: "line" }, playBtn("Santa’s story", () => [src, { gain: 0.95 * (o.level ?? 1) }]), h("span", { cls: "lt" }, h("b", {}, "Santa and the reindeer"), h("small", {}, "Plays when someone taps the moon"))),
      ...(ro
        ? []
        : [
            slider("Loudness", o.level ?? 1, 0.1, 2, 0.05, pct, (v) => {
              clearTimeout(t);
              t = setTimeout(() => save("sounds", (x) => (x.santa = { ...(x.santa || {}), level: v }), "Changed Santa’s loudness").catch(fail), 700);
              if (now) now.g.gain.value = 0.95 * v * 0.7;
            }),
            toggle("Santa tells his story", null, !o.off, (v) => put({ off: !v }, v ? "Turned Santa’s story on" : "Turned Santa’s story off").catch(fail)),
            h("div", { cls: "acts" }, swap, back, pick)
          ])
    );
  }
  function little() {
    const fx = part("sounds").fx || {};
    fxBox.replaceChildren(
      ...Object.entries(LITTLE).map(([k, [name, args]]) => {
        const o = fx[k] || {};
        return h(
          "div",
          { cls: "line" + (o.off ? " off" : "") },
          (() => {
            const b = icoBtn(`Listen to: ${name}`, "play", () => try1(k, args, o));
            b.classList.add("go");
            return b;
          })(),
          h("span", { cls: "lt" }, h("b", {}, name), h("small", {}, o.off ? "Off" : [pct(o.level), o.file && "your own recording"].filter(Boolean).join(", "))),
          !ro && btn("mini", "Change", () => tweak(k, name, args, o))
        );
      })
    );
  }
  function try1(k, args, o) {
    if (o.file) return listen("/u/" + o.file, { gain: 1.4 * (o.level ?? 1) });
    applySounds({ fx: { [k]: { level: o.level ?? 1 } } });
    audio.wake();
    ping(k, ...args);
    // the first time, it has to be composed before it can be heard
    if (!try1[k]) setTimeout(() => ping(k, ...args), k === "midnight" ? 1500 : 480);
    try1[k] = true;
  }
  function tweak(k, name, args, was) {
    const o = { ...was },
      pick = chooser((f) =>
        busy(swap, async () => {
          const r = await bring(f, 2e6);
          if (r.len > 30) toast("That’s a long one for a little sound. Under 5 seconds works best.", { ms: 5000 });
          Object.assign(o, { file: r.file, level: r.level });
          swap.lastChild.textContent = "Recording ready, save to use it";
        })
      ),
      swap = btn("mini", o.file ? "Use a different recording" : "Use your own recording", () => pick.click()),
      go = btn("cta wide", "Save", () =>
        busy(go, async () => {
          try {
            await save("sounds", (v) => (v.fx = { ...(v.fx || {}), [k]: { off: !!o.off, level: o.level ?? 1, file: o.file || "" } }), `Changed the sound “${name}”`);
            await dismiss();
            toast("Saved");
            little();
          } catch (e) {
            fail(e);
          }
        })
      ),
      back = btn("mini", "Put the first one back", () =>
        busy(back, async () => {
          await save("sounds", (v) => v.fx && delete v.fx[k], `Reset the sound “${name}”`);
          await dismiss();
          toast("Back to how it was");
          little();
        }).catch(fail)
      );
    sheet({
      title: name,
      onclose: hush,
      body: [
        btn("alt wide", "Listen", () => try1(k, args, o), "play"),
        slider("Loudness", o.level ?? 1, 0.1, 2.5, 0.05, pct, (v) => (o.level = v)),
        toggle("Play this sound", null, !o.off, (v) => (o.off = !v)),
        h("div", { cls: "acts" }, swap, back, pick),
        go
      ]
    });
  }
  page.replaceChildren(
    h("div", { cls: "title" }, h("h1", {}, "Sounds"), !ro && addBtn),
    pickSong,
    h("section", { cls: "panel" }, h("h2", {}, "Songs"), songsBox),
    h("section", { cls: "panel" }, h("h2", {}, "Santa’s story"), santaBox),
    h("section", { cls: "panel" }, h("h2", {}, "Little sounds"), fxBox)
  );
  songs();
  santa();
  little();
  return hush;
}
