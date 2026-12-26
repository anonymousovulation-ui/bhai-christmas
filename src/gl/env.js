import * as THREE from "three";
import {
  U,
  GLSL,
  TAU,
  v3,
  col,
  canvas,
  tex,
  Kit,
  xf,
  rng,
  clamp,
  lerp,
  soften,
  noiseTexture,
  dispose
} from "./shared.js";
import { halos, flame, marigoldGeometry } from "./tree.js";
import { gold, std, memo, ENV } from "./materials.js";
import { autoGeometry } from "./decor.js";

export const MOODS = {
  classic: {
    top: "#081644",
    mid: "#24489c",
    low: "#ffa071",
    fog: "#2c4a94",
    snow: "#d5e2f8",
    key: "#ffcf9c",
    keyI: 1.55,
    rim: "#7ea6ff",
    rimI: 1.7,
    sky: "#4468c4",
    gnd: "#2a3a78",
    stars: 0.7,
    exp: 1.02,
    lift: [0.0, 0.004, 0.018],
    gain: [1.05, 1.0, 0.98],
    sat: 1.16
  },
  desi: {
    top: "#170d44",
    mid: "#5e2766",
    low: "#ff9550",
    fog: "#5b3260",
    snow: "#f3e2dc",
    key: "#ffd8ac",
    keyI: 1.55,
    rim: "#ff8ab4",
    rimI: 1.5,
    sky: "#7d5aa2",
    gnd: "#4c3056",
    stars: 0.4,
    exp: 1.02,
    lift: [0.008, 0.002, 0.018],
    gain: [1.04, 0.99, 0.97],
    sat: 1.04
  },
  midnight: {
    top: "#02040f",
    mid: "#0b1c4a",
    low: "#235a8a",
    fog: "#13264f",
    snow: "#cfdcf2",
    key: "#c6dcff",
    keyI: 1.3,
    rim: "#7fc0ff",
    rimI: 1.7,
    sky: "#3b5ba6",
    gnd: "#1e2c56",
    stars: 1,
    exp: 1.05,
    lift: [0.002, 0.008, 0.022],
    gain: [0.97, 1.0, 1.06],
    sat: 1.04
  }
};
const INDOOR = new Set(["hearth", "home", "studio"]);

// Tonight's real moon: how far through its cycle it is, 0 new, 0.5 full.
export const MOON = v3(-0.404, 0.086, -0.91).normalize();
export const moonPhase = (ms = Date.now()) => {
  const d = (ms - Date.UTC(2000, 0, 6, 18, 14)) / 86400000 / 29.530588853;
  return d - Math.floor(d);
};

function sky(m, o) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      ...U,
      uTop: { value: col(m.top) },
      uMid: { value: col(m.mid) },
      uLow: { value: col(m.low) },
      uStars: { value: m.stars },
      uMoon: { value: MOON },
      uPhase: { value: moonPhase() },
      uAur: { value: o.aurora ? 1 : 0 },
      uMtn: { value: o.mountains ?? 0 },
      uHorizon: { value: o.horizon ?? 1 }
    },
    vertexShader:
      "varying vec3 vP; void main(){ vP = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; }",
    fragmentShader:
      GLSL +
      /* glsl */ `
      varying vec3 vP; uniform vec3 uTop, uMid, uLow, uMoon; uniform float uStars, uPhase, uAur, uMtn, uHorizon; uniform sampler2D uNoise;
      float n1(vec2 p){ return texture2D(uNoise, p).r; }
      void main(){
        vec3 raw = normalize(vP), d = normalize(vec3(raw.x, raw.y * 3.1, raw.z)); float h = d.y, az = atan(d.x, -d.z), up = max(h, 0.);
        float west = .45 + .55 * sst(-.4, 1., cos(az + .45));
        vec3 c = mix(uMid, uTop, pow(clamp(up * 1.35, 0., 1.), .55));
        c = mix(c, uLow, exp(-up * 9.) * .85 * west * uHorizon); c = mix(c, mix(uLow, uMid, .5), exp(-up * 3.2) * .3 * west * uHorizon);
        vec2 cu = d.xz / (up + .28); float cl = n1(cu * .055 + uTime * .0006) * .65 + n1(cu * .16 - uTime * .0011) * .35;
        float cloud = sst(.5, .82, cl) * sst(.02, .3, h) * (1. - uAur * .8); c = mix(c, mix(uLow, uMid, .35 + up) * 1.05, cloud * .42);
        // Stars, each with its own colour and flicker.
        vec3 sd = raw * 130., id = floor(sd); vec3 r = fract(sin(vec3(dot(id, vec3(12.98, 78.23, 37.7)), dot(id, vec3(39.3, 11.1, 83.1)), dot(id, vec3(73.1, 52.2, 9.1)))) * 43758.5);
        float st = sst(.24, .0, length(fract(sd) - .5 - (r - .5) * .5)) * step(.955, r.x) * (.4 + .6 * sin(uTime * (1. + r.y * 3.) + r.z * 40.)) * sst(.02, .3, h) * (1. - cloud);
        c += st * uStars * mix(vec3(1., .82, .62), vec3(.7, .84, 1.), r.y) * 2.2;
        // The moon, lit exactly as much as it is tonight.
        vec3 mx = normalize(cross(vec3(0., 1., 0.), uMoon)), my = cross(uMoon, mx); vec2 q = vec2(dot(raw, mx), dot(raw, my)) / .021; float rr = dot(q, q);
        if (dot(raw, uMoon) > 0.) {
          float z = sqrt(max(0., 1. - rr)), ang = uPhase * 6.28318; vec3 sun = vec3(sin(ang), .12, -cos(ang)); float litm = sst(-.08, .22, dot(vec3(q, z), sun));
          float maria = .74 + .36 * n1(q * .13 + .3) - .3 * sst(.45, .66, n1(q * .07 + .11)); float disc = sst(1.02, .97, rr); float full = .5 - .5 * cos(ang);
          c = mix(c, c * .7 + vec3(1.9, 1.8, 1.55) * maria * (litm + .015), disc); c += vec3(.62, .72, 1.) * (.03 + .16 * full) * exp(-max(0., sqrt(rr) - 1.) * .55) * (1. - disc);
        }
        if (uAur > .5 && h > .0) { // curtains of green and violet
          vec3 a = vec3(0.); for (int i = 0; i < 7; i++) { float fi = float(i), H = .55 + fi * .11; vec2 p = d.xz / (h + .12) * H * .30; float w = n1(p * .16 + vec2(uTime * .0022, fi * .003)); float band = pow(max(0., 1. - abs(w - .5) * 9.), 2.2); float ray = .45 + .85 * n1(vec2(p.x * 1.15 + p.y * .5 + uTime * .006, .3)); a += band * ray * mix(vec3(.10, 1., .55), vec3(.45, .22, 1.), fi / 6.) * (1. - fi * .09); }
          c += a * .34 * sst(.03, .3, h) * sst(1., .55, h); }
        if (uMtn > 0.) for (int i = 0; i < 3; i++) { float fi = float(i), sc = .55 + fi * .33; float ridge = (.29 - fi * .085) * uMtn * (.45 + .95 * n1(vec2(az * .16 * sc + fi * .37, .21 + fi * .3)) * .9 + .16 * n1(vec2(az * 1.3 * sc, .7)) );
          if (h < ridge) { float t = clamp(h / ridge, 0., 1.), rock = n1(vec2(az * 1.7 * sc + h * 3., h * 5. + fi)); vec3 snow = mix(uMid * .8 + .05, uLow * .55 + uMid * .5, .35 + .3 * west), stone = uTop * .65; vec3 mc = mix(stone, snow, sst(.38, .62, rock * .7 + t * .42)); c = mix(mc, uFogCol, .72 - fi * .2 + (1. - t) * .2); } }
        c = mix(uFogCol, c, sst(-.03, .045, h + .012 * uMtn));
        gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const s = new THREE.Mesh(new THREE.SphereGeometry(60, 32, 20), mat);
  s.renderOrder = -5;
  s.frustumCulled = false;
  return s;
}

/* Scenery steps aside: anything between you and the tree dissolves away. */
export function cutaway(mat, key = "") {
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (s) => {
    prev?.call(mat, s);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vCw;").replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
      vec4 cw = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
      cw = instanceMatrix * cw;
      #endif
      vCw = (modelMatrix * cw).xyz;`
    );
    s.fragmentShader = s.fragmentShader
      .replace(
        "#include <common>",
        "#include <common>\nvarying vec3 vCw;\nfloat cst(float a, float b, float x){ float t = clamp((x - a) / (b - a), 0., 1.); return t * t * (3. - 2. * t); }"
      )
      .replace(
        "void main() {",
        `void main() {
      { vec2 a = normalize(vCw.xz), b = normalize(cameraPosition.xz); float k = cst(.12, .42, dot(a, b)) * cst(3.7, 4.3, length(vCw.xz)); float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))); if (k > n) discard; }`
      );
  };
  mat.customProgramCacheKey = () => "cut" + key + (mat.map ? 1 : 0);
  return mat;
}
const kitMat = (o = {}) =>
  cutaway(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, ...o }), "kit" + (o.roughness || ""));
const glowMat = () => cutaway(new THREE.MeshBasicMaterial({ vertexColors: true }), "glow");

/* ---------- Floors ---------- */
function ground(kind, m, tier) {
  const g = new THREE.Group(),
    seg = tier >= 2 && !PHONE ? 96 : 64,
    geo = new THREE.CircleGeometry(34, seg),
    rings = 34;
  const p = [],
    uv = [],
    idx = [];
  for (let j = 0; j <= rings; j++)
    for (let i = 0; i <= seg; i++) {
      const r = 34 * Math.pow(j / rings, 2),
        a = (i / seg) * TAU,
        x = Math.cos(a) * r,
        z = Math.sin(a) * r;
      let y = 0;
      if (kind === "snow") {
        const k = clamp((r - 3.6) / 5, 0, 1);
        y =
          k *
            (Math.sin(x * 0.42 + 1) * 0.3 +
              Math.cos(z * 0.37) * 0.28 +
              Math.sin(x * 0.9 + z * 0.8) * 0.1 +
              r * 0.012) -
          0.04 * k;
        const f = Math.hypot(x, z);
        y += 0.07 * Math.exp(-Math.pow((f - 0.75) * 3.5, 2)) + 0.018 * Math.sin(x * 3.1) * Math.sin(z * 2.7);
      }
      p.push(x, y, z);
      {
        const u = { snow: 3, ice: 7, wood: 5, tile: 6, stone: 7, studio: 8 }[kind];
        uv.push(x / u, z / u);
      }
    }
  for (let j = 0; j < rings; j++)
    for (let i = 0; i < seg; i++) {
      const a = j * (seg + 1) + i,
        b = a + seg + 1;
      idx.push(a, a + 1, b, b, a + 1, b + 1);
    }
  geo.dispose();
  const G = new THREE.BufferGeometry();
  G.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
  G.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  G.setIndex(idx);
  G.computeVertexNormals();
  let mat;
  const N = noiseTexture();
  const planks = () =>
    canvas(512, 512, (x) => {
      const r = rng(12);
      for (let i = 0; i < 8; i++) {
        let y = -r() * 300;
        while (y < 512) {
          const L = 160 + r() * 240,
            v = 0.75 + r() * 0.4;
          x.fillStyle = `rgb(${96 * v},${58 * v},${34 * v})`;
          x.fillRect(i * 64, y, 64, L);
          for (let k = 0; k < 26; k++) {
            x.fillStyle = `rgba(${r() > 0.5 ? "30,14,6" : "190,130,84"},${0.05 + r() * 0.1})`;
            x.fillRect(i * 64 + r() * 62, y, 1 + r() * 2, L);
          }
          x.fillStyle = "rgba(10,5,2,.85)";
          x.fillRect(i * 64, y, 64, 2);
          y += L;
        }
        x.fillRect(i * 64, 0, 2, 512);
      }
    });
  const slabs = (a, b, n) =>
    canvas(512, 512, (x) => {
      const r = rng(33),
        s = 512 / n;
      x.fillStyle = b;
      x.fillRect(0, 0, 512, 512);
      for (let j = 0; j < n; j++)
        for (let i = 0; i < n; i++) {
          x.fillStyle = a;
          x.globalAlpha = 0.72 + r() * 0.28;
          x.fillRect(i * s + 2, j * s + 2, s - 4, s - 4);
          x.globalAlpha = 0.12;
          for (let k = 0; k < 40; k++) {
            x.fillStyle = r() > 0.5 ? "#000" : "#fff";
            x.fillRect(i * s + r() * s, j * s + r() * s, 2 + r() * 9, 1 + r() * 2);
          }
          x.globalAlpha = 1;
        }
    });
  if (kind === "snow")
    mat = soften(new THREE.MeshStandardMaterial({ color: m.snow, roughness: 0.95, bumpMap: N, bumpScale: 5 }), {
      sss: "#6f95ff",
      amount: 0.3,
      sparkle: tier ? 2.2 : 0,
      pool: 0.5
    });
  else if (kind === "ice")
    mat = soften(
      new THREE.MeshPhysicalMaterial({
        color: "#5e86ab",
        roughness: 0.16,
        metalness: 0.1,
        bumpMap: N,
        bumpScale: 0.5,
        clearcoat: 1,
        clearcoatRoughness: 0.12
      }),
      { sss: "#4fd0c0", amount: 0.3, pool: 0.5 }
    );
  else if (kind === "wood") {
    const t = tex(planks(), { srgb: true, repeat: [1, 1], aniso: 8 });
    mat = soften(new THREE.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 1, roughness: 0.34 }), {
      amount: 0,
      pool: 0.8
    });
  } else if (kind === "tile" || kind === "stone") {
    const t = tex(kind === "tile" ? slabs("#a8573a", "#5c2c20", 6) : slabs("#a58a6c", "#54443a", 4), {
      srgb: true,
      repeat: [1, 1],
      aniso: 8
    });
    mat = soften(new THREE.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 1.4, roughness: 0.62 }), {
      amount: 0,
      pool: 0.85
    });
  } else
    mat = soften(new THREE.MeshStandardMaterial({ color: col(m.mid).lerp(col("#8a93a8"), 0.35), roughness: 0.38 }), {
      amount: 0,
      pool: 0.55
    });
  const f = new THREE.Mesh(G, mat);
  f.receiveShadow = true;
  g.add(f);
  // Soft dark contact right under the boughs.
  const ao = new THREE.Mesh(
    new THREE.CircleGeometry(2.6, 40).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({
      transparent: true,
      depthWrite: false,
      map: tex(
        canvas(128, 128, (x) => {
          const q = x.createRadialGradient(64, 64, 6, 64, 64, 63);
          q.addColorStop(0, "rgba(6,8,26,.8)");
          q.addColorStop(0.3, "rgba(8,10,32,.5)");
          q.addColorStop(0.62, "rgba(10,14,40,.17)");
          q.addColorStop(1, "rgba(10,14,40,0)");
          x.fillStyle = q;
          x.fillRect(0, 0, 128, 128);
        }),
        { srgb: true }
      )
    })
  );
  ao.position.y = kind === "snow" ? 0.075 : 0.012;
  ao.renderOrder = 1;
  ao.material.polygonOffset = true;
  ao.material.polygonOffsetFactor = -4;
  g.add(ao);
  return g;
}
export function rangoli() {
  // coloured powder, eight-fold, drawn the way it is on the floor
  const c = canvas(1024, 1024, (x, w) => {
    const C = w / 2,
      P = ["#ff2f7e", "#ffb300", "#fff6ea", "#1fb8a6", "#8a3ffc", "#ff6a1a"];
    x.translate(C, C);
    const ring = (r, wd, k) => {
      x.strokeStyle = k;
      x.lineWidth = wd;
      x.beginPath();
      x.arc(0, 0, r, 0, TAU);
      x.stroke();
    };
    const petals = (n, r0, r1, wd, k, edge) => {
      for (let i = 0; i < n; i++) {
        x.save();
        x.rotate((i * TAU) / n);
        x.beginPath();
        x.moveTo(0, -r0);
        x.bezierCurveTo(wd, -lerp(r0, r1, 0.35), wd * 0.8, -lerp(r0, r1, 0.8), 0, -r1);
        x.bezierCurveTo(-wd * 0.8, -lerp(r0, r1, 0.8), -wd, -lerp(r0, r1, 0.35), 0, -r0);
        x.fillStyle = k;
        x.fill();
        if (edge) {
          x.strokeStyle = edge;
          x.lineWidth = 5;
          x.stroke();
        }
        x.restore();
      }
    };
    const dots = (n, r, s, k) => {
      x.fillStyle = k;
      for (let i = 0; i < n; i++) {
        const a = (i * TAU) / n;
        x.beginPath();
        x.arc(Math.cos(a) * r, Math.sin(a) * r, s, 0, TAU);
        x.fill();
      }
    };
    ring(488, 9, P[2]);
    dots(56, 468, 7, P[1]);
    petals(28, 372, 456, 30, P[0], P[2]);
    petals(28, 384, 428, 13, P[1]);
    ring(366, 12, P[3]);
    ring(352, 5, P[2]);
    petals(14, 236, 344, 46, P[4], P[2]);
    petals(14, 250, 316, 24, P[5]);
    dots(14, 332, 8, P[2]);
    ring(228, 10, P[1]);
    dots(28, 214, 6, P[2]);
    petals(10, 90, 204, 40, P[0], P[2]);
    petals(10, 110, 178, 20, P[1]);
    x.globalCompositeOperation = "destination-out";
    const r = rng(4);
    for (let i = 0; i < 9000; i++) {
      x.fillStyle = `rgba(0,0,0,${r() * 0.5})`;
      x.fillRect((r() - 0.5) * w, (r() - 0.5) * w, 1 + r() * 2.4, 1 + r() * 2.4);
    }
  });
  const m = new THREE.Mesh(
    new THREE.CircleGeometry(3.42, 72).rotateX(-Math.PI / 2),
    soften(
      new THREE.MeshStandardMaterial({
        map: tex(c, { srgb: true, aniso: 8 }),
        transparent: true,
        roughness: 1,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2
      }),
      { amount: 0, pool: 0.9 }
    )
  );
  m.position.y = 0.008;
  m.receiveShadow = true;
  return m;
}

/* ---------- Scenery pieces ---------- */
// On a phone the forest is far away and out of focus, so it is grown with fewer points.
const PHONE = matchMedia("(pointer: coarse)").matches;
function pines(n, r0, r1, m, tier) {
  if (PHONE) n = Math.round(n * 0.8);
  const k = new Kit(),
    r = rng(21),
    T = tier >= 2 ? (PHONE ? 9 : 12) : 8,
    S = tier >= 2 ? (PHONE ? 18 : 24) : 16; // jagged skirts, snow on top, dark beneath
  for (let t = 0; t < T; t++) {
    const f = t / (T - 1),
      y = 0.35 + f * 2.75,
      R = lerp(1.05, 0.14, Math.pow(f, 0.9)),
      h = lerp(0.6, 0.36, f),
      P = [],
      N = [],
      C = [],
      I = [];
    const c0 = col("#ffffff");
    for (let j = 0; j <= 2; j++)
      for (let i = 0; i <= S; i++) {
        const a = (i / S) * TAU + t,
          q = j / 2,
          e = i % S,
          jag =
            j === 2
              ? 0.7 + 0.5 * (e % 2) * (0.6 + (0.4 * ((e * 7 + t * 3) % 5)) / 4)
              : 0.92 + (0.16 * ((e * 5 + t) % 3)) / 2,
          rr = R * q * jag;
        P.push(Math.cos(a) * rr, y + h * (1 - q) - (j === 2 ? ((i % S) % 2) * 0.12 : -0.03), Math.sin(a) * rr);
      }
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < S; i++) {
        const a = j * (S + 1) + i,
          b = a + S + 1;
        I.push(a, a + 1, b, b, a + 1, b + 1);
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
    g.setIndex(I);
    g.computeVertexNormals();
    const dark = col("#143331"),
      sn = col("#dbe6f7");
    k.add(g, "#fff", null, (p) => {
      const q = Math.hypot(p.x, p.z) / R;
      return dark.clone().lerp(sn, q < 0.2 ? 0.05 : q < 0.62 ? 0.72 + r() * 0.28 : r() * r() * 0.55);
    });
  }
  k.add(new THREE.CylinderGeometry(0.09, 0.12, 0.5, 6), "#2a1c18", xf(0, 0.2));
  const M = new THREE.InstancedMesh(
      k.geometry(),
      cutaway(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide }), "pine"),
      n
    ),
    o = new THREE.Object3D();
  for (let i = 0; i < n; i++) {
    const a = r() * TAU,
      d = lerp(r0, r1, Math.pow(r(), 0.8)),
      s = 1.1 + r() * 1.5;
    o.position.set(Math.cos(a) * d, -0.1 + d * 0.008, Math.sin(a) * d);
    o.rotation.y = r() * TAU;
    o.scale.set(s * 0.9, s * (0.95 + r() * 0.35), s * 0.9);
    o.updateMatrix();
    M.setMatrixAt(i, o.matrix);
  }
  M.frustumCulled = false;
  return M;
}
function city(n, r0, r1, m, warm) {
  // rooftops and towers, windows lit at random
  const g = new THREE.InstancedBufferGeometry(),
    b = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
  g.index = b.index;
  for (const k of ["position", "normal", "uv"]) g.setAttribute(k, b.attributes[k]);
  const r = rng(77),
    A = [],
    B = [];
  for (let i = 0; i < n; i++) {
    const a = r() * TAU,
      d = lerp(r0, r1, r()),
      h = 2 + r() * r() * 9 * (d / r1);
    A.push(Math.cos(a) * d, -2.6, Math.sin(a) * d, -a);
    B.push(1.6 + r() * 2.2, h + 2.6, 1.6 + r() * 2.2, r());
  }
  g.setAttribute("iA", new THREE.InstancedBufferAttribute(new Float32Array(A), 4));
  g.setAttribute("iB", new THREE.InstancedBufferAttribute(new Float32Array(B), 4));
  g.instanceCount = n;
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      ...U,
      uWall: { value: col(m.fog).multiplyScalar(0.42) },
      uW1: { value: col(warm[0]) },
      uW2: { value: col(warm[1]) }
    },
    vertexShader:
      GLSL +
      `attribute vec4 iA, iB; varying vec2 vQ; varying float vD, vS, vT; varying vec2 vXZ; void main(){ vec3 p = position * iB.xyz; float c = cos(iA.w), s = sin(iA.w); p.xz = mat2(c, -s, s, c) * p.xz; p += iA.xyz; float side = abs(normal.x) > .5 ? iB.z : iB.x; vQ = vec2(uv.x * side, uv.y * iB.y) * vec2(2.3, 1.9); vS = iB.w + dot(normal, vec3(3., 0., 7.)); vT = normal.y; vXZ = p.xz; vec4 mv = modelViewMatrix * vec4(p, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,
    fragmentShader:
      GLSL +
      `varying vec2 vQ, vXZ; varying float vD, vS, vT; uniform vec3 uWall, uW1, uW2; void main(){ { float k = sst(.12, .42, dot(normalize(vXZ), normalize(cameraPosition.xz))); if (k > .5) discard; } vec2 id = floor(vQ), f = fract(vQ); float r = h11(dot(id, vec2(12.7, 57.3)) + vS * 91.); float w = step(.24, f.x) * step(f.x, .76) * step(.3, f.y) * step(f.y, .78) * step(vT, .5); float on = step(.52, r) * (.55 + .45 * h11(r * 77.)); vec3 c = uWall * (.8 + .5 * vT); c = mix(c, mix(uW1, uW2, h11(r * 13.)) * 2.6 * on + uWall * .6, w); gl_FragColor = vec4(fogged(c, vD * .72), 1.);
#include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`
  });
  const M = new THREE.Mesh(g, mat);
  M.frustumCulled = false;
  return M;
}
function strings(posts, y, c, sag = 0.7, n = 11) {
  const L = [];
  for (let i = 0; i < posts.length; i++) {
    const a = posts[i],
      b = posts[(i + 1) % posts.length];
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      L.push({
        p: [lerp(a[0], b[0], t), y - Math.sin(t * Math.PI) * sag, lerp(a[1], b[1], t)],
        s: 0.55,
        c: col(c),
        a: 0.95,
        ph: (k * 0.37 + i * 0.2) % 1,
        u: -1
      });
    }
  }
  return halos(L);
}
function diyas(list, flames = true) {
  const k = new Kit(),
    g = new THREE.Group(),
    pr = [
      [0, 0],
      [0.06, 0],
      [0.075, 0.015],
      [0.11, 0.055],
      [0.1, 0.055],
      [0.06, 0.025],
      [0, 0.02]
    ].map(([a, b]) => new THREE.Vector2(a, b)),
    L = new THREE.LatheGeometry(pr, 18);
  for (const [x, z, y = 0] of list) {
    k.add(L, "#b5552a", xf(x, y, z));
    if (flames) {
      const f = flame(0.15);
      f.position.set(x, y + 0.045, z);
      g.add(f);
    }
  }
  g.add(
    new THREE.Mesh(
      k.geometry(),
      soften(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }), { sss: "#ff8a40", amount: 0.4 })
    ),
    halos(list.map(([x, z, y = 0]) => ({ p: [x, y + 0.13, z], s: 0.75, c: col("#ff9a3a"), a: 0.55, u: -1 })))
  );
  return g;
}

const SCENES = {
  clearing(g, m, tier) {
    g.add(pines(tier >= 2 ? 96 : 64, 12.5, 32, m, tier));
    const k = new Kit(),
      e = new Kit(),
      at = (M) => xf(-10.5, 0.35, -13, 0, 0.6).multiply(M); // a cabin with someone home
    for (let i = 0; i < 9; i++) {
      k.add(
        new THREE.CylinderGeometry(0.15, 0.15, 4, 8).rotateZ(Math.PI / 2),
        i % 2 ? "#5b3a24" : "#6b4630",
        at(xf(0, i * 0.27, 1.5))
      );
      k.add(new THREE.CylinderGeometry(0.15, 0.15, 3.2, 8).rotateX(Math.PI / 2), "#54351f", at(xf(1.9, i * 0.27, 0)));
      k.add(
        new THREE.CylinderGeometry(0.15, 0.15, 3.2, 8).rotateX(Math.PI / 2),
        "#54351f",
        at(xf(-1.9, i * 0.27, 0))
      );
    }
    for (const s of [-1, 1])
      k.add(new THREE.BoxGeometry(4.9, 0.26, 2.7), "#e6eefb", at(xf(0, 3.0, s * 1.02, s * 0.72)));
    k.add(new THREE.BoxGeometry(0.6, 1.5, 0.6), "#59504e", at(xf(1.1, 3.6, -0.5)));
    for (const x of [-1.1, 1.1])
      e.add(new THREE.BoxGeometry(0.78, 0.86, 0.06), "#ffa848", at(xf(x, 1.25, 1.68)), () => 4.5);
    e.add(new THREE.BoxGeometry(0.7, 1.5, 0.05), "#7a3a1c", at(xf(0, 0.8, 1.68)), () => 0.7);
    g.add(new THREE.Mesh(k.geometry(), kitMat({ roughness: 0.95 })), new THREE.Mesh(e.geometry(), glowMat()));
  },
  aurora(g, m, tier) {
    g.add(pines(tier >= 2 ? 70 : 44, 17, 34, m, tier));
    const k = new Kit(),
      r = rng(3);
    for (let i = 0; i < 26; i++) {
      const a = r() * TAU,
        d = 7.5 + r() * 10,
        s = 0.3 + r() * 0.9;
      const ge = new THREE.IcosahedronGeometry(s, 1),
        P = ge.attributes.position;
      for (let j = 0; j < P.count; j++) P.setY(j, Math.max(-0.1, P.getY(j) * 0.55));
      ge.computeVertexNormals();
      k.add(ge, "#dbe7f8", xf(Math.cos(a) * d, 0, Math.sin(a) * d, 0, r() * 6));
    }
    g.add(new THREE.Mesh(k.geometry(), soften(kitMat(), { sss: "#70a8ff", amount: 0.4 })));
  },
  hearth(g, m, tier, E) {
    const k = new Kit(),
      e = new Kit(),
      W = 7.2,
      r = rng(8);
    for (let i = 0; i < 15; i++)
      for (let s = 0; s < 4; s++) {
        const a = (s * Math.PI) / 2,
          v = 0.8 + r() * 0.35;
        k.add(
          new THREE.CylinderGeometry(0.3, 0.3, W * 2 + 0.6, 10).rotateZ(Math.PI / 2),
          "#6e4529",
          xf(-Math.sin(a) * W, i * 0.55 + 0.25, -Math.cos(a) * W, 0, a),
          () => v
        );
      }
    const st = (x, y, w, h, d = 0.5) => {
      const c = 0.75 + r() * 0.4;
      k.add(
        new THREE.BoxGeometry(w * 0.96, h * 0.95, d),
        "#8b8078",
        xf(x, y, -6.7 + r() * 0.08, 0, (r() - 0.5) * 0.04),
        () => c
      );
    };
    for (let y = 0; y < 13; y++)
      for (let x = 0; x < 6; x++) {
        const X = (x - 2.5) * 0.72 + (y % 2) * 0.2 - 0.1,
          Yy = y * 0.55 + 0.27;
        if (Math.abs(X) < 1.0 && Yy < 1.9) continue;
        st(X, Yy, 0.72, 0.55, 0.9);
      }
    k.add(new THREE.BoxGeometry(5.2, 0.22, 1.4), "#4a2a16", xf(0, 2.35, -6.4));
    k.add(new THREE.BoxGeometry(2.3, 0.1, 1.8), "#3a3634", xf(0, 0.06, -6.2));
    k.add(new THREE.BoxGeometry(2.2, 2, 0.1), "#171210", xf(0, 1, -6.95));
    for (const [x, a] of [
      [-0.3, 0.2],
      [0.3, -0.25],
      [0, 0.05]
    ])
      k.add(
        new THREE.CylinderGeometry(0.1, 0.11, 1.2, 9).rotateZ(Math.PI / 2),
        "#3a2013",
        xf(x * 0.5, 0.25 + Math.abs(x) * 0.25, -6.35, 0, a)
      );
    for (let i = 0; i < 4; i++) {
      const x = -1.65 + i * 1.1,
        c = ["#b3202c", "#1f5a45", "#e8dfcf", "#c2185b"][i];
      k.add(new THREE.CylinderGeometry(0.13, 0.12, 0.5, 12), c, xf(x, 1.95, -5.7));
      k.add(new THREE.SphereGeometry(0.14, 12, 8), c, xf(x + 0.08, 1.7, -5.7, 0, 0, 0, 1.35, 0.85, 1));
      k.add(new THREE.CylinderGeometry(0.15, 0.15, 0.12, 12), "#f7f3ec", xf(x, 2.2, -5.7));
    }
    for (const x of [-2.1, -1.7, 1.8, 2.2])
      k.add(new THREE.CylinderGeometry(0.07, 0.07, 0.3 + r() * 0.25, 12), "#f3e6cc", xf(x, 2.6, -6.3));
    for (const s of [-1, 1]) {
      e.add(new THREE.BoxGeometry(2, 2.2, 0.05), "#4f78c8", xf(s * 5, 3, -6.86), () => 0.85);
      for (const q of [-1, 0, 1]) k.add(new THREE.BoxGeometry(0.09, 2.4, 0.12), "#4a2a16", xf(s * 5 + q, 3, -6.8));
      for (const q of [-1.1, 0, 1.1])
        k.add(new THREE.BoxGeometry(2.2, 0.09, 0.12), "#4a2a16", xf(s * 5, 3 + q, -6.8));
    }
    g.add(new THREE.Mesh(k.geometry(), kitMat({ roughness: 0.78 })), new THREE.Mesh(e.geometry(), glowMat()));
    for (let i = 0; i < 5; i++) {
      const f = flame(0.9 + r() * 0.5, 0.55);
      f.position.set(-0.55 + i * 0.27, 0.28, -6.2 + (i % 2) * 0.12);
      g.add(f);
    }
    g.add(
      halos([
        { p: [0, 0.9, -5.9], s: 6, c: col("#ff7a24"), a: 0.7, u: -1 },
        ...[-2.1, -1.7, 1.8, 2.2].map((x) => ({ p: [x, 2.98, -6.3], s: 0.7, c: col("#ffb060"), a: 1.1, u: -1 }))
      ])
    );
    const L = new THREE.PointLight("#ff8436", 60, 14, 1.8);
    L.position.set(0, 1.2, -5.2);
    g.add(L);
    E.flicker = L;
  },
  home(g, m) {
    const k = new Kit(),
      e = new Kit(),
      W = 7,
      r = rng(18),
      wall = "#5d6f86",
      H = [];
    for (let s = 0; s < 4; s++) {
      const a = (s * Math.PI) / 2,
        T = (x, y, z) => xf(0, 0, 0, 0, a).multiply(xf(x, y, -W + z));
      k.add(new THREE.PlaneGeometry(W * 2, 8), wall, T(0, 4, 0));
      k.add(new THREE.BoxGeometry(W * 2, 1.5, 0.08), "#e8e4dc", T(0, 0.75, 0.03));
      k.add(new THREE.BoxGeometry(W * 2, 0.09, 0.16), "#f4f1ea", T(0, 1.52, 0.06));
      k.add(new THREE.BoxGeometry(W * 2, 0.26, 0.14), "#f4f1ea", T(0, 0.13, 0.07));
      for (let i = 0; i < 9; i++)
        k.add(new THREE.BoxGeometry(1.2, 1.0, 0.05), "#dcd7cd", T(-6.2 + i * 1.55, 0.83, 0.08));
    }
    e.add(new THREE.PlaneGeometry(3, 3.4), "#1d3a86", xf(0, 3.6, -W + 0.05), () => 0.9);
    for (const x of [-1.5, 0, 1.5]) k.add(new THREE.BoxGeometry(0.1, 3.5, 0.12), "#f4f1ea", xf(x, 3.6, -W + 0.1));
    for (const y of [1.88, 3.6, 5.32]) k.add(new THREE.BoxGeometry(3.1, 0.1, 0.12), "#f4f1ea", xf(0, y, -W + 0.1));
    for (const s of [-1, 1])
      for (let i = 0; i < 7; i++)
        k.add(
          new THREE.CylinderGeometry(0.13, 0.17, 5, 8),
          i % 2 ? "#a7323b" : "#8f2630",
          xf(s * (1.75 + i * 0.17), 3.0, -W + 0.3)
        );
    k.add(new THREE.CylinderGeometry(0.05, 0.05, 6.4, 10).rotateZ(Math.PI / 2), "#caa35a", xf(0, 5.6, -W + 0.34));
    for (let y = 0; y < 6; y++) {
      k.add(new THREE.BoxGeometry(2.6, 0.07, 0.5), "#5a3822", xf(-5, 1.6 + y * 0.72, -W + 0.3));
      let x = -6.2;
      while (x < -3.9) {
        const w = 0.07 + r() * 0.09,
          h = 0.4 + r() * 0.2;
        if (r() > 0.15)
          k.add(
            new THREE.BoxGeometry(w, h, 0.34),
            ["#b3432f", "#2f5f6b", "#d9b36a", "#e9e2d2", "#50406a", "#2f6b46"][Math.floor(r() * 6)],
            xf(x, 1.65 + y * 0.72 + h / 2, -W + 0.3)
          );
        x += w + 0.012;
      }
    }
    for (const x of [-6.32, -3.68]) k.add(new THREE.BoxGeometry(0.08, 4.4, 0.5), "#5a3822", xf(x, 3.4, -W + 0.3));
    for (const [x, y, w, h] of [
      [4.2, 3.9, 1.1, 1.4],
      [5.6, 4.2, 0.8, 0.8],
      [5.6, 3.1, 0.8, 1.0],
      [4.2, 2.6, 1.1, 0.7]
    ]) {
      k.add(new THREE.BoxGeometry(w, h, 0.08), "#c9a052", xf(x, y, -W + 0.06));
      k.add(new THREE.BoxGeometry(w - 0.16, h - 0.16, 0.09), "#f4efe4", xf(x, y, -W + 0.07));
      k.add(
        new THREE.BoxGeometry(w - 0.4, h - 0.4, 0.1),
        ["#c96b4a", "#4a7a8c", "#e2b04a", "#7a5a86"][Math.floor(r() * 4)],
        xf(x, y, -W + 0.07)
      );
    }
    k.add(new THREE.CylinderGeometry(0.03, 0.03, 2.6, 8), "#b89252", xf(-2.9, 1.3, -6));
    e.add(new THREE.CylinderGeometry(0.3, 0.52, 0.6, 20, 1, true), "#ffcf8a", xf(-2.9, 2.75, -6), () => 2.4);
    k.add(new THREE.BoxGeometry(3.2, 0.5, 1.1), "#3c5a58", xf(4.6, 0.55, -5.9));
    k.add(new THREE.BoxGeometry(3.2, 0.9, 0.3), "#355250", xf(4.6, 1.05, -6.35));
    for (const s of [-1, 1]) k.add(new THREE.BoxGeometry(0.3, 0.75, 1.1), "#355250", xf(4.6 + s * 1.6, 0.75, -5.9));
    k.add(new THREE.BoxGeometry(0.6, 0.6, 0.2), "#e8b04a", xf(3.7, 1.1, -6, -0.2, 0.2, 0.1));
    for (let i = 0; i < 26; i++)
      H.push({
        p: [-1.4 + r() * 2.8, 2.2 + r() * 1.6, -W + 0.07],
        s: 0.28 + r() * 0.3,
        c: col(r() > 0.4 ? "#ffb060" : "#9cc4ff"),
        a: 0.7,
        u: -1
      });
    H.push({ p: [-2.9, 2.75, -5.9], s: 4.4, c: col("#ffb35c"), a: 0.5, u: -1 });
    g.add(
      new THREE.Mesh(k.geometry(), kitMat({ roughness: 0.7 })),
      new THREE.Mesh(e.geometry(), glowMat()),
      halos(H)
    );
    const L = new THREE.PointLight("#ffc07a", 34, 12, 1.8);
    L.position.set(-2.9, 2.8, -5);
    g.add(L);
  },
  studio(g, m) {
    const c = new THREE.Mesh(
      new THREE.CylinderGeometry(11, 11, 14, 48, 1, true),
      cutaway(
        new THREE.MeshStandardMaterial({
          color: col(m.mid).lerp(col("#8a93a8"), 0.35),
          roughness: 0.9,
          side: THREE.BackSide
        }),
        "cyc"
      )
    );
    c.position.y = 6.9;
    g.add(c);
    const e = new Kit(),
      k = new Kit();
    for (const [x, y, z, w, h, cc] of [
      [-6, 4.4, -4, 2.4, 3.2, "#cfe0ff"],
      [6.2, 4, -3.4, 2.2, 2.8, "#ffd9a8"],
      [0, 8.6, -5, 4, 1.6, "#ffffff"]
    ]) {
      const M = new THREE.Matrix4().lookAt(v3(x, y, z), v3(0, 2.4, 0), v3(0, 1, 0)).setPosition(x, y, z);
      e.add(new THREE.PlaneGeometry(w, h).rotateY(Math.PI), cc, M, () => 3.2);
      k.add(new THREE.BoxGeometry(w + 0.16, h + 0.16, 0.3), "#16161c", M.clone().multiply(xf(0, 0, 0.18)));
    }
    g.add(new THREE.Mesh(e.geometry(), glowMat()), new THREE.Mesh(k.geometry(), kitMat({ roughness: 0.5 })));
  },
  balcony(g, m, tier) {
    g.add(city(tier >= 2 ? 150 : 90, 17, 42, m, ["#ffc878", "#ff9a5a"]));
    const k = new Kit(),
      R = 6.4,
      N = 88;
    for (let i = 0; i < N; i++) {
      const a = (i / N) * TAU;
      k.add(new THREE.CylinderGeometry(0.03, 0.03, 1, 6), "#20222c", xf(Math.cos(a) * R, 0.55, Math.sin(a) * R));
    }
    for (const [y, r] of [
      [1.08, 0.06],
      [0.12, 0.04]
    ])
      k.add(new THREE.TorusGeometry(R, r, 8, 96).rotateX(Math.PI / 2), y > 1 ? "#a8763f" : "#20222c", xf(0, y));
    const r = rng(6),
      L = marigoldGeometry(0.5);
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * TAU + 0.3,
        x = Math.cos(a) * 5.7,
        z = Math.sin(a) * 5.7;
      k.add(new THREE.CylinderGeometry(0.26, 0.19, 0.42, 14), "#b8643a", xf(x, 0.21, z));
      for (let j = 0; j < 26; j++) {
        const b = r() * TAU,
          h = 0.4 + r() * 0.75;
        k.add(
          new THREE.SphereGeometry(0.07, 5, 4),
          r() > 0.5 ? "#2f6b3e" : "#3f8450",
          xf(x + Math.cos(b) * r() * 0.3, h, z + Math.sin(b) * r() * 0.3, r(), r(), 0, 1.6, 0.5, 0.8)
        );
      }
      for (let j = 0; j < 5; j++)
        k.add(
          L,
          i % 2 ? "#ff8a1a" : "#ff3f6c",
          xf(x + (r() - 0.5) * 0.5, 0.75 + r() * 0.45, z + (r() - 0.5) * 0.5, 0, 0, 0, 1.5)
        );
    }
    g.add(new THREE.Mesh(k.geometry(), kitMat({ roughness: 0.55 })));
    const P = Array.from({ length: 8 }, (_, i) => [Math.cos((i / 8) * TAU) * R, Math.sin((i / 8) * TAU) * R]);
    g.add(strings(P, 5.4, "#ffb85e", 0.8, 9));
  },
  rooftop(g, m, tier) {
    g.add(city(tier >= 2 ? 170 : 100, 13, 40, m, ["#ffb84d", "#ff6f9c"]));
    const k = new Kit(),
      W = 6.6,
      r = rng(14);
    for (let s = 0; s < 4; s++) {
      const T = (x, y, z, ry = 0) => xf(0, 0, 0, 0, (s * Math.PI) / 2).multiply(xf(x, y, -W + z, 0, ry));
      k.add(new THREE.BoxGeometry(W * 2, 0.3, 0.3), "#d98a4e", T(0, 0.15, 0));
      k.add(new THREE.BoxGeometry(W * 2 + 0.3, 0.14, 0.42), "#f0b878", T(0, 1.18, 0));
      for (let i = 0; i < 27; i++) {
        k.add(new THREE.CylinderGeometry(0.06, 0.1, 0.5, 8), "#e59b5c", T(-6.4 + i * 0.49, 0.52, 0));
        k.add(new THREE.CylinderGeometry(0.1, 0.06, 0.4, 8), "#e59b5c", T(-6.4 + i * 0.49, 0.95, 0));
      }
      k.add(new THREE.CylinderGeometry(0.05, 0.06, 4.6, 8), "#3b2a36", T(-W, 2.3, 0));
    }
    for (const [x, z] of [
      [-5, -5.3],
      [-3.5, -5.6]
    ]) {
      k.add(new THREE.CylinderGeometry(0.62, 0.62, 1.1, 22), "#17171c", xf(x, 1.35, z));
      for (let i = 0; i < 4; i++)
        k.add(new THREE.TorusGeometry(0.63, 0.03, 6, 26).rotateX(Math.PI / 2), "#24242b", xf(x, 0.98 + i * 0.25, z));
      k.add(new THREE.CylinderGeometry(0.2, 0.6, 0.22, 20), "#17171c", xf(x, 2.0, z));
      k.add(new THREE.BoxGeometry(1.4, 0.8, 1.4), "#c87a48", xf(x, 0.4, z));
    }
    const L = marigoldGeometry(0.45);
    for (let s = 0; s < 4; s++)
      for (let i = 0; i < 56; i++) {
        const t = i / 55,
          M = xf(0, 0, 0, 0, (s * Math.PI) / 2).multiply(
            xf(-W + t * W * 2, 3.9 - Math.abs(Math.sin(t * Math.PI * 4)) * 0.55, -W, r() * 6, r() * 6, 0, 2.3)
          );
        k.add(L, i % 4 < 2 ? "#ff8a10" : "#ffc21a", M);
      }
    g.add(new THREE.Mesh(k.geometry(), kitMat({ roughness: 0.75, side: THREE.DoubleSide })));
    g.add(
      strings(
        [
          [-W, -W],
          [W, -W],
          [W, W],
          [-W, W]
        ],
        4.6,
        "#ffab42",
        0.9,
        14
      )
    );
    g.add(
      rangoli(),
      diyas(
        Array.from({ length: 12 }, (_, i) => [
          Math.cos((i / 12) * TAU + 0.13) * 3.75,
          Math.sin((i / 12) * TAU + 0.13) * 3.75
        ])
      )
    );
    const kites = new Kit();
    for (let i = 0; i < 6; i++) {
      const a = i * 1.05 + 0.4,
        q = new THREE.CircleGeometry(0.5, 4);
      kites.add(
        q,
        ["#ff3f6c", "#ffd23a", "#2dd4bf", "#ff7a1a", "#b78bff", "#fff"][i],
        xf(Math.cos(a) * 17, 8 + i * 1.1, Math.sin(a) * 17, 0.3, -a - Math.PI / 2, 0.3)
      );
    }
    const K = new THREE.Mesh(
      kites.geometry(),
      new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: true })
    );
    g.add(K);
    g.userData.bob = K;
  },
  courtyard(g, m, tier) {
    const k = new Kit(),
      e = [],
      R = 7.4,
      N = 10,
      w = 2 * R * Math.tan(Math.PI / N),
      D = [];
    const s = new THREE.Shape(
        [
          [-w / 2, 0],
          [w / 2, 0],
          [w / 2, 5.6],
          [-w / 2, 5.6]
        ].map(([x, y]) => new THREE.Vector2(x, y))
      ),
      h = new THREE.Path(),
      a = w * 0.33;
    h.moveTo(-a, 0.35);
    h.lineTo(-a, 2.5);
    const lobes = 7;
    for (let i = 0; i < lobes; i++) {
      const t0 = Math.PI - (i / lobes) * Math.PI,
        t1 = Math.PI - ((i + 1) / lobes) * Math.PI,
        P = (t, q = 1) => [Math.cos(t) * a * q, 2.5 + Math.sin(t) * a * 1.25 * q];
      const [mx, my] = P((t0 + t1) / 2, 1.17),
        [x1, y1] = P(t1);
      h.quadraticCurveTo(mx, my, x1, y1);
    }
    h.lineTo(a, 0.35);
    h.lineTo(-a, 0.35);
    s.holes.push(h);
    const wall = new THREE.ExtrudeGeometry(s, {
      depth: 0.55,
      bevelEnabled: true,
      bevelSize: 0.05,
      bevelThickness: 0.05,
      bevelSegments: 2,
      curveSegments: 8
    });
    for (let i = 0; i < N; i++) {
      const A = (i / N) * TAU,
        M = xf(0, 0, 0, 0, A).multiply(xf(0, 0, -R - 0.5));
      k.add(wall, i % 2 ? "#d9a06a" : "#cf9560", M);
      k.add(new THREE.BoxGeometry(w + 0.2, 0.3, 1.1), "#b87848", M.clone().multiply(xf(0, 5.7, 0.4)));
      k.add(new THREE.BoxGeometry(w + 0.2, 0.16, 1.05), "#eaf0fa", M.clone().multiply(xf(0, 5.92, 0.4)));
      for (const x of [-w / 2]) {
        k.add(new THREE.CylinderGeometry(0.17, 0.22, 2.6, 14), "#e4b383", M.clone().multiply(xf(x, 1.3, 0.75)));
        k.add(new THREE.BoxGeometry(0.55, 0.22, 0.55), "#c98a58", M.clone().multiply(xf(x, 2.7, 0.75)));
      }
      const p = v3(0, 2.75, 0.2).applyMatrix4(M);
      e.push({ p: p.toArray(), s: 2.2, c: col(["#ffb14a", "#ff7a5a", "#7fe0c8"][i % 3]), a: 0.75, u: -1 });
      D.push([Math.cos(A + 0.31) * 6.2, Math.sin(A + 0.31) * 6.2]);
    }
    const B = new Kit();
    e.forEach((h2) =>
      B.add(new THREE.SphereGeometry(0.17, 12, 10), "#fff", xf(...h2.p), () => h2.c.clone().multiplyScalar(5))
    );
    g.add(
      new THREE.Mesh(k.geometry(), kitMat({ roughness: 0.82 })),
      new THREE.Mesh(B.geometry(), glowMat()),
      halos(e),
      diyas(D, tier > 0),
      rangoli()
    );
    const back = new THREE.Mesh(
      new THREE.CylinderGeometry(R + 2.6, R + 2.6, 5.4, 40, 1, true),
      cutaway(new THREE.MeshStandardMaterial({ color: "#33224a", roughness: 1, side: THREE.BackSide }), "crt")
    );
    back.position.y = 2.7;
    g.add(back);
  }
};
const FLOOR = {
  clearing: "snow",
  aurora: "ice",
  hearth: "wood",
  home: "wood",
  studio: "studio",
  balcony: "tile",
  rooftop: "tile",
  courtyard: "stone"
};

export class Env {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    scene.add(this.group);
    noiseTexture();
    this.hemi = new THREE.HemisphereLight("#fff", "#fff", 1);
    this.key = new THREE.DirectionalLight("#fff", 2);
    this.key.position.set(8, 7.4, 4.2);
    this.key.castShadow = true;
    const c = this.key.shadow.camera;
    c.left = -6.4;
    c.bottom = -5.6;
    c.right = 6.4;
    c.top = 6.6;
    c.near = 1;
    c.far = 26;
    this.key.shadow.bias = -0.0006;
    this.key.shadow.normalBias = 0.03;
    this.key.shadow.radius = 7;
    this.key.shadow.blurSamples = 12;
    this.rim = new THREE.DirectionalLight("#fff", 1.4);
    this.rim.position.set(-6, 4.4, -7);
    this.fill = new THREE.PointLight("#ffb060", 6, 7, 1.6);
    this.fill.position.set(0, 1.5, 0);
    scene.add(this.hemi, this.key, this.rim, this.fill);
    scene.fog = new THREE.FogExp2("#333", 0.02);
  }
  build(id, theme, tier) {
    const m = (this.mood = MOODS[theme] || MOODS.classic),
      indoor = (this.indoor = INDOOR.has(id)),
      S = SCENES[id] ? id : "clearing";
    this.id = S;
    for (const c of [...this.group.children]) dispose(c);
    this.flicker = null;
    this.group.add(
      sky(m, {
        aurora: S === "aurora",
        mountains: S === "clearing" ? 0.72 : S === "aurora" ? 1.25 : 0,
        horizon: S === "aurora" ? 0.35 : 1
      })
    );
    this.floor = ground(FLOOR[S], m, tier);
    this.group.add(this.floor);
    const g = (this.set = new THREE.Group());
    this.group.add(g);
    SCENES[S](g, m, tier, this);
    const warmRoom = S === "hearth" || S === "home",
      key = col(m.key),
      sky2 = col(m.sky),
      gnd = col(m.gnd);
    if (warmRoom) {
      key.lerp(col("#ffd2a0"), 0.6);
      sky2.lerp(col("#c9a083"), 0.6);
      gnd.lerp(col("#6b4630"), 0.7);
    }
    const amb = warmRoom ? 1.25 : S === "studio" ? 1.6 : 1;
    this.hemi.color.copy(sky2);
    this.hemi.groundColor.copy(gnd);
    this.hemi.intensity = 1.25 * amb;
    this.key.color.copy(key);
    this.key.intensity = m.keyI * (warmRoom ? 1.15 : S === "studio" ? 1.7 : 1.1);
    this.rim.color.set(m.rim);
    this.rim.intensity = m.rimI * (indoor ? 0.7 : 1.1);
    U.uKeyDir.value.copy(this.key.position).normalize();
    U.uKeyCol.value.copy(key).multiplyScalar(m.keyI * 0.62);
    U.uRimDir.value.copy(this.rim.position).normalize();
    U.uRimCol.value.set(m.rim).multiplyScalar(m.rimI * (indoor ? 0.5 : 0.75));
    U.uSkyCol.value.copy(sky2).multiplyScalar(0.95 * amb);
    U.uGndCol.value.copy(gnd).multiplyScalar(0.75 * amb);
    const fog = col(m.fog);
    if (indoor) fog.lerp(col(warmRoom ? "#4a2f28" : m.mid), 0.8);
    U.uFogCol.value.copy(fog);
    U.uFogD.value = indoor ? 0.008 : S === "clearing" ? 0.026 : 0.02;
    this.scene.fog.color.copy(fog);
    this.scene.fog.density = U.uFogD.value;
    return this;
  }
  update(t) {
    if (this.flicker) this.flicker.intensity = 60 * (0.8 + 0.14 * Math.sin(t * 9.7) + 0.09 * Math.sin(t * 23.1));
    if (this.set?.userData.bob) this.set.userData.bob.rotation.y = Math.sin(t * 0.13) * 0.12;
  }
}

/* ---------- Weather, sparks, and everything that flies ---------- */
export class Particles {
  constructor(scene) {
    this.scene = scene;
    const N = (this.N = 1600);
    this.i = 0;
    const g = (this.g = new THREE.BufferGeometry());
    for (const [n, s] of [
      ["position", 3],
      ["aV", 3],
      ["aC", 4],
      ["aB", 4]
    ])
      g.setAttribute(n, new THREE.BufferAttribute(new Float32Array(N * s), s).setUsage(THREE.DynamicDrawUsage));
    g.attributes.aB.array.fill(-99);
    this.pts = new THREE.Points(
      g,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.CustomBlending,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneMinusSrcAlphaFactor,
        uniforms: U,
        vertexShader:
          GLSL +
          /* glsl */ `attribute vec3 aV; attribute vec4 aC, aB; uniform float uPx; varying vec4 vC; varying vec3 vK; // aB: birth, life, kind, seed
        void main(){ float t = uTime - aB.x, k = aB.z, L = t / aB.y; if (L < 0. || L > 1.) { gl_Position = vec4(0., 0., 9., 1.); gl_PointSize = 0.; return; } float s = aB.w; vec3 p = position;
          float drag = k < .5 ? 2.6 : k < 1.5 ? 1.7 : k < 2.5 ? 1.9 : k < 3.5 ? 1.2 : k < 4.5 ? 1.5 : k < 5.5 ? 1.15 : 1.6; p += aV * (1. - exp(-drag * t)) / drag;
          float grav = k < .5 ? .35 : k < 1.5 ? 1.25 : k < 2.5 ? .45 : k < 3.5 ? -.12 : k < 4.5 ? .2 : k < 5.5 ? .85 : -.35; p.y -= grav * t * t * .5 / (1. + t * .7);
          if (k > .5 && k < 4.) p.xz += vec2(sin(t * (1.6 + s) + s * 40.), cos(t * (1.3 + s) + s * 23.)) * .16 * min(t, 2.); if (k > 5.5) p.x += t * .12; if (k < 5. ) p.y = max(p.y, .03);
          vec4 mv = modelViewMatrix * vec4(p, 1.); float fade = sst(0., .04, L) * (1. - sst(.62, 1., L)); if (k > 2.5 && k < 3.5) fade *= .5 + .5 * sin(uTime * (3. + s * 4.) + s * 50.); if (k > 4.5 && k < 5.5) fade *= .55 + .45 * sin(uTime * 34. + s * 90.);
          float grow = k > 5.5 ? 1. + L * 3.5 : k < .5 ? 1. + L : 1.; vC = vec4(aC.rgb, fade); vK = vec3(k, t * (3. + s * 5.) + s * 6., s); gl_PointSize = aC.a * grow * uPx / -mv.z; gl_Position = projectionMatrix * mv; }`,
        fragmentShader: /* glsl */ `float sst(float a, float b, float x){ float t = clamp((x - a) / (b - a), 0., 1.); return t * t * (3. - 2. * t); } varying vec4 vC; varying vec3 vK; void main(){ vec2 q = gl_PointCoord * 2. - 1.; float k = vK.x, d = length(q), a, add = 0.; vec3 c = vC.rgb; float cs = cos(vK.y), sn = sin(vK.y); vec2 r = mat2(cs, -sn, sn, cs) * q;
          if (k < .5) { a = sst(1., .2, d) * .75; } else if (k < 1.5) { float f = abs(cos(vK.y * 1.7)); a = step(abs(r.x), .62) * step(abs(r.y), .36 * (.2 + f)); c *= .55 + .7 * f; } else if (k < 2.5) { float f = .35 + .65 * abs(cos(vK.y)); a = sst(.1, 0., length(vec2(r.x * (1.25 + r.y * .4), r.y / f)) - .72); c *= .6 + .5 * gl_PointCoord.x; }
          else if (k < 4.5) { float g = pow(max(0., 1. - d), 3.); if (k > 3.5) g += (pow(max(0., 1. - abs(q.x) * 9.), 2.) + pow(max(0., 1. - abs(q.y) * 9.), 2.)) * pow(max(0., 1. - d), 1.5); a = g; add = 1.; c *= 3.; } else if (k < 5.5) { a = pow(max(0., 1. - d), 2.); add = 1.; c *= 6.; } else a = sst(1., 0., d) * .13;
          a *= vC.a; if (a < .003) discard; gl_FragColor = vec4(c * a, a * (1. - add));
#include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
      })
    );
    this.pts.frustumCulled = false;
    this.pts.renderOrder = 8;
    scene.add(this.pts);
  }
  emit(n, f) {
    const A = this.g.attributes,
      t = U.uTime.value;
    for (let k = 0; k < n; k++) {
      const i = (this.i = (this.i + 1) % this.N),
        o = f(k);
      A.position.setXYZ(i, ...o.p);
      A.aV.setXYZ(i, ...o.v);
      A.aC.setXYZW(i, o.c.r, o.c.g, o.c.b, o.s);
      A.aB.setXYZW(i, t + (o.delay || 0), o.life, o.kind, Math.random());
    }
    for (const n2 in A) A[n2].needsUpdate = true;
  }
  burst(p, type = "snow", n = 70, power = 1, size = 1) {
    const T = {
        snow: [0, ["#ffffff", "#dbe8ff"], 0.1, 2.2, 1.7],
        confetti: [1, ["#ff3f6c", "#ffc93a", "#2dd4bf", "#6b8cff", "#fff", "#ff7a1a"], 0.13, 4.6, 4.2],
        petals: [2, ["#ff9a1a", "#ffc93a", "#ff5a2a", "#ff3f7c"], 0.15, 3.4, 5],
        fireflies: [3, ["#ffd76a", "#c8ff7a", "#ffe9a8"], 0.16, 1.5, 6.5],
        stars: [4, ["#ffe7b0", "#fff", "#bcd8ff"], 0.24, 3, 3],
        diyas: [3, ["#ff8a2a", "#ffb04a", "#ffd27a"], 0.24, 1.3, 7]
      }[type] || [0, ["#fff"], 0.1, 2, 2],
      cs = T[1].map(col);
    this.emit(n, (i) => {
      const a = Math.random() * TAU,
        u = Math.random(),
        sp = T[3] * power * (0.35 + Math.random() * 0.75),
        up = 0.35 + u * 1.1;
      return {
        p: [p.x + (Math.random() - 0.5) * 0.15, p.y, p.z + (Math.random() - 0.5) * 0.15],
        v: [Math.cos(a) * sp * 0.7, sp * up, Math.sin(a) * sp * 0.7],
        c: cs[i % cs.length],
        s: T[2] * size * (0.6 + Math.random() * 0.8),
        life: T[4] * (0.6 + Math.random() * 0.6),
        kind: T[0]
      };
    });
  }
  shed(bulk, n = 160) {
    const c = [col("#ffffff"), col("#d4e4ff")];
    this.emit(Math.min(n, bulk.length / 4), () => {
      const k = Math.floor((Math.random() * bulk.length) / 4) * 4;
      return {
        p: [bulk[k], bulk[k + 1], bulk[k + 2]],
        v: [bulk[k] * 0.5, 0.4 * Math.random(), bulk[k + 2] * 0.5],
        c: c[k % 2],
        s: 0.05 + Math.random() * 0.12,
        life: 1.4 + Math.random() * 1.6,
        kind: 0,
        delay: Math.random() * 0.5
      };
    });
  }
  firework(p, hex, n = 90) {
    const c = col(hex),
      w = col("#fff2d0");
    this.emit(n, (i) => {
      const u = Math.random() * 2 - 1,
        a = Math.random() * TAU,
        r = Math.sqrt(1 - u * u),
        s = 5.2 * (0.8 + Math.random() * 0.3);
      return {
        p: [p.x, p.y, p.z],
        v: [Math.cos(a) * r * s, u * s, Math.sin(a) * r * s],
        c: i % 6 ? c : w,
        s: 0.26,
        life: 1.5 + Math.random() * 0.9,
        kind: 5
      };
    });
  }
  steam(p, n = 3, s = 0.35) {
    const c = col("#e8eefc");
    this.emit(n, () => ({
      p: [p.x, p.y, p.z],
      v: [(Math.random() - 0.5) * 0.25, 0.7 + Math.random() * 0.4, (Math.random() - 0.5) * 0.25],
      c,
      s,
      life: 1.6 + Math.random(),
      kind: 6
    }));
  }

  weather(mode, tier, indoor, theme) {
    if (this.w) {
      this.scene.remove(this.w);
      this.w.geometry.dispose();
      this.w.material.dispose();
      this.w = null;
    }
    U.uWind.value = mode === "blizzard" ? 1.5 : indoor ? 0.08 : 0.35;
    if (mode === "off") return;
    const petal = mode === "petals",
      dust = indoor && !petal,
      n = Math.round((mode === "blizzard" ? 2600 : petal ? 260 : dust ? 170 : 1300) * [0.35, 0.65, 1, 1.2][tier]),
      g = new THREE.BufferGeometry(),
      a = new Float32Array(n * 3),
      b = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) {
      a[i * 3] = Math.random();
      a[i * 3 + 1] = Math.random();
      a[i * 3 + 2] = Math.random();
      b[i * 2] = Math.random();
      b[i * 2 + 1] = Math.random();
    }
    g.setAttribute("position", new THREE.BufferAttribute(a, 3));
    g.setAttribute("aR", new THREE.BufferAttribute(b, 2));
    this.w = new THREE.Points(
      g,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: tier >= 2 && !dust,
        defines: { PETAL: +petal, DUST: +dust },
        uniforms: {
          ...U,
          uFall: { value: mode === "blizzard" ? 2.7 : petal ? 0.62 : dust ? -0.05 : 0.62 },
          uBlow: { value: mode === "blizzard" ? 3 : 0 },
          uBhai: (this.bhai ||= { value: 0 }),
          uWord: (this.word ||= { value: null })
        },
        vertexShader:
          GLSL +
          /* glsl */ `attribute vec2 aR; uniform float uPx, uFall, uBlow; varying float vA, vS; varying vec2 vR; void main(){ vec3 B = vec3(24., 13., 24.); float sp = uFall * (.6 + .8 * aR.x); vec3 p = position * B; p.y = mod(p.y - uTime * sp, B.y); p.x += uTime * uBlow * (.6 + aR.y) + sin(uTime * (.35 + aR.y * .5) + aR.x * 40.) * .55; p.z += cos(uTime * (.3 + aR.x * .4) + aR.y * 40.) * .55; p.xz += uGust * 2.; p.xz = mod(p.xz, B.xz) - B.xz * .5; vec4 mv = modelViewMatrix * vec4(p, 1.); float z = -mv.z;
        #if PETAL
        float s = .16 * (.7 + aR.x * .6);
        #elif DUST
        float s = .05;
        #else
        float s = .048 * (.55 + aR.x);
        #endif
        float px = s * uPx / z; float blur = clamp((9. - z) / 7., 0., 1.); px *= 1. + blur * 2.6; gl_PointSize = max(px, 1.6); vA = min(1., px / 1.6) * sst(0., .7, p.y) * sst(B.y, B.y - 1.5, p.y) * sst(1.2, 3., z) * mix(1., .3, blur); vS = blur; vR = aR; gl_Position = projectionMatrix * mv; }`,
        fragmentShader:
          GLSL +
          /* glsl */ `varying float vA, vS; varying vec2 vR; uniform vec3 uSkyCol, uKeyCol; uniform float uBhai; uniform sampler2D uWord; void main(){ vec2 q = gl_PointCoord * 2. - 1.; float a, t = uTime * (1. + vR.y * 1.5) + vR.x * 30.;
        #if PETAL
        float c = cos(t), s = sin(t); q = mat2(c, -s, s, c) * q; float f = .3 + .7 * abs(cos(t * .8)); a = sst(.12, 0., length(vec2(q.x * (1.2 + q.y * .35), q.y / f)) - .7); vec3 k = mix(vec3(1., .33, .03), vec3(1., .68, .10), vR.x) * (.7 + .8 * f);
        #elif DUST
        a = pow(max(0., 1. - length(q)), 2.) * (.4 + .6 * sin(t)); vec3 k = vec3(1., .72, .38) * 1.8;
        #else
        a = sst(1., mix(.25, .75, vS), length(q)); vec3 k = (uSkyCol * 1.1 + uKeyCol * .7 + .12) * 1.15; if (uBhai > .5) { a = texture2D(uWord, vec2(gl_PointCoord.x, 1. - gl_PointCoord.y)).a; k *= 1.6; }
        #endif
        a *= vA; if (a < .05) discard; gl_FragColor = vec4(k, a);
#include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
      })
    );
    this.w.frustumCulled = false;
    this.w.renderOrder = 7;
    this.scene.add(this.w);
  }
}

/* The toy train that circles the tree: a little blue Darjeeling engine. */
export class Train {
  constructor(parts) {
    this.parts = parts;
    this.group = new THREE.Group();
    this.R = 3.5;
    this.a = 2.2;
    this.v = 0.12;
    this.boost = 0;
    const track = new Kit(),
      R = this.R;
    for (const r of [R - 0.075, R + 0.075])
      track.add(new THREE.TorusGeometry(r, 0.011, 6, 120).rotateX(Math.PI / 2), "#c7ccd6", xf(0, 0.045));
    for (let i = 0; i < 90; i++) {
      const a = (i / 90) * TAU;
      track.add(
        new THREE.BoxGeometry(0.25, 0.022, 0.05),
        "#5a3a26",
        xf(Math.cos(a) * R, 0.022, Math.sin(a) * R, 0, -a)
      );
    }
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.36, metalness: 0.25 });
    this.group.add(new THREE.Mesh(track.geometry(), mat));
    const C = (r, h, x, y, z, rx = 0, rz = 0) => [new THREE.CylinderGeometry(r, r, h, 18), xf(x, y, z, rx, 0, rz)],
      B = (w, h, d, x, y, z = 0) => [new THREE.BoxGeometry(w, h, d), xf(x, y, z)],
      wheels = (k, xs) => {
        for (const x of xs)
          for (const z of [-0.085, 0.085]) {
            const [g, m] = C(0.042, 0.018, x, 0.095, z, Math.PI / 2);
            k.add(g, "#b3202c", m);
            const [g2, m2] = C(0.014, 0.024, x, 0.095, z, Math.PI / 2);
            k.add(g2, "#e8bd66", m2);
          }
      };
    const eng = new Kit(),
      add = (k, c, [g, m]) => k.add(g, c, m),
      blue = "#1f58b0";
    add(eng, "#17181e", B(0.46, 0.035, 0.15, 0, 0.13));
    add(eng, blue, C(0.068, 0.24, 0.07, 0.215, 0, 0, Math.PI / 2));
    add(eng, "#e8bd66", C(0.071, 0.012, 0.0, 0.215, 0, 0, Math.PI / 2));
    add(eng, "#e8bd66", C(0.071, 0.012, 0.13, 0.215, 0, 0, Math.PI / 2));
    add(eng, "#17181e", C(0.07, 0.02, 0.195, 0.215, 0, 0, Math.PI / 2));
    add(eng, "#17181e", C(0.02, 0.09, 0.14, 0.315, 0));
    add(eng, "#e8bd66", C(0.026, 0.014, 0.14, 0.36, 0));
    add(eng, "#e8bd66", C(0.022, 0.035, 0.04, 0.295, 0));
    add(eng, blue, B(0.14, 0.16, 0.17, -0.13, 0.23));
    add(eng, "#b3202c", B(0.19, 0.02, 0.21, -0.13, 0.325));
    add(eng, "#ffdf9a", B(0.07, 0.06, 0.175, -0.13, 0.26));
    add(eng, "#b3202c", B(0.03, 0.05, 0.15, 0.235, 0.12));
    wheels(eng, [-0.14, -0.02, 0.1, 0.19]);
    const car = (c) => {
      const k = new Kit();
      add(k, "#17181e", B(0.36, 0.03, 0.14, 0, 0.13));
      add(k, c, B(0.36, 0.09, 0.16, 0, 0.19));
      add(k, "#f4ead6", B(0.36, 0.09, 0.158, 0, 0.275));
      for (let i = 0; i < 4; i++) add(k, "#ffcf7a", B(0.055, 0.06, 0.164, -0.13 + i * 0.087, 0.275));
      add(k, "#2b2f3a", B(0.39, 0.022, 0.185, 0, 0.33));
      wheels(k, [-0.11, 0.11]);
      return k;
    };
    this.cars = [eng, car("#b3202c"), car("#1f6b4a"), car("#1f58b0")].map((k, i) => {
      const m = new THREE.Mesh(k.geometry(), mat);
      m.castShadow = false;
      m.scale.setScalar(1.25);
      m.userData.off = i ? 0.155 + (i - 1) * 0.143 + 0.0 : 0;
      this.group.add(m);
      return m;
    });
    this.lamp = halos([{ p: [0, 0, 0], s: 0.6, c: col("#ffe0a0"), a: 1, u: -1 }]);
    this.group.add(this.lamp);
  }
  update(t, dt) {
    this.boost = Math.max(0, this.boost - dt * 0.25);
    this.a += (this.v + this.boost * 0.9) * dt;
    this.cars.forEach((m) => {
      const a = -(this.a - m.userData.off);
      m.position.set(Math.cos(a) * this.R, 0, Math.sin(a) * this.R);
      m.rotation.y = -a + Math.PI / 2;
    });
    const e = this.cars[0],
      f = v3(0.31, 0.26, 0).applyEuler(e.rotation).add(e.position);
    this.lamp.position.copy(f);
    this.puff = (this.puff || 0) - dt * (1 + this.boost * 4);
    if (this.puff < 0) {
      this.puff = 0.55;
      const p = v3(0.175, 0.5, 0).applyEuler(e.rotation).add(e.position);
      this.parts.steam(p, 1, 0.16);
    }
  }
}
/* Santa doesn't do reindeer here. He takes an auto. */
export class SantaAuto {
  constructor(scene, parts) {
    this.parts = parts;
    this.m = new THREE.Group();
    const b = new THREE.Mesh(
      autoGeometry(),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, emissive: "#3a2a10" })
    );
    const s = new Kit();
    s.add(new THREE.SphereGeometry(0.11, 14, 10), "#f0c8a8", xf(-0.17, 0.56));
    s.add(new THREE.ConeGeometry(0.11, 0.2, 14), "#d21f2e", xf(-0.18, 0.68, 0, 0, 0, 0.25));
    s.add(new THREE.SphereGeometry(0.035, 8, 6), "#fff", xf(-0.23, 0.78));
    s.add(new THREE.SphereGeometry(0.09, 12, 8), "#ffffff", xf(-0.12, 0.5));
    s.add(new THREE.SphereGeometry(0.15, 14, 10), "#d21f2e", xf(-0.2, 0.36));
    for (let i = 0; i < 5; i++)
      s.add(
        new THREE.BoxGeometry(0.15, 0.13, 0.15),
        ["#ffc93a", "#2dd4bf", "#ff3f6c", "#6b8cff", "#fff"][i],
        xf(-0.3 + (i % 3) * 0.17, 0.81 + (i > 2 ? 0.13 : 0), ((i % 2) - 0.5) * 0.16, 0, i)
      );
    this.m.add(
      b,
      new THREE.Mesh(
        s.geometry(),
        new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, emissive: "#221a10" })
      ),
      halos([{ p: [0.55, 0.27, 0], s: 1.5, c: col("#ffe2a0"), a: 1.4, u: -1 }])
    );
    this.m.scale.setScalar(0.92);
    this.m.visible = false;
    scene.add(this.m);
    this.t = -1;
  }
  fly(theta) {
    if (this.t >= 0) return false;
    this.t = 0;
    this.th = theta;
    this.m.visible = true;
    return true;
  }
  update(dt) {
    if (this.t < 0) return;
    this.t += dt / 7;
    const t = this.t;
    if (t > 1) {
      this.t = -1;
      this.m.visible = false;
      return;
    }
    const x = lerp(-6.4, 6.4, t),
      y = 3.6 + Math.sin(t * Math.PI) * 1.7 + Math.sin(t * 22) * 0.06,
      z = -2.6,
      c = Math.cos(this.th),
      s = Math.sin(this.th);
    this.m.position.set(x * c + z * s, y, -x * s + z * c);
    this.m.rotation.set(0, this.th, Math.cos(t * Math.PI) * 0.32 + Math.sin(t * 30) * 0.03, "YXZ");
    const p = this.m.position;
    this.parts.emit(3, () => ({
      p: [
        p.x + (Math.random() - 0.5) * 0.4 - c * 0.5,
        p.y + 0.15 + Math.random() * 0.2,
        p.z + (Math.random() - 0.5) * 0.4 + s * 0.5
      ],
      v: [-c * 0.8, -0.3, s * 0.8],
      c: col(["#ffd27a", "#fff", "#ff9a5a"][Math.floor(Math.random() * 3)]),
      s: 0.2,
      life: 1.6,
      kind: 4
    }));
  }
}
