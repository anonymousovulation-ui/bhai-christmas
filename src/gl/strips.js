// LED strips: up to six, each with its own path, bulbs, colours and behaviour.
// One small piece of shader decides how bright and what colour any point of a strip is,
// and the bulbs, their glow and the needles beside them all ask it. So when a comet runs
// round the tree, the branches light up as it passes.
import * as THREE from "three";
import { U, GLSL, TAU, clamp, lerp, v3, col, dispose } from "./shared.js";
export const MOST = 6;
export const PATS = { steady: 0, twinkle: 1, breathe: 2, chase: 3, wave: 4, comet: 5, sparkle: 6, fade: 7, rainbow: 8, dance: 9 };
U.uSc = { value: Array.from({ length: MOST * 4 }, () => col("#fff")) };
U.uSp = { value: Array.from({ length: MOST }, () => new THREE.Vector4(0, 1, 1, 1)) };
U.uStrips = { value: 1 };
export const STRIP = /* glsl */ `
uniform vec3 uSc[${MOST * 4}]; uniform vec4 uSp[${MOST}]; uniform float uStrips;
// q: which strip, how far along it (0 to 1), which bulb. h: height. Gives colour, and brightness in a.
vec4 strip(vec3 q, float h){
  int i = int(q.x + .5), b = i * 4; vec4 P = uSp[i]; float m = P.x, k = P.w, n = q.z, t = uTime * P.y, a = 1.;
  float r = h11(n * 1.37 + q.x * 17. + 1.);
  vec3 c = uSc[b + int(mod(n, k))];
  if (m < .5) a = 1.;
  else if (m < 1.5) { a = .5 + .5 * sin(t * (1.2 + r * 2.) + r * 40.); a = .16 + .95 * a * a; }
  else if (m < 2.5) a = .10 + .95 * pow(.5 + .5 * sin(t * 1.5), 1.6);
  else if (m < 3.5) a = .06 + 1.25 * pow(.5 + .5 * cos(6.28318 * (n / 4. - t * .8)), 3.);
  else if (m < 4.5) a = .24 + 1.2 * pow(.5 + .5 * sin(h * 9. - t * 2.4), 2.);
  else if (m < 5.5) a = .05 + 1.7 * exp(-9. * (1. - fract(q.y * 2. - t * .22)));
  else if (m < 6.5) { float e = t * 1.8 + r * 7.; a = .16 + 1.7 * step(.78, h11(floor(e) + n * 3.1)) * pow(1. - fract(e), 2.); }
  else if (m < 7.5) { float e = t * .35, f = floor(e); c = mix(uSc[b + int(mod(f, k))], uSc[b + int(mod(f + 1., k))], sst(.35, 1., fract(e))); }
  else if (m < 8.5) c = clamp(abs(mod(fract(q.y * 1.6 - t * .12) * 6. + vec3(0., 4., 2.), 6.) - 3.) - 1., 0.02, 1.);
  else a = .16 + 1.3 * uBeat * (.4 + .6 * step(.5, fract((n + uBeatN) * .5)));
  return vec4(c, a * P.z * uStrips);
}`;
const seg = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
/* Where a strip runs. Every path is a list of separate runs of wire. */
function runs(T, s, i) {
  const S = T.shape,
    lo = S.y0 + 0.2,
    hi = S.y1 - 0.24,
    off = s.look === "tube" ? 0.055 : 0.035,
    a0 = i * 1.93 + 0.4,
    w = clamp(+s.wraps || 5, 1, 9),
    at = (a, y, k = 0) => v3(Math.cos(a), 0, Math.sin(a)).multiplyScalar(T.radius(y) * 1.0 + off + k).setY(y),
    // wraps sit closer together near the top, the way a real one does
    ease = (u) => 1 - Math.pow(1 - u, 1.25);
  const spiral = (d) => seg(240, (u) => at(a0 + d * u * TAU * w, lerp(lo, hi, ease(u))));
  switch (s.path) {
    case "cross":
      return [spiral(1), spiral(-1)];
    case "drops": {
      const n = Math.round(w * 2) + 2;
      return Array.from({ length: n }, (_, j) => seg(40, (u) => at(a0 + (j / n) * TAU + Math.sin(u * 3) * 0.04, lerp(hi, lo, u))));
    }
    case "rings": {
      const n = Math.round(w) + 1;
      return Array.from({ length: n }, (_, j) => {
        const y = lerp(lo + 0.05, hi - 0.1, ease((j + 0.5) / n));
        return seg(72, (u) => at(a0 + u * TAU, y));
      });
    }
    case "zigzag": {
      const n = Math.round(w) + 2;
      return [
        seg(n * 24, (u) => {
          const q = (u * n) % 1,
            tri = q < 0.5 ? q * 2 : 2 - q * 2;
          return at(a0 + u * TAU, lerp(lo + 0.1, hi - 0.35, tri));
        })
      ];
    }
    case "swag":
      return [
        seg(280, (u) => {
          const y = lerp(lo + 0.1, hi - 0.1, ease(u)),
            dip = Math.pow(Math.abs(Math.sin(u * w * Math.PI * 3)), 1.3);
          return at(a0 - u * TAU * w, y - dip * 0.17 * (1 - u * 0.5));
        })
      ];
    case "pot":
      return [
        seg(72, (u) => v3(Math.cos(a0 + u * TAU) * 0.62, 0.45 - (i % 3) * 0.09, Math.sin(a0 + u * TAU) * 0.62)),
        seg(90, (u) => v3(Math.cos(a0 + u * TAU) * (1.02 + (i % 3) * 0.1), 0.05, Math.sin(a0 + u * TAU) * (1.02 + (i % 3) * 0.1)))
      ];
    default:
      return [spiral(i % 2 ? -1 : 1)];
  }
}
const KIND = {
  dot: { r: 0.024, tall: 1.2, halo: 0.34, glow: 0.5 },
  bulb: { r: 0.046, tall: 1.4, halo: 0.5, glow: 0.5 },
  globe: { r: 0.078, tall: 1, halo: 0.74, glow: 0.42 },
  tube: { r: 0.015, halo: 0.36, glow: 0.3 }
};
const SWAY1 = `vec3 swayAt(vec3 p, float ph){ return sway(p, .9, ph); }`;
export class Strips {
  constructor(tree, SWAY) {
    this.tree = tree;
    this.sway = SWAY;
    this.group = new THREE.Group();
    this.list = [];
    this.bulbs = [];
    const bulbVert =
        GLSL +
        SWAY +
        STRIP +
        `attribute vec4 iPos; attribute vec4 iS; varying vec3 vC, vN, vV;
        void main(){ vec3 p = position * vec3(iPos.w, iPos.w * iS.w, iPos.w) + sway(iPos.xyz, .9, iS.z * 2.4); vec4 mv = modelViewMatrix * vec4(p, 1.);
          vN = normalMatrix * normal; vV = -mv.xyz; vec4 L = strip(iS.xyz, iPos.y / 5.5);
          vC = L.rgb * L.rgb * (.2 + 10. * L.a) + (L.rgb * .55 + .45) * L.a * 1.7; gl_Position = projectionMatrix * mv; }`,
      tail = `
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
    this.bulbMat = new THREE.ShaderMaterial({
      uniforms: U,
      vertexShader: bulbVert,
      fragmentShader: `varying vec3 vC, vN, vV; void main(){ float f = max(0., dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(vC * (.32 + .9 * f * f), 1.);${tail}`
    });
    this.tubeMat = new THREE.ShaderMaterial({
      uniforms: U,
      vertexShader:
        GLSL +
        SWAY +
        STRIP +
        `attribute vec3 aS; varying vec3 vC, vN, vV; void main(){ vec3 p = sway(position, .9, 0.); vec4 mv = modelViewMatrix * vec4(p, 1.); vN = normalMatrix * normal; vV = -mv.xyz;
          vec4 L = strip(aS, position.y / 5.5); vC = L.rgb * (.12 + 3.4 * L.a) + (L.rgb * .4 + .6) * L.a * .9; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec3 vC, vN, vV; void main(){ float f = max(0., dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(vC * (.45 + .8 * f), 1.);${tail}`
    });
    this.haloMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { ...U, uK: { value: 1 } },
      vertexShader:
        GLSL +
        SWAY +
        STRIP +
        `attribute vec4 iPos; attribute vec4 iS; varying vec2 vU; varying vec3 vC; uniform float uK;
        void main(){ vU = position.xy * 2.; vec4 mv = modelViewMatrix * vec4(sway(iPos.xyz, .9, iS.z * 2.4), 1.); vec4 L = strip(iS.xyz, iPos.y / 5.5);
          mv.xyz += normalize(-mv.xyz) * .1; mv.xy += position.xy * iPos.w * (.65 + .35 * min(L.a, 1.4)); vC = L.rgb * L.a * iS.w * uK * exp(-uFogD * uFogD * dot(mv.xyz, mv.xyz)); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec2 vU; varying vec3 vC; void main(){ float d = length(vU); if (d > 1.) discard; gl_FragColor = vec4(vC * (pow(1. - d, 3.) * .6 + pow(max(0., 1. - d * 3.2), 2.)), 1.);${tail}`
    });
    for (const m of [this.bulbMat, this.tubeMat, this.haloMat]) m.userData.keep = true;
  }
  // Colour, behaviour, speed and brightness are only numbers sent to the shader, so they change at once.
  tint(list) {
    this.list = list;
    const C = U.uSc.value,
      P = U.uSp.value;
    this.avg = col(0);
    this.power = 0;
    list.forEach((s, i) => {
      const k = Math.max(1, Math.min(4, s.colors.length));
      const m = col(0);
      for (let j = 0; j < 4; j++) {
        C[i * 4 + j].set(s.colors[j % k]);
        m.add(C[i * 4 + j]);
      }
      P[i].set(PATS[s.pat] ?? 0, s.speed, s.bright, k);
      if (s.pat === "rainbow") m.set("#d9d9d9").multiplyScalar(4);
      this.avg.add(m.multiplyScalar(s.bright / 4));
      this.power += s.bright;
    });
    if (this.power) this.avg.multiplyScalar(1 / this.power);
  }
  build(list, q) {
    for (const c of [...this.group.children]) dispose(c);
    this.tint(list);
    this.bulbs = [];
    if (!list.length) return this;
    const thrift = q.tier >= 2 ? 1 : q.tier ? 0.75 : 0.5,
      room = q.tier >= 2 ? 420 : q.tier ? 280 : 150,
      wish = list.reduce((a, s) => a + (s.look === "tube" ? 60 : s.n), 0),
      cut = Math.min(thrift, room / Math.max(1, wish)),
      B = [], S = [], H = [], HS = [];
    list.forEach((s, i) => {
      const K = KIND[s.look] || KIND.dot,
        R = runs(this.tree, s, i),
        lens = R.map((r) => r.reduce((a, p, j) => (j ? a + p.distanceTo(r[j - 1]) : 0), 0)),
        all = lens.reduce((a, b) => a + b, 0),
        tube = s.look === "tube",
        n = Math.max(R.length * 3, Math.round((tube ? 60 : s.n) * cut));
      let done = 0,
        k = 0;
      R.forEach((r, j) => {
        const curve = new THREE.CatmullRomCurve3(r),
          m = Math.max(3, Math.round((n * lens[j]) / all));
        for (let b = 0; b < m; b++) {
          const u = (b + 0.5) / m,
            p = curve.getPointAt(u),
            along = (done + u * lens[j]) / all;
          this.bulbs.push({ p, i, s: along, n: k });
          if (!tube) {
            B.push(p.x, p.y, p.z, K.r);
            S.push(i, along, k, K.tall);
          }
          H.push(p.x, p.y, p.z, K.halo);
          HS.push(i, along, k, K.glow);
          k++;
        }
        if (tube) {
          const steps = Math.round(clamp(lens[j] * 13, 24, q.tier >= 2 ? 460 : 260)),
            g = new THREE.TubeGeometry(curve, steps, K.r, q.tier >= 2 ? 6 : 4),
            uv = g.attributes.uv,
            a = new Float32Array(uv.count * 3);
          for (let z = 0; z < uv.count; z++) {
            const along = (done + uv.getX(z) * lens[j]) / all;
            a.set([i, along, Math.floor(along * 60)], z * 3);
          }
          g.setAttribute("aS", new THREE.BufferAttribute(a, 3));
          const mesh = new THREE.Mesh(g, this.tubeMat);
          mesh.frustumCulled = false;
          this.group.add(mesh);
        }
        done += lens[j];
      });
    });
    const inst = (g, P, Q, mat, order = 0) => {
      if (!P.length) return;
      g.setAttribute("iPos", new THREE.InstancedBufferAttribute(new Float32Array(P), 4));
      g.setAttribute("iS", new THREE.InstancedBufferAttribute(new Float32Array(Q), 4));
      g.instanceCount = P.length / 4;
      const m = new THREE.Mesh(g, mat);
      m.frustumCulled = false;
      m.renderOrder = order;
      this.group.add(m);
    };
    const ball = new THREE.IcosahedronGeometry(1, q.tier >= 2 ? 1 : 0),
      bg = new THREE.InstancedBufferGeometry();
    bg.setAttribute("position", ball.attributes.position);
    bg.setAttribute("normal", ball.attributes.normal);
    inst(bg, B, S, this.bulbMat);
    const hg = new THREE.InstancedBufferGeometry();
    hg.setAttribute("position", new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
    hg.setIndex([0, 1, 2, 0, 2, 3]);
    this.haloMat.uniforms.uK.value = q.tier ? 1 : 0.45;
    inst(hg, H, HS, this.haloMat, 5);
    return this;
  }
  // For each twig: the nearest light on any strip, and how close it is.
  spill(pos) {
    const out = new Float32Array(pos.length),
      W = 0.25,
      rows = new Map();
    for (const b of this.bulbs) {
      const y = Math.floor(b.p.y / W);
      for (let k = y - 2; k <= y + 2; k++) (rows.get(k) || rows.set(k, []).get(k)).push(b);
    }
    for (let i = 0; i < pos.length; i += 4) {
      const near = rows.get(Math.floor(pos[i + 1] / W));
      if (!near) continue;
      let best = 0.36,
        hit = null;
      for (const b of near) {
        const dx = b.p.x - pos[i],
          dy = b.p.y - pos[i + 1],
          dz = b.p.z - pos[i + 2],
          d = dx * dx + dy * dy + dz * dz;
        if (d < best) {
          best = d;
          hit = b;
        }
      }
      if (!hit) continue;
      out[i] = hit.i;
      out[i + 1] = hit.s;
      out[i + 2] = hit.n;
      out[i + 3] = Math.min(2.6, (0.085 / (best + 0.022)) * (1 - best / 0.36));
    }
    return out;
  }
}
