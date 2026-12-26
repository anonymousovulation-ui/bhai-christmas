import * as THREE from "three";
import { U, TAU, v3, col, canvas, tex, Kit, xf, clamp, ribbonStrip, soften, rng, dispose, hash } from "./shared.js";
import { glass, shell, gold, silver, std, memo, stampMaterial } from "./materials.js";
import { starGeometry } from "./tree.js";

const lathe = (pts, seg = 32) =>
  new THREE.LatheGeometry(
    pts.map(([x, y]) => new THREE.Vector2(x, y)),
    seg
  );
const cap = (y = 0) => {
  const k = new Kit();
  k.add(new THREE.CylinderGeometry(0.04, 0.046, 0.05, 18, 1), "#fff", xf(0, y - 0.065));
  k.add(new THREE.TorusGeometry(0.022, 0.006, 8, 18), "#fff", xf(0, y - 0.02));
  return k.geometry();
};
const ball = (r, cy, w = 36, h = 24) => new THREE.SphereGeometry(r, w, h).translate(0, cy, 0);

const etched = () => {
  // gold filigree fired onto red glass
  const mk = (bg, fg) =>
    canvas(512, 256, (x, w, h) => {
      x.fillStyle = bg;
      x.fillRect(0, 0, w, h);
      x.strokeStyle = x.fillStyle = fg;
      x.lineWidth = 3;
      for (const y of [92, 164]) {
        x.beginPath();
        x.moveTo(0, y);
        x.lineTo(w, y);
        x.stroke();
      }
      for (let i = 0; i < 16; i++) {
        const X = i * 32 + 16;
        x.save();
        x.translate(X, 128);
        for (let k = 0; k < 8; k++) {
          x.rotate(TAU / 8);
          x.beginPath();
          x.ellipse(0, -11, 3.4, 8, 0, 0, TAU);
          x.fill();
        }
        x.restore();
        for (const s of [-1, 1]) {
          x.beginPath();
          x.arc(X, 128 + s * 44, 10, s > 0 ? 0 : Math.PI, s > 0 ? Math.PI : TAU);
          x.stroke();
          x.beginPath();
          x.arc(X, 128 + s * 60, 2.6, 0, TAU);
          x.fill();
        }
      }
    });
  return { map: tex(mk("#a50d1e", "#ffd27a"), { srgb: true }), roughnessMap: tex(mk("rgb(0,16,0)", "rgb(0,96,0)")) };
};
const stripes = () =>
  tex(
    canvas(64, 64, (x) => {
      x.fillStyle = "#fdf8f0";
      x.fillRect(0, 0, 64, 64);
      x.fillStyle = "#c8142a";
      x.beginPath();
      x.moveTo(0, 0);
      x.lineTo(28, 0);
      x.lineTo(-36, 64);
      x.lineTo(-64, 64);
      x.fill();
      x.beginPath();
      x.moveTo(64, 0);
      x.lineTo(92, 0);
      x.lineTo(28, 64);
      x.lineTo(0, 64);
      x.fill();
    }),
    { srgb: true, repeat: [1, 7] }
  );

export function bowGeometry() {
  // six satin loops, two tails and a knot
  const k = new Kit(),
    loop = (a, len, tilt, w) => {
      const pts = [];
      for (let i = 0; i < 22; i++) {
        const t = (i / 22) * TAU,
          x = len * (0.5 - 0.5 * Math.cos(t)),
          y = Math.sin(t) * len * 0.34 * (0.6 + 0.4 * Math.sin(t / 2));
        pts.push(v3(x, y, 0));
      }
      k.add(
        ribbonStrip(pts, (u) => w * (0.42 + 0.58 * Math.sin(Math.PI * clamp(u, 0.04, 0.96))), {
          closed: true,
          cup: 0.12
        }),
        "#fff",
        new THREE.Matrix4().makeRotationY(a).multiply(new THREE.Matrix4().makeRotationZ(tilt))
      );
    };
  for (const [n, len, tilt, w, off] of [
    [2, 0.34, 0.22, 0.13, 0.25],
    [2, 0.3, 0.5, 0.12, 1.75],
    [2, 0.22, 1.0, 0.1, 0.95]
  ])
    for (let i = 0; i < n; i++) loop(off + i * Math.PI, len, tilt, w);
  for (const s of [-1, 1]) {
    const pts = Array.from({ length: 9 }, (_, i) => {
      const t = i / 8;
      return v3(s * (0.04 + t * 0.38), 0.035 + Math.sin(t * 5) * 0.03 * (1 - t), 0.06 + t * 0.26);
    });
    k.add(ribbonStrip(pts, 0.1, { up: v3(-s * 0.6, 0, 0.8).normalize(), notch: 0.06, cup: 0.1 }), "#fff");
  }
  k.add(new THREE.SphereGeometry(0.052, 14, 10), "#fff", xf(0, 0.045, 0, 0, 0, 0, 1.15, 0.85, 1));
  return k.geometry();
}

export function autoGeometry() {
  // a tiny three-wheeler: the only correct sleigh
  const k = new Kit(),
    ext = (pts, d, b, z = 0) => {
      const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
      return new THREE.ExtrudeGeometry(s, {
        depth: d,
        bevelEnabled: true,
        bevelSize: b,
        bevelThickness: b,
        bevelSegments: 3
      }).translate(0, 0, -d / 2 + z);
    };
  k.add(
    ext(
      [
        [-0.42, 0.08],
        [0.2, 0.08],
        [0.34, 0.14],
        [0.44, 0.17],
        [0.42, 0.34],
        [0.33, 0.36],
        [0.3, 0.2],
        [-0.05, 0.19],
        [-0.05, 0.36],
        [-0.43, 0.36]
      ],
      0.42,
      0.025
    ),
    "#1d7a43"
  );
  k.add(
    ext(
      [
        [-0.44, 0.66],
        [-0.45, 0.4],
        [-0.4, 0.38],
        [-0.38, 0.62],
        [0.16, 0.65],
        [0.32, 0.4],
        [0.36, 0.4],
        [0.2, 0.72],
        [-0.38, 0.73]
      ],
      0.42,
      0.025
    ),
    "#ffc21a"
  );
  k.add(
    ext(
      [
        [-0.38, 0.38],
        [-0.06, 0.38],
        [-0.06, 0.24],
        [-0.38, 0.24]
      ],
      0.3,
      0.02
    ),
    "#3a1a14"
  );
  for (const [x, z, r] of [
    [0.33, 0, 0.1],
    [-0.27, 0.2, 0.11],
    [-0.27, -0.2, 0.11]
  ]) {
    k.add(new THREE.TorusGeometry(r * 0.72, r * 0.3, 10, 20), "#14141a", xf(x, r, z));
    k.add(new THREE.CylinderGeometry(r * 0.45, r * 0.45, 0.05, 12), "#c9ccd2", xf(x, r, z, Math.PI / 2));
  }
  k.add(new THREE.SphereGeometry(0.045, 12, 8), "#fff3c4", xf(0.46, 0.27, 0));
  return k.geometry();
}

/* Every hanging thing: pieces that share one hook at (0,0,0) and hang below. */
const PARTS = {
  "bauble-gold": () => [
    [ball(0.17, -0.25), std("bgold", { color: "#ffbf4e", metalness: 1, roughness: 0.07 })],
    [cap(), gold()]
  ],
  "bauble-ruby": () => [
    [
      ball(0.175, -0.255),
      memo(
        "ruby",
        () =>
          new THREE.MeshPhysicalMaterial({
            ...etched(),
            metalness: 0.92,
            roughness: 1,
            clearcoat: 1,
            clearcoatRoughness: 0.03
          })
      )
    ],
    [cap(), gold()]
  ],
  "bauble-ice": () => [
    [
      new THREE.IcosahedronGeometry(0.165, 1).scale(0.85, 1.2, 0.85).translate(0, -0.27, 0),
      glass("#bfe0ff", { ior: 1.9, density: 0.7 })
    ],
    [cap(-0.01), silver()]
  ],
  bow: () => [
    [
      bowGeometry()
        .rotateX(-Math.PI / 2 + 0.35)
        .scale(0.85, 0.85, 0.85)
        .translate(0, -0.13, 0.03),
      memo("redsatin", () =>
        soften(
          new THREE.MeshPhysicalMaterial({
            color: "#c4142a",
            roughness: 0.4,
            metalness: 0.15,
            sheen: 1,
            sheenRoughness: 0.3,
            sheenColor: col("#ff8a98"),
            side: THREE.DoubleSide
          }),
          { sss: "#ff4a5a", amount: 0.2 }
        )
      )
    ]
  ],
  cane: () => [
    [
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(
          [
            [0.075, -0.5],
            [0.075, -0.3],
            [0.075, -0.13],
            [0.05, -0.06],
            [0, -0.03],
            [-0.05, -0.06],
            [-0.068, -0.13]
          ].map(([x, y]) => v3(x, y, 0))
        ),
        48,
        0.031,
        14,
        false
      ),
      memo("cane", () =>
        soften(
          new THREE.MeshPhysicalMaterial({ map: stripes(), roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.05 }),
          { sss: "#ff9aa0", amount: 0.35 }
        )
      )
    ]
  ],
  bell: () => [
    [
      lathe(
        [
          [0, -0.07],
          [0.05, -0.075],
          [0.085, -0.11],
          [0.1, -0.2],
          [0.12, -0.29],
          [0.175, -0.35],
          [0.185, -0.375],
          [0.172, -0.375],
          [0.11, -0.3],
          [0.085, -0.2],
          [0.05, -0.12]
        ],
        40
      ),
      std("brass", { color: "#e8ab46", metalness: 1, roughness: 0.24, side: THREE.DoubleSide })
    ],
    [ball(0.038, -0.38, 14, 10), std("clap", { color: "#8b5e1c", metalness: 1, roughness: 0.35 })],
    [cap(), gold()]
  ],
  lantern: () => {
    const k = new Kit();
    for (const [x, z] of [
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1]
    ])
      k.add(new THREE.CylinderGeometry(0.011, 0.011, 0.25, 8), "#fff", xf(x * 0.09, -0.27, z * 0.09));
    k.add(new THREE.CylinderGeometry(0.03, 0.17, 0.1, 4, 1).rotateY(Math.PI / 4), "#fff", xf(0, -0.1));
    k.add(new THREE.BoxGeometry(0.24, 0.03, 0.24), "#fff", xf(0, -0.41));
    k.add(new THREE.BoxGeometry(0.2, 0.018, 0.2), "#fff", xf(0, -0.15));
    return [
      [k.geometry(), std("iron", { color: "#8a6a3a", metalness: 1, roughness: 0.42 })],
      [
        new THREE.CylinderGeometry(0.032, 0.036, 0.12, 14).translate(0, -0.335, 0),
        memo("wax", () =>
          soften(
            new THREE.MeshStandardMaterial({
              color: "#fff0d2",
              roughness: 0.5,
              emissive: "#ff9a3a",
              emissiveIntensity: 0.7
            }),
            { sss: "#ffb060", amount: 0.6 }
          )
        )
      ],
      [
        ball(0.022, -0.255, 10, 8).scale(1, 1, 1),
        memo("wick", () => new THREE.MeshBasicMaterial({ color: col("#ffae45").multiplyScalar(9) }))
      ],
      [new THREE.BoxGeometry(0.17, 0.23, 0.17).translate(0, -0.27, 0), shell()]
    ];
  },
  starburst: () => {
    const k = new Kit(),
      r = rng(9);
    for (let i = 0; i < 46; i++) {
      const d = v3(r() - 0.5, r() - 0.5, r() - 0.5).normalize(),
        L = 0.13 + r() * 0.09,
        q = new THREE.Quaternion().setFromUnitVectors(v3(0, 1, 0), d);
      k.add(
        new THREE.ConeGeometry(0.0085, L, 5).translate(0, L / 2, 0),
        "#fff",
        new THREE.Matrix4().compose(v3(0, -0.25, 0), q, v3(1, 1, 1))
      );
    }
    return [
      [
        k.geometry(),
        std("spark", {
          color: "#fff0cf",
          metalness: 1,
          roughness: 0.16,
          emissive: "#ffb648",
          emissiveIntensity: 0.35
        })
      ],
      [
        ball(0.03, -0.25, 12, 8),
        memo("sparkc", () => new THREE.MeshBasicMaterial({ color: col("#ffd48a").multiplyScalar(5) }))
      ]
    ];
  },
  kulhad: () => {
    const g = lathe(
        [
          [0, -0.42],
          [0.085, -0.42],
          [0.098, -0.4],
          [0.115, -0.3],
          [0.138, -0.18],
          [0.143, -0.16],
          [0.13, -0.16],
          [0.105, -0.29]
        ],
        36
      ),
      P = g.attributes.position;
    for (let i = 0; i < P.count; i++) {
      const y = P.getY(i),
        k = 1 + 0.018 * Math.sin(y * 210);
      P.setX(i, P.getX(i) * k);
      P.setZ(i, P.getZ(i) * k);
    }
    g.computeVertexNormals();
    return [
      [
        g,
        memo("clay", () =>
          soften(new THREE.MeshStandardMaterial({ color: "#b9602f", roughness: 0.88, side: THREE.DoubleSide }), {
            sss: "#ff8a50",
            amount: 0.3
          })
        )
      ],
      [
        new THREE.CircleGeometry(0.125, 28).rotateX(-Math.PI / 2).translate(0, -0.195, 0),
        memo("chai", () => new THREE.MeshPhysicalMaterial({ color: "#a9693a", roughness: 0.08, clearcoat: 1 }))
      ],
      [
        new THREE.TorusGeometry(0.146, 0.006, 6, 30).rotateX(Math.PI / 2).translate(0, -0.17, 0),
        std("jute", { color: "#c9a36a", roughness: 1 })
      ],
      [
        (() => {
          const k = new Kit();
          for (const s of [-1, 1])
            k.add(new THREE.CylinderGeometry(0.004, 0.004, 0.2, 5), "#fff", xf(s * 0.07, -0.085, 0, 0, 0, s * 0.82));
          return k.geometry();
        })(),
        std("jute")
      ]
    ];
  },
  nazar: () => {
    const k = new Kit();
    k.add(new THREE.CylinderGeometry(0.004, 0.004, 0.42, 5), "#d9d2bf", xf(0, -0.2));
    const lemon = new THREE.SphereGeometry(0.075, 22, 16),
      P = lemon.attributes.position;
    for (let i = 0; i < P.count; i++) {
      const y = P.getY(i);
      P.setY(i, y * (1 + 0.28 * Math.pow(Math.abs(y) / 0.075, 6)));
    }
    lemon.computeVertexNormals();
    k.add(lemon, "#ffe13a", xf(0, -0.13));
    for (let i = 0; i < 7; i++) {
      const a = i * 2.4,
        red = i === 5,
        y = -0.235 - i * 0.028;
      const c = new THREE.CatmullRomCurve3([
          v3(0, 0, 0),
          v3(0.05, 0.004, 0),
          v3(0.1, -0.03, 0),
          v3(0.125, -0.085, 0)
        ]),
        t = new THREE.TubeGeometry(c, 12, 0.018, 8),
        Q = t.attributes.position;
      for (let j = 0; j < Q.count; j++) {
        const u = Math.floor(j / 9) / 12,
          pt = c.getPointAt(u),
          s = 1 - 0.85 * u * u;
        Q.setXYZ(j, pt.x + (Q.getX(j) - pt.x) * s, pt.y + (Q.getY(j) - pt.y) * s, Q.getZ(j) * s);
      }
      t.computeVertexNormals();
      k.add(t, red ? "#d81f16" : "#2f9a35", xf(0, y, 0, 0, a, 0));
    }
    return [
      [
        k.geometry(),
        memo("chilli", () =>
          soften(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, clearcoat: 0.6 }), {
            sss: "#d8ff80",
            amount: 0.25
          })
        )
      ]
    ];
  },
  globe: () => {
    const k = new Kit();
    for (let i = 0; i < 3; i++)
      k.add(new THREE.ConeGeometry(0.06 - i * 0.015, 0.07, 10), "#2f7a4a", xf(0, -0.29 + i * 0.045));
    k.add(new THREE.SphereGeometry(0.13, 20, 8, 0, TAU, Math.PI * 0.62, Math.PI * 0.38), "#f2f7ff", xf(0, -0.24));
    k.add(new THREE.BoxGeometry(0.05, 0.04, 0.045), "#c0392b", xf(0.075, -0.315, 0.02, 0, 0.4));
    const b = lathe(
      [
        [0, -0.44],
        [0.12, -0.44],
        [0.125, -0.42],
        [0.1, -0.385],
        [0.1, -0.36],
        [0, -0.36]
      ],
      32
    );
    return [
      [k.geometry(), std("toy", { vertexColors: true, roughness: 0.7 })],
      [b, std("teak", { color: "#5a3016", roughness: 0.35 })],
      [ball(0.16, -0.25, 36, 24), shell()],
      [cap(-0.02), gold()]
    ];
  },
  icicle: () => [
    [
      (() => {
        const g = lathe(
            Array.from({ length: 26 }, (_, i) => {
              const t = i / 25;
              return [0.042 * (1 - t) * (1 + 0.16 * Math.sin(t * 26)) + 0.002, -0.05 - t * 0.5];
            }),
            18
          ),
          P = g.attributes.position;
        for (let i = 0; i < P.count; i++) {
          const y = P.getY(i),
            a = Math.atan2(P.getZ(i), P.getX(i)),
            k = 1 + 0.2 * Math.sin(a * 3 + y * 40);
          P.setX(i, P.getX(i) * k);
          P.setZ(i, P.getZ(i) * k);
        }
        g.computeVertexNormals();
        return g;
      })(),
      glass("#dcefff", { ior: 1.33, density: 0.3 })
    ],
    [cap(0.02), silver()]
  ],
  jhumka: () => {
    const k = new Kit(),
      p = new Kit();
    k.add(
      lathe(
        [
          [0.01, -0.12],
          [0.06, -0.14],
          [0.115, -0.2],
          [0.14, -0.28],
          [0.145, -0.31],
          [0.13, -0.31],
          [0.1, -0.22],
          [0.05, -0.16]
        ],
        40
      ),
      "#fff"
    );
    k.add(new THREE.TorusGeometry(0.142, 0.012, 8, 40).rotateX(Math.PI / 2), "#fff", xf(0, -0.3));
    k.add(new THREE.CylinderGeometry(0.055, 0.055, 0.016, 24).rotateX(Math.PI / 2), "#fff", xf(0, -0.055));
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      k.add(new THREE.SphereGeometry(0.012, 8, 6), "#fff", xf(Math.cos(a) * 0.05, -0.055 + Math.sin(a) * 0.05, 0.01));
    }
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU;
      for (let j = 0; j < 2 + (i % 2); j++)
        p.add(
          new THREE.SphereGeometry(0.013, 10, 8),
          "#fff",
          xf(Math.cos(a) * 0.138, -0.33 - j * 0.028, Math.sin(a) * 0.138)
        );
    }
    p.add(new THREE.SphereGeometry(0.026, 14, 10), "#e2304a", xf(0, -0.055, 0.014));
    return [
      [k.geometry(), std("jgold", { color: "#ffb93e", metalness: 1, roughness: 0.26, side: THREE.DoubleSide })],
      [
        p.geometry(),
        memo(
          "pearl",
          () => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.2, clearcoat: 1, iridescence: 0.6 })
        )
      ]
    ];
  },
  dhol: () => {
    const k = new Kit(),
      m = xf(0, -0.22, 0, 0, 0, Math.PI / 2);
    k.add(
      lathe(
        [
          [0.1, -0.17],
          [0.13, -0.08],
          [0.137, 0],
          [0.13, 0.08],
          [0.1, 0.17]
        ],
        32
      ),
      "#b5202c",
      m
    );
    for (const s of [-1, 1]) {
      k.add(
        new THREE.CylinderGeometry(0.108, 0.108, 0.02, 30),
        "#f3e3c0",
        xf(s * 0.178, -0.22, 0, 0, 0, Math.PI / 2)
      );
      k.add(new THREE.TorusGeometry(0.108, 0.013, 8, 30).rotateY(Math.PI / 2), "#ffc23a", xf(s * 0.165, -0.22));
    }
    const z = [];
    for (let i = 0; i <= 28; i++) {
      const a = (i / 28) * TAU;
      z.push(v3((i % 2 ? 1 : -1) * 0.15, -0.22 + Math.sin(a) * 0.128, Math.cos(a) * 0.128));
    }
    k.add(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(z, true, "catmullrom", 0.1), 168, 0.0055, 5, true),
      "#ffe9b8"
    );
    for (const s of [-1, 1])
      k.add(new THREE.CylinderGeometry(0.005, 0.005, 0.2, 5), "#ffe9b8", xf(s * 0.075, -0.075, 0, 0, 0, s * 0.95));
    return [[k.geometry(), soften(std("dhol", { vertexColors: true, roughness: 0.42 }), { amount: 0.1 })]];
  },
  auto: () => [
    [
      autoGeometry().scale(0.42, 0.42, 0.42).translate(0, -0.42, 0),
      std("autop", { vertexColors: true, roughness: 0.28, metalness: 0.15 })
    ],
    [cap(-0.02), gold()]
  ]
};
export const ORNAMENTS = Object.keys(PARTS);
export const ornamentParts = (id) =>
  memo("parts" + id, () => {
    const p = (PARTS[id] || PARTS["bauble-gold"])();
    p.forEach(([g]) => {
      g.userData.keep = true;
    });
    return p;
  });
// The note each ornament rings, low on the tree to high.
export const LIFT = { bow: 0.06 };

const LEAN = 0.16, // how far a stamp tips back
  PEG = new THREE.Matrix4();
// A little wooden clothes peg with its steel spring.
const pegParts = () =>
  memo("pegs", () => {
    const slat = (z, tilt) => {
        const s = new THREE.Shape();
        s.moveTo(-0.026, -0.062);
        s.lineTo(0.026, -0.062);
        s.lineTo(0.03, 0.05);
        s.quadraticCurveTo(0.03, 0.075, 0.012, 0.078);
        s.lineTo(-0.012, 0.078);
        s.quadraticCurveTo(-0.03, 0.075, -0.03, 0.05);
        const g = new THREE.ExtrudeGeometry(s, {
          depth: 0.014,
          bevelEnabled: true,
          bevelSize: 0.004,
          bevelThickness: 0.004,
          bevelSegments: 1,
          curveSegments: 3
        });
        g.rotateX(tilt);
        g.translate(0, 0, z);
        return g;
    };
    const coil = new THREE.CylinderGeometry(0.0095, 0.0095, 0.072, 8);
    coil.rotateZ(Math.PI / 2);
    coil.translate(0, 0.01, 0.012);
    const parts = [
      [slat(0.006, 0.05), new THREE.MeshStandardMaterial({ color: "#d9a86a", roughness: 0.62 })],
      [slat(-0.03, -0.05), new THREE.MeshStandardMaterial({ color: "#b98548", roughness: 0.7 })],
      [coil, new THREE.MeshStandardMaterial({ color: "#c9d0da", metalness: 1, roughness: 0.28 })]
    ];
    parts.forEach(([g]) => (g.userData.keep = true));
    return parts;
  });

export class Decor {
  constructor(tree, sheet) {
    this.tree = tree;
    this.sheet = sheet;
    this.group = new THREE.Group();
    this.items = [];
    this.o = new THREE.Object3D();
  }
  build(list, selected) {
    const old = new Map(this.items.map((i) => [i.id, i]));
    for (const c of [...this.group.children]) {
      this.group.remove(c);
      if (c.isInstancedMesh) {
        c.dispose();
        if (!c.geometry.userData.keep) c.geometry.dispose();
      }
    }
    this.items = (list || []).map((d) => ({ ...d, sw: old.get(d.id)?.sw || { a: 0, b: 0, va: 0, vb: 0 }, m: [] }));
    this.selected = selected;
    const kinds = new Map();
    for (const it of this.items) {
      this.place(it);
      if (it.kind !== "sticker") (kinds.get(it.itemId) || kinds.set(it.itemId, []).get(it.itemId)).push(it);
    }
    for (const [id, its] of kinds)
      for (const [geo, mat] of ornamentParts(id)) {
        const m = new THREE.InstancedMesh(geo, mat, its.length);
        m.frustumCulled = false;
        if (mat.transparent) m.renderOrder = 4;
        its.forEach((it, i) => it.m.push([m, i]));
        this.group.add(m);
      }
    const st = this.items.filter((i) => i.kind === "sticker");
    if (st.length) {
      const g = new THREE.PlaneGeometry(1, 1, 8, 1),
        cell = new Float32Array(st.length * 2);
      st.forEach((it, i) => {
        const s = this.sheet.slot(it.itemId);
        cell[i * 2] = s.u;
        cell[i * 2 + 1] = s.v;
      });
      // printed paper is never perfectly flat
      const gp = g.attributes.position;
      for (let i = 0; i < gp.count; i++) gp.setZ(i, 0.05 * (0.25 - gp.getX(i) ** 2));
      g.computeVertexNormals();
      g.setAttribute("iCell", new THREE.InstancedBufferAttribute(cell, 2));
      const m = new THREE.InstancedMesh(g, stampMaterial(this.sheet), st.length);
      m.frustumCulled = false;
      st.forEach((it, i) => it.m.push([m, i]));
      this.group.add(m);
      for (const [geo, mat] of pegParts()) {
        const c = new THREE.InstancedMesh(geo, mat, st.length);
        c.frustumCulled = false;
        st.forEach((it, i) => it.m.push([c, i, true]));
        this.group.add(c);
      }
    }
    this.items.forEach((i) => this.pose(i, true));
    this.press();
  }
  // Tell the branches where the stamps are, so they lie behind them.
  press() {
    this.loose = false;
    const e = new THREE.Euler(0, 0, 0, "YXZ"),
      q = new THREE.Quaternion();
    this.tree.press(
      this.items
        .filter((i) => i.kind === "sticker")
        .map((it) => {
          q.setFromEuler(e.set(-LEAN, it.a, ((it.rot || 0) * Math.PI) / 180));
          const s = this.sheet.slot(it.itemId),
            k = it.scale * 0.62;
          return {
            p: it.pos,
            n: v3(0, 0, 1).applyQuaternion(q),
            t: v3(1, 0, 0).applyQuaternion(q),
            b: v3(0, 1, 0).applyQuaternion(q),
            hw: (s.w || 0.92) * 0.5 * k + 0.015,
            hh: (s.h || 0.92) * 0.5 * k + 0.015
          };
        })
    );
  }
  // Pictures arrive one by one. Once a stamp's true shape is known, settle its peg and branches.
  settle() {
    for (const it of this.items) if (it.kind === "sticker") this.pose(it);
    this.press();
  }
  place(it) {
    const y = this.tree.yOf(it.height),
      a = (it.angle * Math.PI) / 180,
      stk = it.kind === "sticker",
      r = stk
        ? this.tree.radius(Math.max(this.tree.shape.y0 + 0.1, y - 0.29 * it.scale)) + 0.1 // clear of the beads and bulbs beneath
        : this.tree.radius(y - 0.1) + 0.03;
    it.pos = v3(Math.sin(a) * r, y + (stk ? 0 : 0.12), Math.cos(a) * r);
    if (stk) this.loose = true;
    it.a = a;
    it.r = (stk ? 0.3 : 0.2) * it.scale;
    it.mid = it.pos.clone().setY(it.pos.y - (stk ? 0 : 0.24 * it.scale));
  }
  pose(it) {
    const o = this.o,
      s = it.sw,
      stk = it.kind === "sticker";
    o.position.copy(it.pos);
    o.rotation.set(0, 0, 0);
    o.rotation.order = "YXZ";
    o.rotation.y = it.a;
    o.rotation.x = s.a - (stk ? LEAN : 0);
    o.rotation.z = s.b + ((it.rot || 0) * Math.PI) / 180;
    o.scale.setScalar(
      it.scale * (stk ? 0.62 : 1) * (it.id === this.selected ? 1.12 + 0.04 * Math.sin(U.uTime.value * 5) : 1)
    );
    o.updateMatrix();
    for (const [m, i, peg] of it.m) {
      if (peg) {
        const h = this.sheet.slot(it.itemId).h || 0.92;
        PEG.makeTranslation(0, h / 2 - 0.045, 0.014).premultiply(o.matrix);
      }
      m.setMatrixAt(i, peg ? PEG : o.matrix);
      m.instanceMatrix.needsUpdate = true;
    }
  }
  poke(it, k = 1, side = 0) {
    it.sw.va -= 2.6 * k;
    it.sw.vb += (side || (Math.random() - 0.5) * 2) * 2.2 * k;
    it.live = true;
  }
  jostle(k, dirX = 0) {
    for (const it of this.items) this.poke(it, k * (0.4 + Math.random() * 0.6), dirX);
  }
  update(dt) {
    const wind = U.uWind.value;
    dt = Math.min(dt, 0.033);
    if (this.loose) this.press();
    for (const it of this.items) {
      const s = it.sw,
        sel = it.id === this.selected;
      if (wind > 0.5 || U.uGust.value.lengthSq() > 0.02) {
        s.va += (Math.random() - 0.5) * wind * 0.12;
        it.live = true;
      }
      if (!it.live && !sel) continue;
      const stiff = it.kind === "sticker" ? 90 : 42 / Math.max(0.6, it.scale),
        damp = it.kind === "sticker" ? 4.5 : 1.5;
      s.va += (-stiff * Math.sin(s.a) - damp * s.va) * dt;
      s.vb += (-stiff * Math.sin(s.b) - damp * s.vb) * dt;
      s.a += s.va * dt;
      s.b += s.vb * dt;
      if (s.a > 0.12) {
        s.a = 0.12;
        s.va *= -0.35;
      }
      if (!sel && Math.abs(s.va) + Math.abs(s.vb) + Math.abs(s.a) + Math.abs(s.b) < 0.004) {
        s.a = s.b = s.va = s.vb = 0;
        it.live = false;
      }
      this.pose(it);
    }
  }
}
