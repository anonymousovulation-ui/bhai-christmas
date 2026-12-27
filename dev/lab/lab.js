// A bare bench for looking at the scene without any interface.
import { Stage } from "../../src/gl/stage.js";
import { defaultConfig, cleanConfig } from "../../src/data.js";
import badges from "../../src/badges.json";
const q = new URLSearchParams(location.search),
  img = (src) =>
    new Promise((ok) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = () => ok(null);
      i.src = src;
    });
const stamps = async (id) => {
  const b = badges.find((x) => x.id === id);
  return b
    ? {
        img: await img(
          "data:image/svg+xml," +
            encodeURIComponent(
              b.svg.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" ')
            )
        ),
        meme: false
      }
    : { img: await img("/s/" + id + ".webp"), meme: true };
};
const theme = q.get("theme") || "classic";
window.S = new Stage(document.getElementById("gl"), { stamps, tier: +(q.get("q") ?? 2), calm: true });
window.go = (o = {}) => {
  const c = cleanConfig(theme, { ...defaultConfig(theme), ...o });
  S.setTree({ theme, config: c, years: 1 });
};
window.gifts = (n) =>
  S.setGifts(
    Array.from({ length: n }, (_, i) => ({
      id: "g" + i,
      box_style: ["velvet", "midnight", "marigold", "candy", "linen", "obsidian"][i % 6],
      ribbon_color: ["gold", "ice", "ruby", "emerald", "ivory", "marigold"][i % 6],
      sticker_id: ["absolute-cinema", null, "chup-kar-bhai", "delulu-dept"][i % 4],
      pos_x: 8 + ((i * 37) % 86),
      pos_y: 20 + ((i * 53) % 70),
      scale: 1,
      rotation: 0,
      is_opened: i % 5 === 4
    }))
  );
window.ready = true;
import * as THREE from "three";
import { ornamentParts, ORNAMENTS } from "../../src/gl/decor.js";
import { wrapCanvas } from "../../src/gl/materials.js";
window.orn = (id) => {
  const s = new THREE.Scene();
  s.environment = S.scene.environment;
  s.environmentIntensity = 1.3;
  s.background = new THREE.Color("#16265c");
  const g = new THREE.Group();
  for (const [geo, mat] of ornamentParts(id)) g.add(new THREE.Mesh(geo, mat));
  s.add(g);
  const b = new THREE.Box3().setFromObject(g),
    c = b.getCenter(new THREE.Vector3()),
    z = b.getSize(new THREE.Vector3()),
    k = new THREE.DirectionalLight("#ffe0b8", 3);
  k.position.set(2, 3, 4);
  s.add(k, new THREE.HemisphereLight("#8fb0ff", "#5a3a4a", 1.6));
  g.rotation.y = { auto: -0.6, dhol: 0.5, globe: 0.3, cane: -0.3 }[id] ?? 0.25;
  const cam = new THREE.PerspectiveCamera(24, 1, 0.05, 20),
    d = Math.max(z.x, z.y) * 2.9;
  cam.position.set(c.x, c.y + d * 0.14, d);
  cam.lookAt(c);
  const r = S.r;
  r.setRenderTarget(null);
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.05;
  r.setPixelRatio(1);
  r.setSize(256, 256, false);
  r.render(s, cam);
  const u = r.domElement.toDataURL("image/png");
  r.toneMapping = THREE.NoToneMapping;
  S.resize();
  return u;
};
window.wrapPng = (id) => wrapCanvas(id).toDataURL("image/png");
window.ORN = ORNAMENTS;
