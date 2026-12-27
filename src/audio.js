// Every little sound and tune is composed here in code, then rendered once to a
// finished recording before it plays. Playing a recording costs the phone almost
// nothing, so the music can't stutter while the 3D scene is working hard.
import { store } from "./store.js";
let RATE = 44100;
const Off = window.OfflineAudioContext || window.webkitOfflineAudioContext;
let ac, out, wet, noise, hall; // the graph being composed right now
let live, master, tune, duck; // what you actually hear
const S = {
  on: store.get("bhai_sound", "1") === "1",
  vol: +store.get("bhai_vol", "0.7"),
  track: "",
  // The mix: the site's first song once, then the tunes, one after another.
  mix: true,
  first: "",
  playing: false,
  timer: 0,
  run: 0
};
const mtof = (m) => 440 * 2 ** ((m - 69) / 12);

function start() {
  if (live) {
    if (live.state !== "running" && !document.hidden) live.resume().catch(() => {});
    return live;
  }
  const A = window.AudioContext || window.webkitAudioContext;
  if (!A || !Off) return null;
  // A roomy buffer: a tap may sound a blink later, but a busy phone never runs dry.
  live = new A({ latencyHint: matchMedia("(pointer: coarse)").matches ? "playback" : "balanced" });
  RATE = Math.max(22050, Math.min(48000, live.sampleRate));
  master = live.createGain();
  master.gain.value = S.vol;
  // A gentle ceiling, so a jingle on top of the music rounds off instead of crackling.
  const soft = live.createWaveShaper(),
    c = new Float32Array(1025);
  for (let i = 0; i < 1025; i++) {
    const x = (i / 512 - 1) * 2,
      a = Math.abs(x);
    c[i] = Math.sign(x) * (a < 0.6 ? a : 0.6 + 0.36 * Math.tanh((a - 0.6) / 0.36));
  }
  soft.curve = c;
  const half = live.createGain();
  half.gain.value = 0.5; // the curve covers -2..2
  master.connect(half).connect(soft).connect(live.destination);
  duck = live.createGain();
  duck.connect(master);
  return live;
}

/* Compose into a silent room, and hand back the finished recording. */
let queue = Promise.resolve();
function render(sec, tail, compose, { loop = false, peak = 0 } = {}) {
  const job = async () => {
    const off = new Off(2, Math.ceil((sec + tail) * RATE), RATE),
      keep = [ac, out, wet];
    ac = off;
    out = ac.createGain();
    out.connect(ac.destination);
    if (!hall) {
      const n = (RATE * 2.4) | 0;
      hall = ac.createBuffer(2, n, RATE);
      for (let ch = 0; ch < 2; ch++) {
        const d = hall.getChannelData(ch);
        let lp = 0;
        for (let i = 0; i < n; i++) {
          const t = i / n;
          lp += (Math.random() * 2 - 1 - lp) * (0.75 - t * 0.6);
          d[i] = lp * (1 - t) ** 3.2 * (i < 900 ? i / 900 : 1);
        }
      }
      noise = ac.createBuffer(1, RATE * 2, RATE);
      const d = noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const v = ac.createConvolver();
    v.buffer = hall;
    wet = ac.createGain();
    wet.gain.value = 0.55;
    wet.connect(v).connect(out);
    compose(0.004);
    [ac, out, wet] = keep;
    const full = await new Promise((ok, no) => {
      off.oncomplete = (e) => ok(e.renderedBuffer);
      off.startRendering()?.catch?.(no);
    });
    const N = Math.round(sec * RATE),
      T = full.length;
    let end = loop ? N : 0,
      top = 1e-6;
    const L = [0, 1].map((c) => full.getChannelData(c));
    if (loop) for (const d of L) for (let i = N; i < T; i++) d[i - N] += d[i]; // the echo of the last bar runs into the first
    for (const d of L)
      for (let i = 0; i < (loop ? N : T); i++) {
        const a = Math.abs(d[i]);
        if (a > top) top = a;
        if (!loop && a > 0.0006 && i > end) end = i;
      }
    if (!loop) end = Math.min(T, end + 400);
    const buf = live.createBuffer(2, Math.max(1, end), RATE),
      g = peak ? peak / top : 1;
    L.forEach((d, c) => {
      const o = buf.getChannelData(c);
      for (let i = 0; i < end; i++) o[i] = d[i] * g;
      if (!loop) for (let i = 0; i < 400 && i < end; i++) o[end - 1 - i] *= i / 400;
    });
    return buf;
  };
  return (queue = queue.then(job, job));
}
function emit(buf, node, { rate = 1, gain = 1, loop = false, at = 0, from = 0, to = 0 } = {}) {
  const s = live.createBufferSource(),
    g = live.createGain();
  s.buffer = buf;
  s.loop = loop;
  if (to) {
    s.loopStart = from;
    s.loopEnd = to;
  }
  s.playbackRate.value = rate;
  g.gain.value = gain;
  s.connect(g).connect(node);
  s.start(at, from);
  return { s, g };
}
function env(g, t, a, peak, d) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
}
function osc(f, t, { type = "sine", a = 0.002, v = 0.1, d = 1, send = 0.5, to, pan = 0 } = {}) {
  const o = ac.createOscillator(),
    g = ac.createGain(),
    p = ac.createStereoPanner?.();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + d * 0.7);
  env(g, t, a, v, d);
  o.connect(g);
  const e = p ? ((p.pan.value = pan), g.connect(p), p) : g;
  e.connect(out);
  if (send) {
    const s = ac.createGain();
    s.gain.value = send;
    e.connect(s).connect(wet);
  }
  o.start(t);
  o.stop(t + a + d + 0.05);
}
function hiss(t, { f = 2000, q = 1, v = 0.1, d = 0.2, a = 0.004, type = "bandpass", to, send = 0.2 } = {}) {
  const s = ac.createBufferSource(),
    b = ac.createBiquadFilter(),
    g = ac.createGain();
  s.buffer = noise;
  s.loop = true;
  b.type = type;
  b.frequency.setValueAtTime(f, t);
  if (to) b.frequency.exponentialRampToValueAtTime(to, t + d);
  b.Q.value = q;
  env(g, t, a, v, d);
  s.connect(b).connect(g).connect(out);
  if (send) {
    const w = ac.createGain();
    w.gain.value = send;
    g.connect(w).connect(wet);
  }
  s.start(t, Math.random());
  s.stop(t + a + d + 0.05);
}
const glock = (f, t, v = 0.12, pan = 0) => {
  osc(f, t, { v, d: 1.5, pan });
  osc(f * 2.756, t, { v: v * 0.32, d: 0.55, pan });
  osc(f * 5.404, t, { v: v * 0.12, d: 0.2, pan });
};
const santoor = (f, t, v = 0.1, pan = 0) => {
  for (const [k, w] of [
    [1, 1],
    [1.003, 0.8],
    [2.01, 0.45],
    [3.02, 0.22],
    [4.05, 0.1]
  ])
    osc(f * k, t, { type: "triangle", v: v * w, d: 0.95 / k ** 0.5, pan, send: 0.4 });
  hiss(t, { f: 5200, v: 0.025, d: 0.03 });
};
const dhol = (t, hi, v = 0.34) => {
  if (hi) {
    osc(330, t, { to: 210, v: v * 0.5, d: 0.12, send: 0.15 });
    hiss(t, { f: 2600, v: v * 0.42, d: 0.06, q: 0.8 });
  } else {
    osc(118, t, { to: 58, v, d: 0.34, send: 0.18 });
    hiss(t, { f: 420, v: v * 0.3, d: 0.08 });
  }
};
const pad = (f, t, d, v = 0.035) => {
  osc(f, t, { type: "triangle", a: d * 0.35, v, d: d * 0.9, send: 0.8 });
  osc(f * 1.004, t, { a: d * 0.35, v, d: d * 0.9, send: 0.8 });
};

const PENTA = [72, 74, 76, 79, 81, 84, 86, 88, 91, 93, 96];
export const sfx = {
  ring(k, kind) {
    const t = ac.currentTime,
      f = mtof(PENTA[Math.max(0, Math.min(10, Math.round(k * 10)))]);
    if (kind === "dhol") return dhol(t, k > 0.4);
    if (kind === "jhumka" || kind === "bell") {
      for (const i of [0, 0.05, 0.1]) glock(f * 1.5, t + i, 0.05);
      return;
    }
    if (kind === "auto") {
      osc(415, t, { type: "square", v: 0.03, d: 0.16, send: 0.1 });
      osc(523, t, { type: "square", v: 0.03, d: 0.16, send: 0.1 });
      return;
    }
    if (/kulhad|nazar|bow|cane/.test(kind)) {
      osc(f / 2, t, { v: 0.1, d: 0.18, type: "triangle" });
      hiss(t, { f: 1400, v: 0.05, d: 0.04 });
      return;
    }
    glock(f, t, 0.1, (Math.random() - 0.5) * 0.6);
  },
  tap() {
    osc(620, ac.currentTime, { v: 0.05, d: 0.07, send: 0.1 });
  },
  pick() {
    santoor(mtof(84), ac.currentTime, 0.05);
  },
  paper() {
    const t = ac.currentTime;
    hiss(t, { f: 3400, v: 0.06, d: 0.13, a: 0.03, to: 5200 });
    hiss(t + 0.12, { f: 2600, v: 0.05, d: 0.18, a: 0.04 });
  },
  thud() {
    const t = ac.currentTime;
    osc(150, t, { to: 62, v: 0.4, d: 0.17, send: 0.2 });
    hiss(t, { f: 700, v: 0.16, d: 0.07 });
  },
  ribbon() {
    const t = ac.currentTime;
    for (let i = 0; i < 3; i++) hiss(t + i * 0.22, { f: 3000 + i * 900, to: 6500, v: 0.055, d: 0.22, a: 0.05, q: 2 });
  },
  lid() {
    hiss(ac.currentTime, { f: 900, to: 300, v: 0.14, d: 0.16 });
  },
  whoosh() {
    hiss(ac.currentTime, { f: 400, to: 2400, v: 0.12, d: 0.7, a: 0.25, q: 1.5 });
  },
  land() {
    const t = ac.currentTime;
    hiss(t, { f: 1300, v: 0.2, d: 0.16, type: "lowpass" });
    osc(96, t, { to: 50, v: 0.3, d: 0.2 });
  },
  open() {
    const t = ac.currentTime;
    [72, 76, 79, 84, 88, 91].forEach((m, i) => glock(mtof(m), t + i * 0.075, 0.11, i / 5 - 0.5));
    pad(mtof(60), t, 3, 0.05);
    pad(mtof(67), t, 3, 0.04);
  },
  sent() {
    const t = ac.currentTime;
    [79, 84, 88].forEach((m, i) => glock(mtof(m), t + i * 0.11, 0.1));
  },
  found() {
    const t = ac.currentTime;
    [72, 79, 76, 84, 91, 96].forEach((m, i) => santoor(mtof(m), t + i * 0.08, 0.08));
  },
  shed() {
    const t = ac.currentTime;
    for (let i = 0; i < 5; i++)
      hiss(t + i * 0.09, { f: 900 + Math.random() * 900, v: 0.09, d: 0.22, a: 0.03, type: "lowpass" });
  },
  whistle() {
    const t = ac.currentTime;
    for (const [a, d] of [
      [0, 0.28],
      [0.4, 0.95]
    ])
      for (const f of [587, 740, 880]) osc(f, t + a, { type: "triangle", a: 0.05, v: 0.05, d, send: 0.7 });
    hiss(t, { f: 3000, v: 0.035, d: 1.2 });
  },
  auto() {
    const t = ac.currentTime;
    for (const [a, d] of [
      [0, 0.14],
      [0.22, 0.14],
      [0.44, 0.4],
      [3.1, 0.14],
      [3.3, 0.3]
    ])
      for (const f of [392, 494]) osc(f, t + a, { type: "square", v: 0.028, d, send: 0.3 });
    for (let i = 0; i < 46; i++)
      osc(74 + Math.sin(i * 0.4) * 5, t + i * 0.13, { type: "sawtooth", v: 0.022, d: 0.1, send: 0.05 });
  },
  steam() {
    hiss(ac.currentTime, { f: 5200, v: 0.05, d: 0.8, a: 0.12 });
  },
  breath() {
    hiss(ac.currentTime, { f: 900, to: 500, v: 0.15, d: 1.1, a: 0.4, q: 0.6 });
  },
  squeak() {
    osc(1500 + Math.random() * 500, ac.currentTime, { to: 1250, v: 0.012, d: 0.07, send: 0.1 });
  },
  drip() {
    osc(880, ac.currentTime, { to: 1750, v: 0.035, d: 0.08, send: 0.7 });
  },
  tick() {
    glock(mtof(84), ac.currentTime, 0.07);
  },
  midnight() {
    const t = ac.currentTime + 1.2;
    for (let i = 0; i < 6; i++)
      for (const [k, v] of [
        [0.5, 0.12],
        [1, 0.12],
        [1.19, 0.06],
        [1.5, 0.05],
        [2, 0.05],
        [2.74, 0.03]
      ])
        osc(mtof(60) * k, t + i * 1.5, { v, d: 4.2, send: 0.9 });
    [72, 76, 79, 84, 88, 91, 96].forEach((m, i) => glock(mtof(m), t + 0.2 + i * 0.09, 0.09));
  },
  boom() {
    const t = ac.currentTime + 0.12;
    osc(90, t, { to: 34, v: 0.22, d: 0.5, send: 0.6 });
    for (let i = 0; i < 6; i++)
      hiss(t + 0.2 + Math.random() * 0.7, { f: 4000 + Math.random() * 3000, v: 0.02, d: 0.05 });
  }
};
// How long each one lasts, its echo, and how many different takes to keep.
const LONG = {
  tap: [0.1, 0.3],
  squeak: [0.1, 0.3],
  drip: [0.1, 0.8],
  paper: [0.4, 0.5],
  steam: [1, 0.6],
  ring: [1.6, 0.9],
  auto: [4.2, 1.6], midnight: [13, 3], boom: [1.3, 1.8], whistle: [1.6, 2], open: [3.4, 2], found: [1.4, 2]
};
const LIVELY = { squeak: 0.14, drip: 0.22, shed: 0.12, paper: 0.08, boom: 0.16, breath: 0.04, land: 0.05 };
const shelf = new Map();
function sound(k, a = []) {
  if (k === "ring") a = [Math.max(0, Math.min(10, Math.round(a[0] * 10))) / 10, a[1]];
  const key = k + a.join();
  let b = shelf.get(key);
  if (!b) {
    if (FX[k]?.src) {
      // This one was swapped for a recording in the dashboard. If it won't load, the built-in one plays.
      shelf.set(key, (b = fetchBuf(FX[k].src).catch(() => render(...(LONG[k] || [1.1, 1.7]), () => sfx[k](...a)))));
      b.catch(() => shelf.delete(key));
      return b;
    }
    const [sec, tail] = LONG[k] || [1.1, 1.7],
      fresh = () => render(sec, tail, () => sfx[k](...a));
    shelf.set(key, (b = k === "midnight" ? reel("x-midnight").catch(fresh) : fresh()));
    b.catch(() => shelf.delete(key));
    if (k === "midnight" || k === "auto") b.then(() => setTimeout(() => shelf.delete(key), 30000));
  }
  return b;
}
let busy = 0;
export const play = (k, ...a) => {
  if (!S.on || !sfx[k] || FX[k]?.off || !start()) return;
  const asked = performance.now();
  sound(k, a)
    .then((buf) => {
      // Too late to belong to the touch that asked for it, or too many at once.
      if (performance.now() - asked > (LONG[k] ? 1500 : 420) || busy > 14 || !S.on) return;
      busy++;
      const j = LIVELY[k] || 0,
        { s } = emit(buf, master, { rate: 1 + (Math.random() - 0.5) * 2 * j, gain: 1.7 * (FX[k]?.gain ?? 1) });
      s.onended = () => busy--;
    })
    .catch(() => {});
};
// Have the common ones ready before the first tap needs them.
function warm() {
  if (warm.done) return;
  warm.done = true;
  setTimeout(() => {
    for (const k of ["tap", "pick", "paper", "whoosh", "shed", "squeak", "drip"]) sound(k);
    for (let i = 1; i < 10; i += 2) sound("ring", [i / 10, "bauble"]);
  }, 600);
}

/* Tunes, all older than anyone's grandparents: [note, beats]. */
const SILENT =
  "G4:3 A4:1 G4:2 E4:6 G4:3 A4:1 G4:2 E4:6 D5:4 D5:2 B4:6 C5:4 C5:2 G4:6 A4:4 A4:2 C5:3 B4:1 A4:2 G4:3 A4:1 G4:2 E4:6 A4:4 A4:2 C5:3 B4:1 A4:2 G4:3 A4:1 G4:2 E4:6 D5:4 D5:2 F5:3 D5:1 B4:2 C5:6 E5:6 C5:3 G4:1 E4:2 G4:3 F4:1 D4:2 C4:12";
const SCH = "CCCCGGCCFFCCFFCCGGCCCGCC",
  JING =
    "E4:2 E4:2 E4:4 E4:2 E4:2 E4:4 E4:2 G4:2 C4:3 D4:1 E4:8 F4:2 F4:2 F4:3 F4:1 F4:2 E4:2 E4:2 E4:1 E4:1 E4:2 D4:2 D4:2 E4:2 D4:4 G4:4 E4:2 E4:2 E4:4 E4:2 E4:2 E4:4 E4:2 G4:2 C4:3 D4:1 E4:8 F4:2 F4:2 F4:3 F4:1 F4:2 E4:2 E4:2 E4:1 E4:1 G4:2 G4:2 F4:2 D4:2 C4:8",
  JCH = "CCCCFCGGCCCCFCGC";
const N = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 },
  parse = (s) => {
    let t = 0;
    return s.split(" ").map((x) => {
      const [n, b] = x.split(":"),
        e = { m: 12 * (+n[1] + 1) + N[n[0]], t, b: +b };
      t += +b;
      return e;
    });
  },
  CH = {
    C: [48, 55, 60, 64],
    F: [41, 53, 57, 60],
    G: [43, 55, 59, 62],
    A: [45, 52, 57, 60],
    D: [50, 57, 62, 65],
    E: [40, 52, 56, 59]
  };
const TRACKS = {
  silent: {
    name: "Silent Night, music box",
    peak: 0.42,
    unit: 0.235,
    notes: parse(SILENT),
    ch: SCH,
    per: 6,
    lead: (f, t) => glock(f * 2, t, 0.075, 0.1),
    bass: (c, t, u) => {
      for (let i = 0; i < 6; i++) glock(mtof(CH[c][[0, 2, 3, 1, 3, 2][i]] + 12), t + i * u, i ? 0.022 : 0.04, -0.3);
      pad(mtof(CH[c][1]), t, u * 7, 0.018);
    }
  },
  jingle: {
    name: "Jingle Bells, santoor and dhol",
    peak: 0.55,
    unit: 0.145,
    notes: parse(JING),
    ch: JCH,
    per: 8,
    lead: (f, t) => santoor(f * 2, t, 0.075, 0.15),
    bass: (c, t, u) => {
      [
        [0, 0],
        [1.5, 1],
        [2, 1],
        [3, 0],
        [4, 0],
        [5, 1],
        [6, 1],
        [7, 1]
      ].forEach(([b, h]) => dhol(t + b * u, h, 0.15));
      for (const i of [0, 2, 4, 6]) santoor(mtof(CH[c][1 + ((i / 2) % 3)]), t + i * u, 0.02, -0.4);
    }
  },
  hearth: {
    name: "Slow fire, for writing",
    peak: 0.34,
    unit: 0.42,
    notes: parse(
      "E5:3 D5:1 C5:4 A4:3 C5:1 G4:4 F4:3 A4:1 C5:4 B4:3 D5:1 G4:4 E5:3 G5:1 C5:4 A4:3 E5:1 D5:4 F4:3 A4:1 E5:4 D5:8"
    ),
    ch: "CAFGCAFG",
    per: 8,
    lead: (f, t) => osc(f, t, { a: 0.04, v: 0.035, d: 2.4, send: 0.9 }),
    bass: (c, t, u) => {
      CH[c].forEach((m, i) => pad(mtof(m), t + i * 0.09, u * 9, 0.026));
      for (let i = 0; i < 9; i++)
        hiss(t + Math.random() * u * 8, { f: 1800 + Math.random() * 3000, v: 0.02 + Math.random() * 0.02, d: 0.02 });
    }
  }
};
/* Songs that come as a recording. They stream, and nothing is fetched until picked. */
const FX = {}; // sounds changed in the dashboard
const LEVEL = {}; // loudness of the built-in tunes
const FILES = {
  balle: { name: "Balle Balle Yeshu, Deepak Johnson", src: "/m/balle.m4a", gain: 0.66 }
};
const CLIPS = { santa: { src: "/m/santa-reindeer.m4a", gain: 0.95 } };
const tapes = {};
const FIRST = "balle";
const SONGS = { ...FILES },
  SANTA = CLIPS.santa;
export const tracks = [];
export const builtTracks = [...Object.entries(TRACKS), ...Object.entries(FILES)].map(([id, t]) => ({ id, name: t.name, src: t.src || `/m/t-${id}.m4a`, gain: t.gain || 1 }));
export const UPLOAD = /^a-[0-9a-f]{18}\.(mp3|m4a|ogg|wav)$/;
const between = (v, lo, hi, d) => (typeof v === "number" && isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d);
const own = (f) => (UPLOAD.test(f || "") ? "/u/" + f : "");
export function applySounds({ songs = {}, added = [], santa = {}, fx = {}, first = "" } = {}) {
  const list = [],
    shape = (o, t) => ({
      gain: (t.gain || 1) * between(o.level, 0, 2.5, 1),
      from: between(o.from, 0, 3600, 0),
      to: between(o.to, 0, 3600, 0),
      rate: between(o.rate, 0.5, 1.5, 1)
    });
  for (const k of Object.keys(FILES)) delete FILES[k];
  const put = (id, name, o, file) => {
    if (o.off) return;
    list.push({ id, name: String(o.name || name).slice(0, 60) });
    if (file) FILES[id] = { name, src: file.src, ...shape(o, file) };
    else LEVEL[id] = between(o.level, 0, 2.5, 1);
  };
  for (const [id, t] of Object.entries(TRACKS)) put(id, t.name, songs?.[id] || {});
  for (const [id, t] of Object.entries(SONGS)) put(id, t.name, songs?.[id] || {}, t);
  for (const a of Array.isArray(added) ? added : []) {
    const src = own(a?.file);
    if (src) put(a.file.split(".")[0], "Song", a, { src });
  }
  if (!list.length) list.push({ id: "silent", name: TRACKS.silent.name });
  tracks.splice(0, tracks.length, ...list);
  const has = (id) => list.some((t) => t.id === id);
  S.first = has(first) ? first : has(FIRST) ? FIRST : list[0].id;
  if (!has(S.track) || (S.mix && !S.playing && !tapes[S.track])) S.track = S.first;
  if (santa?.off) delete CLIPS.santa;
  else CLIPS.santa = { src: own(santa?.file) || SANTA.src, gain: SANTA.gain * between(santa?.level, 0, 2.5, 1) };
  for (const k of Object.keys(FX)) delete FX[k];
  for (const [k, o] of Object.entries(fx || {}))
    if (sfx[k] && o) FX[k] = { off: !!o.off, gain: between(o.level, 0, 3, 1), src: own(o.file) };
  shelf.clear();
}
function tape(id, f, to) {
  // One reusable player per recording. It decodes on its own, away from the 3D scene.
  if (tapes[id]) return tapes[id];
  const el = new Audio();
  el.preload = "none";
  el.src = f.src;
  el.playbackRate = f.rate || 1;
  if (f.from || f.to)
    // Only the chosen part plays, round and round.
    el.addEventListener("timeupdate", () => {
      if (f.to > f.from + 1 && el.currentTime >= f.to) {
        if (S.mix && wanted(el)) return next();
        el.currentTime = f.from;
      }
      else if (el.currentTime < f.from - 0.5) el.currentTime = f.from;
    });
  el.addEventListener("ended", () => S.mix && wanted(el) && next());
  el.setAttribute("playsinline", "");
  const g = live.createGain();
  g.gain.value = f.gain;
  live.createMediaElementSource(el).connect(g);
  g.connect(to);
  return (tapes[id] = { el, g });
}
const span = (T) => {
  const len = T.notes.at(-1).t + T.notes.at(-1).b;
  return ((len / T.per) | 0) * T.per * T.unit;
};
const perform = (id) => {
  const T = TRACKS[id],
    u = T.unit;
  return render(
    span(T),
    4,
    (t0) => {
      for (let b = 0; b * T.per * u < span(T) - 0.01; b++) T.bass(T.ch[b % T.ch.length], t0 + b * T.per * u, u);
      for (const n of T.notes) T.lead(mtof(n.m), t0 + n.t * u);
    },
    { loop: true, peak: T.peak || 0.5 }
  );
};
/* The tunes were played once in the workshop (dev/tunes.mjs) and saved as small files. If
   one can't be fetched, the phone plays it from the score itself, which only takes longer. */
const PAD = 0.25;
const reels = new Map();
const fetchBuf = (u) =>
  fetch(u)
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
    .then((b) => new Promise((ok, no) => live.decodeAudioData(b, ok, no)));
function reel(name) {
  if (!reels.has(name)) {
    const p = fetchBuf(`/m/${name}.m4a`);
    reels.set(name, p);
    p.catch(() => reels.delete(name));
  }
  return reels.get(name);
}
let rec = null;
function recording(id) {
  if (rec?.id === id) return rec.p;
  if (rec) reels.delete("t-" + rec.id); // one tune in memory at a time
  const T = TRACKS[id],
    sec = span(T),
    more = { beats: T.notes.map((n) => [n.t * T.unit, n.m]), sec };
  const p = reel("t-" + id)
    // The file starts a little before the tune and ends a little after it, so the loop
    // can turn anywhere inside without a seam.
    .then((buf) => (buf.duration < sec + PAD ? Promise.reject() : { buf, from: PAD, ...more }))
    .catch(() => perform(id).then((buf) => ({ buf, from: 0, ...more })));
  rec = { id, p };
  p.catch(() => (rec = null));
  return p;
}
function beats(rec, t0) {
  // tell the ornaments which note comes next
  let i = 0,
    lap = 0;
  const laps = Math.max(1, Math.round(75 / rec.sec)); // a tune gets a bit over a minute before the next one
  const go = () => {
    if (S.mix && tracks.length > 1 && live.currentTime > t0 + laps * rec.sec - 0.2) return next();
    const till = live.currentTime + 0.45;
    for (;;) {
      const at = t0 + lap * rec.sec + rec.beats[i][0];
      if (at > till) break;
      if (at > live.currentTime - 0.1) audio.onbeat?.(at - live.currentTime, rec.beats[i][1]);
      if (++i >= rec.beats.length) {
        i = 0;
        lap++;
      }
    }
  };
  go();
  S.timer = setInterval(go, 200);
}
function pulse(node) {
  // a recorded song has no score to follow, so listen for its drum
  const an = live.createAnalyser(),
    d = new Uint8Array(16);
  an.fftSize = 256;
  an.smoothingTimeConstant = 0.2;
  node.connect(an);
  let slow = 0,
    last = 0,
    n = 0;
  S.timer = setInterval(() => {
    an.getByteFrequencyData(d);
    const e = d[0] + d[1] + d[2];
    if (e > slow * 1.12 + 12 && live.currentTime - last > 0.2) {
      last = live.currentTime;
      audio.onbeat?.(0, 60 + (n++ % 17));
    }
    slow += (e - slow) * 0.12;
  }, 50);
  S.unlisten = () => node.disconnect(an);
}
function silence(sec = 0.35) {
  clearInterval(S.timer);
  S.unlisten?.();
  S.unlisten = null;
  S.run++;
  const t = tune;
  tune = null;
  if (!t || !live) return;
  const now = live.currentTime,
    p = t.g.gain;
  p.cancelScheduledValues(now);
  p.setValueAtTime(p.value, now);
  p.linearRampToValueAtTime(0, now + sec);
  setTimeout(() => (t.el ? !wanted(t.el) && t.el.pause() : t.s.stop()), sec * 1000 + 30);
}
// Stopped and started again within a moment: don't let the old goodbye pause the new hello.
const wanted = (el) => S.playing && tapes[S.track]?.el === el;
function next() {
  const L = tracks.map((t) => t.id).filter((id) => id !== S.first);
  if (tapes[S.track]) tapes[S.track].el.currentTime = 0;
  S.track = L.length ? L[(L.indexOf(S.track) + 1) % L.length] : S.first;
  if (S.playing) begin();
  audio.onturn?.();
}
async function begin() {
  if (!start()) return;
  silence(0.25);
  const run = S.run,
    F = FILES[S.track];
  if (F) {
    const { el, g } = tape(S.track, F, duck);
    el.loop = !S.mix;
    g.gain.cancelScheduledValues(live.currentTime);
    g.gain.setValueAtTime(F.gain, live.currentTime);
    try {
      await el.play();
    } catch (e) {
      if (run === S.run && e.name !== "AbortError") {
        // In the mix, a song that won't load is skipped. The tunes are small and come from this site.
        if (S.mix && e.name !== "NotAllowedError" && TRACKS.silent) {
          S.track = tracks.find((t) => TRACKS[t.id])?.id || "silent";
          return begin();
        }
        S.playing = false;
        audio.onfail?.(e.name === "NotAllowedError" ? "touch" : "net");
      }
      return;
    }
    if (run !== S.run) {
      if (!wanted(el)) el.pause();
      return;
    }
    tune = { el, g };
    pulse(g);
    return;
  }
  const R = await recording(TRACKS[S.track] ? S.track : "silent").catch(() => null);
  if (!R || run !== S.run || !S.playing) return;
  const at = live.currentTime + 0.08;
  tune = emit(R.buf, duck, { loop: true, gain: 0, at, from: R.from, to: R.from + R.sec });
  tune.g.gain.setValueAtTime(0, at);
  tune.g.gain.linearRampToValueAtTime(LEVEL[S.track] ?? 1, at + 0.4);
  beats(R, at);
}
export const audio = {
  get on() {
    return S.on;
  },
  get playing() {
    return S.playing;
  },
  get track() {
    return S.track;
  },
  get vol() {
    return S.vol;
  },
  get story() {
    return !!CLIPS.santa;
  },
  get talking() {
    return !!this.clipOn;
  },
  setOn(v) {
    S.on = v;
    store.set("bhai_sound", v ? "1" : "0");
    if (!v) this.stop();
  },
  setVol(v) {
    S.vol = v;
    store.set("bhai_vol", v);
    if (live) master.gain.setTargetAtTime(v, live.currentTime, 0.03);
  },
  get mix() {
    return S.mix;
  },
  // Picking a tune plays it round and round, for this visit. "mix" goes back to all of them.
  setTrack(id) {
    if (id === (S.mix ? "mix" : S.track) && S.playing) return;
    S.mix = id === "mix";
    S.track = S.mix ? S.first : id;
    if (S.playing) begin();
  },
  // Plays this one now, and carries on with the mix after it.
  jump(id) {
    S.track = id;
    this.play();
  },
  // Music starts by itself, unless it was switched off here before. Browsers only allow
  // sound after a touch, so this is also called on the first one.
  get welcome() {
    return S.on && !S.playing && store.get("bhai_music", "1") !== "0";
  },
  choose(v) {
    store.set("bhai_music", v ? "1" : "0");
    v ? this.play() : this.stop();
  },
  // The music steps back for a moment, then returns.
  dip(sec) {
    if (!live) return;
    duck.gain.setTargetAtTime(0.1, live.currentTime, 0.2);
    duck.gain.setTargetAtTime(1, live.currentTime + sec, 0.8);
  },
  play() {
    S.on = true;
    store.set("bhai_sound", "1");
    S.playing = true;
    begin();
  },
  stop() {
    S.playing = false;
    silence();
  },
  wake() {
    if (S.on && start()) warm();
  },
  // A spoken clip: the music steps back while it talks.
  async clip(id, done) {
    if (!CLIPS[id] || !start()) return false;
    const { el } = tape(id, CLIPS[id], master);
    if (this.clipOn) this.hush();
    el.currentTime = 0;
    const end = () => {
      el.onended = null;
      this.clipOn = null;
      duck.gain.setTargetAtTime(1, live.currentTime, 0.3);
      done?.();
    };
    this.clipOn = () => {
      el.pause();
      end();
    };
    el.onended = end;
    duck.gain.setTargetAtTime(0.12, live.currentTime, 0.15);
    try {
      await el.play();
      return true;
    } catch {
      if (this.clipOn) end();
      return false;
    }
  },
  hush() {
    this.clipOn?.();
  },
  async baraat() {
    if (!S.on || !start()) return;
    const buf = await reel("x-baraat")
      .catch(() => band())
      .catch(() => null);
    if (buf) emit(buf, master);
  },
  // Fetch the long ones a little early.
  ready(k) {
    if (S.on && start()) reel("x-" + k).catch(() => {});
  }
};
const band = (sec = 11.4) => {
  const b = 0.238;
  return render(
    sec,
    2,
    (t0) => {
      for (let i = 0; i < sec / b; i++) {
        const s = i % 8,
          t = t0 + i * b;
        if ([0, 3, 4].includes(s)) dhol(t, 0, 0.42);
        if ([1, 2, 5, 6, 7].includes(s)) dhol(t, 1, 0.3);
        if (s === 7) dhol(t + b / 2, 1, 0.24);
        if (i % 2 === 0) {
          const m = [72, 72, 76, 79, 77, 76, 74, 76, 72, 72, 74, 76, 74, 72, 71, 72][((i / 2) % 16) | 0];
          santoor(mtof(m), t, 0.06);
          osc(mtof(m), t, { type: "sawtooth", a: 0.03, v: 0.03, d: b * 1.6, send: 0.4 });
        }
      }
    },
    { peak: 0.72 }
  );
};
// Only the workshop uses this. The bundler leaves it out of the site.
export const workshop = {
  start,
  PAD,
  tunes: Object.keys(TRACKS),
  perform,
  band,
  midnight: () => render(...LONG.midnight, () => sfx.midnight())
};
document.addEventListener("visibilitychange", () => {
  if (!live) return;
  if (document.hidden) {
    for (const t of Object.values(tapes)) {
      t.was = !t.el.paused;
      t.el.pause();
    }
    live.suspend().catch(() => {});
  } else {
    live
      .resume()
      .then(() => {
        for (const t of Object.values(tapes)) if (t.was) t.el.play().catch(() => {});
      })
      .catch(() => {});
  }
});
