// Keeps the line being written in sight, just above the phone's keyboard.
const vv = window.visualViewport,
  touch = matchMedia("(pointer: coarse)"),
  framed = (() => {
    try {
      return window.self !== window.top;
    } catch {
      return true;
    }
  })();
let el = null,
  since = 0,
  tall = innerHeight,
  wide = innerWidth;
const isText = (n) =>
  n && (n.tagName === "TEXTAREA" || (n.tagName === "INPUT" && !/range|checkbox|radio|file|color/.test(n.type)));

// How much of the bottom of the page is hidden right now.
function covered() {
  if (!el) return 0;
  if (innerWidth !== wide) {
    wide = innerWidth;
    tall = innerHeight;
  }
  tall = Math.max(tall, innerHeight);
  if (tall - innerHeight > 120) return 0; // the page itself already made room
  if (vv && vv.scale < 1.05) {
    const k = innerHeight - vv.offsetTop - vv.height;
    if (innerHeight - vv.height > 120) return Math.max(0, k);
  }
  // Inside another app's frame nobody tells us about the keyboard, so leave it room.
  if (framed && touch.matches && innerWidth < 900 && performance.now() - since > 250) return Math.round(innerHeight * 0.44);
  return 0;
}
const mirror = document.createElement("div");
mirror.setAttribute("aria-hidden", "true");
const COPY =
  "boxSizing width paddingTop paddingRight paddingBottom paddingLeft borderTopWidth borderRightWidth borderBottomWidth borderLeftWidth fontFamily fontSize fontWeight fontStyle lineHeight letterSpacing textTransform wordSpacing tabSize direction textAlign".split(
    " "
  );
function caret() {
  const r = el.getBoundingClientRect();
  if (el.tagName !== "TEXTAREA") return { top: r.top, bottom: r.bottom };
  const s = getComputedStyle(el);
  for (const k of COPY) mirror.style[k] = s[k];
  mirror.style.cssText += ";position:absolute;visibility:hidden;left:-9999px;top:0;height:auto;white-space:pre-wrap;overflow-wrap:break-word;border-style:solid";
  const at = document.createElement("span");
  at.textContent = "\u200b";
  mirror.replaceChildren(document.createTextNode(el.value.slice(0, el.selectionEnd)), at);
  document.body.append(mirror);
  const top = r.top + at.offsetTop - el.scrollTop,
    line = parseFloat(s.lineHeight) || at.offsetHeight;
  mirror.remove();
  return { top, bottom: top + line };
}
function scroller(n) {
  for (let p = n.parentElement; p && p !== document.body; p = p.parentElement)
    if (/auto|scroll/.test(getComputedStyle(p).overflowY)) return p;
  return null;
}
let raf = 0;
export function follow() {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    const k = covered();
    document.documentElement.style.setProperty("--kb", k + "px");
    if (!el || !el.isConnected) return;
    const s = scroller(el);
    if (!s) return;
    const c = caret(),
      b = s.getBoundingClientRect(),
      bar = s.querySelector(":scope > .wordline"),
      low = Math.min(b.bottom, innerHeight - k) - (bar ? bar.offsetHeight : 0) - 14,
      high = Math.max(b.top, vv?.offsetTop || 0) + 10,
      line = c.bottom - c.top;
    if (c.bottom > low) s.scrollTop += c.bottom - low + Math.min(line, 32) * 0.75;
    else if (c.top < high) s.scrollTop -= high - c.top + 8;
  });
}
document.addEventListener("focusin", (e) => {
  if (!isText(e.target)) return;
  el = e.target;
  since = performance.now();
  follow();
  setTimeout(follow, 300);
  setTimeout(follow, 620);
});
document.addEventListener("focusout", () => {
  setTimeout(() => {
    if (isText(document.activeElement)) return;
    el = null;
    follow();
  }, 80);
});
document.addEventListener("input", (e) => e.target === el && follow());
document.addEventListener("selectionchange", () => el && document.activeElement === el && follow());
vv?.addEventListener("resize", follow);
vv?.addEventListener("scroll", () => el && document.documentElement.style.setProperty("--kb", covered() + "px"));
addEventListener("resize", () => el && follow());
