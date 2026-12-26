import * as THREE from "three";
import { U, GLSL, TAU, rng, col, canvas, tex, soften, lerp } from "./shared.js";

export const ENV = { uCube: { value: null }, uCubeK: { value: 1 } };
const cache = new Map();
export const memo = (k, f) => {
  if (!cache.has(k)) {
    const v = f();
    if (v?.userData) v.userData.keep = true;
    cache.set(k, v);
  }
  return cache.get(k);
};

/* Real glass: light bends through it, splits slightly into colours, darkens
   with thickness and mirrors the room at its edges. The "room" is a cube
   photograph of the actual scene, so the tree's own lights show up inside. */
export const glass = (tint = "#ffffff", { ior = 1.5, density = 1.2, glow = 0 } = {}) =>
  memo(
    `glass${tint}${ior}${density}${glow}`,
    () =>
      new THREE.ShaderMaterial({
        uniforms: { ...U, ...ENV, uTint: { value: col(tint) } },
        vertexShader: `varying vec3 vN, vW; varying float vD; void main(){ vec4 p = vec4(position, 1.); vec3 n = normal;
    #ifdef USE_INSTANCING
    p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
    #endif
    p = modelMatrix * p; vW = p.xyz; vN = normalize(mat3(modelMatrix) * n); vec4 mv = viewMatrix * p; vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,
        fragmentShader:
          GLSL +
          `varying vec3 vN, vW; varying float vD; uniform samplerCube uCube; uniform vec3 uTint, uKeyDir, uKeyCol; uniform float uCubeK;
    void main(){ vec3 V = normalize(vW - cameraPosition), N = normalize(vN); if (dot(N, V) > 0.) N = -N; float c = -dot(N, V);
      float F = .04 + .96 * pow(1. - c, 5.); float e = 1. / ${ior.toFixed(3)};
      vec3 r = reflect(V, N), T = vec3(textureCube(uCube, refract(V, N, e * 1.018)).r, textureCube(uCube, refract(V, N, e)).g, textureCube(uCube, refract(V, N, e * .982)).b);
      vec3 inner = textureCube(uCube, reflect(refract(V, N, e), -N)).rgb; float thick = c * ${density.toFixed(2)};
      vec3 absb = exp(-(1. - uTint) * thick * 2.6); vec3 col = (T * .85 + inner * .28) * absb * uCubeK + textureCube(uCube, r).rgb * F * 1.6 * uCubeK;
      col += uKeyCol * pow(max(0., dot(r, uKeyDir)), 420.) * 9. + uTint * ${glow.toFixed(2)} * (.4 + .6 * c);
      gl_FragColor = vec4(fogged(col, vD), 1.);
#include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
      })
  );
// A thin blown shell you can see into: only its reflections are drawn.
export const shell = () =>
  memo(
    "shell",
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { ...U, ...ENV },
        vertexShader: glassVertex(),
        fragmentShader: `varying vec3 vN, vW; uniform samplerCube uCube; uniform vec3 uKeyDir, uKeyCol; void main(){ vec3 V = normalize(vW - cameraPosition), N = normalize(vN); float F = .05 + .95 * pow(1. - abs(dot(N, V)), 3.5); vec3 r = reflect(V, N);
    vec3 c = textureCube(uCube, r).rgb * F * 1.3 + uKeyCol * pow(max(0., dot(r, uKeyDir)), 300.) * 6.; float a = clamp(F * .55 + max(c.r, c.g) * .4, 0., 1.); gl_FragColor = vec4(c, a);
#include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`
      })
  );
function glassVertex() {
  return `varying vec3 vN, vW; void main(){ vec4 p = vec4(position, 1.); vec3 n = normal;
  #ifdef USE_INSTANCING
  p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
  #endif
  p = modelMatrix * p; vW = p.xyz; vN = normalize(mat3(modelMatrix) * n); gl_Position = projectionMatrix * viewMatrix * p; }`;
}

export const std = (k, o) => memo("std" + k, () => new THREE.MeshStandardMaterial(o));
export const gold = () => std("gold", { color: "#f3bd58", metalness: 1, roughness: 0.2 });
export const silver = () => std("silver", { color: "#e8edf5", metalness: 1, roughness: 0.14 });

/* ---------- Wrapping papers ---------- */
export const BOXES = [
  { id: "velvet", name: "Crimson velvet", base: "#7a0f1f", accent: "#f0bd62" },
  { id: "midnight", name: "Midnight stars", base: "#13244f", accent: "#e9d29a" },
  { id: "marigold", name: "Banarasi silk", base: "#c25a0c", accent: "#ffd277" },
  { id: "candy", name: "Candy stripe", base: "#f6efe6", accent: "#c4202f" },
  { id: "linen", name: "Pahadi wool", base: "#24503f", accent: "#efe4c8" },
  { id: "obsidian", name: "Kintsugi black", base: "#15151b", accent: "#f0b84e" }
];
export const RIBBONS = [
  { id: "gold", name: "Gold", main: "#e2a83c" },
  { id: "ivory", name: "Ivory", main: "#f3ead9" },
  { id: "ruby", name: "Ruby", main: "#c01a2c" },
  { id: "ice", name: "Ice", main: "#a9cbf4" },
  { id: "emerald", name: "Emerald", main: "#157a5a" },
  { id: "marigold", name: "Marigold", main: "#f68b0e" }
];
function wrapMaps(id, N) {
  const b = BOXES.find((x) => x.id === id) || BOXES[0],
    r = rng(id.length * 77),
    k = N / 256;
  // Three pictures drawn in step: colour, metal/roughness, and height.
  const cs = [0, 1, 2].map(() => {
      const c = document.createElement("canvas");
      c.width = c.height = N;
      const x = c.getContext("2d");
      x.scale(k, k);
      return x;
    }),
    [C, O, H] = cs;
  const base = {
    velvet: [0.9, 0],
    midnight: [0.55, 0.05],
    marigold: [0.42, 0.25],
    candy: [0.3, 0],
    linen: [0.92, 0],
    obsidian: [0.2, 0.75]
  }[id];
  const orm = (rough, metal) => `rgb(0,${Math.round(rough * 255)},${Math.round(metal * 255)})`;
  C.fillStyle = b.base;
  C.fillRect(0, 0, 256, 256);
  O.fillStyle = orm(...base);
  O.fillRect(0, 0, 256, 256);
  H.fillStyle = "#808080";
  H.fillRect(0, 0, 256, 256);
  const foil = (draw) => {
    C.fillStyle = C.strokeStyle = b.accent;
    O.fillStyle = O.strokeStyle = orm(0.22, 1);
    H.fillStyle = H.strokeStyle = "#b8b8b8";
    cs.forEach(draw);
  };
  const star = (x, X, Y, R, n = 5, q = 0.42) => {
    x.beginPath();
    for (let i = 0; i < n * 2; i++) {
      const a = (i * Math.PI) / n - Math.PI / 2,
        s = i % 2 ? R * q : R;
      x.lineTo(X + Math.cos(a) * s, Y + Math.sin(a) * s);
    }
    x.closePath();
    x.fill();
  };
  if (id === "velvet") {
    for (let i = 0; i < 2600; i++) {
      C.fillStyle = r() > 0.5 ? "rgba(255,90,110,.05)" : "rgba(20,0,5,.09)";
      C.fillRect(r() * 256, r() * 256, 1, 2 + r() * 4);
    }
    for (let y = 0; y < 8; y++)
      for (let x = 0; x < 8; x++)
        foil((c) => {
          const X = x * 32 + (y % 2) * 16 + 8,
            Y = y * 32 + 16;
          if ((x + y) % 3) {
            c.beginPath();
            c.arc(X, Y, 2.6, 0, TAU);
            c.fill();
          } else star(c, X, Y, 7, 8, 0.36);
        });
  } else if (id === "midnight") {
    const g = C.createLinearGradient(0, 0, 256, 256);
    g.addColorStop(0, "#1b3472");
    g.addColorStop(1, "#0b1636");
    C.fillStyle = g;
    C.fillRect(0, 0, 256, 256);
    const P = Array.from({ length: 34 }, () => [r() * 256, r() * 256, 1.2 + r() * r() * 8]);
    foil((c) => {
      P.forEach(([x, y, s]) =>
        s > 4 ? star(c, x, y, s, 4, 0.22) : (c.beginPath(), c.arc(x, y, s * 0.5, 0, TAU), c.fill())
      );
      c.lineWidth = 0.7;
      c.globalAlpha = 0.6;
      c.beginPath();
      P.slice(0, 14).forEach(([x, y], i) => (i % 5 ? c.lineTo(x, y) : c.moveTo(x, y)));
      c.stroke();
      c.globalAlpha = 1;
    });
  } else if (id === "marigold") {
    for (let i = 0; i < 256; i += 2) {
      C.fillStyle = i % 4 ? "rgba(255,200,90,.10)" : "rgba(90,20,0,.12)";
      C.fillRect(0, i, 256, 1);
    }
    const buta = (c, X, Y, s, f) => {
      c.save();
      c.translate(X, Y);
      c.scale(s * f, s);
      c.beginPath();
      c.moveTo(0, 14);
      c.bezierCurveTo(-13, 12, -14, -4, -4, -10);
      c.bezierCurveTo(2, -14, 10, -12, 9, -5);
      c.bezierCurveTo(8, -1, 3, -2, 4, -5);
      c.bezierCurveTo(-2, -4, 12, 6, 0, 14);
      c.fill();
      c.lineWidth = 1;
      for (let a = 0; a < 7; a++) {
        c.beginPath();
        c.arc(-13 + a * 0.6, 10 - a * 4.2, 1.3, 0, TAU);
        c.fill();
      }
      c.restore();
    };
    foil((c) => {
      for (let y = 0; y < 5; y++)
        for (let x = 0; x < 5; x++) buta(c, x * 51.2 + (y % 2) * 25.6 + 13, y * 51.2 + 25, 1.05, y % 2 ? -1 : 1);
      c.lineWidth = 2;
      for (const q of [4, 252]) {
        c.beginPath();
        c.moveTo(0, q);
        c.lineTo(256, q);
        c.stroke();
      }
    });
  } else if (id === "candy") {
    for (const [c, f] of [
      [C, b.accent],
      [H, "#a0a0a0"]
    ]) {
      c.fillStyle = f;
      c.save();
      c.translate(128, 128);
      c.rotate(-Math.PI / 4);
      for (let x = -256; x < 256; x += 45.25) {
        c.fillRect(x, -260, 18, 520);
        c.fillRect(x + 25, -260, 3.4, 520);
      }
      c.restore();
    }
  } else if (id === "linen") {
    const band = (c, f, w, o) => {
      c.fillStyle = f;
      for (let i = 0; i < 4; i++) {
        c.fillRect(0, i * 64 + o, 256, w);
        c.fillRect(i * 64 + o, 0, w, 256);
      }
    };
    C.globalAlpha = 0.45;
    band(C, "#0f2f25", 18, 8);
    C.globalAlpha = 0.8;
    band(C, "#b2292e", 5, 40);
    C.globalAlpha = 0.75;
    band(C, b.accent, 1.6, 50);
    C.globalAlpha = 1;
    for (let y = 0; y < 256; y += 3)
      for (let x = 0; x < 256; x += 3) {
        const o = ((x + y) / 3) % 2;
        H.fillStyle = o ? "#b0b0b0" : "#505050";
        H.fillRect(x, y, 2.4, 2.4);
        C.fillStyle = o ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.14)";
        C.fillRect(x, y, 3, 3);
      }
  } else {
    for (let i = 0; i < 46; i++) {
      const X = r() * 256,
        Y = r() * 256,
        g = H.createLinearGradient(X, Y, X + 40, Y + 30 * (r() - 0.5));
      g.addColorStop(0, "rgba(255,255,255,.16)");
      g.addColorStop(1, "rgba(0,0,0,.18)");
      H.fillStyle = g;
      H.beginPath();
      for (let j = 0; j < 4; j++) H.lineTo(X + (r() - 0.5) * 110, Y + (r() - 0.5) * 110);
      H.fill();
    }
    const cracks = [];
    for (let i = 0; i < 7; i++) {
      let x = r() * 256,
        y = i % 2 ? 0 : r() * 256,
        a = r() * 1.6 + 0.2;
      const l = [[x, y]];
      for (let j = 0; j < 14; j++) {
        a += (r() - 0.5) * 1.1;
        x += Math.cos(a) * 22;
        y += Math.sin(a) * 22;
        l.push([x, y]);
      }
      cracks.push([l, 0.8 + r() * 2]);
    }
    foil((c) =>
      cracks.forEach(([l, w]) => {
        c.lineWidth = w;
        c.lineJoin = "round";
        c.beginPath();
        l.forEach(([x, y]) => c.lineTo(x, y));
        c.stroke();
      })
    );
  }
  return cs.map((x) => x.canvas);
}
export const wrapCanvas = (id) => memo("wc" + id, () => wrapMaps(id, 256)[0]);
export function wrap(id, tier) {
  return memo("wrap" + id + tier, () => {
    const [c, o, h] = wrapMaps(id, tier >= 2 ? 512 : 256),
      T = {
        map: tex(c, { srgb: true, aniso: 8 }),
        roughnessMap: tex(o),
        metalnessMap: undefined,
        bumpMap: tex(h),
        bumpScale: id === "linen" ? 1.2 : id === "obsidian" ? 2.4 : 0.8,
        roughness: 1,
        metalness: 1
      };
    T.metalnessMap = T.roughnessMap;
    const rich =
      tier >= 1 &&
      {
        velvet: { sheen: 1, sheenRoughness: 0.4, sheenColor: col("#ff5a70") },
        marigold: { sheen: 0.7, sheenRoughness: 0.3, sheenColor: col("#ffce7a") },
        candy: { clearcoat: 1, clearcoatRoughness: 0.08 },
        linen: { sheen: 0.5, sheenRoughness: 0.8, sheenColor: col("#a8d4bd") }
      }[id];
    return soften(rich ? new THREE.MeshPhysicalMaterial({ ...T, ...rich }) : new THREE.MeshStandardMaterial(T), {
      amount: 0.05,
      pool: 0.5
    });
  });
}
export const satin = (tier) =>
  memo("satin" + tier, () =>
    soften(
      tier >= 1
        ? new THREE.MeshPhysicalMaterial({
            color: "#fff",
            roughness: 0.33,
            metalness: 0.42,
            sheen: 0.22,
            sheenRoughness: 0.3,
            sheenColor: col("#ffffff"),
            side: THREE.DoubleSide
          })
        : new THREE.MeshStandardMaterial({ color: "#fff", roughness: 0.34, metalness: 0.35, side: THREE.DoubleSide }),
      { sss: "#ffffff", amount: 0.05, pool: 0.4 }
    )
  );

/* ---------- Stamp sheet: every sticker becomes a perforated postage stamp ---------- */
export class StampSheet {
  constructor(source, fine = false) {
    // source(id) -> Promise<{img, meme}>
    this.source = source;
    this.N = 8;
    this.S = fine ? 256 : 192;
    this.slots = new Map();
    this.c = document.createElement("canvas");
    this.c.width = this.c.height = this.N * this.S;
    this.x = this.c.getContext("2d");
    this.tex = tex(this.c, { srgb: true, aniso: 8 });
    this.tex.userData = {};
  }
  slot(id) {
    if (this.slots.has(id)) return this.slots.get(id);
    const i = this.slots.size % (this.N * this.N),
      s = {
        u: (i % this.N) / this.N,
        v: 1 - (Math.floor(i / this.N) + 1) / this.N,
        X: (i % this.N) * this.S,
        Y: Math.floor(i / this.N) * this.S
      };
    this.slots.set(id, s);
    this.paint(s, null);
    this.source(id)
      .then((r) => {
        if (!r) return;
        this.paint(s, r);
        const ar = Math.max(0.7, Math.min(1.9, r.img ? r.img.naturalWidth / r.img.naturalHeight || 1 : 1));
        s.w = 0.92 * Math.min(1, ar);
        s.h = 0.92 / Math.max(1, ar);
        clearTimeout(this.st);
        this.st = setTimeout(() => this.onshape?.(), 50);
      })
      .catch(() => {});
    return s;
  }
  // Draw every stamp again, for when what may be shown has changed.
  refresh() {
    for (const [id, s] of [...this.slots]) {
      this.source(id).then((r) => r && this.paint(s, r));
    }
  }
  paint({ X, Y }, r) {
    const x = this.x,
      S = this.S;
    x.clearRect(X, Y, S, S);
    drawStamp(x, X, Y, S, r?.img, r?.meme);
    clearTimeout(this.t);
    this.t = setTimeout(() => {
      this.tex.needsUpdate = true;
      this.onpaint?.();
    }, 40);
  }
}
export function drawStamp(x, X, Y, S, img, meme = true) {
  const ar = img
      ? Math.max(0.7, Math.min(1.9, (img.naturalWidth || img.width || 1) / (img.naturalHeight || img.height || 1)))
      : 1,
    big = S * 0.92,
    w = ar >= 1 ? big : big * ar,
    h = ar >= 1 ? big / ar : big,
    x0 = X + (S - w) / 2,
    y0 = Y + (S - h) / 2,
    m = S * 0.07;
  x.save();
  x.fillStyle = "#fbfaf6";
  x.fillRect(x0, y0, w, h);
  x.globalCompositeOperation = "destination-out";
  const step = S * 0.062,
    rr = S * 0.0185;
  for (let i = 0, n = Math.round(w / step); i <= n; i++)
    for (const yy of [y0, y0 + h]) {
      x.beginPath();
      x.arc(x0 + (i * w) / n, yy, rr, 0, TAU);
      x.fill();
    }
  for (let i = 0, n = Math.round(h / step); i <= n; i++)
    for (const xx of [x0, x0 + w]) {
      x.beginPath();
      x.arc(xx, y0 + (i * h) / n, rr, 0, TAU);
      x.fill();
    }
  x.globalCompositeOperation = "source-over";
  x.beginPath();
  x.rect(x0 + m, y0 + m, w - m * 2, h - m * 2);
  x.clip();
  if (!meme) {
    const g = x.createRadialGradient(X + S / 2, Y + S * 0.42, 4, X + S / 2, Y + S / 2, S * 0.62);
    g.addColorStop(0, "#cfe3f0");
    g.addColorStop(1, "#8db7d4");
    x.fillStyle = g;
    x.fillRect(x0, y0, w, h);
  } else {
    x.fillStyle = "#d9dfe6";
    x.fillRect(x0, y0, w, h);
  }
  if (img) {
    const iw = img.naturalWidth || img.width || 120,
      ih = img.naturalHeight || img.height || 120,
      bw = w - m * 2,
      bh = h - m * 2,
      k = (meme ? Math.max : Math.min)(bw / iw, bh / ih) * (meme ? 1 : 0.92);
    x.drawImage(img, X + S / 2 - (iw * k) / 2, Y + S / 2 - (ih * k) / 2, iw * k, ih * k);
  }
  x.restore();
}
export const stampMaterial = (sheet) =>
  memo("stamps", () => {
    const m = new THREE.MeshStandardMaterial({
      map: sheet.tex,
      alphaTest: 0.5,
      roughness: 0.42,
      side: THREE.DoubleSide
    });
    m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader
        .replace("#include <common>", "#include <common>\nattribute vec2 iCell;")
        .replace("#include <uv_vertex>", `#include <uv_vertex>\nvMapUv = iCell + uv / ${sheet.N}.0;`);
      s.fragmentShader = s.fragmentShader.replace(
        "#include <map_fragment>",
        "#include <map_fragment>\ndiffuseColor.rgb *= 1.12;"
      );
    };
    return m;
  });
