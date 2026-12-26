// The tree's memory: a slice of its trunk, one ring for every Christmas.
const hash = (n) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};
const wob = (a, s) =>
  1 + 0.022 * Math.sin(a * 3 + s) + 0.013 * Math.sin(a * 5 + s * 1.7) + 0.007 * Math.sin(a * 11 + s * 2.3);
export function drawSlice(cv, { years, active, future = 0 }) {
  const D = Math.min(devicePixelRatio || 1, 2.5),
    W = cv.clientWidth || 340,
    S = W * D;
  cv.width = cv.height = S;
  const x = cv.getContext("2d"),
    C = S / 2,
    cx = C * 0.985,
    cy = C * 1.01,
    n = years.length,
    R1 = S * 0.405,
    R0 = Math.min(S * 0.12, R1 / (n + 1)),
    stepR = (R1 - R0) / Math.max(n, 1);
  const path = (r, s = 1, ctx = x) => {
    ctx.beginPath();
    for (let i = 0; i <= 160; i++) {
      const a = (i / 160) * Math.PI * 2,
        q = r * wob(a, s * 0.35 + 1.2);
      ctx[i ? "lineTo" : "moveTo"](cx + Math.cos(a) * q, cy + Math.sin(a) * q);
    }
    ctx.closePath();
  };
  x.save();
  x.shadowColor = "#0a123080";
  x.shadowBlur = S * 0.04;
  x.shadowOffsetY = S * 0.02;
  path(S * 0.455);
  x.fillStyle = "#3b2417";
  x.fill();
  x.restore(); // bark
  for (let i = 0; i < 520; i++) {
    const a = hash(i) * 6.283,
      q = S * (0.418 + hash(i + 9) * 0.036) * wob(a, 1.5);
    x.fillStyle = hash(i + 3) > 0.5 ? "#6b452b" : "#22130b";
    x.globalAlpha = 0.75;
    x.beginPath();
    x.ellipse(cx + Math.cos(a) * q, cy + Math.sin(a) * q, S * 0.004 + hash(i + 5) * S * 0.01, S * 0.004, a, 0, 7);
    x.fill();
  }
  x.globalAlpha = 1;
  const g = x.createRadialGradient(cx, cy, 0, cx, cy, R1 * 1.03);
  g.addColorStop(0, "#a4683a");
  g.addColorStop(0.35, "#cf9558");
  g.addColorStop(0.8, "#e6bd84");
  g.addColorStop(1, "#f0d3a2");
  path(R1 * 1.03);
  x.fillStyle = g;
  x.fill();
  x.save();
  path(R1 * 1.03);
  x.clip();
  for (let r = S * 0.008, k = 0; r < R1 * 1.03; k++) {
    r += S * (0.0045 + hash(k) * 0.006);
    path(r, 1 + r / S);
    x.strokeStyle = `rgba(110,58,22,${0.08 + hash(k + 40) * 0.2})`;
    x.lineWidth = D * (0.5 + hash(k + 80));
    x.stroke();
  }
  for (let i = 0; i < 900; i++) {
    const a = hash(i + 200) * 6.283,
      r = Math.sqrt(hash(i + 300)) * R1,
      l = S * 0.01 + hash(i + 400) * S * 0.03;
    x.strokeStyle = `rgba(120,66,28,${0.04 + hash(i) * 0.08})`;
    x.lineWidth = D * 0.5;
    x.beginPath();
    x.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    x.lineTo(cx + Math.cos(a) * (r + l), cy + Math.sin(a) * (r + l));
    x.stroke();
  }
  x.fillStyle = "#5a2f16";
  x.globalAlpha = 0.8;
  x.beginPath();
  x.moveTo(cx, cy);
  x.quadraticCurveTo(cx + S * 0.12, cy - S * 0.02, cx + R1 * 0.72, cy + S * 0.05);
  x.quadraticCurveTo(cx + S * 0.12, cy + S * 0.012, cx, cy);
  x.fill();
  x.globalAlpha = 1;
  years.forEach((y, i) => {
    const ro = R0 + stepR * (i + 1),
      ri = i ? R0 + stepR * i : 0,
      on = y.season === active,
      mid = (ri + ro) / 2;
    if (on) {
      path(ro, 1 + i);
      x.save();
      x.clip();
      x.fillStyle = "#ffcf7a66";
      x.fillRect(0, 0, S, S);
      x.restore();
    }
    path(ro, 1 + i);
    x.strokeStyle = on ? "#a51f1c" : "#6b3618";
    x.lineWidth = D * (on ? 3 : 1.8);
    x.stroke();
    const N = Math.min(y.gifts, 60);
    for (let k = 0; k < N; k++) {
      const a = -1.2 + ((k + 0.5) / Math.max(N, 9)) * 5.4 + (hash(k + i * 31) - 0.5) * 0.12,
        r = lerp(ri, ro, 0.38 + hash(k * 3 + i) * 0.36) * wob(a, 1.3);
      x.beginPath();
      x.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, Math.min(S * 0.011, stepR * 0.2), 0, 7);
      x.fillStyle = k < y.opened ? "#fff3d6" : "#c0231f";
      x.fill();
      x.lineWidth = D * 0.8;
      x.strokeStyle = "#5a2a10";
      x.stroke();
    }
    if (stepR > 16 * D || on) {
      const a = -1.571,
        r = n === 1 ? R1 * 0.62 : Math.max(mid, S * 0.035),
        fs = Math.min(S * 0.062, Math.max(stepR * 0.55, 13 * D));
      x.font = `400 ${fs}px "Rozha One", serif`;
      x.textAlign = "center";
      x.textBaseline = "middle";
      x.lineWidth = D * 4;
      x.strokeStyle = "#f0cf9b";
      const X = cx + Math.cos(a) * r,
        Y = cy + Math.sin(a) * r;
      x.strokeText(y.season, X, Y);
      x.fillStyle = on ? "#a51f1c" : "#4a2310";
      x.fillText(y.season, X, Y);
    }
  });
  x.restore();
  if (future) {
    x.setLineDash([D * 3, D * 7]);
    path(S * 0.478);
    x.strokeStyle = "#4a5a86";
    x.lineWidth = D * 1.6;
    x.stroke();
    x.setLineDash([]);
  }
  return (px, py) => {
    const d = Math.hypot(px * S - cx, py * S - cy);
    let i = Math.floor((d - R0) / stepR);
    if (d < R0) i = 0;
    return years[Math.max(0, Math.min(n - 1, i))];
  };
}
const lerp = (a, b, t) => a + (b - a) * t;
