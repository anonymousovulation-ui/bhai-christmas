import * as THREE from "three";
import { U, clamp, noiseTexture } from "./shared.js";

const VERT = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const tri = new THREE.BufferGeometry();
tri.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
tri.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
const pass = (frag, uniforms, defines = {}) =>
  new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader:
      "varying vec2 vUv;\nfloat sst(float a, float b, float x){ float t = clamp((x - a) / (b - a), 0., 1.); return t * t * (3. - 2. * t); }\n" +
      frag,
    uniforms,
    defines,
    depthTest: false,
    depthWrite: false
  });

/* A camera, in software: lens blur by real distance, light that spills around
   bright bulbs, filmic colour, and a pane of cold glass you can wipe. */
export class Post {
  constructor(renderer, tier, touch = false) {
    this.r = renderer;
    this.tier = tier;
    // Phones redraw every pixel several times over a narrow road to memory, so there
    // the picture is kept in a compact light format with fewer samples per edge.
    this.samples = tier >= 2 ? (touch ? 2 : 4) : tier ? 2 : 0;
    this.slim = touch && !!renderer.getContext().getExtension("EXT_color_buffer_float");
    this.cam = new THREE.Camera();
    this.mesh = new THREE.Mesh(tri, null);
    this.mesh.frustumCulled = false;
    this.dofOn = tier >= 2;
    const s = (this.sizes = 6);
    this.down = [];
    this.up = [];
    this.mDown = pass(
      `uniform sampler2D tA; uniform vec2 uT; uniform float uFirst; vec3 S(vec2 o){ return min(texture2D(tA, vUv + o * uT).rgb, vec3(60.)); } float K(vec3 c){ return 1. / (1. + max(c.r, max(c.g, c.b)) * uFirst); }
      void main(){ vec3 a = S(vec2(-1.)), b = S(vec2(1., -1.)), c = S(vec2(-1., 1.)), d = S(vec2(1.)), e = S(vec2(0.)); float ka = K(a), kb = K(b), kc = K(c), kd = K(d), ke = K(e) * 2.; gl_FragColor = vec4((a * ka + b * kb + c * kc + d * kd + e * ke) / (ka + kb + kc + kd + ke), 1.); }`,
      { tA: { value: null }, uT: { value: new THREE.Vector2() }, uFirst: { value: 0 } }
    );
    this.mUp = pass(
      `uniform sampler2D tA, tB; uniform vec2 uT; uniform float uW; void main(){ vec2 o = uT * .5; vec3 s = texture2D(tB, vUv + o).rgb + texture2D(tB, vUv - o).rgb + texture2D(tB, vUv + vec2(o.x, -o.y)).rgb + texture2D(tB, vUv - vec2(o.x, -o.y)).rgb; gl_FragColor = vec4(mix(texture2D(tA, vUv).rgb, s * .25, uW), 1.); }`,
      { tA: { value: null }, tB: { value: null }, uT: { value: new THREE.Vector2() }, uW: { value: 0.62 } }
    );
    const D = `uniform sampler2D tC, tD; uniform float uNear, uFar, uFocus, uAp, uMax; float lin(vec2 p){ float z = texture2D(tD, p).x * 2. - 1.; return 2. * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); } float coc(float z){ float d = abs(z - uFocus); return clamp(max(0., d - uFocus * .09) / z * uAp, 0., uMax); }`;
    this.dofU = {
      tC: { value: null },
      tD: { value: null },
      uNear: { value: 0.1 },
      uFar: { value: 80 },
      uFocus: { value: 20 },
      uAp: { value: 10 },
      uMax: { value: 11 },
      uT: { value: new THREE.Vector2() }
    };
    // Halve the picture first and carry each pixel's distance along with it, so the
    // blur reads one small texture instead of two large ones.
    this.mPre = pass(
      D +
        `uniform vec2 uT; void main(){ vec3 c = vec3(0.); float w = 0.; for (int i = 0; i < 4; i++) { vec2 o = vec2(mod(float(i), 2.) - .5, floor(float(i) / 2.) - .5); vec3 s = min(texture2D(tC, vUv + o * uT).rgb, vec3(30.)); float k = 1. / (1. + max(s.r, max(s.g, s.b)) * .25); c += s * k; w += k; } gl_FragColor = vec4(c / w, lin(vUv)); }`,
      this.dofU
    );
    this.dofU.tP = { value: null };
    this.dofU.uStep = { value: 1 };
    this.mDof = pass(
      `uniform sampler2D tP; uniform vec2 uT; uniform float uFocus, uAp, uMax, uStep; float coc(float z){ float d = abs(z - uFocus); return clamp(max(0., d - uFocus * .09) / z * uAp, 0., uMax); }
      void main(){ vec4 m0 = texture2D(tP, vUv); float cz = m0.a, cs = coc(cz), n = 1., near = 0., st = STEP * uStep, r = st, a = 0.; vec3 c = m0.rgb;
        for (int i = 0; i < TAPS; i++) { if (r > uMax || (i == 14 && near == 0. && cs < .3)) break; a += 2.39996323; vec4 s = texture2D(tP, vUv + vec2(cos(a), sin(a)) * uT * r); float z = s.a, q = coc(z); if (z > cz) q = clamp(q, 0., cs * 2.); float m = sst(r - .7, r + .7, q); c += mix(c / n, s.rgb, m); n += 1.; if (z < cz - .5) near += m; r += st / r; }
        gl_FragColor = vec4(c / n, max(cs, uMax * near / n * 2.) / uMax); }`,
      this.dofU,
      { TAPS: tier >= 3 ? 48 : 34, STEP: tier >= 3 ? (touch ? "1.45" : "1.2") : "1.75" }
    );
    this.compU = {
      ...this.dofU,
      tB: { value: null },
      tF: { value: null },
      tDof: { value: null },
      tFrost: { value: null },
      tN: { value: noiseTexture() },
      uFrostK: { value: 0 },
      uTime: U.uTime,
      uBloom: { value: 0.09 },
      uExp: { value: 1 },
      uLift: { value: new THREE.Vector3() },
      uGain: { value: new THREE.Vector3(1, 1, 1) },
      uSat: { value: 1.08 },
      uAsp: { value: 1 },
      uFlash: { value: 0 },
      uVig: { value: 1 },
      uRes: { value: new THREE.Vector2() },
      uDim: { value: 0 }
    };
    this.mComp = pass(
      D +
        /* glsl */ `
      uniform sampler2D tB, tF, tDof, tFrost, tN; uniform float uFrostK, uTime, uBloom, uExp, uSat, uAsp, uFlash, uVig, uDim; uniform vec3 uLift, uGain; uniform vec2 uRes;
      vec3 aces(vec3 v){ v = mat3(.59719, .07600, .02840, .35458, .90834, .13383, .04823, .01566, .83777) * v; vec3 a = v * (v + .0245786) - .000090537, b = v * (.983729 * v + .4329510) + .238081; return clamp(mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602) * (a / b), 0., 1.); }
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      vec4 scene(vec2 p){ vec3 c = texture2D(tC, p).rgb; float k = 0.;
        #if DOF
        vec2 e = .8 / uRes * 2.; vec4 b = texture2D(tDof, p) * .3333 + (texture2D(tDof, p + e) + texture2D(tDof, p - e) + texture2D(tDof, p + vec2(e.x, -e.y)) + texture2D(tDof, p - vec2(e.x, -e.y))) * .16667; k = sst(.06, .32, b.a); c = mix(c, b.rgb, k);
        #endif
        return vec4(c, k); }
      void main(){ vec2 uv = vUv, q = uv - .5; float r2 = dot(q, q), fog = 0.; vec2 off = vec2(0.);
        #if FROST
        float drop = 0., spark = 0.;
        if (uFrostK > .001) { // breath on the window: blur, haze, beads of water, clear where a finger went
          vec2 e = vec2(1. / 256., 0.), ey = e.yx / uAsp; vec4 T = texture2D(tFrost, uv), l = texture2D(tFrost, uv - e), rr = texture2D(tFrost, uv + e), dn = texture2D(tFrost, uv - ey), up = texture2D(tFrost, uv + ey);
          float grain = texture2D(tN, uv * vec2(2.2, 2.2 / uAsp)).r;
          // It thaws the way real glass does: softly, and thinner in some places than others.
          float last = clamp((texture2D(tN, uv * vec2(.9, .9 / uAsp)).b - .3) * 1.8, 0., 1.), thaw = sst(-.55, .55, uFrostK * 2.1 - .55 - last * 1.), f0 = T.r;
          vec2 g = vec2(rr.r - l.r, up.r - dn.r); fog = sst(.1, .72, f0 * (.72 + .56 * grain)) * thaw; off += g * .05 * fog;
          for (int i = 0; i < 2; i++) { float sc = i == 0 ? 15. : 34.; vec2 cuv = uv * vec2(sc, sc / uAsp), id = floor(cuv); vec2 h2 = vec2(h(id + float(i) * 9.), h(id * 1.7 + 4.)); vec2 d = fract(cuv) - .5 - (h2 - .5) * .55; float R = (.07 + .17 * h(id + 7.)) * step(.66, h(id * 2.3)); float k = R > .01 ? 1. - sst(R * .55, R, length(d * vec2(1., .86))) : 0.; if (k > 0. && f0 > .04) { off -= d * .10 * k * sst(.04, .3, f0) * thaw; fog *= 1. - .85 * k; } }
          // Running water: a bright upside-down picture of the lights in every bead.
          float w = T.g * sst(0., .22, uFrostK); drop = sst(.26, .5, w);
          if (drop > 0.) { vec2 wn = vec2(rr.g - l.g, up.g - dn.g) * 1.7; off -= wn * .075 * drop; fog *= 1. - .96 * drop; spark = sst(.35, .95, dot(wn, vec2(-.55, .83)) * 1.5) * drop; drop *= sst(.12, .7, length(wn)); }
        }
        #endif
        uv = clamp(uv + off, .001, .999); vec2 ca = q * r2 * .010; vec4 sc = scene(uv); vec3 c0 = texture2D(tC, uv).rgb, c = sc.rgb; c.r = max(0., c.r + (texture2D(tC, uv + ca).r - c0.r) * (1. - sc.a)); c.b = max(0., c.b + (texture2D(tC, uv - ca).b - c0.b) * (1. - sc.a));
        vec3 bl = texture2D(tB, uv).rgb; c = mix(c, bl, uBloom) + bl * uBloom * .6;
        #if FROST
        if (fog > .001) { vec3 b = texture2D(tF, uv).rgb; c = mix(c, b * .82 + vec3(.34, .43, .62) * .32 + dot(b, vec3(.25)) * .1, fog * .97); }
        c = c * (1. - .42 * drop) + spark * vec3(.62, .72, .95);
        #endif
        c *= uExp * (1. - uDim * .5); c += uFlash * vec3(1., .86, .62) * (1.2 - r2 * 2.);
        c *= mix(1., 1. - sst(.18, 1.05, r2 * (1. + .5 * abs(q.x))), .5 * uVig); c = aces(c * 1.12); c = mix(c, c * c * (3. - 2. * c), .38); float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, uSat); c = c * uGain + uLift * (1. - l) * (1. - l);
        c = pow(clamp(c, 0., 1.), vec3(1. / 2.2)); c += (h(vUv * uRes + fract(uTime) * 61.) - .5) * (.016 * (1. - l) + .005); gl_FragColor = vec4(c, 1.); }`,
      this.compU,
      { DOF: this.dofOn ? 1 : 0, FROST: 1 }
    );
  }
  rt(w, h, o = {}) {
    return new THREE.WebGLRenderTarget(Math.max(1, w | 0), Math.max(1, h | 0), {
      type: THREE.HalfFloatType,
      format: THREE.RGBAFormat,
      depthBuffer: false,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      generateMipmaps: false,
      ...o
    });
  }
  resize(w, h) {
    this.main?.depthTexture?.dispose();
    [this.main, this.pre, this.dof, ...this.down, ...this.up].forEach((t) => t?.dispose());
    this.w = w;
    this.h = h;
    const slim = this.slim ? { type: THREE.UnsignedInt101111Type, format: THREE.RGBFormat } : {};
    this.main = this.rt(w, h, { depthBuffer: true, samples: this.samples, ...slim });
    if (this.dofOn) {
      this.main.depthTexture = new THREE.DepthTexture(w | 0, h | 0, THREE.UnsignedIntType);
      this.pre = this.rt(w / 2, h / 2);
      this.dof = this.rt(w / 2, h / 2);
    }
    this.down = [];
    this.up = [];
    let a = w / 2,
      b = h / 2;
    for (let i = 0; i < this.sizes && Math.min(a, b) > 5; i++) {
      this.down.push(this.rt(a, b, slim));
      this.up.push(this.rt(a, b, slim));
      a /= 2;
      b /= 2;
    }
    this.compU.uAsp.value = w / h;
    this.compU.uRes.value.set(w, h);
    return this;
  }
  // Get the lens ready alongside everything else, instead of on the first frame.
  ready() {
    const g = new THREE.Scene();
    for (const m of [this.mDown, this.mUp, this.mComp, ...(this.dofOn ? [this.mPre, this.mDof] : [])]) {
      const x = new THREE.Mesh(tri, m);
      x.frustumCulled = false;
      g.add(x);
    }
    this.r.setRenderTarget(this.up[0] || null);
    const a = this.r.compileAsync(g, this.cam);
    this.r.setRenderTarget(null);
    return a;
  }
  draw(mat, target) {
    this.mesh.material = mat;
    this.r.setRenderTarget(target);
    this.r.render(this.mesh, this.cam);
  }
  render(scene, camera, target = null) {
    const r = this.r,
      au = r.autoClear;
    r.setRenderTarget(this.main);
    r.clear();
    r.render(scene, camera);
    r.autoClear = false;
    let src = this.main.texture,
      w = this.w,
      h = this.h;
    this.mDown.uniforms.uFirst.value = 1;
    for (const d of this.down) {
      this.mDown.uniforms.tA.value = src;
      this.mDown.uniforms.uT.value.set(1 / w, 1 / h);
      this.draw(this.mDown, d);
      src = d.texture;
      w = d.width;
      h = d.height;
      this.mDown.uniforms.uFirst.value = 0;
    }
    let last = this.down.at(-1);
    for (let i = this.down.length - 2; i >= 0; i--) {
      const u = this.mUp.uniforms;
      u.tA.value = this.down[i].texture;
      u.tB.value = last.texture;
      u.uT.value.set(1 / last.width, 1 / last.height);
      this.draw(this.mUp, this.up[i]);
      last = this.up[i];
    }
    const d = this.dofU;
    d.tC.value = this.main.texture;
    d.uNear.value = camera.near;
    d.uFar.value = camera.far;
    if (this.dofOn) {
      d.tD.value = this.main.depthTexture;
      d.uT.value.set(1 / this.w, 1 / this.h);
      this.draw(this.mPre, this.pre);
      d.tP.value = this.pre.texture;
      d.uT.value.set(2 / this.w, 2 / this.h);
      this.draw(this.mDof, this.dof);
      this.compU.tDof.value = this.dof.texture;
    }
    this.compU.tB.value = this.up[0].texture;
    this.compU.tF.value = (this.up[2] || this.up[0]).texture;
    this.draw(this.mComp, target);
    r.autoClear = au;
  }
  dispose() {
    this.main?.depthTexture?.dispose();
    [this.main, this.pre, this.dof, ...this.down, ...this.up].forEach((t) => t?.dispose());
    [this.mDown, this.mUp, this.mPre, this.mDof, this.mComp].forEach((m) => m.dispose());
  }
}

/* The fogged pane itself, painted small: red is fog, green is standing water.
   A finger clears the fog and pushes water ahead of it. The water gathers along the
   lower edge, swells into a bead, and runs, clearing a crooked path as it goes. */
const RED = "rgb(255,0,0)",
  W = 256;
export class Frost {
  constructor() {
    this.c = document.createElement("canvas");
    this.x = this.c.getContext("2d");
    this.k = 0;
    this.goal = 0;
    this.wiped = 0;
    this.drops = [];
    this.beads = [];
    this.ink = null;
    this.tilt = 0;
    const b = (this.bead = document.createElement("canvas"));
    b.width = b.height = 32;
    const g = b.getContext("2d"),
      q = g.createRadialGradient(16, 16, 1, 16, 16, 16);
    q.addColorStop(0, "rgb(0,255,0)");
    q.addColorStop(0.45, "rgba(0,255,0,.78)");
    q.addColorStop(1, "rgba(0,255,0,0)");
    g.fillStyle = q;
    g.fillRect(0, 0, 32, 32);
    this.resize(0.5);
  }
  resize(aspect) {
    const h = Math.round(clamp(W / aspect, 128, 590));
    if (this.tex && h === this.c.height) return;
    // Keep what was drawn: turning the phone must not wipe the window.
    let old = null;
    if (this.tex && this.k > 0) {
      old = document.createElement("canvas");
      old.width = this.c.width;
      old.height = this.c.height;
      old.getContext("2d").drawImage(this.c, 0, 0);
    }
    this.c.width = W;
    this.c.height = h;
    this.tex?.dispose();
    this.tex = new THREE.CanvasTexture(this.c);
    this.tex.generateMipmaps = false;
    this.tex.minFilter = THREE.LinearFilter;
    this.drops = [];
    this.beads = [];
    if (old) this.x.drawImage(old, 0, 0, W, h);
  }
  fill(text) {
    const x = this.x,
      w = this.c.width,
      h = this.c.height;
    x.globalCompositeOperation = "source-over";
    x.fillStyle = RED;
    x.fillRect(0, 0, w, h);
    this.wiped = 0;
    this.drops = [];
    this.beads = [];
    this.ink = null;
    if (text) {
      // Someone's finger writes it, a letter at a time.
      const c = document.createElement("canvas");
      c.width = w;
      c.height = Math.round(w * 0.62);
      const y = c.getContext("2d");
      y.fillStyle = "#000";
      y.font = `700 ${Math.round(w * 0.31)}px Kalam, "Segoe Script", cursive`;
      y.textAlign = "center";
      y.textBaseline = "alphabetic";
      y.translate(w / 2, c.height * 0.66);
      y.rotate(-0.06);
      y.fillText(text, 0, 0);
      this.ink = { c, y: Math.round(h * 0.36 - c.height * 0.66), at: w * 0.14, to: w * 0.88, wait: 0.55 };
    }
    this.k = this.goal = 1;
    this.tex.needsUpdate = true;
    return this;
  }
  clearFog(paint) {
    const x = this.x;
    x.save();
    x.globalCompositeOperation = "multiply";
    paint(x);
    x.restore();
  }
  drip(x, y, mass, wait = 0.3 + Math.random() * 0.9) {
    if (this.drops.length > 26) return;
    // Water that lands close to a waiting bead joins it.
    for (const d of this.drops)
      if (d.wait > 0 && Math.abs(d.x - x) < 7 && Math.abs(d.y - y) < 9) {
        d.m = Math.min(5.4, d.m + mass * 0.35);
        d.y = Math.max(d.y, y);
        return;
      }
    this.drops.push({ x, y, m: mass, wait, v: 0, s: Math.random() * 9, last: y });
  }
  wipe(u, v, pu = u, pv = v, size = 0.085) {
    const w = this.c.width,
      h = this.c.height,
      d = Math.hypot((u - pu) * w, (v - pv) * h),
      n = Math.max(1, Math.ceil(d / 4)),
      R = size * w;
    this.clearFog((x) => {
      for (let i = 1; i <= n; i++) {
        const t = i / n,
          X = (pu + (u - pu) * t) * w,
          Y = (pv + (v - pv) * t) * h,
          g = x.createRadialGradient(X, Y, R * 0.42, X, Y, R);
        g.addColorStop(0, "rgba(0,255,255,.95)");
        g.addColorStop(1, "rgba(0,255,255,0)");
        x.fillStyle = g;
        x.fillRect(X - R, Y - R, R * 2, R * 2);
      }
    });
    // What the finger pushed aside collects under the stroke.
    this.pool = (this.pool || 0) + d + 0.6;
    if (this.pool > 15) {
      this.pool = 0;
      const side = Math.random() * 2 - 1;
      this.drip(u * w + side * R * 0.62, v * h + R * (0.62 + 0.25 * (1 - Math.abs(side))), 1.7 + Math.random() * 2.3);
    }
    this.wiped += (d * R * 1.4) / (w * h);
    this.quiet = 0;
    this.tex.needsUpdate = true;
    return this.wiped;
  }
  clear() {
    this.goal = 0;
  }
  update(dt) {
    if (this.k !== this.goal)
      this.k += Math.sign(this.goal - this.k) * Math.min(Math.abs(this.goal - this.k), dt * (this.goal ? 1.5 : 0.46));
    if (this.k <= 0) {
      this.drops.length = this.beads.length = 0;
      return (this.k = 0);
    }
    this.acc = (this.acc || 0) + Math.min(dt, 0.1);
    if (this.acc < 0.03) return this.k;
    const s = this.acc;
    this.acc = 0;
    this.quiet = (this.quiet || 0) + s;
    this.flow(s);
    return this.k;
  }
  flow(dt) {
    const x = this.x,
      w = this.c.width,
      h = this.c.height;
    let busy = this.drops.length || this.beads.length || this.ink;
    if (this.ink) {
      const I = this.ink;
      if ((I.wait -= dt) < 0) {
        const a = I.at,
          b = (I.at = Math.min(I.to, I.at + dt * w * 0.52));
        this.x.save();
        x.beginPath();
        x.rect(a - 1, 0, b - a + 2, h);
        x.clip();
        x.globalAlpha = 0.93;
        x.drawImage(I.c, 0, I.y);
        x.restore();
        if (b >= I.to) {
          this.ink = null;
          for (const [u, m, t] of [
            [0.33, 3.2, 0.5],
            [0.55, 4.3, 0.15],
            [0.7, 2.6, 1.2]
          ])
            this.drip(w * u, I.y + I.c.height * 0.7, m, t);
        }
      }
    }
    // The cold creeps back over whatever was wiped.
    this.chill = (this.chill || 0) + dt;
    if (this.goal && this.quiet > 1.6 && this.chill > 0.12) {
      x.globalCompositeOperation = "lighter";
      x.fillStyle = "rgb(3,0,0)";
      x.fillRect(0, 0, w, h);
      this.chill = 0;
      busy = true;
    }
    if (!busy) return;
    // Wipe the water layer, then draw every bead where it is now.
    x.globalCompositeOperation = "multiply";
    x.fillStyle = "rgb(255,0,255)";
    x.fillRect(0, 0, w, h);
    for (const d of this.drops) {
      if ((d.wait -= dt) > 0) {
        d.y += dt * 1.1; // swelling
        continue;
      }
      if (!d.ran) {
        d.ran = true;
        this.onrun?.(d.m);
      }
      // Water sticks and slips. Heavy beads run, light ones hesitate.
      const n = Math.sin(d.y * 0.11 + d.s) * 0.5 + Math.sin(d.y * 0.043 + d.s * 3) * 0.5,
        want = Math.max(0, (d.m - 0.9) * 26 * (0.62 + n * 0.75));
      d.v += (want - d.v) * Math.min(1, dt * 5);
      const step = d.v * dt,
        y0 = d.y,
        x0 = d.x;
      d.y += step;
      d.x += (Math.sin(d.y * 0.07 + d.s * 5) * 0.16 + this.tilt * 0.9) * step;
      d.m -= step * 0.0135 + dt * 0.02;
      x.lineCap = "round";
      x.strokeStyle = "rgba(0,255,255,.9)";
      x.lineWidth = 1.3 + d.m * 0.85;
      x.beginPath();
      x.moveTo(x0, y0 - 1);
      x.lineTo(d.x, d.y);
      x.stroke();
      if (d.y - d.last > 13 + Math.random() * 22) {
        d.last = d.y;
        if (this.beads.length > 90) this.beads.shift();
        this.beads.push({ x: d.x + (Math.random() - 0.5) * 2, y: d.y - 4, r: 1.2 + Math.random() * 1.1, t: 9 });
      }
      // Meeting a bead on the way down swallows it.
      for (let i = this.beads.length - 1; i >= 0; i--) {
        const b = this.beads[i];
        if (b.y > d.y && b.y < d.y + 5 && Math.abs(b.x - d.x) < 5) {
          d.m = Math.min(5.6, d.m + 0.35);
          this.beads.splice(i, 1);
        }
      }
    }
    for (const d of this.drops)
      if (d.m < 1.05 && d.wait <= 0) this.beads.push({ x: d.x, y: d.y, r: 1.9, t: 12 });
    this.drops = this.drops.filter((d) => d.y < h + 12 && (d.wait > 0 || d.m >= 1.05));
    x.globalCompositeOperation = "lighter";
    for (const d of this.drops) {
      const grow = d.wait > 0 ? Math.min(1, 1 - d.wait * 0.6) : 1,
        r = (1.8 + d.m * 1.15) * Math.max(0.35, grow),
        long = 1.12 + Math.min(1.1, d.v * 0.011);
      x.drawImage(this.bead, d.x - r, d.y - r * long * 1.25, r * 2, r * 2 * long);
    }
    for (let i = this.beads.length - 1; i >= 0; i--) {
      const b = this.beads[i];
      if ((b.t -= dt) < 0) {
        this.beads.splice(i, 1);
        continue;
      }
      const r = b.r * Math.min(1, b.t);
      x.drawImage(this.bead, b.x - r, b.y - r, r * 2, r * 2);
    }
    x.globalCompositeOperation = "source-over";
    this.tex.needsUpdate = true;
  }
}
