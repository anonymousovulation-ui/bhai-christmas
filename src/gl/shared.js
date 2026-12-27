import * as THREE from "three";

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export const TAU = Math.PI * 2;
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const hash = (s) => {
  let h = 2166136261;
  for (const c of String(s)) {
    h ^= c.codePointAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};
// Frame-rate independent easing toward a target.
export const damp = (cur, target, rate, dt) => lerp(cur, target, 1 - Math.exp(-rate * dt));
export const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const col = (h) => new THREE.Color(h);

/* One set of uniforms shared by every custom material, so a single write per
   frame moves the wind, the lights and the fog everywhere at once. */
export const U = {
  uTime: { value: 0 },
  uWind: { value: 0.3 },
  uGust: { value: new THREE.Vector2() },
  uTouch: { value: new THREE.Vector3(0, -99, 0) },
  uTouchF: { value: 0 },
  uSnow: { value: 1 },
  uPat: { value: 1 },
  uPatS: { value: 1 },
  uBeat: { value: 0 },
  uBeatN: { value: 0 },
  uLights: { value: 1 },
  uParty: { value: 0 },
  uKeyDir: { value: v3(0.5, 0.7, 0.6).normalize() },
  uKeyCol: { value: col("#ffe0b8") },
  uRimDir: { value: v3(-0.6, 0.4, -0.7).normalize() },
  uRimCol: { value: col("#86a8ff") },
  uSkyCol: { value: col("#5a78c8") },
  uGndCol: { value: col("#2a3764") },
  uFogCol: { value: col("#33487f") },
  uFogD: { value: 0.03 },
  uGlow: { value: col("#ffb45c") },
  uGlowK: { value: 1 },
  uNoise: { value: null },
  uPx: { value: 1 },
  uDust: { value: 0 }
};

export const GLSL = /* glsl */ `
uniform float uTime, uWind, uTouchF, uPat, uPatS, uBeat, uBeatN, uLights, uParty, uFogD;
uniform vec2 uGust; uniform vec3 uTouch, uFogCol;
float sst(float a, float b, float x){ float t = clamp((x - a) / (b - a), 0., 1.); return t * t * (3. - 2. * t); }
vec3 qrot(vec4 q, vec3 v){ return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
float h11(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
// How bright a bulb is right now. ph: its own phase, u: how high up the string it sits.
float twinkle(float ph, float u){
  float t = uTime * uPatS;
  float a = 1.0;
  if (uPat > 5.5) a = .2 + 1.15 * uBeat * (.4 + .6 * step(.5, fract(ph * 7. + uBeatN * .5)));
  else if (uPat > 4.5) { float e = t * 1.8 + ph * 9.; a = .2 + 1.6 * step(.8, h11(floor(e) + ph * 31.)) * pow(1. - fract(e), 2.); }
  else if (uPat > 3.5) a = .08 + 1.15 * pow(.5 + .5 * cos(6.28318 * (u * 22. - t * .9)), 3.);
  else if (uPat > 2.5) a = .13 + .9 * pow(.5 + .5 * sin(t * 1.5), 1.5);
  else if (uPat > 1.5) a = .16 + .84 * pow(max(0., sin(t * 2.2 - u * 9.)), 1.5);
  else if (uPat > .5) { float s = sin(t * (1.1 + h11(ph) * 1.7) + ph * 6.283); a = .62 + .38 * s; a *= 1. - .75 * sst(.93, 1., sin(t * .7 + ph * 40.)); }
  float beat = step(.5, fract(t * 2.1 + floor(ph * 3.) / 3.));
  return mix(a, .1 + 1.6 * beat, uParty) * uLights;
}
vec3 fogged(vec3 c, float d){ float f = 1. - exp(-uFogD * uFogD * d * d); return mix(c, uFogCol, f); }
`;

/* ---------- small procedural textures ---------- */
export function canvas(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h || w;
  draw(c.getContext("2d", { willReadFrequently: false }), c.width, c.height);
  return c;
}
export function tex(c, { srgb = false, repeat = 0, aniso = 4, mips = true } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (repeat !== true) t.repeat.set(...[].concat(repeat, repeat).slice(0, 2));
  }
  t.anisotropy = aniso;
  t.generateMipmaps = mips;
  if (!mips) t.minFilter = THREE.LinearFilter;
  return t;
}

// Tiling value noise in 4 channels, used by the sky, snow, fire and frost.
let noiseTex;
export function noiseTexture() {
  if (noiseTex) return noiseTex;
  const N = 256,
    out = new Uint8Array(N * N * 4),
    r = rng(7);
  const oct = [];
  for (let ch = 0; ch < 4; ch++)
    for (let o = 0; o < 5; o++) {
      const n = 8 << o,
        g = new Float32Array(n * n);
      for (let i = 0; i < g.length; i++) g[i] = r();
      oct.push([n, g]);
    }
  const at = (n, g, x, y) => {
    const fx = (x * n) / N,
      fy = (y * n) / N,
      x0 = fx | 0,
      y0 = fy | 0;
    let tx = fx - x0,
      ty = fy - y0;
    tx = tx * tx * (3 - 2 * tx);
    ty = ty * ty * (3 - 2 * ty);
    const x1 = (x0 + 1) % n,
      y1 = (y0 + 1) % n;
    return lerp(lerp(g[y0 * n + x0], g[y0 * n + x1], tx), lerp(g[y1 * n + x0], g[y1 * n + x1], tx), ty);
  };
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++)
      for (let ch = 0; ch < 4; ch++) {
        let v = 0,
          a = 0.5;
        for (let o = 0; o < 5; o++) {
          const [n, g] = oct[ch * 5 + o];
          v += a * at(n, g, x, y);
          a *= 0.5;
        }
        out[(y * N + x) * 4 + ch] = clamp(v / 0.97, 0, 1) * 255;
      }
  noiseTex = new THREE.DataTexture(out, N, N);
  noiseTex.wrapS = noiseTex.wrapT = THREE.RepeatWrapping;
  noiseTex.magFilter = THREE.LinearFilter;
  noiseTex.minFilter = THREE.LinearMipmapLinearFilter;
  noiseTex.generateMipmaps = true;
  noiseTex.needsUpdate = true;
  U.uNoise.value = noiseTex;
  return noiseTex;
}

/* ---------- geometry tools ---------- */
const _m = new THREE.Matrix4(),
  _q = new THREE.Quaternion(),
  _e = new THREE.Euler();
export function xf(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
  return new THREE.Matrix4().compose(
    v3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
    v3(sx, sy, sz)
  );
}
// Joins many small pieces into one mesh so a whole room costs one draw call.
export class Kit {
  constructor() {
    this.p = [];
    this.n = [];
    this.c = [];
    this.uv = [];
    this.i = [];
    this.v = 0;
  }
  add(geo, color, m, shade) {
    const g = geo,
      P = g.attributes.position,
      N = g.attributes.normal,
      T = g.attributes.uv,
      c = col(color),
      nm = m && new THREE.Matrix3().getNormalMatrix(m),
      a = v3(),
      b = v3();
    for (let k = 0; k < P.count; k++) {
      a.fromBufferAttribute(P, k);
      b.fromBufferAttribute(N, k);
      const s = shade ? shade(a, b) : 1;
      if (m) {
        a.applyMatrix4(m);
        b.applyMatrix3(nm).normalize();
      }
      this.p.push(a.x, a.y, a.z);
      this.n.push(b.x, b.y, b.z);
      if (typeof s === "number") this.c.push(c.r * s, c.g * s, c.b * s);
      else this.c.push(s.r, s.g, s.b);
      T ? this.uv.push(T.getX(k), T.getY(k)) : this.uv.push(0, 0);
    }
    if (g.index) for (let k = 0; k < g.index.count; k++) this.i.push(g.index.getX(k) + this.v);
    else for (let k = 0; k < P.count; k++) this.i.push(k + this.v);
    this.v += P.count;
    return this;
  }
  get empty() {
    return !this.v;
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2));
    g.setIndex(this.i);
    return g;
  }
}

// A flat ribbon that follows a curve: width across, slight thickness by shading.
export function ribbonStrip(pts, width, { closed = false, up = v3(0, 0, 1), notch = 0, cup = 0 } = {}) {
  const n = pts.length,
    pos = [],
    nor = [],
    uv = [],
    idx = [],
    across = 4,
    t = v3(),
    w = v3(),
    nn = v3();
  for (let i = 0; i < n; i++) {
    const a = pts[closed ? (i - 1 + n) % n : Math.max(0, i - 1)],
      b = pts[closed ? (i + 1) % n : Math.min(n - 1, i + 1)];
    t.subVectors(b, a).normalize();
    const U2 = Array.isArray(up) ? up[i] : up;
    w.copy(U2).addScaledVector(t, -U2.dot(t)).normalize();
    nn.crossVectors(w, t).normalize();
    const wd = typeof width === "function" ? width(i / (n - 1)) : width;
    for (let k = 0; k <= across; k++) {
      const s = k / across - 0.5,
        bend = s * s * 4 * cup * wd,
        end = notch && i === n - 1 ? -notch * (0.5 - Math.abs(s)) * 2 : 0;
      pos.push(
        pts[i].x + w.x * s * wd + nn.x * bend + t.x * end,
        pts[i].y + w.y * s * wd + nn.y * bend + t.y * end,
        pts[i].z + w.z * s * wd + nn.z * bend + t.z * end
      );
      const e = s * 2 * (0.25 + cup * 2);
      nor.push(nn.x - w.x * -e, nn.y - w.y * -e, nn.z - w.z * -e);
      uv.push(k / across, i / (n - 1));
    }
  }
  const segs = closed ? n : n - 1,
    W = across + 1;
  for (let i = 0; i < segs; i++)
    for (let k = 0; k < across; k++) {
      const a = i * W + k,
        b = ((i + 1) % n) * W + k;
      idx.push(a, a + 1, b, b, a + 1, b + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.normalizeNormals();
  return g;
}

export function dispose(o) {
  o.traverse((m) => {
    if (m.geometry && !m.geometry.userData.keep) m.geometry.dispose();
    if (m.material)
      [].concat(m.material).forEach((x) => {
        if (!x.userData.keep) x.dispose();
      });
    if (m.isInstancedMesh) m.dispose();
  });
  o.parent?.remove(o);
}

/* Skin-of-the-snow look: light bleeding through thin, soft things. Patches a
   standard material with a cheap subsurface term plus the tree's own warm pool
   of light on whatever stands near it. */
export function soften(mat, { sss = "#8fb0ff", amount = 0.35, sparkle = 0, pool = 0, noflip = false } = {}) {
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, {
      uKeyDir: U.uKeyDir,
      uRimDir: U.uRimDir,
      uTime: U.uTime,
      uGlow: U.uGlow,
      uGlowK: U.uGlowK,
      uSss: { value: col(sss) }
    });
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp;").replace(
      "#include <fog_vertex>",
      `#include <fog_vertex>
      vec4 wq = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
      wq = instanceMatrix * wq;
      #endif
      vWp = (modelMatrix * wq).xyz;`
    );
    if (noflip)
      s.fragmentShader = s.fragmentShader.replace(
        "#include <normal_fragment_begin>",
        "#include <normal_fragment_begin>\nnormal = normalize(vNormal);"
      );
    s.fragmentShader = s.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
      varying vec3 vWp; uniform vec3 uKeyDir, uRimDir, uGlow, uSss; uniform float uGlowK, uTime;
      float sst(float a, float b, float x){ float t = clamp((x - a) / (b - a), 0., 1.); return t * t * (3. - 2. * t); }
      vec3 h33(vec3 p){ p = fract(p * vec3(.1031,.1030,.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }`
      )
      .replace(
        "#include <opaque_fragment>",
        `
      vec3 V = normalize(cameraPosition - vWp), N = inverseTransformDirection(normal, viewMatrix);
      float back = pow(clamp(dot(V, -normalize(uRimDir + N * .5)), 0., 1.), 2.) + .35 * pow(clamp(1. - abs(dot(V, N)), 0., 1.), 2.);
      outgoingLight += uSss * diffuseColor.rgb * back * ${amount.toFixed(3)};
      ${pool ? `float rr = dot(vWp.xz, vWp.xz), near = 1. / (1. + rr * rr * .035);
      // The lights reach out across the floor, broken up by the branches they shine through.
      float an = atan(vWp.x, vWp.z), rad = sqrt(rr), rays = .5 + .5 * sin(an * 9. + sin(rad * 1.7) * 1.3) * sin(an * 23. - rad * 2.1);
      float far = exp(-rr * .034) * (.42 + .5 * rays) * sst(.9, 2.4, rad);
      outgoingLight += diffuseColor.rgb * uGlow * uGlowK * ${pool.toFixed(3)} * (near + far * .95) * exp(-vWp.y * .5);` : ""}
      ${
        sparkle
          ? `{ vec3 c = floor(vWp * 34.); vec3 r = h33(c); vec3 q = fract(vWp * 34.) - r; vec3 gn = normalize(r - .5);
        float g = pow(abs(dot(reflect(-V, gn), normalize(uKeyDir + vec3(0., .2, 0.)))), 60.) * sst(.45, .0, length(q)) * step(.86, r.x);
        outgoingLight += g * ${sparkle.toFixed(2)} * exp(-.02 * dot(cameraPosition - vWp, cameraPosition - vWp)) * vec3(1.6, 1.8, 2.2); }`
          : ""
      }
      #include <opaque_fragment>`
      );
  };
  mat.customProgramCacheKey = () => `soft${amount}${sparkle}${pool}${noflip}`;
  return mat;
}
