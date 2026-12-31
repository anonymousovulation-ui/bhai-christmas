// Fireworks on a flat canvas, for pages without the 3D sky. The same ones as on My Travel Timeline.
const hash = (n) => {
  const x = Math.sin(n * 127.1 + 11.3) * 43758.5453;
  return x - Math.floor(x);
};
const COLORS = ["#ffd76a", "#ff6b7d", "#7fd6ff", "#fff3cf", "#c9a2ff", "#7df0b4"],
  EVERY = 0.62,
  RISE = 0.75,
  LIFE = 2.1;
export function fireworks(c, w, h, t) {
  const m = Math.max(h, Math.min(w, h)),
    last = Math.floor(t / EVERY);
  c.save();
  c.globalCompositeOperation = "lighter";
  c.lineCap = "round";
  for (let k = Math.max(0, last - 5); k <= last; k++) {
    const age = t - k * EVERY - hash(k + 3) * 0.3,
      x = w * (0.3 + 0.66 * hash(k)),
      y = h * (0.18 + 0.4 * hash(k + 50));
    if (age < 0 || age > RISE + LIFE) continue;
    c.strokeStyle = COLORS[Math.floor(hash(k + 9) * COLORS.length)];
    if (age < RISE) {
      const at = (a) => h - (h - y) * (1 - (1 - a / RISE) ** 2);
      c.globalAlpha = 0.5 * (1 - age / RISE);
      c.lineWidth = m * 0.009;
      c.beginPath();
      c.moveTo(x, at(age));
      c.lineTo(x, at(Math.max(0, age - 0.07)));
      c.stroke();
      continue;
    }
    // Sparks fly out, are slowed by the air, and fall.
    const a = age - RISE,
      b = Math.max(0, a - 0.1),
      reach = m * (0.32 + 0.22 * hash(k + 21)),
      fade = Math.max(0, 1 - a / LIFE),
      out = (s) => 1 - Math.exp(-2.6 * s),
      drop = (s) => m * 0.08 * s * s;
    c.globalAlpha = fade ** 1.4 * 0.85;
    c.lineWidth = m * 0.009 * (0.5 + fade * 0.6);
    c.beginPath();
    for (let i = 0; i < 46; i++) {
      const turn = (i / 46) * Math.PI * 10 + hash(k * 60 + i) * 0.4,
        r = reach * (0.35 + 0.65 * Math.sqrt(hash(k * 77 + i)));
      if (fade < 0.45 && hash(i + Math.floor(t * 24)) < 0.4) continue;
      c.moveTo(x + Math.cos(turn) * r * out(b), y + Math.sin(turn) * r * out(b) + drop(b));
      c.lineTo(x + Math.cos(turn) * r * out(a), y + Math.sin(turn) * r * out(a) + drop(a));
    }
    c.stroke();
  }
  c.restore();
}
