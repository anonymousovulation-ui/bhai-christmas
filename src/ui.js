export const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
// Set only in the private preview, where saving files and sharing are switched off.
export const PREVIEW = document.querySelector('meta[name="bhai-preview"]')?.content || "";
const notHere = () => toast("That works on the real site. This preview can’t save or share files.");
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
export function h(tag, a = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(a)) {
    if (v == null || v === false) continue;
    if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (k === "html") e.innerHTML = v;
    else if (k === "style") e.style.cssText = v;
    else if (k in e && !/^(list|form|role|aria)/.test(k) && typeof v !== "string") e[k] = v;
    else e.setAttribute(k === "cls" ? "class" : k, v === true ? "" : v);
  }
  for (const c of kids.flat(9)) if (c != null && c !== false) e.append(c);
  return e;
}
// Swap what's inside. Like h(), it skips what isn't there; replaceChildren() would print the word "false".
export const fill = (e, ...kids) => e.replaceChildren(...h("div", {}, kids).childNodes);
const P = {
  sound: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.500z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',
  mute: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.5 9.500z"/><path d="M16 9.500l5 5M21 9.500l-5 5"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  gift: '<path d="M4 11h16v9H4zM3 7.500h18V11H3zM12 7.500V20M12 7.500S11 3 8.3 3.2 7 7.5 12 7.500zM12 7.500s1-4.5 3.7-4.300S17 7.5 12 7.500z"/>',
  rings: '<circle cx="12" cy="12" r="9"/><circle cx="12.5" cy="12.3" r="5.8"/><circle cx="12.2" cy="12.6" r="2.6"/>',
  share: '<path d="M12 15V4M8 7.500L12 3.500l4 4M5 12v8h14v-8"/>',
  photo: '<path d="M4 8h4l1.5-2.500h5L16 8h4v11H4z"/><circle cx="12" cy="13" r="3.2"/>',
  brush: '<path d="M14.5 5.500L19 10l-7.5 7.5-4.5-4.500zM7 13c-2.5.5-2 4-4 5.5 3 1.5 7 .5 8.5-1.5"/>',
  key: '<circle cx="8" cy="15.5" r="4"/><path d="M11 12.500L20 3.500M16.5 7l3 3"/>',
  left: '<path d="M14.500 6l-6 6 6 6"/>',
  right: '<path d="M9.500 6l6 6-6 6"/>',
  film: '<path d="M4 7h11v10H4zM15 11l5-3v8l-5-3z"/>',
  dots: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  undo: '<path d="M4 9h10a5.5 5.5 0 0 1 0 11H9M8 5L4 9l4 4"/>',
  pen: '<path d="M4 20l1-4.500L16 4.5 19.5 8 8.5 19z"/>',
  moon: '<path d="M19.5 14.500A8 8 0 1 1 10 4.200a6.5 6.5 0 0 0 9.5 10.300z"/>',
  stamp:
    '<rect x="5" y="4" width="14" height="16" stroke-dasharray="2 1.8"/><path d="M8.5 15l2.5-3.5 2 2.5 1.5-1.8 1.5 2.8"/>',
  trash: '<path d="M5 7h14M9 7V4.500h6V7M7 7l.8 13h8.400L17 7"/>',
  heart: '<path d="M12 20S4 15 4 9.300A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.300C20 15 12 20 12 20z"/>',
  shuffle:
    '<path d="M4 7h3.500l8 10H20M4 17h3.500l2-2.500M13.5 9.500l2-2.500H20M17.5 4.500L20 7l-2.5 2.500M17.5 14.500L20 17l-2.5 2.5"/>',
  save: '<path d="M12 4v11M8 11.500l4 4 4-4M5 20h14"/>',
  next: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  lock: '<path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>',
  wa: '<path d="M4 20l1.3-4A8 8 0 1 1 8.2 19z"/><path d="M9 9c0 3.5 2.5 6 6 6l.5-2-2-.8-1 .9a5 5 0 0 1-2-2l.9-1L10.6 8z"/>',
  sites: '<path d="M5 5h5.500v5.500H5zM13.500 5H19v5.500h-5.500zM5 13.500h5.500V19H5z"/><path d="M13.500 16.250H19M16.250 13.500V19"/>',
  spark: '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M5.600 5.600l3.400 3.400M15 15l3.400 3.400M18.400 5.600L15 9M9 15l-3.400 3.400"/>',
  star: '<path d="M12 4l2.3 5 5.4.600-4 3.7 1.1 5.400L12 16l-4.8 2.7 1.1-5.4-4-3.7 5.4-.6z"/>',
  eye: '<path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.5"/>'
};
export const addIcons = (o) => Object.assign(P, o);
export const icon = (n) =>
  h("span", {
    html: `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ""}</svg>`,
    style: "display:contents"
  });
export const btn = (cls, label, on, ic, a = {}) =>
  h("button", { type: "button", cls, onclick: on, ...a }, ic && icon(ic), label);
export const icoBtn = (label, ic, on, a = {}) =>
  h("button", { type: "button", cls: "ico", "aria-label": label, onclick: on, ...a }, icon(ic));

export function toast(msg, { bad, action, ms = 3600, el } = {}) {
  const root = $("#toasts");
  [...root.children].slice(0, -1).forEach((c) => c.remove());
  const t =
    el ||
    h(
      "div",
      { cls: "toast" + (bad ? " bad" : "") },
      h("span", {}, msg),
      action &&
        btn("", action[0], () => {
          t.remove();
          action[1]();
        })
    );
  root.append(t);
  setTimeout(
    () => {
      t.classList.add("out");
      setTimeout(() => t.remove(), 320);
    },
    Math.max(ms, action ? 6500 : 0)
  );
}
export const fail = (e) => toast(e?.message || "Something went wrong. Try again.", { bad: true, ms: 5000 });
export async function busy(b, f) {
  if (b.disabled) return;
  const kids = [...b.childNodes],
    w = b.offsetWidth;
  b.disabled = true;
  b.style.minWidth = w + "px";
  b.replaceChildren(h("span", { cls: "spin", "aria-label": "Working" }));
  try {
    return await f();
  } finally {
    b.disabled = false;
    b.style.minWidth = "";
    b.replaceChildren(...kids);
  }
}
export async function copy(text, said = "Copied") {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const t = h("textarea", { style: "position:fixed;left:-99px" });
    t.value = text;
    document.body.append(t);
    t.select();
    try {
      document.execCommand("copy");
    } catch {}
    t.remove();
  }
  toast(said);
}
export function download(blob, name) {
  if (PREVIEW) return notHere();
  const a = h("a", { href: URL.createObjectURL(blob), download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
export async function shareFile(canvas, name, text) {
  if (PREVIEW) return notHere();
  const blob = await new Promise((r) => canvas.toBlob(r, "image/jpeg", 0.93)),
    file = new File([blob], name, { type: "image/jpeg" });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], text });
      return;
    } catch (e) {
      if (e.name === "AbortError") return;
    }
  }
  download(blob, name);
  toast("Saved to your downloads");
}

/* ---- Layers: every sheet and letter closes with the phone's back button ---- */
const layers = [];
let noHist = false,
  waiting = null;
export const hasLayer = () => layers.length > 0;
export function pushLayer(close) {
  layers.push(close);
  try {
    history.pushState({ layer: layers.length }, "");
  } catch {
    noHist = true;
  }
}
export function swapLayer(close) {
  if (layers.length) layers[layers.length - 1] = close;
  else pushLayer(close);
}
export function dismiss() {
  if (!layers.length) return Promise.resolve();
  if (noHist) {
    layers.pop()();
    return Promise.resolve();
  }
  return new Promise((ok) => {
    waiting = ok;
    const n = layers.length;
    history.back();
    setTimeout(() => {
      if (waiting === ok && layers.length === n) {
        layers.pop()?.();
        waiting = null;
        ok();
      }
    }, 350);
  });
}
export function onPop(route) {
  addEventListener("popstate", () => {
    const f = layers.pop();
    if (f) {
      f();
      waiting?.();
      waiting = null;
    } else route();
  });
}

let cur = null;
/* While a sheet that owns the screen, or a letter, is open, nothing behind it can be reached,
   by finger, keyboard or screen reader. A sheet that covers the whole phone also rests the 3D. */
const seal = () => {
  const letter = $("#letter-root")?.querySelector(".letter");
  const ui = $("#ui");
  if (ui) ui.inert = !!letter || (!!cur && cur.modal);
  const S = $("#sheet-root");
  if (S) S.inert = !!letter;
};
queueMicrotask(() => {
  const L = $("#letter-root");
  if (L) new MutationObserver(seal).observe(L, { childList: true });
});
let coverT;
const cover = (on) => {
  clearTimeout(coverT);
  if (on) coverT = setTimeout(() => cur?.full && innerWidth < 900 && document.body.classList.add("covered"), 620);
  else document.body.classList.remove("covered");
};
const root = () => $("#sheet-root");
export const sheetOpen = () => cur;
export function sheet({
  title,
  size = "auto",
  body = [],
  tabs,
  foot,
  raw,
  onclose,
  onsize,
  actions = [],
  back,
  tone = "",
  label
}) {
  const prev = cur,
    focusBack = prev?.focusBack || document.activeElement,
    half = size === "half",
    head = h(
      "div",
      { cls: "sheet-top" },
      back && icoBtn("Back", "back", back),
      h("h2", { id: "sheet-t" }, title),
      actions,
      icoBtn("Close", "close", () => dismiss())
    ),
    box = h("div", { cls: "body" }, body);
  const el = h(
      "section",
      {
        cls: `sheet ${size} ${tone}`,
        role: "dialog",
        "aria-modal": half ? "false" : "true",
        "aria-labelledby": "sheet-t",
        tabindex: "-1"
      },
      head,
      tabs,
      raw || box,
      foot
    ),
    veil = h("div", { cls: "back", onclick: () => dismiss() });
  if (!half && size !== "full") root().append(veil);
  root().append(el);
  el.getBoundingClientRect();
  requestAnimationFrame(() => {
    el.classList.add("on");
    veil.classList.add("on");
  });
  document.body.classList.toggle("has-half", half);
  const S = (cur = {
    el,
    body: box,
    head,
    focusBack,
    onclose,
    modal: !half,
    full: size === "full",
    kill(fast) {
      el.classList.remove("on");
      veil.classList.remove("on");
      el.inert = true;
      setTimeout(
        () => {
          el.remove();
          veil.remove();
        },
        fast ? 260 : 540
      );
    },
    close() {
      S.kill();
      if (cur === S) {
        cur = null;
        cover(false);
        seal();
        document.body.classList.remove("has-half");
        onsize?.(0, 0);
        document.dispatchEvent(new CustomEvent("panel"));
      }
      onclose?.();
      focusBack?.focus?.({ preventScroll: true });
    }
  });
  cover(S.full);
  if (!S.full) cover(false);
  seal();
  const layer = () => S.close();
  if (prev) {
    prev.kill(true);
    prev.onclose?.(true);
    swapLayer(layer);
  } else pushLayer(layer);
  const wide = innerWidth >= 900;
  if (half) onsize?.(wide ? 0 : el.offsetHeight, wide ? 440 : 0);
  else onsize?.(0, 0);
  if (!half) document.dispatchEvent(new CustomEvent("panel"));
  if (size !== "half")
    setTimeout(() => {
      if (cur === S && !el.contains(document.activeElement)) el.focus({ preventScroll: true });
    }, 60);
  if (!half)
    el.addEventListener("keydown", (e) => {
      if (e.key !== "Tab") return;
      const f = [...el.querySelectorAll('button,a[href],input,textarea,select,summary,[tabindex="0"]')].filter((x) => !x.disabled && x.offsetParent),
        a = document.activeElement;
      if (!f.length) return;
      if (e.shiftKey ? a === f[0] || a === el : a === f.at(-1)) {
        e.preventDefault();
        (e.shiftKey ? f.at(-1) : f[0]).focus();
      }
    });
  // Pull the top edge down to put the sheet away.
  let y0 = null,
    dy = 0,
    t0 = 0;
  head.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button") || wide) return;
    y0 = e.clientY;
    dy = 0;
    t0 = performance.now();
    el.classList.add("drag");
    cover(false);
    head.setPointerCapture(e.pointerId);
  });
  head.addEventListener("pointermove", (e) => {
    if (y0 == null) return;
    dy = Math.max(0, e.clientY - y0);
    el.style.transform = `translateY(${dy}px)`;
  });
  const end = () => {
    if (y0 == null) return;
    y0 = null;
    el.classList.remove("drag");
    el.style.transform = "";
    if (dy > 110 || (dy > 30 && dy / (performance.now() - t0) > 0.55)) dismiss();
    else cover(S.full);
  };
  head.addEventListener("pointerup", end);
  head.addEventListener("pointercancel", end);
  return S;
}
export const pickRow = (items, value, on, { cls = "", img, dot } = {}) => {
  const row = h("div", { cls: "strip" });
  const draw = (v) => {
    row.replaceChildren(
      ...items.map((it) =>
        h(
          "button",
          {
            type: "button",
            cls: "pick " + cls,
            "aria-pressed": String(it.id === v),
            onclick: () => {
              draw(it.id);
              on(it.id);
            }
          },
          h("i", { style: img ? `background-image:url(${img(it)})` : `background:${dot(it)}` }),
          it.name
        )
      )
    );
  };
  draw(value);
  queueMicrotask(() => {
    const a = row.querySelector('[aria-pressed="true"]');
    if (a) row.scrollLeft = a.offsetLeft - row.clientWidth / 2 + 40;
  });
  return row;
};
export const chips = (items, value, on, strip) => {
  const row = h("div", { cls: strip ? "strip" : "chips" });
  const draw = (v) =>
    row.replaceChildren(
      ...items.map((it) =>
        h(
          "button",
          {
            type: "button",
            cls: "chip",
            "aria-pressed": String(it.id === v),
            onclick: () => {
              draw(it.id);
              on(it.id);
            }
          },
          it.name
        )
      )
    );
  draw(value);
  return row;
};
export const lab = (t, small) => h("div", { cls: "lab" }, t, small && h("small", {}, small));
export const toggle = (label, small, on, f) => {
  const b = h(
    "button",
    {
      type: "button",
      cls: "sw",
      role: "switch",
      "aria-checked": String(on),
      onclick: () => {
        on = !on;
        b.setAttribute("aria-checked", String(on));
        f(on, b);
      }
    },
    h("span", {}, label, small && h("small", {}, small)),
    h("i")
  );
  return b;
};
export const item = (label, small, ic, on, end) =>
  h(
    "button",
    { type: "button", cls: "item", onclick: on },
    ic && icon(ic),
    h("span", {}, label, small && h("small", {}, small)),
    end
  );
export const buzz = (p) => {
  try {
    navigator.vibrate?.(p);
  } catch {}
};
