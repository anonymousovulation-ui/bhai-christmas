import * as THREE from "three";
import {
  U,
  GLSL,
  TAU,
  rng,
  clamp,
  lerp,
  smooth,
  v3,
  col,
  canvas,
  tex,
  ribbonStrip,
  soften,
  dispose
} from "./shared.js";
import { moodFor } from "./moods.js";
import { Strips, STRIP } from "./strips.js";

export const FOLIAGE = {
  evergreen: { dark: "#0c2a1c", main: "#1f5a35", tip: "#5f9a4c", frost: 0.3 },
  frosted: { dark: "#12322d", main: "#2f6656", tip: "#8fc0ae", frost: 0.85 },
  emerald: { dark: "#052a20", main: "#0f6b4c", tip: "#3fae78", frost: 0.16 },
  silver: { dark: "#0c1c33", main: "#26507a", tip: "#86b3dc", frost: 0.62 },
  velvet: { dark: "#06282d", main: "#146069", tip: "#4fa6a2", frost: 0.24 },
  champagne: { dark: "#3a4a50", main: "#7c959b", tip: "#d3e2e4", frost: 1.0 },
  ivory: { dark: "#6a6f78", main: "#c3cad2", tip: "#f6f8fb", frost: 0.5 },
  blush: { dark: "#4a1830", main: "#b8527f", tip: "#ffb3cf", frost: 0.2 },
  gold: { dark: "#3d2606", main: "#a87416", tip: "#ffd977", frost: 0.1 },
  ember: { dark: "#3a0f08", main: "#9c3412", tip: "#f08a3a", frost: 0.1 },
  plum: { dark: "#1c0d33", main: "#56308a", tip: "#a884dc", frost: 0.25 },
  onyx: { dark: "#050807", main: "#16211d", tip: "#42564e", frost: 0.15 }
};
const SHAPES = {
  classic: { y0: 0.78, y1: 5.25, r: 1.95, pow: 0.86 },
  alpine: { y0: 0.74, y1: 5.75, r: 1.5, pow: 0.96 },
  spruce: { y0: 0.76, y1: 4.95, r: 2.25, pow: 0.76 },
  royal: { y0: 0.76, y1: 5.5, r: 2.05, pow: 0.86, tiers: 6 },
  pencil: { y0: 0.72, y1: 5.8, r: 1.14, pow: 0.82 },
  round: { y0: 0.8, y1: 4.7, r: 2.05, pow: 0.52 },
  cake: { y0: 0.76, y1: 5.2, r: 2.12, pow: 0.8, tiers: 3 }
};
export const LIGHTS = {
  tungsten: ["#ffb352", "#ffc470", "#ffd79a"],
  "ruby-gold": ["#ff4a3d", "#ffbe55", "#ffd08a"],
  ice: ["#bcd9ff", "#7db4ff", "#f0f6ff"],
  bazaar: ["#ff3f8c", "#ffa41c", "#20d6bd", "#ffe04a", "#8a5bff"],
  aurora: ["#3df5b8", "#5aa2ff", "#b9ffe0"],
  rainbow: ["#ff3b30", "#ff9500", "#ffe03a", "#34e06a", "#2f9bff", "#a24bff"],
  tiranga: ["#ff8a1f", "#fff6e6", "#1fbf4a"],
  candy: ["#ff2f3f", "#fff1ef"],
  gulabi: ["#ff5fa2", "#ffc0d9", "#ff8fc0"],
  purple: ["#a35bff", "#d9b3ff", "#6f3bff"],
  emerald: ["#1fe08a", "#b8ffcf", "#ffd36a"],
  neon: ["#ff2e9a", "#2ee6ff", "#b14bff"],
  diya: ["#ff7a1c", "#ffb03a", "#ff5a14"]
};
export const PATTERNS = { steady: 0, twinkle: 1, cascade: 2, breathe: 3, chase: 4, sparkle: 5, dance: 6, off: 1 };

/* ---------- Needles: every one is real geometry, lit per vertex ---------- */
function sprigGeometry(needles, wide) {
  const p = [],
    n = [],
    a = [],
    r = rng(11),
    L = 0.36;
  for (let i = 0; i < needles; i++) {
    const t = (i + r() * 0.6) / needles,
      ang = i * 2.39996 + r() * 0.3,
      z = t * L,
      c = Math.cos(ang),
      s = Math.sin(ang);
    const len = 0.15 * (1 - 0.42 * t) * (0.85 + r() * 0.3),
      lean = 0.62 + t * 0.55 + (r() - 0.5) * 0.15;
    const d = v3(c, s, 0)
      .multiplyScalar(Math.cos(lean))
      .add(v3(0, 0, Math.sin(lean)));
    const w = v3(-s, c, 0).multiplyScalar(wide * 0.5),
      b = v3(0, 0, z),
      tip = b.clone().addScaledVector(d, len);
    for (const [q, k] of [
      [b.clone().sub(w), 0],
      [b.clone().add(w), 0],
      [tip, 1]
    ]) {
      p.push(q.x, q.y, q.z);
      n.push(c, s, 0.35);
      a.push(k, t);
    }
  }
  // The woody stem.
  for (const w of [v3(0.007, 0, 0), v3(0, 0.007, 0)])
    for (const q of [w.clone().negate(), w, v3(0, 0, L)]) {
      p.push(q.x, q.y, q.z);
      n.push(0, 1, 0);
      a.push(-1, 0);
    }
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3));
  g.setAttribute("aT", new THREE.Float32BufferAttribute(a, 2));
  return g;
}

const SWAY = /* glsl */ `
vec3 sway(vec3 p, float flex, float ph){
  float t = uTime;
  vec2 w = vec2(sin(t * 1.3 + p.y * .9 + ph), cos(t * 1.07 + p.y * 1.1 + ph * 1.7)) * uWind * .028;
  w += uGust * (.55 + .45 * sin(t * 5. + ph * 3.)) * .16;
  p.xz += w * flex; p.y -= dot(w, w) * flex * 1.2;
  vec3 d = p - uTouch; float f = exp(-dot(d, d) * 5.5) * uTouchF * flex;
  p += normalize(d + vec3(0., -.35, 0.)) * f * .3;
  return p;
}`;
const LIT = /* glsl */ `
uniform vec3 uKeyDir, uKeyCol, uRimDir, uRimCol, uSkyCol, uGndCol;
vec3 ambientAt(vec3 n){ return mix(uGndCol, uSkyCol, n.y * .5 + .5); }`;

const SPILL = `
#ifdef STRIPS
${STRIP}
attribute vec4 iGlow;
vec3 spill(float y){ if (iGlow.w < .02) return vec3(0.); vec4 L = strip(iGlow.xyz, y / 5.5); return L.rgb * L.a * iGlow.w; }
#endif`;
function needleMaterial() {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: {
      ...U,
      uDark: { value: col("#0c2a1c") },
      uMain: { value: col("#1f5a35") },
      uTip: { value: col("#5f9a4c") },
      uFrost: { value: 0.3 }
    },
    vertexShader:
      GLSL +
      SWAY +
      LIT +
      SPILL +
      /* glsl */ `
      attribute vec2 aT; attribute vec4 iPos, iQuat, iData, iLight; // iData: ao, flex, phase, string height
      uniform vec3 uDark, uMain, uTip; uniform float uFrost, uSnow;
      varying vec3 vC;
      void main(){
        vec3 p = qrot(iQuat, position * iPos.w) + iPos.xyz, n = qrot(iQuat, normal);
        p = sway(p, iData.y, iData.z * 6.283);
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        vec3 V = normalize(cameraPosition - (modelMatrix * vec4(p, 1.)).xyz);
        vec3 vol = normalize(vec3(p.x, .55, p.z)), N = normalize(mix(n, vol, .5));
        float ao = iData.x, tip = max(aT.x, 0.), rnd = h11(iData.z * 91.7);
        vec3 alb = mix(uDark, uMain, .25 + .75 * tip * (.5 + .5 * aT.y));
        alb = mix(alb, uTip, tip * aT.y * aT.y * (.25 + .5 * rnd) * ao);
        alb *= .8 + .4 * rnd; if (aT.x < -.5) alb = vec3(.10, .055, .03);
        float fr = uFrost * uSnow * sst(-.1, .75, n.y + (rnd - .5) * .6) * tip * sst(.35, .9, ao);
        alb = mix(alb, vec3(.78, .86, .97), clamp(fr, 0., 1.));
        float shade = ao * ao;
        vec3 c = alb * ambientAt(N) * (.35 + .65 * ao);
        c += alb * uKeyCol * max(0., (dot(N, uKeyDir) + .35) / 1.35) * shade * 1.1;
        // Light passing through thin needles from behind.
        float thru = pow(clamp(dot(V, -normalize(uRimDir + N * .35)), 0., 1.), 2.5);
        c += (alb * .7 + uTip * .22) * uRimCol * (thru * 1.5 + max(0., dot(N, uRimDir)) * .55) * shade;
        c += uKeyCol * pow(clamp(dot(n, normalize(uKeyDir + V)), 0., 1.), 24.) * .10 * tip * ao;
        c += (alb * 1.15 + .012) * iLight.rgb * twinkle(iLight.a, iData.w) * (.55 + .45 * tip);
        #ifdef STRIPS
        c += (alb * 1.2 + .014) * spill(iPos.y) * (.5 + .5 * tip);
        #endif
        vC = fogged(c, length(mv.xyz));
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `varying vec3 vC; void main(){ gl_FragColor = vec4(vC, 1.);
#include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`
  });
}

function snowClumpMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { ...U, uAmt: { value: 0.3 } },
    vertexShader:
      GLSL +
      SWAY +
      LIT +
      SPILL +
      /* glsl */ `
      attribute vec4 iPos, iQuat, iData, iLight; uniform float uAmt, uSnow; varying vec3 vC;
      void main(){
        float a = uAmt * uSnow, k = sst(iData.x - .12, iData.x + .12, a) * step(.03, a);
        vec3 s = vec3(.7 + .5 * h11(iData.z * 13.), k, 1.) * iPos.w * sst(0., .1, k);
        vec3 p = qrot(iQuat, position * s) + iPos.xyz, n = normalize(qrot(iQuat, normal));
        p = sway(p, iData.y, iData.z * 6.283);
        vec4 mv = modelViewMatrix * vec4(p, 1.); vec3 V = normalize(cameraPosition - p);
        vec3 alb = vec3(.86, .91, .99);
        vec3 c = alb * ambientAt(n) * 1.15 + alb * uKeyCol * max(0., (dot(n, uKeyDir) + .45) / 1.45) * .95;
        c += vec3(.62, .76, 1.) * uRimCol * (pow(clamp(dot(V, -normalize(uRimDir + n * .5)), 0., 1.), 2.) * .8 + max(0., dot(n, uRimDir)) * .5);
        c += alb * iLight.rgb * twinkle(iLight.a, iData.w) * .75;
        #ifdef STRIPS
        c += alb * spill(iPos.y) * .7;
        #endif
        vC = fogged(c, length(mv.xyz)); gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `varying vec3 vC; void main(){ gl_FragColor = vec4(vC, 1.);
#include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`
  });
}

/* ---------- Glowing things ---------- */
export function haloMaterial(spikes = 0) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { ...U, uK: { value: 1 }, uNear: { value: 0.12 } },
    defines: { SPIKES: spikes },
    vertexShader:
      GLSL +
      /* glsl */ `attribute vec4 iPos, iCol; attribute vec2 iTw; varying vec2 vU; varying vec3 vC; uniform float uK, uNear;
      void main(){ vU = position.xy * 2.; vec4 mv = modelViewMatrix * vec4(iPos.xyz, 1.);
        float t = twinkle(iTw.x, iTw.y); if (iTw.y < 0.) t = 1.;
        mv.xyz += normalize(-mv.xyz) * uNear; mv.xy += position.xy * iPos.w * (.7 + .3 * t);
        vC = iCol.rgb * iCol.a * t * uK * exp(-uFogD * uFogD * dot(mv.xyz, mv.xyz)); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying vec2 vU; varying vec3 vC; void main(){ float d = length(vU); if (d > 1.) discard;
      float g = pow(1. - d, 3.) * .6 + pow(max(0., 1. - d * 3.2), 2.);
      #if SPIKES > 0
      float a = atan(vU.y, vU.x); g += pow(abs(cos(a * 2.)), 60.) * pow(1. - d, 2.) * .9 + pow(abs(cos(a * 2. + .785)), 90.) * pow(1. - d, 4.) * .5;
      #endif
      gl_FragColor = vec4(vC * g, 1.);
#include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`
  });
}
const quad = () => {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute(
    "position",
    new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3)
  );
  g.setIndex([0, 1, 2, 0, 2, 3]);
  return g;
};
// list: [{p:[x,y,z], s:size, c:Color, a:strength, ph, u}] ; u<0 means it never twinkles.
export function halos(list, spikes) {
  const g = quad(),
    P = [],
    C = [],
    T = [];
  for (const h of list) {
    P.push(...h.p, h.s);
    C.push(h.c.r, h.c.g, h.c.b, h.a ?? 1);
    T.push(h.ph ?? 0, h.u ?? -1);
  }
  g.setAttribute("iPos", new THREE.InstancedBufferAttribute(new Float32Array(P), 4));
  g.setAttribute("iCol", new THREE.InstancedBufferAttribute(new Float32Array(C), 4));
  g.setAttribute("iTw", new THREE.InstancedBufferAttribute(new Float32Array(T), 2));
  g.instanceCount = list.length;
  const m = new THREE.Mesh(g, haloMaterial(spikes));
  m.frustumCulled = false;
  m.renderOrder = 5;
  return m;
}
export function flame(h = 0.3, w = h * 0.55) {
  const g = new THREE.PlaneGeometry(1, 1);
  g.translate(0, 0.5, 0);
  const m = new THREE.Mesh(
    g,
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: U.uTime,
        uSize: { value: new THREE.Vector2(w, h) },
        uSeed: { value: Math.random() * 9 },
        uLean: { value: 0 },
        uOn: { value: 1 }
      },
      vertexShader: `uniform vec2 uSize; uniform float uLean; varying vec2 vU; void main(){ vU = uv; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); vec2 up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xy + vec2(1e-4, 0.)); vec2 rt = vec2(up.y, -up.x);
      mv.xy += rt * (position.x * uSize.x * 2. + uLean * uv.y * uv.y * uSize.y) + up * position.y * uSize.y * 1.25; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform float uTime, uSeed, uOn; varying vec2 vU; float sst(float a, float b, float x){ float t = clamp((x - a) / (b - a), 0., 1.); return t * t * (3. - 2. * t); } void main(){ float t = uTime * 1.6 + uSeed; vec2 p = vec2((vU.x - .5) * 2., vU.y);
      p.x += (sin(t * 3.1 + p.y * 5.) * .10 + sin(t * 7.3 + p.y * 9.) * .04) * p.y; float w = .46 * pow(max(0., 1. - p.y), .62) * sst(-.02, .22, p.y) + .012;
      float d = abs(p.x) / w; float body = sst(1., .25, d) * sst(1., .86, p.y); float core = sst(.75, .0, d) * sst(.85, .1, p.y);
      vec3 c = mix(vec3(1., .26, .03), vec3(1., .74, .26), core) * body * 5. + vec3(1., .93, .72) * core * core * 6.; c += vec3(.1, .22, 1.) * sst(.2, .0, p.y) * body * .7;
      c += vec3(1., .5, .16) * exp(-6. * dot(p - vec2(0., .35), p - vec2(0., .35))) * .35; gl_FragColor = vec4(c * uOn, 1.);
#include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`
    })
  );
  m.frustumCulled = false;
  m.renderOrder = 6;
  return m;
}

/* ---------- The tree ---------- */
const SLICES = 14;
export class Tree {
  constructor() {
    this.group = new THREE.Group();
    this.needles = needleMaterial();
    this.snowMat = snowClumpMaterial();
    this.needles.userData.keep = this.snowMat.userData.keep = true;
    this.bulbs = [];
    this.spin = [];
    this.strips = new Strips(this, SWAY);
    this.shape = SHAPES.classic;
    this.topY = 5.4;
  }
  // Radius of the tree's outline at a given height.
  radius(y) {
    const s = this.shape,
      k = clamp((s.y1 - y) / (s.y1 - s.y0), 0, 1);
    let r = s.r * this.lush * Math.pow(k, s.pow);
    if (s.tiers) {
      const f = (k * s.tiers) % 1;
      r *= s.tiers < 4 ? 0.54 + 0.54 * Math.pow(f, 0.9) : 0.76 + 0.32 * Math.pow(f, 0.8);
    }
    return r;
  }
  yOf(pct) {
    return lerp(this.shape.y0 + 0.14, this.shape.y1 - 0.28, clamp((pct - 14) / 76, 0, 1));
  }
  pctOf(y) {
    return clamp(Math.round(14 + (76 * (y - this.shape.y0 - 0.14)) / (this.shape.y1 - 0.42 - this.shape.y0)), 14, 90);
  }

  build(cfg, theme, q, years = 1) {
    this.lowGlow = !q.tier;
    this.q = q;
    this.mood = moodFor(theme);
    this.group.remove(this.strips.group);
    for (const c of [...this.group.children]) dispose(c);
    this.spin = [];
    this.flames = [];
    const base = SHAPES[cfg.shape] || SHAPES.classic,
      grow = 1 + Math.min(Math.max(years - 1, 0), 8) * 0.03; // one ring wider, a little taller, every year
    this.shape = { ...base, y1: base.y1 * grow, r: base.r * grow };
    this.lush = clamp(Number(cfg.density) || 100, 80, 125) / 100;
    const fol = FOLIAGE[cfg.foliage] || FOLIAGE.evergreen,
      nu = this.needles.uniforms;
    nu.uDark.value.set(fol.dark);
    nu.uMain.value.set(fol.main);
    nu.uTip.value.set(fol.tip);
    this.frost = cfg.frost === undefined || cfg.frost === null ? fol.frost : clamp(+cfg.frost / 100 || 0, 0, 1);
    this.sash = cfg.sash;
    this.setSnowy(this.snowy ?? true);
    U.uPat.value = PATTERNS[cfg.lightPattern] ?? 1;
    U.uPatS.value = clamp(+cfg.lightSpeed || 1, 0.25, 3);
    this.lightsOn = cfg.lightPattern !== "off";
    this.bulbSize = clamp(+cfg.lightSize || 1, 0.6, 2.2);

    // 1. The string of lights comes first, because the needles are lit by it.
    const S = this.shape,
      H = S.y1 - S.y0,
      pal = (cfg.lightColor === "mine" && cfg.lightMine?.length ? cfg.lightMine : LIGHTS[cfg.lightColor] || LIGHTS.tungsten).map(col),
      count = q.tier ? 128 : 80,
      bulbs = [];
    for (let i = 0; i < count; i++) {
      const u = 1 - Math.pow(1 - (i + 0.5) / count, 0.62),
        y = lerp(S.y0 + 0.16, S.y1 - 0.2, u),
        a = Math.sqrt(1 - u + 0.02) * 46 + (i % 2) * 0.12,
        r = this.radius(y) * 0.985 + 0.02;
      bulbs.push({
        p: [Math.cos(a) * r, y - 0.03 + Math.sin(i * 2.7) * 0.05, Math.sin(a) * r],
        c: pal[i % pal.length],
        ph: (i * 0.6180339) % 1,
        u
      });
    }
    this.bulbs = bulbs;
    const avg = pal.reduce((s, c) => s.add(c), col(0)).multiplyScalar(1 / pal.length);
    this.glow = avg;
    U.uGlow.value.copy(avg);

    // 2. Grow branches in whorls, then dress every twig with needles.
    const R = rng(4242),
      iPos = [],
      iQuat = [],
      iData = [],
      iLight = [],
      sPos = [],
      sQuat = [],
      sData = [],
      sLight = [];
    const Z = v3(0, 0, 1),
      Y = v3(0, 1, 0),
      dir = v3(),
      side = v3(),
      p = v3(),
      quat = new THREE.Quaternion(),
      tw = v3(),
      roll = new THREE.Quaternion();
    const lit = (x, y, z) => {
      let r = 0,
        g = 0,
        b = 0,
        best = 9,
        ph = 0,
        uu = 0;
      for (const L of bulbs) {
        const dx = L.p[0] - x,
          dy = L.p[1] - y,
          dz = L.p[2] - z,
          d = dx * dx + dy * dy + dz * dz;
        if (d > 0.5) continue;
        const w = (0.062 / (d + 0.014)) * (1 - d / 0.5);
        r += L.c.r * w;
        g += L.c.g * w;
        b += L.c.b * w;
        if (d < best) {
          best = d;
          ph = L.ph;
          uu = L.u;
        }
      }
      return [Math.min(r, 3.4), Math.min(g, 3.4), Math.min(b, 3.4), ph, uu];
    };
    const put = (x, y, z, d, scale, flex) => {
      const env = this.radius(y) || 0.05,
        rr = Math.hypot(x, z),
        out = clamp(rr / Math.max(env, 0.12), 0, 1.15);
      if ((out < 0.4 && y < S.y1 - 0.7) || y < 0.44) return;
      quat.setFromUnitVectors(Z, d);
      roll.setFromAxisAngle(Z, R() * TAU);
      quat.multiply(roll);
      const ao = clamp(0.17 + 0.9 * Math.pow(out, 1.8), 0.16, 1),
        l = lit(x, y, z);
      iPos.push(x, y, z, scale * ss);
      iQuat.push(quat.x, quat.y, quat.z, quat.w);
      iData.push(ao, flex, R(), l[4]);
      iLight.push(l[0], l[1], l[2], l[3]);
    };
    const ss = q.tier >= 2 ? 1.06 : q.tier ? 1.28 : 1.5,
      dens = q.tier >= 2 ? 1 : q.tier ? 0.84 : 0.72,
      whorls = Math.round(25 * dens * (S.tiers ? 1.08 : 1));
    for (let w = 0; w < whorls; w++) {
      const f = w / (whorls - 1),
        yb = lerp(S.y0 + 0.08, S.y1 - 0.22, 1 - Math.pow(1 - f, 1.12)),
        env = this.radius(yb),
        nb = Math.max(4, Math.round(lerp(13, 6, f) * (0.7 + 0.3 * dens)));
      for (let b = 0; b < nb; b++) {
        const az = w * 1.37 + (b / nb) * TAU + (R() - 0.5) * 0.35,
          L = env * (0.9 + R() * 0.2),
          rise = Math.max(lerp(-0.2, 0.75, Math.pow(f, 1.4)) + (R() - 0.5) * 0.4, f < 0.12 ? -0.06 : -0.4),
          curl = lerp(0.55, 0.1, f);
        let x = Math.cos(az) * 0.05,
          y = yb + (R() - 0.5) * 0.26,
          z = Math.sin(az) * 0.05,
          s = 0,
          nextM = L * 0.3,
          nextT = L * 0.24,
          sd = 1;
        const step = 0.045,
          n = Math.max(3, Math.ceil(L / step));
        for (let k = 0; k < n; k++) {
          s = k / n;
          const pitch = rise - 0.34 * Math.sin(s * 2.4) * (1 - f) + curl * s * s,
            ca = Math.cos(pitch);
          dir.set(Math.cos(az) * ca, Math.sin(pitch), Math.sin(az) * ca);
          x += (dir.x * L) / n;
          y += (dir.y * L) / n;
          z += (dir.z * L) / n;
          const at = s * L;
          if (at >= nextM) {
            nextM += 0.19 / dens;
            put(x, y, z, dir, 1.05 - 0.25 * s, 0.15 + s * 0.85);
          }
          if (at >= nextT) {
            nextT += 0.15 / dens;
            sd = -sd;
            const tl = Math.min(0.62, (1 - s) * L * 0.6 + 0.1);
            side.crossVectors(Y, dir).normalize().multiplyScalar(sd);
            tw.copy(dir)
              .multiplyScalar(0.72)
              .addScaledVector(side, 0.78 + R() * 0.15);
            tw.y -= 0.06 + R() * 0.1;
            tw.normalize();
            for (let q2 = 0.03; q2 < tl; q2 += 0.23 / dens)
              put(
                x + tw.x * q2,
                y + tw.y * q2,
                z + tw.z * q2,
                tw,
                0.95 - 0.35 * (q2 / tl) * (tl > 0.3 ? 1 : 0.4),
                0.2 + s * 0.8
              );
          }
          if (k > n * 0.5 && R() < 0.2) {
            const l = lit(x, y, z);
            quat.setFromUnitVectors(Z, dir);
            roll.setFromAxisAngle(Z, (R() - 0.5) * 0.5);
            quat.multiply(roll);
            sPos.push(x, y + 0.045, z, 0.62 + R() * 0.62);
            sQuat.push(quat.x, quat.y, quat.z, quat.w);
            sData.push(R(), 0.15 + s * 0.85, R(), l[4]);
            sLight.push(l[0], l[1], l[2], l[3]);
          }
        }
        put(x, y, z, dir, 0.85, 1);
      }
    }
    for (let k = 0; k < 9; k++) {
      const a = k * 2.4;
      put(
        Math.cos(a) * 0.015,
        S.y1 - 0.42 + k * 0.035,
        Math.sin(a) * 0.015,
        tw.set(Math.cos(a) * 0.55, 0.9, Math.sin(a) * 0.55).normalize(),
        0.7,
        0.4
      );
    }
    const inst = (geo, P, Q, D, L, mat) => {
      for (const [n, a] of [
        ["iPos", P],
        ["iQuat", Q],
        ["iData", D],
        ["iLight", L]
      ])
        geo.setAttribute(n, new THREE.InstancedBufferAttribute(new Float32Array(a), 4));
      geo.instanceCount = P.length / 4;
      const m = new THREE.Mesh(geo, mat);
      m.frustumCulled = false;
      this.group.add(m);
      return m;
    };
    this.sprigs = iPos.length / 4;
    // Needles are grown in slices around the trunk, so the ones hidden behind the tree can be skipped.
    const geo = sprigGeometry(
        q.tier >= 2 ? (q.touch ? 38 : 46) : q.tier ? 34 : 24,
        q.tier >= 2 ? (q.touch ? 0.0152 : 0.0135) : 0.02
      ),
      bins = Array.from({ length: SLICES + 1 }, () => [[], [], [], []]);
    for (let i = 0; i < this.sprigs; i++) {
      const x = iPos[i * 4],
        y = iPos[i * 4 + 1],
        z = iPos[i * 4 + 2],
        crown = y > S.y1 - 1 || Math.hypot(x, z) < 0.3,
        b = bins[crown ? SLICES : Math.floor(((Math.atan2(x, z) + TAU) % TAU) / (TAU / SLICES)) % SLICES];
      [iPos, iQuat, iData, iLight].forEach((A, k) => b[k].push(...A.slice(i * 4, i * 4 + 4)));
    }
    this.slices = bins.map((b, i) => {
      const g = new THREE.InstancedBufferGeometry();
      for (const n of ["position", "normal", "aT"]) g.setAttribute(n, geo.attributes[n]);
      const m = inst(g, ...b, this.needles);
      m.userData.at = i < SLICES ? ((i + 0.5) / SLICES) * TAU : null;
      return m;
    });

    const blob = new THREE.IcosahedronGeometry(0.105, q.tier >= 3 && !q.touch ? 2 : 1),
      bp = blob.attributes.position; // a soft lump of settled snow
    for (let i = 0; i < bp.count; i++) {
      const x = bp.getX(i),
        y = bp.getY(i),
        z = bp.getZ(i),
        k = 1 + 0.16 * Math.sin(x * 60) * Math.cos(z * 47);
      bp.setXYZ(i, x * 0.78 * k, Math.max(-0.012, y * 0.62 * k), z * 1.35 * k);
    }
    // Rounded shading, however few points the lump has.
    const bn = blob.attributes.normal,
      nv = v3();
    for (let i = 0; i < bp.count; i++) {
      nv.set(bp.getX(i) / 0.61, bp.getY(i) / 0.38, bp.getZ(i) / 1.82).normalize();
      bn.setXYZ(i, nv.x, nv.y, nv.z);
    }
    const bg = new THREE.InstancedBufferGeometry();
    bg.setAttribute("position", bp);
    bg.setAttribute("normal", blob.attributes.normal);
    this.snowMesh = inst(bg, sPos, sQuat, sData, sLight, this.snowMat);
    this.plants = [...this.slices.map((m) => [m, 0.45, 0.13]), [this.snowMesh, 0, 0.15]].map(([m, len, rad]) => {
      const a = m.geometry.attributes;
      return { m, len, rad, pos: a.iPos.array.slice(), data: a.iData.array.slice(), quat: a.iQuat.array, bent: false };
    });
    this.clumps = sPos;

    // 3. A dark heart so you never see straight through, and something that casts the shadow.
    const pts = [];
    for (let i = 0; i <= 14; i++) {
      const y = lerp(S.y0 + 0.12, S.y1 - 0.35, i / 14);
      pts.push(new THREE.Vector2(Math.max(0.02, this.radius(y) * 0.44 - 0.05), y));
    }
    const core = new THREE.Mesh(
      new THREE.LatheGeometry(pts, 20),
      new THREE.ShaderMaterial({
        side: THREE.DoubleSide,
        uniforms: { ...U, uC: { value: col(fol.dark).lerp(col(fol.main), 0.35) } },
        vertexShader:
          "varying float vD; varying vec3 vQ; void main(){ vQ = position; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }",
        fragmentShader:
          GLSL +
          `varying float vD; varying vec3 vQ; uniform vec3 uC, uGlow; uniform float uGlowK; uniform sampler2D uNoise; void main(){ float a = atan(vQ.x, vQ.z); float n = texture2D(uNoise, vec2(a * 1.3, vQ.y * .55)).g * texture2D(uNoise, vec2(a * 5., vQ.y * .9)).r; 
        vec3 c = mix(uC, vec3(dot(uC, vec3(.33))), .35) * (.3 + 1.2 * n);
        // Lights deep inside, half hidden: a soft glow on the inner boughs, and a few small points.
        float in1 = texture2D(uNoise, vec2(a * .8, vQ.y * .16 + .3)).r; c += (uC * 2.2 + .012) * uGlow * uGlowK * sst(.3, .75, in1) * 1.1;
        vec2 g = vec2(a * 3.1831, vQ.y * 2.6), id = floor(g); float r = h11(dot(id, vec2(12.7, 57.3))); vec2 q = fract(g) - .5 - (vec2(h11(r * 71.), h11(r * 37.)) - .5) * .6; float p = step(.42, r) * exp(-dot(q, q) * mix(22., 80., h11(r * 19.))); c += uGlow * uGlowK * p * (.55 + .45 * sin(uTime * (.6 + r) + r * 40.)) * 1.1;
        gl_FragColor = vec4(fogged(c, vD), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
      })
    );
    this.group.add(core);
    const sp = [];
    for (let i = 0; i <= 26; i++) {
      const y = lerp(S.y0 - 0.02, S.y1, i / 26);
      sp.push(new THREE.Vector2(this.radius(y) * (0.86 + 0.14 * (i % 2)), y));
    }
    const caster = new THREE.Mesh(
      new THREE.LatheGeometry(sp, 22),
      new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide })
    );
    caster.castShadow = true;
    const cg = caster.geometry.attributes.position,
      cr = rng(3);
    for (let i = 0; i < cg.count; i++) {
      const k = 0.86 + cr() * 0.26;
      cg.setX(i, cg.getX(i) * k);
      cg.setZ(i, cg.getZ(i) * k);
    }
    this.group.add(caster);

    this.trunk();
    this.lights(bulbs);
    this.garland(cfg.garland, q);
    this.topper(cfg.topper);
    this.mainGlow = this.glow.clone();
    this.setStrips(cfg.strips || []);
    this.group.add(this.strips.group);
    return this;
  }
  // Puts strips on, or changes where they run, without growing the tree again.
  setStrips(list) {
    this.strips.build(list, this.q);
    const on = list.length > 0 && this.q.tier > 0;
    for (const m of [this.needles, this.snowMat])
      if (!!m.defines?.STRIPS !== on) {
        m.defines = on ? { STRIPS: 1 } : {};
        m.needsUpdate = true;
      }
    if (on)
      for (const P of this.plants)
        P.m.geometry.setAttribute("iGlow", new THREE.InstancedBufferAttribute(this.strips.spill(P.pos), 4));
    this.blend();
  }
  tintStrips(list) {
    this.strips.tint(list);
    this.blend();
  }
  // The colour the whole tree gives off, for everything standing near it.
  blend() {
    const s = this.strips,
      k = Math.min(0.75, s.power * 0.25);
    this.glow = this.lightsOn ? this.mainGlow.clone().lerp(s.avg, k) : s.power ? s.avg.clone() : this.mainGlow.clone();
    this.lit = this.lightsOn || s.power > 0;
    U.uGlow.value.copy(this.glow);
  }
  setSnowy(on) {
    this.snowy = on;
    const f = on ? this.frost : this.frost > 0.5 ? this.frost * 0.8 : 0;
    this.needles.uniforms.uFrost.value = f * 0.9;
    this.snowMat.uniforms.uAmt.value = f;
  }

  trunk() {
    const bark = tex(
      canvas(128, 256, (x, w, h) => {
        const r = rng(5);
        x.fillStyle = "#4a3020";
        x.fillRect(0, 0, w, h);
        for (let i = 0; i < 420; i++) {
          x.fillStyle = r() > 0.5 ? "rgba(20,11,6,.4)" : "rgba(140,96,62,.28)";
          x.fillRect(r() * w, r() * h, 1 + r() * 4, 14 + r() * 46);
        }
      }),
      { srgb: true, repeat: [2, 1] }
    );
    const t = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.19, 1.3, 14),
      new THREE.MeshStandardMaterial({ map: bark, bumpMap: bark, bumpScale: 2, roughness: 0.95 })
    );
    t.position.y = 0.6;
    t.castShadow = true;
    this.group.add(t);
    // A hand-woven cane basket, the kind every Indian home has somewhere.
    const weave = canvas(256, 128, (x, w, h) => {
      x.fillStyle = "#4b2d14";
      x.fillRect(0, 0, w, h);
      const c = 16,
        r2 = 12;
      for (let j = 0; j < h / r2; j++)
        for (let i = 0; i < w / c; i++) {
          const over = (i + j) % 2,
            X = i * c,
            Yy = j * r2,
            g = x.createLinearGradient(X, Yy, X, Yy + r2);
          const a = over ? ["#e0b070", "#b67c3c", "#6b431d"] : ["#a4703a", "#84562a", "#4b2d14"];
          g.addColorStop(0, a[2]);
          g.addColorStop(0.35, a[0]);
          g.addColorStop(0.7, a[1]);
          g.addColorStop(1, a[2]);
          x.fillStyle = g;
          x.beginPath();
          (x.roundRect || x.rect).call(x, X - (over ? 1.5 : -1.5), Yy + 0.7, c + (over ? 3 : -3), r2 - 1.4, 4);
          x.fill();
        }
    });
    const wt = tex(weave, { srgb: true, repeat: [5, 1] }),
      wb = tex(weave, { repeat: [5, 1] });
    const prof = [
      [0.4, 0],
      [0.47, 0.03],
      [0.55, 0.3],
      [0.58, 0.46],
      [0.56, 0.47],
      [0.5, 0.42]
    ].map(([a, b]) => new THREE.Vector2(a, b));
    const basket = new THREE.Mesh(
      new THREE.LatheGeometry(prof, 40),
      new THREE.MeshStandardMaterial({ map: wt, bumpMap: wb, bumpScale: 4, roughness: 0.62, side: THREE.DoubleSide })
    );
    basket.castShadow = basket.receiveShadow = true;
    const rimPts = Array.from({ length: 121 }, (_, i) => {
      const a = (i / 120) * TAU;
      return v3(
        Math.cos(a) * (0.575 + 0.012 * Math.sin(a * 30)),
        0.47 + 0.014 * Math.cos(a * 30),
        Math.sin(a) * (0.575 + 0.012 * Math.sin(a * 30))
      );
    });
    const rim = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rimPts, true), 160, 0.026, 7, true),
      new THREE.MeshStandardMaterial({ color: "#c08a48", roughness: 0.55 })
    );
    rim.castShadow = true;
    const soil = new THREE.Mesh(
      new THREE.CircleGeometry(0.54, 24).rotateX(-Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: "#2a1a10", roughness: 1 })
    );
    soil.position.y = 0.42;
    const sash = new THREE.Mesh(
      new THREE.CylinderGeometry(0.556, 0.522, 0.11, 48, 1, true),
      new THREE.MeshStandardMaterial({
        color: /^#[0-9a-f]{6}$/i.test(this.sash || "") ? this.sash : this.mood.sash,
        roughness: 0.42,
        metalness: 0.15,
        side: THREE.DoubleSide
      })
    );
    sash.position.y = 0.24;
    this.group.add(basket, rim, soil, sash);
  }

  lights(bulbs) {
    if (!this.lightsOn) return;
    const Z = this.bulbSize;
    const g = new THREE.InstancedBufferGeometry(),
      s = new THREE.IcosahedronGeometry(0.03 * Z, 1);
    g.setAttribute("position", s.attributes.position);
    g.setAttribute("normal", s.attributes.normal);
    const P = [],
      C = [],
      T = [];
    for (const b of bulbs) {
      P.push(...b.p, 1);
      C.push(b.c.r, b.c.g, b.c.b, 1);
      T.push(b.ph, b.u);
    }
    g.setAttribute("iPos", new THREE.InstancedBufferAttribute(new Float32Array(P), 4));
    g.setAttribute("iCol", new THREE.InstancedBufferAttribute(new Float32Array(C), 4));
    g.setAttribute("iTw", new THREE.InstancedBufferAttribute(new Float32Array(T), 2));
    g.instanceCount = bulbs.length;
    const m = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({
        uniforms: U,
        vertexShader:
          GLSL +
          SWAY +
          `attribute vec4 iPos, iCol; attribute vec2 iTw; varying vec3 vC; varying vec3 vN, vV; void main(){ vec3 p = position * vec3(1., 1.35, 1.) + sway(iPos.xyz, .9, iTw.x * 6.28); vec4 mv = modelViewMatrix * vec4(p, 1.); vN = normalMatrix * normal; vV = -mv.xyz; float t = twinkle(iTw.x, iTw.y); vC = iCol.rgb * iCol.rgb * (.25 + 11. * t) + vec3(1., .9, .75) * t * 1.6; gl_Position = projectionMatrix * mv; }`,
        fragmentShader: `varying vec3 vC, vN, vV; void main(){ float f = max(0., dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(vC * (.35 + .9 * f * f), 1.);
#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`
      })
    );
    m.frustumCulled = false;
    this.group.add(m);
    this.halo = halos(bulbs.map((b) => ({ p: b.p, s: 0.42 * (0.55 + 0.45 * Z), c: b.c, a: 0.5, ph: b.ph, u: b.u })));
    this.halo.material.uniforms.uK.value = this.lowGlow ? 0.4 : 1;
    this.group.add(this.halo);
  }

  garland(id, q) {
    if (!id || id === "none") return;
    const S = this.shape,
      pts = [],
      turns = 4.3,
      N = 260;
    for (let i = 0; i <= N; i++) {
      const u = i / N,
        y = lerp(S.y0 + 0.34, S.y1 - 0.5, u),
        a = -u * TAU * turns + 1,
        sag = Math.pow(Math.abs(Math.sin(u * turns * Math.PI * 3.5)), 1.4);
      const yy = y - sag * 0.13 * (1 - u * 0.6);
      pts.push(
        v3(Math.cos(a), 0, Math.sin(a))
          .multiplyScalar(this.radius(yy) + (id === "ribbon" ? 0.05 : 0.07))
          .setY(yy)
      );
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    if (id === "ribbon") {
      const up = pts.map((p) =>
        v3(p.x, this.radius(p.y) * 1.7, p.z)
          .normalize()
          .cross(v3(p.x, 0, p.z).normalize())
          .cross(v3(p.x, 0, p.z).normalize())
          .negate()
          .lerp(v3(0, 1, 0), 0.4)
          .normalize()
      );
      const map = tex(
        canvas(64, 64, (x) => {
          x.fillStyle = this.mood.band;
          x.fillRect(0, 0, 64, 64);
          x.fillStyle = "#e8bd66";
          x.fillRect(3, 0, 5, 64);
          x.fillRect(56, 0, 5, 64);
          x.globalAlpha = 0.25;
          x.fillStyle = "#fff";
          for (let i = 0; i < 64; i += 2) x.fillRect(0, i, 64, 1);
        }),
        { srgb: true, repeat: [1, 60] }
      );
      const m = new THREE.Mesh(
        ribbonStrip(pts, 0.17, { up, cup: 0.18 }),
        new THREE.MeshPhysicalMaterial({
          map,
          roughness: 0.5,
          metalness: 0.15,
          sheen: 1,
          sheenColor: col("#ff9db0"),
          sheenRoughness: 0.35,
          side: THREE.DoubleSide
        })
      );
      m.castShadow = true;
      this.group.add(m);
      return;
    }
    const gold = id === "gold-beads" || id === "silver-beads",
      mari = id === "marigold",
      corn = id === "popcorn",
      chili = id === "mirchi",
      n = mari ? 116 : chili ? 130 : corn ? 170 : 210;
    let geo, mat;
    if (mari) {
      geo = marigoldGeometry(q.tier >= 2 ? 1 : 0.6);
      mat = soften(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, side: THREE.DoubleSide }), {
        sss: "#ffb03a",
        amount: 0.6,
        noflip: true
      });
    } else if (corn) {
      geo = popcornGeometry();
      mat = soften(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }), { sss: "#fff0cc", amount: 0.5, noflip: true });
    } else if (chili) {
      geo = chiliGeometry(q.tier >= 2 ? 9 : 6).scale(1.4, 1.4, 1.4);
      mat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.2 });
    } else {
      geo = new THREE.SphereGeometry(gold ? 0.034 : 0.038, q.tier >= 2 ? (q.touch ? 10 : 12) : 8, q.tier >= 2 ? (q.touch ? 7 : 9) : 6);
      mat = gold
        ? new THREE.MeshStandardMaterial({ color: id === "silver-beads" ? "#e6ecf6" : "#f0b953", metalness: 1, roughness: 0.16 })
        : new THREE.MeshPhysicalMaterial({
            color: "#f6efe9",
            roughness: 0.24,
            metalness: 0.05,
            clearcoat: 1,
            iridescence: 0.8,
            iridescenceIOR: 1.6
          });
    }
    const m = new THREE.InstancedMesh(geo, mat, n),
      o = new THREE.Object3D(),
      c = col(),
      r = rng(8);
    for (let i = 0; i < n; i++) {
      const p = curve.getPointAt(i / (n - 1));
      o.position.copy(p);
      if (chili) o.rotation.set((r() - 0.5) * 0.7, r() * 6, (r() - 0.5) * 0.7);
      else o.rotation.set(r() * 6, r() * 6, r() * 6);
      o.scale.setScalar(mari || corn || chili ? 0.85 + r() * 0.35 : i % 7 === 0 ? 1.55 : 1);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      if (mari) m.setColorAt(i, c.set(i % 3 === 0 ? "#ffc21a" : i % 3 === 1 ? "#ff8a0c" : "#ff6a08"));
    }
    this.group.add(m);
  }

  topper(id) {
    const g = new THREE.Group(),
      y = this.shape.y1;
    g.position.y = y + 0.2;
    this.topY = y + 0.32;
    const cold = !!this.mood.cold,
      metal = new THREE.MeshStandardMaterial({
        color: cold ? "#dfe9fb" : "#ffc861",
        metalness: 1,
        roughness: 0.17,
        emissive: cold ? "#6fa4ff" : "#ff9d2a",
        emissiveIntensity: 0.85
      });
    this.starMat = metal;
    const add = (geo, mat = metal, x = 0, yy = 0, z = 0) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, yy, z);
      m.castShadow = true;
      g.add(m);
      return m;
    };
    if (id === "halo") {
      const rings = [0.4, 0.29, 0.19].map((r, i) => {
        const m = add(new THREE.TorusGeometry(r, 0.022 - i * 0.004, 12, 72));
        m.rotation.set(i * 0.9, i * 0.7, 0);
        return m;
      });
      add(
        new THREE.OctahedronGeometry(0.1),
        new THREE.MeshStandardMaterial({
          color: "#fff",
          emissive: cold ? "#a8ccff" : "#ffd48a",
          emissiveIntensity: 5
        })
      );
      g.position.y += 0.22;
      this.spin.push((t) =>
        rings.forEach((m, i) => {
          m.rotation.x = t * (0.4 + i * 0.25) + i;
          m.rotation.y = t * (0.3 + i * 0.2);
        })
      );
    } else if (id === "crescent") {
      const s = new THREE.Shape();
      {
        const R = 0.4,
          r = 0.33,
          d = 0.17,
          A = Math.acos((d * d + R * R - r * r) / (2 * d * R)),
          B = Math.PI - Math.acos((d * d + r * r - R * R) / (2 * d * r)),
          N = 40;
        for (let i = 0; i <= N; i++) {
          const a = A + ((TAU - 2 * A) * i) / N;
          i ? s.lineTo(Math.cos(a) * R, Math.sin(a) * R) : s.moveTo(Math.cos(a) * R, Math.sin(a) * R);
        }
        for (let i = 1; i < N; i++) {
          const a = TAU - B - ((TAU - 2 * B) * i) / N;
          s.lineTo(d + Math.cos(a) * r, Math.sin(a) * r);
        }
        s.closePath();
      }
      const e = new THREE.ExtrudeGeometry(s, {
        depth: 0.05,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.014,
        bevelSegments: 4,
        curveSegments: 40
      });
      e.center();
      const m = add(e);
      m.rotation.z = 0.5;
      const st = add(starGeometry(0.13, 0.05, 0.05), metal, 0.15, 0.02);
      g.position.y += 0.26;
      this.spin.push((t, dt, th) => {
        g.rotation.y = th + Math.sin(t * 0.5) * 0.55;
        st.rotation.y = t * 1.4;
      });
    } else if (id === "diya") {
      const clay = soften(new THREE.MeshStandardMaterial({ color: "#b5562a", roughness: 0.7 }), {
          sss: "#ff8a4a",
          amount: 0.4
        }),
        prof = [
          [0, -0.17],
          [0.13, -0.17],
          [0.16, -0.14],
          [0.12, -0.11],
          [0.26, 0.0],
          [0.33, 0.1],
          [0.3, 0.1],
          [0.22, 0.02],
          [0, -0.03]
        ].map(([a, b]) => new THREE.Vector2(a, b));
      const lg = new THREE.LatheGeometry(prof, 40),
        P = lg.attributes.position;
      for (let i = 0; i < P.count; i++) {
        const x = P.getX(i),
          z = P.getZ(i),
          a = Math.atan2(z, x),
          k = 1 + 0.42 * Math.pow(Math.max(0, Math.cos(a - Math.PI / 2)), 7) * smooth(0.12, 0.3, Math.hypot(x, z));
        P.setX(i, x * k);
        P.setZ(i, z * k);
      }
      lg.computeVertexNormals();
      add(lg, clay);
      add(
        new THREE.CircleGeometry(0.25, 28).rotateX(-Math.PI / 2),
        new THREE.MeshPhysicalMaterial({ color: "#e09a2a", roughness: 0.05, transparent: true, opacity: 0.85 }),
        0,
        0.055
      );
      const dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.018, 8, 6), metal, 18),
        o = new THREE.Object3D();
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * TAU;
        o.position.set(Math.cos(a) * 0.29, 0.02, Math.sin(a) * 0.29);
        o.updateMatrix();
        dots.setMatrixAt(i, o.matrix);
      }
      g.add(dots);
      const f = flame(0.46);
      f.position.set(0, 0.07, 0.24);
      g.add(f);
      this.flames.push(f);
      g.position.y += 0.1;
    } else if (id === "disco") {
      const tile = [],
        bg = new THREE.PlaneGeometry(1, 1);
      const m = new THREE.InstancedMesh(
          bg,
          new THREE.MeshStandardMaterial({ color: "#f2f6ff", metalness: 1, roughness: 0.04 }),
          420
        ),
        o = new THREE.Object3D();
      let k = 0;
      for (let i = 0; i < 17; i++) {
        const phi = ((i + 0.5) / 17) * Math.PI,
          n = Math.max(1, Math.round(Math.sin(phi) * 34));
        for (let j = 0; j < n && k < 420; j++) {
          const th = (j / n) * TAU,
            d = v3(Math.sin(phi) * Math.cos(th), Math.cos(phi), Math.sin(phi) * Math.sin(th));
          o.position.copy(d).multiplyScalar(0.33);
          o.lookAt(d.multiplyScalar(2));
          o.rotateX((hash2(k) - 0.5) * 0.12);
          o.scale.set(0.057, 0.057, 1);
          o.updateMatrix();
          m.setMatrixAt(k++, o.matrix);
        }
      }
      m.count = k;
      g.add(m);
      add(
        new THREE.SphereGeometry(0.325, 20, 14),
        new THREE.MeshStandardMaterial({ color: "#1b1e28", roughness: 0.6 })
      );
      add(new THREE.CylinderGeometry(0.05, 0.06, 0.08, 14), metal, 0, 0.35);
      g.position.y += 0.24;
      this.spin.push((t) => {
        g.rotation.y = t * 0.8;
      });
    } else if (id === "snowflake") {
      const ice = new THREE.MeshPhysicalMaterial({
          color: "#eaf5ff", roughness: 0.12, metalness: 0.1, clearcoat: 1, iridescence: 1, iridescenceIOR: 1.4, emissive: "#8fc4ff", emissiveIntensity: 0.7
        }),
        f = new THREE.Group();
      for (let i = 0; i < 6; i++) {
        const arm = new THREE.Group();
        const bar = (len, w, x, y, rz) => {
          const m = new THREE.Mesh(new THREE.BoxGeometry(w, len, 0.045), ice);
          m.position.set(x, y, 0);
          m.rotation.z = rz;
          m.castShadow = true;
          arm.add(m);
        };
        bar(0.46, 0.042, 0, 0.23, 0);
        for (const [y, l] of [[0.2, 0.15], [0.32, 0.12]])
          for (const s of [-1, 1]) bar(l, 0.032, s * l * 0.36, y + l * 0.33, -s * 0.85);
        arm.rotation.z = (i * Math.PI) / 3;
        f.add(arm);
      }
      f.position.y = 0.28;
      g.add(f);
      this.spin.push((t, dt, th) => {
        f.rotation.y = th + Math.sin(t * 0.5) * 0.5;
        f.rotation.z = t * 0.12;
      });
    } else if (id === "heart") {
      const s = new THREE.Shape();
      s.moveTo(0, -0.34);
      s.bezierCurveTo(-0.14, -0.2, -0.4, -0.04, -0.4, 0.16);
      s.bezierCurveTo(-0.4, 0.36, -0.12, 0.4, 0, 0.2);
      s.bezierCurveTo(0.12, 0.4, 0.4, 0.36, 0.4, 0.16);
      s.bezierCurveTo(0.4, -0.04, 0.14, -0.2, 0, -0.34);
      const e = new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.05, bevelSegments: 5, curveSegments: 18 });
      e.center();
      const m = add(
        e,
        new THREE.MeshPhysicalMaterial({ color: "#e01238", roughness: 0.12, metalness: 0.25, clearcoat: 1, emissive: "#ff2450", emissiveIntensity: 0.55 }),
        0,
        0.3
      );
      this.spin.push((t, dt, th) => {
        const b = t * 1.15 * TAU * 0.5,
          k = 1 + 0.05 * Math.max(0, Math.sin(b)) + 0.07 * Math.pow(Math.max(0, Math.sin(b + 0.9)), 6);
        m.scale.setScalar(k);
        m.rotation.y = th + Math.sin(t * 0.45) * 0.35;
      });
    } else if (id === "crown") {
      const band = add(new THREE.CylinderGeometry(0.3, 0.27, 0.12, 40, 1, true), metal, 0, 0.1);
      metal.side = THREE.DoubleSide;
      band.castShadow = true;
      const gem = ["#e0183c", "#1f7dff", "#18b36a"].map(
        (c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.05, clearcoat: 1, emissive: c, emissiveIntensity: 0.6 })
      );
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * TAU,
          p = add(new THREE.ConeGeometry(0.085, 0.27, 4), metal, Math.cos(a) * 0.3, 0.28, Math.sin(a) * 0.3);
        p.scale.z = 0.35;
        p.rotation.set(0, -a + Math.PI / 2, 0);
        add(new THREE.SphereGeometry(0.035, 12, 8), metal, Math.cos(a) * 0.31, 0.43, Math.sin(a) * 0.31);
        add(new THREE.OctahedronGeometry(0.042), gem[i % 3], Math.cos(a) * 0.3, 0.11, Math.sin(a) * 0.3);
      }
      this.spin.push((t) => {
        g.rotation.y = t * 0.35;
      });
    } else {
      const s = add(starGeometry(0.46, 0.19, 0.13));
      s.position.y = 0.24;
      this.spin.push((t, dt, th) => {
        s.rotation.y = th + Math.sin(t * 0.45) * 0.32;
      });
    }
    const cone = add(new THREE.CylinderGeometry(0.03, 0.075, 0.3, 14), metal, 0, -0.1);
    cone.position.y = -0.12 - (g.position.y - (y + 0.2));
    this.glare = halos(
      [{ p: [0, id === "diya" ? 0.35 : 0.24, 0], s: 3.4, c: col(cold ? "#a9caff" : "#ffbd66"), a: 1.5, u: -1 }],
      1
    );
    this.glare.material.uniforms.uK.value = this.lowGlow ? 0.16 : 1;
    // Solid toppers wear the glow behind them, or it would slice through.
    if (id === "heart" || id === "crown") this.glare.material.uniforms.uNear.value = -0.42;
    g.add(this.glare);
    this.group.add(g);
    this.top = g;
  }
  update(t, dt, th) {
    for (const f of this.spin) f(t, dt, th);
  }
  // Only the half of the tree that faces you is drawn. th null shows it all.
  face(th, el) {
    for (const m of this.slices || []) {
      const a = m.userData.at;
      m.visible = a === null || th === null || el > 0.42 || Math.cos(a - th) > -0.42;
    }
  }
  /* A stamp rests on the branches: every sprig that would poke through it is
     pressed back until it sits behind the paper.
     plates: [{p, n, t, b, hw, hh}] centre, facing, right, up, half sizes. */
  press(plates) {
    const d = v3(),
      q = new THREE.Quaternion();
    for (const P of this.plants || []) {
      const { pos, data, quat, len, rad } = P,
        a = P.m.geometry.attributes,
        op = a.iPos.array,
        od = a.iData.array;
      let hit = false;
      if (P.bent) {
        op.set(pos);
        od.set(data);
      }
      for (const { p, n, t, b, hw, hh } of plates)
        for (let i = 0; i < pos.length; i += 4) {
          const x = pos[i] - p.x,
            y = pos[i + 1] - p.y,
            z = pos[i + 2] - p.z;
          if (x * x + y * y + z * z > 1.1) continue;
          const f = x * n.x + y * n.y + z * n.z;
          if (f < -0.7) continue;
          const w = pos[i + 3],
            L = len * w,
            r = rad * w;
          let dn = 0,
            dt = 0,
            db = 0;
          if (L) {
            d.set(0, 0, 1).applyQuaternion(q.fromArray(quat, i));
            dn = d.dot(n) * L;
            dt = d.dot(t) * L;
            db = d.dot(b) * L;
          }
          const u = x * t.x + y * t.y + z * t.z,
            v = x * b.x + y * b.y + z * b.z;
          if (Math.min(u, u + dt) - r > hw || Math.max(u, u + dt) + r < -hw) continue;
          if (Math.min(v, v + db) - r > hh || Math.max(v, v + db) + r < -hh) continue;
          const back = Math.max(f, f + dn) + r + 0.035;
          if (back <= 0) continue;
          op[i] = pos[i] - n.x * back;
          op[i + 1] = pos[i + 1] - n.y * back;
          op[i + 2] = pos[i + 2] - n.z * back;
          od[i + 1] = data[i + 1] * 0.15; // held down, so the wind can't lift it back through
          hit = true;
        }
      if (hit || P.bent) a.iPos.needsUpdate = a.iData.needsUpdate = true;
      P.bent = hit;
    }
  }
}
const hash2 = (i) => {
  const s = Math.sin(i * 12.9898) * 43758.5453;
  return s - Math.floor(s);
};

// A five-pointed star with raised, faceted faces.
export function starGeometry(R, r, d) {
  const p = [],
    rim = Array.from({ length: 10 }, (_, i) => {
      const a = (i * Math.PI) / 5 + Math.PI / 2,
        q = i % 2 ? r : R;
      return [Math.cos(a) * q, Math.sin(a) * q, 0];
    });
  for (let i = 0; i < 10; i++) {
    const a = rim[i],
      b = rim[(i + 1) % 10];
    p.push(...a, ...b, 0, 0, d, ...b, ...a, 0, 0, -d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(new Array((p.length / 3) * 2).fill(0), 2));
  g.computeVertexNormals();
  return g;
}

// Layered ruffled petals: a real genda phool, not an orange ball.
export function marigoldGeometry(detail = 1) {
  const p = [],
    c = [],
    n = [],
    idx = [],
    r = rng(2),
    rings = [
      [0.012, 0.9, 6],
      [0.024, 0.62, 9],
      [0.036, 0.34, 11],
      [0.044, 0.06, 12],
      [0.04, -0.3, 10]
    ].map(([a, b, k]) => [a, b, Math.round(k * detail)]);
  for (const [rad, el, k] of rings)
    for (let i = 0; i < k; i++) {
      const a = (i / k) * TAU + r() * 0.5,
        d = v3(Math.cos(a) * Math.cos(el), Math.sin(el), Math.sin(a) * Math.cos(el)),
        s = v3(-Math.sin(a), 0, Math.cos(a)),
        base = d.clone().multiplyScalar(rad * 0.6),
        L = 0.045 + r() * 0.014,
        w = 0.021,
        b0 = p.length / 3;
      for (let j = 0; j < 3; j++) {
        const t = j / 2,
          q = base.clone().addScaledVector(d, L * t);
        q.y += Math.sin(t * 2.6) * 0.007;
        for (const sg of [-1, 1]) {
          const v = q.clone().addScaledVector(s, sg * w * (0.45 + 0.75 * t) * (j === 2 ? 0.8 : 1));
          v.y += (r() - 0.5) * 0.008 * t;
          p.push(v.x, v.y, v.z);
          n.push(d.x, d.y, d.z);
          const sh = 0.45 + 0.6 * t;
          c.push(sh, sh * (0.8 + 0.2 * t), sh);
        }
      }
      for (let j = 0; j < 2; j++)
        idx.push(b0 + j * 2, b0 + j * 2 + 1, b0 + j * 2 + 2, b0 + j * 2 + 1, b0 + j * 2 + 3, b0 + j * 2 + 2);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
  g.setIndex(idx);
  return g;
}

function popcornGeometry() {
  // A puffed kernel: a lumpy ball, golden in the creases.
  const g = new THREE.IcosahedronGeometry(0.05, 2),
    p = g.attributes.position,
    c = [];
  for (let i = 0; i < p.count; i++) {
    const v = v3().fromBufferAttribute(p, i).normalize(),
      l = Math.pow(Math.abs(Math.sin(v.x * 3.1 + 1) * Math.cos(v.y * 3.4) + Math.sin(v.z * 3.7 + 2) * 0.6), 0.7),
      k = 0.034 + 0.028 * l;
    p.setXYZ(i, v.x * k, v.y * k, v.z * k);
    c.push(...(l < 0.35 ? [0.95, 0.66, 0.22] : [1, 0.95, 0.83]));
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
  g.computeVertexNormals();
  return g;
}
function chiliGeometry(sides) {
  // A curved red chilli with its green stalk, hanging point down.
  const p = [], c = [], idx = [], rings = 9, red = [0.62, 0.012, 0.01], green = [0.08, 0.3, 0.04];
  for (let i = 0; i <= rings; i++) {
    const u = i / rings,
      stalk = u < 0.16,
      y = 0.05 - u * 0.21,
      r = stalk ? 0.006 : 0.021 * Math.pow(Math.max(0, 1 - (u - 0.16) / 0.84), 0.6) + 0.0008,
      x = 0.05 * u * u;
    for (let j = 0; j < sides; j++) {
      const a = (j / sides) * TAU;
      p.push(x + Math.cos(a) * r, y, Math.sin(a) * r);
      c.push(...(stalk ? green : red));
    }
    if (i) for (let j = 0; j < sides; j++) {
      const a = (i - 1) * sides + j, b = (i - 1) * sides + ((j + 1) % sides);
      idx.push(a, b, a + sides, b, b + sides, a + sides);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
