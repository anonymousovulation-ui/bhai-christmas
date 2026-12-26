// Charts for the dashboard: one series at a time, one colour, every value reachable by
// touch, keyboard or as a table.
import { h } from "../ui.js";
const NS = "http://www.w3.org/2000/svg";
const s = (t, a = {}, ...k) => {
  const e = document.createElementNS(NS, t);
  for (const [n, v] of Object.entries(a)) e.setAttribute(n, v);
  e.append(...k);
  return e;
};
export const num = (n) => Number(n || 0).toLocaleString("en-IN");
const nice = (m) => {
  if (m <= 4) return 4;
  const p = 10 ** Math.floor(Math.log10(m));
  for (const k of [1, 2, 4, 5, 8, 10]) if (k * p >= m) return k * p;
  return 10 * p;
};
// rows: [{ k: long label, t: tick label or "", v }]
export function bars(rows, { name, H = 170, table } = {}) {
  const max = nice(Math.max(...rows.map((r) => r.v), 0)),
    tip = h("div", { cls: "tip", hidden: true }),
    box = h("div", { cls: "chart" }),
    host = h("div", { cls: "plot", tabindex: "0", role: "img", "aria-label": `${name}. ${num(rows.reduce((a, r) => a + r.v, 0))} in total. Use the arrow keys to read each one.` }, tip);
  let at = -1,
    W = 0,
    svg;
  const L = 34,
    T = 10,
    B = 22,
    x = (i) => L + ((W - L) * i) / rows.length;
  const draw = () => {
    W = host.clientWidth;
    if (!W) return;
    const slot = (W - L) / rows.length,
      bw = Math.max(1, Math.min(26, slot - (slot > 5 ? 2 : slot > 2.5 ? 1 : 0.4))),
      y = (v) => T + (H - T - B) * (1 - v / max);
    const n = s("svg", { width: W, height: H, "aria-hidden": "true" });
    for (const v of [0, max / 2, max]) {
      n.append(s("line", { x1: L, x2: W, y1: y(v), y2: y(v), class: v ? "grid" : "base" }));
      const t = s("text", { x: L - 7, y: y(v) + 4, "text-anchor": "end" });
      t.textContent = v >= 1000 ? +(v / 1000).toFixed(1) + "k" : v;
      n.append(t);
    }
    let end = -99;
    rows.forEach((r, i) => {
      const X = x(i) + (slot - bw) / 2,
        Y = y(r.v),
        R = Math.min(4, bw / 2, y(0) - Y);
      if (r.v > 0) n.append(s("path", { class: "col", "data-i": i, d: `M${X} ${y(0)}V${Y + R}q0 ${-R} ${R} ${-R}h${bw - 2 * R}q${R} 0 ${R} ${R}V${y(0)}z` }));
      if (r.t) {
        const cx = Math.min(W - 18, Math.max(L + 10, x(i) + slot / 2));
        if (cx - end > 52) {
          const t = s("text", { x: cx, y: H - 5, "text-anchor": "middle" });
          t.textContent = r.t;
          n.append(t);
          end = cx;
        }
      }
    });
    svg?.remove();
    host.prepend((svg = n));
    if (at >= 0) show(at);
  };
  const show = (i) => {
    at = Math.max(0, Math.min(rows.length - 1, i));
    host.querySelectorAll(".col").forEach((b) => b.classList.toggle("dim", +b.dataset.i !== at));
    tip.hidden = false;
    tip.replaceChildren(h("b", {}, num(rows[at].v)), h("span", {}, rows[at].k));
    const c = x(at) + (W - L) / rows.length / 2,
      w = tip.offsetWidth;
    tip.style.left = Math.max(0, Math.min(W - w, c - w / 2)) + "px";
  };
  const hide = () => {
    at = -1;
    tip.hidden = true;
    host.querySelectorAll(".dim").forEach((b) => b.classList.remove("dim"));
  };
  const from = (e) => show(Math.floor(((e.clientX - host.getBoundingClientRect().left - L) / (W - L)) * rows.length));
  host.addEventListener("pointermove", from);
  host.addEventListener("pointerdown", from);
  host.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && hide());
  host.addEventListener("blur", hide);
  host.addEventListener("keydown", (e) => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (d) {
      e.preventDefault();
      show(at < 0 ? rows.length - 1 : at + d);
    }
  });
  new ResizeObserver(() => host.clientWidth !== W && draw()).observe(host);
  box.append(host);
  if (table) {
    const t = h("details", { cls: "asrows" }, h("summary", {}, "Show as a table"));
    t.addEventListener("toggle", () => {
      if (t.open && t.children.length < 2)
        t.append(
          h("div", { cls: "scroll" }, h("table", {}, h("thead", {}, h("tr", {}, h("th", {}, table), h("th", { cls: "r" }, name))), h("tbody", {}, [...rows].reverse().map((r) => h("tr", {}, h("td", {}, r.k), h("td", { cls: "r" }, num(r.v)))))))
        );
    });
    box.append(t);
  }
  return box;
}
// A ranked list: name, a thin bar, and the number itself.
export function ranks(rows, empty = "Nothing yet.") {
  if (!rows.length) return h("p", { cls: "soft" }, empty);
  const max = Math.max(...rows.map((r) => r.n), 1);
  return h(
    "ul",
    { cls: "ranks" },
    rows.map((r) =>
      h(
        "li",
        {},
        h(r.on ? "button" : "div", { cls: "rank", onclick: r.on || null, type: r.on ? "button" : null }, r.art && h("span", { cls: "rart" }, r.art), h("span", { cls: "rk" }, r.k), h("b", {}, num(r.n)), h("i", { style: `width:${Math.max(1.5, (r.n / max) * 100)}%` }))
      )
    )
  );
}
