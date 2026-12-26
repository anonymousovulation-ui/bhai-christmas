import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { U, TAU, v3, col, Kit, xf, clamp, lerp, rng, hash } from "./shared.js";
import { BOXES, RIBBONS, wrap, satin, memo, stampMaterial, gold } from "./materials.js";
import { bowGeometry } from "./decor.js";
import { halos } from "./tree.js";

const G = {
  body: () => memo("gbody", () => new RoundedBoxGeometry(1, 1, 1, 4, 0.03).translate(0, 0.5, 0)),
  lid: () => memo("glid", () => new RoundedBoxGeometry(1.075, 0.23, 1.075, 4, 0.03).translate(0, 0.115, 0.5375)), // hinge on the back edge
  bands: () =>
    memo("gbands", () => {
      const k = new Kit();
      k.add(new RoundedBoxGeometry(0.17, 0.99, 1.014, 2, 0.02), "#fff", xf(0, 0.5));
      k.add(new RoundedBoxGeometry(1.014, 0.99, 0.17, 2, 0.02), "#fff", xf(0, 0.5));
      return k.geometry();
    }),
  lidBands: () =>
    memo("glb", () => {
      const k = new Kit();
      k.add(new RoundedBoxGeometry(0.172, 0.244, 1.09, 2, 0.02), "#fff", xf(0, 0.116, 0.5375));
      k.add(new RoundedBoxGeometry(1.09, 0.244, 0.172, 2, 0.02), "#fff", xf(0, 0.116, 0.5375));
      return k.geometry();
    }),
  bow: () => memo("gbow", () => bowGeometry()),
  inside: () =>
    memo("gin", () => {
      // crumpled tissue paper, glowing from below
      const g = new THREE.PlaneGeometry(0.95, 0.95, 16, 16).rotateX(-Math.PI / 2),
        P = g.attributes.position,
        r = rng(31),
        c = [];
      for (let i = 0; i < P.count; i++) {
        const x = P.getX(i),
          z = P.getZ(i),
          e = Math.max(Math.abs(x), Math.abs(z)) / 0.475,
          y =
            e > 0.98
              ? -0.01
              : 0.075 +
                0.045 * Math.sin(x * 17 + 1) * Math.cos(z * 15) +
                (r() - 0.5) * 0.075 +
                (e > 0.6 ? 0.03 * r() : 0);
        P.setY(i, y);
        if (e < 0.98) {
          P.setX(i, x + (r() - 0.5) * 0.03);
          P.setZ(i, z + (r() - 0.5) * 0.03);
        }
        const k = 0.35 + 0.9 * Math.pow(1 - Math.min(1, e), 0.7) + r() * 0.2;
        c.push(k, k * 0.86, k * 0.66);
      }
      const f = g.toNonIndexed();
      g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
      const q = g.toNonIndexed();
      q.computeVertexNormals();
      f.dispose();
      return q;
    })
};
Object.values(G).forEach((f) => (f().userData.keep = true));
const tissue = () =>
  new THREE.MeshStandardMaterial({
    vertexColors: true,
    color: "#fff3dc",
    roughness: 0.7,
    emissive: "#ffa040",
    emissiveIntensity: 0.55,
    side: THREE.DoubleSide
  });
const inner = () => memo("ginner", tissue);

// Each box keeps its own proportions, always the same for the same gift.
export function sizeOf(id) {
  const r = rng(hash(id));
  return { w: 0.56 + r() * 0.2, h: 0.42 + r() * 0.26, d: 0.56 + r() * 0.16 };
}

// Where everything stands: near where the sender put it, nudged until nothing overlaps.
export function layout(gifts) {
  const n = gifts.length,
    k = clamp(Math.sqrt(26 / Math.max(n, 1)), 0.5, 1),
    out = gifts.map((g, i) => {
      const px = Number(g.pos_x ?? 50),
        py = Number(g.pos_y ?? 80),
        a = ((px - 50) / 42) * Math.PI,
        r = lerp(1.5, 2.9, clamp((py - 16) / 78, 0, 1)),
        s = sizeOf(g.id);
      return {
        g,
        x: Math.sin(a) * r,
        z: Math.cos(a) * r,
        y: 0,
        s,
        k: k * clamp(Number(g.scale) || 1, 0.85, 1.2),
        rad: (s.w + s.d) * 0.36 * k,
        i
      };
    });
  for (let it = 0; it < 60; it++)
    for (let i = 0; i < n; i++) {
      const a = out[i];
      for (let j = i + 1; j < n; j++) {
        const b = out[j];
        let dx = b.x - a.x,
          dz = b.z - a.z,
          d = Math.hypot(dx, dz),
          m = a.rad + b.rad;
        if (d < m) {
          if (d < 0.01) {
            dx = Math.cos(i * 2.1);
            dz = Math.sin(i * 2.1);
            d = 1;
          }
          const p = ((m - d) * 0.5) / d;
          a.x -= dx * p;
          a.z -= dz * p;
          b.x += dx * p;
          b.z += dz * p;
        }
      }
      const r = Math.hypot(a.x, a.z) || 1,
        lo = 0.9 + a.rad,
        hi = 3.05;
      const q = clamp(r, lo, hi) / r;
      a.x *= q;
      a.z *= q;
    }
  for (const o of out) {
    o.ry = Math.atan2(o.x, o.z) * 0.72 + ((Number(o.g.rotation) || 0) * Math.PI) / 260;
  }
  return out;
}

export class Gifts {
  constructor(sheet) {
    this.sheet = sheet;
    this.group = new THREE.Group();
    this.slots = [];
  }
  build(gifts, tier, floor = 0) {
    for (const c of [...this.group.children]) {
      this.group.remove(c);
      c.dispose?.();
      if (!c.geometry.userData.keep) c.geometry.dispose();
    }
    this.slots = layout(gifts);
    const o = new THREE.Object3D(),
      M = new THREE.Matrix4(),
      by = new Map();
    if (!this.slots.length) return;
    for (const s of this.slots) (by.get(s.g.box_style) || by.set(s.g.box_style, []).get(s.g.box_style)).push(s);
    const mk = (geo, mat, n, shadow = true) => {
      const m = new THREE.InstancedMesh(geo, mat, n);
      m.castShadow = shadow;
      m.receiveShadow = true;
      m.frustumCulled = false;
      this.group.add(m);
      return m;
    };
    for (const s of this.slots) {
      s.y = floor;
      o.position.set(s.x, floor, s.z);
      o.rotation.set(0, s.ry, 0);
      o.scale.setScalar(s.k);
      o.updateMatrix();
      s.base = o.matrix.clone();
      s.mBody = s.base
        .clone()
        .multiply(M.makeScale(s.s.w, s.s.h, s.s.d))
        .clone();
      s.mid = v3(s.x, floor + s.s.h * s.k * 0.5, s.z);
      s.rad = Math.hypot(s.s.w, s.s.h, s.s.d) * 0.5 * s.k;
      const open = s.g.is_opened ? -1.05 : 0;
      s.mHinge = s.base
        .clone()
        .multiply(xf(0, s.s.h - 0.02, -s.s.d * 0.5375, open, 0, 0, s.s.w, 0.72 * Math.min(1, s.s.h * 1.9), s.s.d));
      s.mBow = s.base
        .clone()
        .multiply(xf(0, s.s.h - 0.02, -s.s.d * 0.5375, open))
        .multiply(xf(0, 0.125, s.s.d * 0.5375, 0, (hash(s.g.id) % 60) / 60, 0, (0.78 * s.s.w) / 0.65));
    }
    for (const [id, list] of by) {
      const mat = wrap(id, tier),
        b = mk(G.body(), mat, list.length),
        l = mk(G.lid(), mat, list.length);
      list.forEach((s, i) => {
        b.setMatrixAt(i, s.mBody);
        l.setMatrixAt(i, s.mHinge);
      });
    }
    const sat = satin(tier),
      rb = mk(G.bands(), sat, this.slots.length, false),
      rl = mk(G.lidBands(), sat, this.slots.length, false),
      bw = mk(G.bow(), sat, this.slots.length),
      c = col();
    this.slots.forEach((s, i) => {
      c.set((RIBBONS.find((r) => r.id === s.g.ribbon_color) || RIBBONS[0]).main);
      rb.setMatrixAt(i, s.mBody);
      rl.setMatrixAt(i, s.mHinge);
      bw.setMatrixAt(i, s.mBow);
      rb.setColorAt(i, c);
      rl.setColorAt(i, c);
      bw.setColorAt(i, c);
    });
    const st = this.slots.filter((s) => s.g.sticker_id);
    if (st.length) {
      const g = new THREE.PlaneGeometry(1, 1),
        cell = new Float32Array(st.length * 2);
      st.forEach((s, i) => {
        const q = this.sheet.slot(s.g.sticker_id);
        cell[i * 2] = q.u;
        cell[i * 2 + 1] = q.v;
      });
      g.setAttribute("iCell", new THREE.InstancedBufferAttribute(cell, 2));
      const m = mk(g, stampMaterial(this.sheet), st.length, false);
      st.forEach((s, i) =>
        m.setMatrixAt(
          i,
          s.base
            .clone()
            .multiply(
              xf(
                s.s.w * 0.02,
                s.s.h * 0.48,
                s.s.d * 0.5 + 0.013,
                0,
                0,
                ((hash(s.g.id) % 20) - 10) * 0.012,
                Math.min(s.s.w, s.s.h) * 0.98
              )
            )
        )
      );
    }
    const op = this.slots.filter((s) => s.g.is_opened);
    if (op.length) {
      const m = mk(G.inside(), inner(), op.length, false);
      op.forEach((s, i) =>
        m.setMatrixAt(i, s.base.clone().multiply(xf(0, s.s.h * 1.003, 0, 0, 0, 0, s.s.w, 1, s.s.d)))
      );
      this.group.add(
        halos(
          op.map((s) => ({ p: [s.x, floor + s.s.h * s.k * 1.15, s.z], s: 0.9, c: col("#ffb75e"), a: 0.55, u: -1 }))
        )
      );
    }
  }
}

/* The one gift you hold: wrapped live in the studio, or opened up close. */
export class HeroGift {
  constructor(sheet) {
    this.sheet = sheet;
    this.group = new THREE.Group();
    this.group.visible = false;
    this.t = { open: 0, untie: 0 };
  }
  set({ box, ribbon, sticker, id }, tier) {
    const s = id ? sizeOf(id) : { w: 0.68, h: 0.56, d: 0.68 };
    this.s = s;
    const g = this.group,
      keep = this.key === `${id}`;
    this.key = `${id}`;
    for (const c of [...g.children]) {
      g.remove(c);
      c.traverse((m) => {
        if (m.geometry && !m.geometry.userData.keep) m.geometry.dispose();
      });
    }
    const mat = wrap(box, tier),
      sat = satin(tier).clone();
    sat.onBeforeCompile = satin(tier).onBeforeCompile;
    sat.customProgramCacheKey = satin(tier).customProgramCacheKey;
    sat.color.set((RIBBONS.find((r) => r.id === ribbon) || RIBBONS[0]).main);
    const mesh = (geo, m, parent = g) => {
      const x = new THREE.Mesh(geo, m);
      x.castShadow = x.receiveShadow = true;
      parent.add(x);
      return x;
    };
    this.body = mesh(G.body(), mat);
    this.body.scale.set(s.w, s.h, s.d);
    this.bands = mesh(G.bands(), sat);
    this.bands.scale.copy(this.body.scale);
    this.hinge = new THREE.Group();
    this.hinge.position.set(0, s.h - 0.02, -s.d * 0.5375);
    g.add(this.hinge);
    const ls = v3(s.w, 0.72 * Math.min(1, s.h * 1.9), s.d);
    this.lid = mesh(G.lid(), mat, this.hinge);
    this.lid.scale.copy(ls);
    this.lidBands = mesh(G.lidBands(), sat, this.hinge);
    this.lidBands.scale.copy(ls);
    this.bow = mesh(G.bow(), sat, this.hinge);
    this.bow.position.set(0, 0.125, s.d * 0.5375);
    this.bow.scale.setScalar((0.92 * s.w) / 0.65);
    this.bow.rotation.y = id ? (hash(id) % 60) / 60 : 0.4;
    this.light = mesh(G.inside(), tissue());
    this.light.position.y = s.h * 1.002;
    this.light.scale.set(s.w, 0.62, s.d);
    this.light.castShadow = false;
    this.stamp = null;
    if (sticker) {
      const q = this.sheet.slot(sticker),
        pg = new THREE.PlaneGeometry(1, 1);
      pg.setAttribute(
        "iCell",
        new THREE.BufferAttribute(
          new Float32Array(8).map((_, i) => (i % 2 ? q.v : q.u)),
          2
        )
      );
      this.stamp = mesh(pg, stampMaterial(this.sheet));
      this.stamp.castShadow = false;
      this.stamp.position.set(0, s.h * 0.48, s.d * 0.5 + 0.013);
      this.stamp.rotation.z = -0.05;
      this.stampSize = Math.min(s.w, s.h) * 0.98;
      this.stamp.scale.setScalar(this.stampSize);
    }
    if (!keep) this.t = { open: 0, untie: 0 };
    g.visible = true;
    this.apply();
  }
  apply() {
    const { open, untie } = this.t,
      e = untie; // the bow loosens, slides and falls away; then the lid lifts
    this.bow.scale
      .set((1 + e * 0.35) * 0.96, Math.max(0.02, 1 - e * 0.9) * 0.96, 1 + e * 0.5)
      .multiplyScalar(this.s.w / 0.65);
    this.bow.position.set(e * e * 0.5, 0.125 - e * e * 0.42, this.s.d * 0.5375 + e * e * 0.55);
    this.bow.rotation.z = -e * e * 1.1;
    const f = 1 - clamp((e - 0.35) / 0.65, 0, 1);
    this.bands.scale.set(
      this.s.w * (1 + (1 - f) * 0.05),
      Math.max(0.001, this.s.h * f),
      this.s.d * (1 + (1 - f) * 0.05)
    );
    this.bands.visible = this.lidBands.visible = f > 0.01;
    this.bow.visible = e < 0.995;
    this.hinge.rotation.x = -open * 2.05;
    this.hinge.position.y = this.s.h - 0.02 + Math.sin(Math.min(1, open) * Math.PI) * 0.12;
    this.light.visible = open > 0.01;
    this.light.material.emissiveIntensity = Math.min(1, open * 1.5) * 0.7;
  }
}
