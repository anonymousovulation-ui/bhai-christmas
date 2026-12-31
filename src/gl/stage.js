import * as THREE from "three";
import { U, TAU, clamp, lerp, damp, smooth, v3, col, canvas, tex } from "./shared.js";
import { Tree, flame, starGeometry } from "./tree.js";
import { Decor } from "./decor.js";
import { Gifts, HeroGift } from "./gifts.js";
import { Env, Particles, Train, SantaAuto, MOON } from "./env.js";
import { StampSheet, ENV, drawStamp } from "./materials.js";
import { Post, Frost } from "./post.js";

export function guessTier() {
  const q = new URLSearchParams(location.search).get("q");
  if (q !== null && q !== "") return clamp(+q | 0, 0, 3);
  const c = document.createElement("canvas").getContext("webgl2");
  if (!c) return -1;
  const d = c.getExtension("WEBGL_debug_renderer_info"),
    g = String(d ? c.getParameter(d.UNMASKED_RENDERER_WEBGL) : "").toLowerCase(),
    mem = navigator.deviceMemory || 4,
    cores = navigator.hardwareConcurrency || 4,
    half = c.getExtension("EXT_color_buffer_float") || c.getExtension("EXT_color_buffer_half_float");
  c.getExtension("WEBGL_lose_context")?.loseContext();
  if (!half || /swiftshader|llvmpipe|software/.test(g)) return 0;
  const touch = matchMedia("(pointer: coarse)").matches;
  const ad = +(g.match(/adreno[^0-9]*(\d{3})/) || [])[1] || 0,
    mali = (g.match(/mali-g(\d+)/) || [])[1];
  if (navigator.connection?.saveData || mem <= 2 || cores <= 3) return 0;
  if (/mali-[t4]|powervr|adreno[^0-9]*[34]\d\d/.test(g)) return 0;
  if (touch) {
    if (/apple/.test(g)) return 2;
    if (ad) return ad >= 640 ? 2 : 1;
    if (mali) return +mali >= 76 || +mali > 600 ? 2 : 1;
    return /immortalis|xclipse/.test(g) ? 2 : 1;
  }
  return /intel|uhd|iris/.test(g) ? 2 : 3;
}
const DPR = [1, 1.3, 1.5, 1.5];
// Phones with little memory or few cores draw at one dot per pixel.
export const modest = () => (navigator.deviceMemory || 9) <= 4 || (navigator.hardwareConcurrency || 9) <= 4;
// [sharpness, coarseness of the lens blur]
const RUNGS = [
  [1, 1],
  [0.9, 1.15],
  [0.8, 1.35],
  [0.72, 1.6],
  [0.64, 1.9],
  [0.56, 2.2]
];

export class Stage {
  constructor(host, { stamps, tier, calm = false, plain = false, on = {} }) {
    this.host = host;
    this.on = on;
    this.tools = { drawStamp };
    this.calm = calm;
    this.plain = plain;
    this.tier = tier;
    const touch = (this.touch = matchMedia("(pointer: coarse)").matches);
    this.q = { tier, touch };
    const r = (this.r = new THREE.WebGLRenderer({
      antialias: tier === 0 && !plain,
      alpha: false,
      powerPreference: "high-performance",
      stencil: false
    }));
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = tier ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.1;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.VSMShadowMap;
    r.shadowMap.autoUpdate = false;
    r.debug.checkShaderErrors = /^(localhost|127\.)/.test(location.hostname) && !/fast/.test(location.search); // asking after each one makes the phone build them one at a time
    r.domElement.setAttribute("role", "img");
    r.domElement.setAttribute("aria-label", "A 3D Christmas tree with lights, decorations and gifts under it. The gifts are also in the Gifts list.");
    host.appendChild(r.domElement);
    this.scene = new THREE.Scene();
    this.cam = new THREE.PerspectiveCamera(28, 1, 0.5, 90);
    this.last = 0;
    this.sheet = new StampSheet(stamps, tier >= 2);
    this.sheet.onshape = () => this.decor.settle();
    this.env = new Env(this.scene);
    this.env.key.shadow.mapSize.setScalar(tier >= 2 ? 1536 : 1024);
    this.tree = new Tree();
    this.decor = new Decor(this.tree, this.sheet);
    this.gifts = new Gifts(this.sheet);
    this.hero = new HeroGift(this.sheet);
    this.world = new THREE.Group();
    this.world.add(this.tree.group, this.decor.group, this.gifts.group);
    this.scene.add(this.world, this.hero.group);
    this.fx = new Particles(this.scene);
    this.train = new Train(this.fx);
    this.world.add(this.train.group);
    this.santa = new SantaAuto(this.scene, this.fx);
    this.frost = new Frost();
    this.frost.onrun = (m) => this.on.drip?.(m);
    if (tier) this.post = new Post(r, tier, touch);
    this.th = 0.35;
    this.tTh = 0.35;
    this.el = 0.15;
    this.tEl = 0.15;
    this.zoom = 1;
    this.tZoom = 1;
    this.vel = 0;
    this.dist = 30;
    this.look = v3(0, 2.7, 0);
    this.tLook = v3(0, 2.7, 0);
    this.ins = { t: 0, b: 0, r: 0 };
    this.tIns = { t: 0, b: 0, r: 0 };
    this.mode = "tree";
    this.gyro = { x: 0, y: 0, tx: 0, ty: 0 };
    this.lastTouch = -9;
    this.scale = 1;
    this.rung = 0;
    this.tweens = [];
    this.flash = 0;
    this.party = 0;
    this.snowLeft = 1;
    this.ptr = new Map();
    this.heroSpin = 0;
    this.tHeroSpin = 0;
    this.ray = new THREE.Raycaster();
    this.resize();
    this.bind();
    this.loop = this.loop.bind(this);
  }
  /* ---- building ---- */
  setTree({ theme, config, years = 1 }) {
    this.theme = theme;
    this.cfg = config;
    this.years = years;
    this.env.build(config.env, theme, this.tier);
    const outside = !this.env.indoor;
    this.tree.build(config, theme, this.q, years);
    this.tree.setSnowy(outside && config.snowMode !== "petals" && !["rooftop", "balcony"].includes(this.env.id));
    this.decor.build(config.decor, this.selected);
    this.fx.weather(config.snowMode, this.tier, this.env.indoor, theme);
    const m = this.env.mood;
    if (this.post) {
      const c = this.post.compU;
      c.uLift.value.set(...m.lift);
      c.uGain.value.set(...m.gain);
      c.uSat.value = m.sat;
      c.uExp.value = m.exp;
    } else this.r.toneMappingExposure = m.exp * 1.1;
    U.uLights.value = this.tree.lightsOn ? 1 : 0;
    this.relight();
    this.dirty();
  }
  relight() {
    this.env.fill.color.copy(this.tree.glow);
    U.uGlowK.value = this.tree.lit ? 1.5 : 0.05;
  }
  // LED strips: "tint" for colours and behaviour, otherwise their path or bulbs changed too.
  setStrips(list, tint) {
    tint ? this.tree.tintStrips(list) : this.tree.setStrips(list);
    this.relight();
    clearTimeout(this.lt);
    this.lt = setTimeout(() => this.dirty(), 500);
  }
  // A drum beat, for the lights that dance.
  beat() {
    if (U.uBeat.value > 0.6) return;
    U.uBeat.value = 1;
    U.uBeatN.value = (U.uBeatN.value + 1) % 64;
    this.beatAt = this.time || 0;
  }
  setGifts(list) {
    this.giftList = list;
    this.gifts.build(list, this.tier, 0.012);
    this.dirty();
  }
  setDecor(list, selected) {
    this.selected = selected;
    this.decor.build(list, selected);
  }
  dirty() {
    this.r.shadowMap.needsUpdate = true;
    clearTimeout(this.ct);
    this.ct = setTimeout(() => (this.wantCube = true), this.booted ? 260 : 0);
  }
  // Photograph the real scene in all six directions, for true reflections.
  probe() {
    const N = this.tier >= 2 ? 160 : 96;
    this.cubeRT ||= new THREE.WebGLCubeRenderTarget(N, {
      type: THREE.HalfFloatType,
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter
    });
    this.cube ||= new THREE.CubeCamera(0.3, 80, this.cubeRT);
    this.cube.position.set(0.6, 2.1, 4.3);
    this.pm ||= new THREE.PMREMGenerator(this.r);
  }
  reflect() {
    const old = this.pmRT;
    this.pmRT = this.pm.fromCubemap(this.cubeRT.texture);
    this.scene.environment = this.pmRT.texture;
    this.scene.environmentIntensity = 1.05;
    old?.dispose();
    ENV.uCube.value = this.cubeRT.texture;
  }
  blankSky() {
    this.probe();
    this.cube.update(this.r, new THREE.Scene());
    this.reflect();
  }
  softboxes() {
    if (!this.soft) {
      this.soft = new THREE.Group();
      for (const [x, y, z, w, h, c, k] of [
        [4.5, 5, 9, 3, 4, "#ffe2bd", 2.6],
        [-5.5, 3.6, 8, 2, 4.4, "#a9c6ff", 2.2],
        [0, 9, 4, 5, 2, "#ffffff", 1.4]
      ]) {
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(w, h),
          new THREE.MeshBasicMaterial({ color: col(c).multiplyScalar(k), side: THREE.DoubleSide, fog: false })
        );
        m.position.set(x, y, z);
        m.lookAt(0, 2, 2);
        this.soft.add(m);
      }
      this.scene.add(this.soft);
    }
  }
  capture() {
    this.wantCube = false;
    this.probe();
    this.softboxes();
    const hide = [this.decor.group, this.hero.group, this.fx.pts, this.fx.w].filter(Boolean),
      vis = hide.map((h) => h.visible);
    hide.forEach((h) => (h.visible = false));
    this.soft.visible = true;
    this.tree.face(null);
    const tm = this.r.toneMapping;
    this.r.toneMapping = THREE.NoToneMapping;
    this.cube.update(this.r, this.scene);
    this.r.toneMapping = tm;
    this.soft.visible = false;
    hide.forEach((h, i) => (h.visible = vis[i]));
    this.reflect();
  }
  /* ---- framing ---- */
  resize() {
    const w = this.host.clientWidth || innerWidth,
      h = this.host.clientHeight || innerHeight,
      cap = this.touch ? Math.sqrt([0.5, 0.8, 1.15, 1.45][this.tier] / ((w * h) / 1e6)) : 9,
      d = Math.min(devicePixelRatio || 1, this.plain ? 1 : DPR[this.tier], Math.max(1, cap)) * this.scale;
    this.w = w;
    this.h = h;
    this.r.setPixelRatio(d);
    this.r.setSize(w, h, false);
    this.cam.aspect = w / h;
    const W = Math.round(w * d),
      H = Math.round(h * d);
    this.post?.resize(W, H);
    this.frost.resize(w / h);
    this.pxH = H;
  }
  inset(o) {
    Object.assign(this.tIns, o);
    if (!this.booted) Object.assign(this.ins, this.tIns);
  }
  focusFor() {
    const T = Math.tan((this.cam.fov * Math.PI) / 360) * 2,
      free = Math.max(0.3, 1 - (this.ins.t + this.ins.b) / this.h),
      asp = (this.w - this.ins.r) / this.h;
    if (this.mode === "gift")
      return {
        d: Math.max(1.95 / (T * free), 1.45 / (T * asp)),
        l: this.heroAt.clone().setY(this.heroAt.y + (this.lookUp || 0.38)),
        ap: 34
      };
    const H = this.tree.topY + 1.0,
      need = Math.max(H / (T * free), 4.35 / (T * asp));
    if (this.mode === "place")
      return { d: Math.max(6.6 / (T * asp), 5.6 / (T * free)) * 0.92, l: v3(0, 0.7, 0), ap: 5 };
    return {
      d: need * this.zoom,
      l: v3(0, lerp(H * 0.5 - 0.42, 2.0 + (this.pan || 0), smooth(0.95, 0.6, this.zoom)), 0),
      ap: 15
    };
  }
  setMode(m) {
    this.mode = m;
    if (m === "place") {
      this.tEl = 0.86;
    } else if (m === "gift") {
      this.tEl = 0.24;
    } else {
      this.tEl = 0.15;
    }
    this.vel = 0;
  }
  resetView() {
    this.tZoom = 1;
    this.tEl = 0.15;
    this.pan = 0;
  }
  /* ---- one gift, held up close ---- */
  holdGift(d, place = true) {
    this.hero.set(d, this.tier);
    if (place) {
      this.tTh = Math.round(this.th * 1000) / 1000;
      this.heroAt = v3(Math.sin(this.tTh) * 4.7, 0.02, Math.cos(this.tTh) * 4.7);
      this.hero.group.position.copy(this.heroAt);
      this.hero.group.scale.setScalar(1);
      this.heroSpin = this.tHeroSpin = 0.42;
      this.setMode("gift");
      this.vel = 0;
    }
    this.r.shadowMap.needsUpdate = true;
  }
  dropHero() {
    this.hero.group.visible = false;
    this.setMode("tree");
    this.r.shadowMap.needsUpdate = true;
  }
  hideSlot(id) {
    const s = this.gifts.slots.find((x) => x.g.id === id);
    return s;
  }
  tween(sec, f, ease = (t) => t * t * (3 - 2 * t)) {
    if (this.calm) sec *= 0.35;
    return new Promise((ok) => this.tweens.push({ t: 0, sec, f, ease, ok }));
  }
  async unwrap(burst) {
    const h = this.hero,
      p = this.heroAt.clone();
    await this.tween(0.28, (t) => {
      h.group.rotation.z = Math.sin(t * Math.PI * 4) * 0.045 * (1 - t);
      h.group.scale.setScalar(1 + 0.03 * Math.sin(t * Math.PI));
    });
    this.on.sfx?.("ribbon");
    await this.tween(1.0, (t) => {
      h.t.untie = t;
      h.apply();
    });
    this.on.sfx?.("lid");
    this.tween(
      0.9,
      (t) => {
        h.t.open = t;
        h.apply();
        this.flash = 0.34 * Math.sin(t * Math.PI);
      },
      (t) => 1 - Math.pow(1 - t, 3)
    );
    await this.tween(0.3, () => {});
    this.fx.burst(v3(p.x, 0.62, p.z), burst, this.tier ? 190 : 80, 0.9, 0.5);
    this.fx.burst(v3(p.x, 0.6, p.z), "stars", 26, 0.6, 0.6);
    this.on.sfx?.("open");
    this.jingle(0.5);
    await this.tween(0.75, () => {});
  }
  async sendHero(slotPos) {
    // the wrapped box hops under the tree and lands in the snow
    const g = this.hero.group,
      a = g.position.clone(),
      b = slotPos || v3(0, 0, 2.2),
      s0 = g.scale.x,
      th = this.hero.group.rotation.y;
    this.setMode("tree");
    this.on.sfx?.("whoosh");
    await this.tween(
      1.05,
      (t) => {
        g.position.lerpVectors(a, b, t);
        g.position.y = lerp(a.y, b.y, t) + Math.sin(t * Math.PI) * 1.7;
        g.rotation.y = th + t * TAU;
        g.scale.setScalar(lerp(s0, 0.9, t));
      },
      (t) => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t))
    );
    this.fx.burst(v3(b.x, 0.08, b.z), this.env.indoor ? "stars" : "snow", 60, 0.7);
    this.on.sfx?.("land");
    this.hero.group.visible = false;
  }
  /* ---- delights ---- */
  jingle(k = 1) {
    this.decor.jostle(k);
  }
  shake(k = 1, dir = 0) {
    U.uGust.value.x += Math.cos(this.th) * dir * k;
    U.uGust.value.y += -Math.sin(this.th) * dir * k;
    this.decor.jostle(k * 0.9, dir);
    const amt = this.tree.snowMat.uniforms.uAmt.value;
    if (amt > 0.02 && this.snowLeft > 0.25) {
      this.fx.shed(this.tree.clumps, Math.round(240 * amt * k * this.snowLeft + 40));
      this.snowLeft = Math.max(0.05, this.snowLeft - 0.55 * k);
      this.on.sfx?.("shed");
    }
  }
  setParty(on) {
    this.partyOn = on;
    if (on) {
      this.partyAt = 0;
      this.jingle(1.4);
    }
  }
  flyAuto() {
    const ok = this.santa.fly(this.th);
    if (ok) this.on.sfx?.("auto");
    return ok;
  }
  setWord(on, word = "भाई") {
    if (on && !this.fx.word?.value) {
      const c = canvas(96, 96, (x) => {
        x.fillStyle = "#fff";
        x.textAlign = "center";
        x.textBaseline = "middle";
        x.font = "700 44px Kalam, 'Noto Sans Devanagari', sans-serif";
        x.fillText(word, 48, 52);
      });
      this.fx.word ||= { value: null };
      this.fx.word.value = tex(c);
      if (this.fx.w) this.fx.w.material.uniforms.uWord = this.fx.word;
    }
    if (this.fx.bhai) this.fx.bhai.value = on ? 1 : 0;
  }
  breathe() {
    this.frost.fill();
    this.frost.k = 0.02;
    this.frost.goal = 1;
  }
  // One firework somewhere in the sky behind the tree.
  sparkle(n = [36, 60, 80, 110][this.tier], flash = 0) {
    const H = ["#ffb84d", "#ff4f7b", "#7fd0ff", "#8dffb0", "#ffd9a0", "#c79bff"],
      a = this.th,
      w = (Math.random() - 0.5) * Math.min(9, 5.2 * this.cam.aspect + 3);
    this.fx.firework(v3(-Math.sin(a) * 5 + Math.cos(a) * w, 4.7 + Math.random() * 2.6, -Math.cos(a) * 5 - Math.sin(a) * w), H[Math.floor(Math.random() * 6)], n);
    this.flash = Math.max(this.flash, flash);
  }
  async midnight() {
    // 25 December, 00:00
    this.on.sfx?.("midnight");
    const main = this.tree.lightsOn ? 1 : 0;
    U.uLights.value = U.uStrips.value = 0;
    await this.tween(1.3, () => {});
    this.flash = 0;
    await this.tween(0.8, (t) => {
      U.uLights.value = t * 1.7 * main;
      U.uStrips.value = t * 1.5;
      this.flash = 0.3 * Math.sin(t * Math.PI);
    });
    this.jingle(1.2);
    const n = this.tier ? 12 : 6;
    for (let i = 0; i < n; i++)
      setTimeout(
        () => {
          this.sparkle(this.tier >= 2 ? 120 : 70, 0.05);
          this.on.sfx?.("boom");
        },
        i * 420 + Math.random() * 200
      );
    this.tween(5, (t) => {
      U.uLights.value = lerp(1.7, 1, t) * main;
      U.uStrips.value = lerp(1.5, 1, t);
    });
  }
  /* ---- touch ---- */
  bind() {
    const el = this.host;
    let pinch = 0,
      moved = 0,
      down = 0,
      last = null,
      drag = null;
    const uv = (e) => {
      const b = el.getBoundingClientRect();
      return [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height];
    };
    el.addEventListener("pointerdown", (e) => {
      try {
        el.setPointerCapture(e.pointerId);
      } catch {}
      this.ptr.set(e.pointerId, [e.clientX, e.clientY]);
      this.lastTouch = this.time;
      moved = 0;
      down = performance.now();
      last = uv(e);
      this.vel = 0;
      this.wiping = this.frost.goal > 0.5;
      if (this.ptr.size === 2) {
        const [a, b] = [...this.ptr.values()];
        pinch = Math.hypot(a[0] - b[0], a[1] - b[1]);
        drag = null;
      } else if (this.frost.goal < 0.5 && this.mode === "tree") {
        const h = this.pick(e.clientX, e.clientY);
        drag = this.on.grab?.(h) ? h : null;
        clearTimeout(this.hold);
        this.hold = setTimeout(() => {
          if (moved < 6 && this.ptr.size === 1) {
            down = -1e9;
            this.on.hold?.(h, e.clientX, e.clientY);
          }
        }, 620);
      }
    });
    el.addEventListener("pointermove", (e) => {
      const p = this.ptr.get(e.pointerId);
      if (!p) {
        if (e.pointerType === "mouse" && this.mode === "tree" && !this.calm)
          this.brush(e.clientX, e.clientY, 0.35, 0);
        return;
      }
      const dx = e.clientX - p[0],
        dy = e.clientY - p[1];
      this.ptr.set(e.pointerId, [e.clientX, e.clientY]);
      this.lastTouch = this.time;
      if (this.ptr.size === 2) {
        const [a, b] = [...this.ptr.values()],
          d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (pinch && this.mode === "tree") this.tZoom = clamp((this.tZoom * pinch) / d, 0.42, 1.5);
        pinch = d;
        moved = 99;
        return;
      }
      moved += Math.hypot(dx, dy);
      if (moved > 6) clearTimeout(this.hold);
      const q = uv(e);
      if (this.frost.goal > 0.5) {
        const w = this.frost.wipe(q[0], q[1], last[0], last[1]);
        this.on.wipe?.(w);
        last = q;
        return;
      }
      if (this.wiping) return;
      last = q;
      if (moved < 5) return;
      if (drag) {
        this.on.drag?.(drag, e.clientX, e.clientY);
        return;
      }
      if (this.mode === "gift") {
        this.tHeroSpin += dx * 0.011;
        return;
      }
      const k = 0.0062 * (380 / Math.min(this.w, 700));
      this.tTh -= dx * k;
      this.vel = lerp(this.vel, -dx * k * 60, 0.35);
      if (this.tZoom < 0.8) {
        this.pan = clamp((this.pan || 0) + dy * 0.0046 * this.tZoom * 1.7, -1.5, 2.6);
        this.tEl = clamp(this.tEl + dy * 0.0012, -0.03, 1.15);
      } else this.tEl = clamp(this.tEl + dy * 0.0042, -0.03, 1.15);
      if (this.mode === "tree") this.brush(e.clientX, e.clientY, 1, dx);
    });
    const up = (e) => {
      if (!this.ptr.delete(e.pointerId)) return;
      clearTimeout(this.hold);
      pinch = 0;
      const tap = e.type === "pointerup" && moved < 9 && performance.now() - down < 520;
      if (this.wiping && !tap) {
        this.wiping = false;
        return;
      }
      if (drag) {
        this.on.drop?.(drag, moved > 6);
        if (moved > 6) {
          drag = null;
          return;
        }
        drag = null;
      }
      if (tap && this.frost.goal > 0.5) {
        const q = uv(e);
        this.on.wipe?.(this.frost.wipe(q[0], q[1]));
        return;
      }
      if (tap) this.on.tap?.(this.pick(e.clientX, e.clientY), e.clientX, e.clientY);
      else if (Math.abs(this.vel) > 9.5 && this.mode === "tree") this.on.fling?.(this.vel);
    };
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener(
      "wheel",
      (e) => {
        if (this.mode !== "tree") return;
        e.preventDefault();
        this.tZoom = clamp(this.tZoom * (1 + e.deltaY * 0.0012), 0.42, 1.5);
        this.lastTouch = this.time;
      },
      { passive: false }
    );
    addEventListener("deviceorientation", (e) => {
      if (e.gamma == null || this.calm) return;
      const g = this.gyro;
      g.x0 ??= e.gamma;
      g.y0 ??= e.beta;
      g.x0 = lerp(g.x0, e.gamma, 0.012);
      g.y0 = lerp(g.y0, e.beta, 0.012);
      g.tx = clamp((e.gamma - g.x0) / 30, -1, 1);
      g.ty = clamp((e.beta - g.y0) / 30, -1, 1);
    });
    this.r.domElement.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      this.on.lost?.();
    });
  }
  aim(x, y) {
    const b = this.host.getBoundingClientRect();
    this.ray.setFromCamera(
      new THREE.Vector2(((x - b.left) / b.width) * 2 - 1, 1 - ((y - b.top) / b.height) * 2),
      this.cam
    );
    return this.ray.ray;
  }
  // Where a finger meets the outline of the tree.
  treeHit(ray) {
    const p = v3(),
      tc =
        -(ray.origin.x * ray.direction.x + ray.origin.z * ray.direction.z) /
        (ray.direction.x ** 2 + ray.direction.z ** 2);
    for (let i = 0; i < 70; i++) {
      ray.at(tc - 2.8 + i * 0.05, p);
      if (
        p.y > this.tree.shape.y0 - 0.1 &&
        p.y < this.tree.shape.y1 &&
        Math.hypot(p.x, p.z) < this.tree.radius(p.y) + 0.04
      )
        return p.clone();
    }
    return null;
  }
  groundHit(ray) {
    const t = -ray.origin.y / ray.direction.y;
    return t > 0 ? ray.at(t, v3()) : null;
  }
  pick(x, y) {
    const ray = this.aim(x, y),
      S = new THREE.Sphere(),
      out = v3(),
      hits = [],
      test = (c, r, o) => {
        S.set(c, r);
        if (ray.intersectSphere(S, out)) hits.push({ d: out.distanceTo(ray.origin), ...o });
      };
    if (this.mode === "gift") {
      test(this.heroAt.clone().setY(0.35), 0.6, { type: "hero" });
      return hits[0] || { type: "air" };
    }
    const tp = this.treeHit(ray),
      gp = this.groundHit(ray);
    if (this.mode === "place") return gp ? { type: "ground", p: gp } : { type: "air" };
    test(v3(0, this.tree.topY + 0.05, 0), 0.42, { type: "topper" });
    for (const it of this.decor.items) test(it.mid, Math.max(it.r * 1.1, 0.2), { type: "decor", item: it });
    for (const s of this.gifts.slots) test(s.mid, s.rad * 0.9, { type: "gift", id: s.g.id });
    for (const c of this.train.cars) test(c.position.clone().setY(0.25), 0.3, { type: "train" });
    if (tp) hits.push({ type: "tree", d: tp.distanceTo(ray.origin) + 0.25, p: tp });
    hits.sort((a, b) => a.d - b.d);
    if (hits.length) return { ...hits[0], treePoint: tp };
    if (!this.env.indoor && ray.direction.dot(MOON) > 0.9992) return { type: "moon" };
    if (gp && gp.length() < 9) return { type: "ground", p: gp };
    return { type: "sky" };
  }
  touchAt(p) {
    U.uTouch.value.copy(p);
  }
  brush(x, y, k, dx) {
    const p = this.treeHit(this.aim(x, y));
    if (!p) return;
    U.uTouch.value.copy(p);
    this.touchF = Math.max(this.touchF || 0, k);
    for (const it of this.decor.items) {
      if (it.mid.distanceTo(p) < 0.32 && (!it.last || this.time - it.last > 0.35)) {
        it.last = this.time;
        this.decor.poke(it, 0.5 * k, Math.sign(dx));
        this.on.strum?.(it);
      }
    }
    if (k > 0.9 && Math.random() < 0.12 && this.tree.snowMat.uniforms.uAmt.value > 0.1)
      this.fx.burst(p, "snow", 7, 0.35);
  }
  toDecor(p) {
    return { angle: Math.round((Math.atan2(p.x, p.z) * 180) / Math.PI), height: this.tree.pctOf(p.y) };
  }
  /* ---- frame ---- */
  // Build the shaders before the first frame anyone sees, without holding the page still for it.
  async warm() {
    if (!this.r.compileAsync) return;
    // A blank sky first, the same size as the real one: materials are then built once, for good,
    // rather than once without reflections and again with them.
    if (!this.scene.environment) this.blankSky();
    this.softboxes();
    this.soft.visible = true;
    this.r.setRenderTarget(this.post?.main || null);
    const done = this.r.compileAsync(this.scene, this.cam);
    this.r.setRenderTarget(null);
    this.soft.visible = false;
    await Promise.race([Promise.all([done, this.post?.ready()]), new Promise((r) => setTimeout(r, 6000))]).catch(() => {});
    this.wantCube = true;
  }
  start() {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    requestAnimationFrame(this.loop);
  }
  stop() {
    this.running = false;
  }
  loop() {
    if (!this.running) return;
    requestAnimationFrame(this.loop);
    if (document.hidden || document.body.classList.contains("covered")) return;
    const now = performance.now(),
      gap = now - this.last;
    // Screens that refresh 120 times a second would only make the phone hot. When even 45
    // is out of reach, an even 30 looks smoother than a number that keeps changing.
    if (gap < (this.steady ? 27 : 9.5)) return;
    this.last = now;
    this.govern(gap / 1000);
    this.frame(Math.min(gap / 1000, 0.09));
    this.onframe?.();
  }
  /* Keep it smooth by trading sharpness and the fineness of the blur, a rung at a time.
     Nothing you chose is ever switched off. */
  govern(dt) {
    if (!this.booted || dt > 0.6) return;
    const a = (this.pace ||= { n: 0, t: 0, slow: 0, good: 0, climb: 14, fps: 0 });
    a.n++;
    a.t += dt;
    if (a.t < 0.9) return;
    const avg = a.t / a.n;
    a.fps = 1 / avg;
    a.n = a.t = 0;
    if ((this.warm = (this.warm || 0) + 1) < 3) return; // the first moments are always heavy
    if (this.steady) {
      if (avg > 0.045 && this.rung < RUNGS.length - 1) this.setRung(this.rung + 1);
      return;
    }
    if (avg > 0.0215) {
      a.good = 0;
      if (++a.slow < 2 && avg < 0.03) return;
      a.slow = 0;
      if (a.tried) {
        a.climb *= 3; // the last step up was too much, so wait longer before trying again
        a.tried = false;
      }
      if (this.rung < RUNGS.length - 1) this.setRung(Math.min(RUNGS.length - 1, this.rung + (avg > 0.034 ? 2 : 1)));
      else if (avg > 0.0235) this.steady = true;
    } else {
      a.slow = 0;
      a.good += 0.9;
      if (a.good > 5) a.tried = false;
      if (this.rung && a.good > a.climb && this.frost.k === 0) {
        a.good = 0;
        a.tried = true;
        this.setRung(this.rung - 1);
      }
    }
  }
  setRung(i) {
    this.rung = i;
    const [scale, blur] = RUNGS[i];
    if (this.post) this.post.dofU.uStep.value = blur;
    if (scale !== this.scale) {
      this.scale = scale;
      this.resize();
    }
  }
  report() {
    return {
      fps: this.pace?.fps ? Math.round(Math.min(60, this.pace.fps)) : 0,
      sharp: Math.round(this.scale * 100),
      blur: !!this.post?.dofOn
    };
  }
  frame(dt) {
    const t = (this.time = (this.time || 0) + dt);
    U.uTime.value = t;
    for (const w of [...this.tweens]) {
      w.t = Math.min(1, w.t + dt / w.sec);
      w.f(w.ease(w.t));
      if (w.t >= 1) {
        this.tweens.splice(this.tweens.indexOf(w), 1);
        w.ok();
      }
    }
    if (!this.ptr.size) {
      if (this.vel) {
        this.tTh += this.vel * dt;
        this.vel *= Math.exp(-2.1 * dt);
        if (Math.abs(this.vel) < 0.02) this.vel = 0;
      }
      if (this.mode === "tree" && !this.calm && t - this.lastTouch > 5 && !this.selected && this.frost.goal < 0.5)
        this.tTh += dt * 0.07;
      if (this.mode === "gift" && !this.calm && t - this.lastTouch > 3 && !this.hero.t.open && !this.faceStamp)
        this.tHeroSpin += dt * 0.28;
    }
    this.th = damp(this.th, this.tTh, 11, dt);
    this.el = damp(this.el, this.tEl, 6, dt);
    this.zoom = damp(this.zoom, this.tZoom, 8, dt);
    for (const k of ["t", "b", "r"]) this.ins[k] = damp(this.ins[k], this.tIns[k], 7, dt);
    const g = this.gyro;
    g.x = damp(g.x, g.tx, 4, dt);
    g.y = damp(g.y, g.ty, 4, dt);
    const f = this.focusFor(),
      rate = this.booted ? 3.6 : 1e3;
    this.dist = damp(this.dist, f.d, rate, dt);
    this.look.set(
      damp(this.look.x, f.l.x, rate, dt),
      damp(this.look.y, f.l.y, rate, dt),
      damp(this.look.z, f.l.z, rate, dt)
    );
    const th = this.th + g.x * 0.09,
      el = clamp(this.el + g.y * 0.05, -0.04, 1.2),
      c = this.cam;
    c.position.set(
      this.look.x + Math.sin(th) * Math.cos(el) * this.dist,
      Math.max(0.35, this.look.y + Math.sin(el) * this.dist),
      this.look.z + Math.cos(th) * Math.cos(el) * this.dist
    );
    c.lookAt(this.look);
    c.near = Math.max(0.3, this.dist * 0.06);
    c.far = this.dist + 66;
    c.setViewOffset(this.w, this.h, this.ins.r / 2, (this.ins.b - this.ins.t) / 2, this.w, this.h);
    if (this.hero.group.visible && this.mode === "gift") {
      this.heroSpin = damp(this.heroSpin, this.tHeroSpin, 9, dt);
      this.hero.group.rotation.y = this.th + this.heroSpin;
      this.hero.group.position.y = 0.02;
    }
    this.touchF = damp(this.touchF || 0, 0, 3.2, dt);
    U.uTouchF.value = damp(U.uTouchF.value, this.touchF, 14, dt);
    const gs = U.uGust.value;
    gs.multiplyScalar(Math.exp(-2.4 * dt));
    if (Math.abs(this.vel) > 1.5) {
      gs.x += Math.cos(this.th) * this.vel * dt * 0.05;
      gs.y -= Math.sin(this.th) * this.vel * dt * 0.05;
    }
    this.party = damp(this.party, this.partyOn ? 1 : 0, 3, dt);
    U.uParty.value = this.party;
    U.uBeat.value *= Math.exp(-4.6 * dt);
    if (t - (this.beatAt ?? -9) > 1.6) {
      this.beat(); // no music: keep a slow time of their own
      this.beatAt = t - 0.7;
    }
    if (this.partyOn) {
      this.tTh += dt * 1.1;
      this.partyAt += dt;
      if (this.partyAt > 0.46) {
        this.partyAt = 0;
        this.decor.jostle(0.35);
        this.fx.burst(
          v3((Math.random() - 0.5) * 3, 5.6, (Math.random() - 0.5) * 3),
          Math.random() > 0.5 ? "petals" : "confetti",
          9,
          0.6
        );
      }
    }
    this.snowLeft = Math.min(
      1,
      this.snowLeft + dt * (this.cfg?.snowMode === "blizzard" ? 0.06 : this.cfg?.snowMode === "off" ? 0 : 0.018)
    );
    U.uSnow.value = damp(U.uSnow.value, this.snowLeft, 5, dt);
    this.tree.update(t, dt, this.th);
    this.tree.face(th, el);
    if (this.mode === "tree" && t - this.lastTouch > 7 && !this.ptr.size && this.tZoom > 0.8)
      this.tEl = damp(this.tEl, 0.15, 0.6, dt);
    this.decor.update(dt);
    this.env.update(t);
    if (this.calm && this.env.w) this.env.w.visible = false; // less motion: no falling snow
    this.train.update(t, dt);
    this.santa.update(dt);
    U.uPx.value = this.pxH / (2 * Math.tan((c.fov * Math.PI) / 360));
    if (this.wantCube || !this.scene.environment) this.capture();
    this.flash = damp(this.flash, 0, 3, dt);
    this.frost.tilt = this.gyro.x;
    const fk = this.frost.update(dt);
    if (this.post) {
      const u = this.post.compU,
        d = this.post.dofU;
      d.uFocus.value = damp(
        d.uFocus.value,
        this.mode === "tree"
          ? this.dist - this.tree.radius(this.look.y) * 0.8
          : this.dist - (this.mode === "gift" ? 0.3 : 0),
        8,
        dt
      );
      this.ap = damp(this.ap ?? f.ap, f.ap, 3, dt);
      const k = this.post.h / 1000;
      d.uAp.value = this.ap * k;
      d.uMax.value = Math.min(13, 12 * k + 1);
      u.uFrostK.value = fk;
      u.tFrost.value = this.frost.tex;
      u.uFlash.value = this.flash;
      this.post.render(this.scene, c);
    } else this.r.render(this.scene, c);
    this.booted = true;
  }
  photo(w, h) {
    // a clean, large still
    const keep = [this.w, this.h, { ...this.ins }];
    const f = this.frost.k;
    this.frost.k = this.frost.goal = 0;
    this.r.setPixelRatio(1);
    this.r.setSize(w, h, false);
    this.w = w;
    this.h = h;
    this.cam.aspect = w / h;
    this.post?.resize(w, h);
    this.pxH = h;
    Object.assign(this.ins, { t: h * 0.05, b: h * 0.15, r: 0 });
    const d0 = this.dist,
      z = this.zoom,
      ti = { ...this.tIns };
    this.zoom = this.tZoom;
    Object.assign(this.tIns, this.ins);
    this.dist = this.focusFor().d;
    this.frame(1e-4);
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    c.getContext("2d").drawImage(this.r.domElement, 0, 0);
    this.dist = d0;
    this.zoom = z;
    Object.assign(this.tIns, ti);
    [this.w, this.h] = keep;
    Object.assign(this.ins, keep[2]);
    this.frost.k = this.frost.goal = f;
    this.resize();
    this.frame(1e-4);
    return c;
  }
}
