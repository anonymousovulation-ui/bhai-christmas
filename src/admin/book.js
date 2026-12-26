// Stamps: add, rename, sort, cover, take out.
import { h, btn, chips, toggle, toast, fail, busy, sheet, dismiss } from "../ui.js";
import { STAMPS, byId, built, perforated, applyStamps, grown } from "../stamps.js";
import { store } from "../store.js";
import { ask, part, save, upload, drop } from "./door.js";
import { num } from "./charts.js";
import { can, field, sure } from "./admin.js";
const NEWEST = 360; // the widest a stamp is ever shown, doubled for sharp screens
const load = (f) =>
  new Promise((ok, no) => {
    const i = new Image(),
      u = URL.createObjectURL(f);
    i.onload = () => ok(i);
    i.onerror = () => (URL.revokeObjectURL(u), no(new Error(`${f.name} isn’t a picture this phone can open.`)));
    i.src = u;
  });
// Shrinks the picture on the phone and redraws it, which also drops hidden photo details such as location.
async function shrink(f) {
  const i = await load(f),
    k = Math.min(1, NEWEST / Math.max(i.naturalWidth, i.naturalHeight)),
    c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(i.naturalWidth * k));
  c.height = Math.max(1, Math.round(i.naturalHeight * k));
  const x = c.getContext("2d");
  x.imageSmoothingQuality = "high";
  x.drawImage(i, 0, 0, c.width, c.height);
  URL.revokeObjectURL(i.src);
  const to = (t, q) => new Promise((r) => c.toBlob(r, t, q));
  let b = await to("image/webp", 0.84),
    ext = "webp";
  if (b?.type !== "image/webp") {
    b = await to("image/png"); // some iPhones can't write webp
    ext = "png";
    if (b.size > 4e5) {
      x.globalCompositeOperation = "destination-over";
      x.fillStyle = "#fff";
      x.fillRect(0, 0, c.width, c.height);
      b = await to("image/jpeg", 0.86);
      ext = "jpg";
    }
  }
  return { b, ext, w: c.width, h: c.height };
}
const nameFrom = (f) => {
  const n = f.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
  return !n || /^(img|image|screenshot|dsc|pxl|photo|whatsapp|\d)/i.test(n) ? "" : n.slice(0, 40).replace(/^./, (c) => c.toUpperCase());
};
export default async function (page, { alive }) {
  const use = await ask("stamp_use").catch(() => ({}));
  if (!alive()) return;
  let show = "all",
    q = "";
  const grid = h("div", { cls: "stamps wide-grid" }),
    count = h("p", { cls: "soft", role: "status" }),
    was = store.get("bhai_18", "");
  // The person running the site needs to see every stamp, covered or not. Restored on leaving.
  store.set("bhai_18", "1");
  const everything = () => {
    const v = part("stamps");
    applyStamps(v);
    const off = new Set(v.off || []),
      seen = new Set();
    return [...byId.values()].filter((s) => !seen.has(s.id) && seen.add(s.id)).map((s) => ({ ...s, off: off.has(s.id), mine: !!s.url }));
  };
  const cats = () => [...new Set(STAMPS.filter((s) => s.meme).map((s) => s.category))];
  const draw = () => {
    const L = everything().filter(
      (s) =>
        (show === "all" || (show === "on" && !s.off) || (show === "off" && s.off) || (show === "mine" && s.mine) || (show === "new" && s.fresh) || (show === "adult" && s.adult)) &&
        (!q || (s.name + " " + (s.category || "")).toLowerCase().includes(q))
    );
    count.textContent = `${num(L.length)} ${L.length === 1 ? "stamp" : "stamps"}`;
    grid.replaceChildren(
      ...L.map((s) =>
        h(
          "button",
          { type: "button", cls: "stamp" + (s.off ? " off" : ""), onclick: () => edit(s) },
          perforated(s),
          h("span", {}, s.name),
          h("small", {}, s.off ? "Out of the book" : [use[s.id] && `Used ${num(use[s.id])}×`, s.adult && "18+", s.fresh && "New"].filter(Boolean).join(", ") || " ")
        )
      )
    );
    if (!L.length) grid.replaceChildren(h("p", { cls: "soft" }, show === "mine" ? "You haven’t added any yet. Tap “Add stamps” and pick some pictures." : "No stamp matches that."));
  };
  const pick = h("input", { type: "file", accept: "image/*", multiple: true, hidden: true });
  pick.addEventListener("change", () => {
    const F = [...pick.files];
    pick.value = "";
    if (F.length) add(F);
  });
  const catField = (v) => {
    const i = h("input", { cls: "in", list: "cats", maxlength: "30", placeholder: "Desi Memes" });
    i.value = v;
    return [i, h("datalist", { id: "cats" }, cats().map((c) => h("option", { value: c })))];
  };
  async function add(files) {
    const rows = [];
    let cat = "New Memes";
    const [ci, dl] = catField(cat),
      box = h("div", { cls: "adding" }, h("p", { cls: "soft" }, "Getting the pictures ready")),
      go = btn("cta wide", "Add them", () => busy(go, put));
    go.disabled = true;
    const S = sheet({ title: files.length === 1 ? "Add a stamp" : `Add ${files.length} stamps`, size: "full", body: [box, field("Group", ci, "Where they show up in the stamp book"), dl, go], onclose: () => rows.forEach((r) => URL.revokeObjectURL(r.u)) });
    for (const f of files) {
      try {
        const p = await shrink(f),
          r = { ...p, u: URL.createObjectURL(p.b), adult: false };
        r.name = h("input", { cls: "in", maxlength: "60", placeholder: "Name this stamp", "aria-label": "Stamp name" });
        r.name.value = nameFrom(f.name);
        r.el = h(
          "div",
          { cls: "addrow" },
          h("span", { cls: "perf", style: `aspect-ratio:${Math.max(0.7, Math.min(1.9, r.w / r.h)).toFixed(3)}` }, h("img", { src: r.u, alt: "" })),
          h("div", {}, r.name, toggle("18+", null, false, (v) => (r.adult = v))),
          btn("mini", "Skip", () => {
            rows.splice(rows.indexOf(r), 1);
            r.el.remove();
            go.disabled = !rows.length;
          })
        );
        rows.push(r);
      } catch (e) {
        fail(e);
      }
    }
    if (!S.el.isConnected) return;
    box.replaceChildren(...rows.map((r) => r.el));
    go.disabled = !rows.length;
    if (!rows.length) box.replaceChildren(h("p", { cls: "soft" }, "None of those could be opened as a picture."));
    async function put() {
      const blank = rows.find((r) => !r.name.value.trim());
      if (blank) {
        blank.name.focus();
        return toast("Give every stamp a name.", { bad: true });
      }
      const done = [];
      try {
        for (const r of [...rows]) {
          r.el.classList.add("going");
          const file = await upload(r.b, "stamp", r.ext, r.name.value.trim());
          done.push({ file, name: r.name.value.trim(), category: ci.value.trim() || "New Memes", w: r.w, h: r.h, adult: r.adult, fresh: true });
          rows.splice(rows.indexOf(r), 1);
          r.el.remove();
        }
      } catch (e) {
        rows.forEach((r) => r.el.classList.remove("going"));
        fail(e);
      }
      if (!done.length) return;
      try {
        await save("stamps", (v) => (v.added = [...done, ...(v.added || [])]), `Added ${done.length} ${done.length === 1 ? "stamp" : "stamps"}`);
      } catch (e) {
        // try once more on top of whatever someone else just saved
        await save("stamps", (v) => (v.added = [...done, ...(v.added || [])]), `Added ${done.length} ${done.length === 1 ? "stamp" : "stamps"}`);
      }
      if (!rows.length) {
        await dismiss();
        toast(`${done.length === 1 ? "Stamp" : `${done.length} stamps`} added. They’re on the site within a minute.`);
      }
      draw();
    }
  }
  function edit(s) {
    const n = h("input", { cls: "in", maxlength: "60" }),
      [ci, dl] = catField(s.category || "");
    n.value = s.name;
    const v = { adult: !!s.adult, fresh: !!s.fresh, off: s.off },
      ro = !can("editor"),
      go = btn("cta wide", "Save", () =>
        busy(go, async () => {
          if (!n.value.trim()) return toast("Give it a name.", { bad: true });
          try {
            await save(
              "stamps",
              (o) => {
                o.off = [...new Set([...(o.off || []).filter((x) => x !== s.id), ...(v.off ? [s.id] : [])])];
                const e = { name: n.value.trim(), category: ci.value.trim() || s.category, adult: v.adult, fresh: v.fresh };
                if (s.mine) o.added = (o.added || []).map((a) => (a.file.startsWith(s.id + ".") ? { ...a, ...e } : a));
                else {
                  const b = built().find((x) => x.id === s.id);
                  o.edits = { ...(o.edits || {}) };
                  const d = Object.fromEntries(Object.entries(e).filter(([k, x]) => (typeof x === "boolean" ? x !== !!b[k] : x && x !== b[k])));
                  Object.keys(d).length ? (o.edits[s.id] = d) : delete o.edits[s.id];
                }
              },
              `Changed the stamp “${n.value.trim()}”`
            );
            await dismiss();
            toast("Saved");
            draw();
          } catch (e) {
            fail(e);
          }
        })
      ),
      del =
        s.mine &&
        can("editor") &&
        !use[s.id] &&
        btn("mini", "Delete this stamp", () =>
          sure(del, "Tap again to delete", async () => {
            const file = (part("stamps").added || []).find((a) => a.file.startsWith(s.id + "."))?.file;
            if (file) await drop(file);
            await save("stamps", (o) => (o.added = (o.added || []).filter((a) => !a.file.startsWith(s.id + "."))), `Deleted the stamp “${s.name}”`);
            await dismiss();
            toast("Deleted");
            draw();
          })
        );
    sheet({
      title: s.name,
      body: [
        h("div", { cls: "bigstamp" }, perforated(s)),
        h("p", { cls: "soft" }, use[s.id] ? `On ${num(use[s.id])} ${use[s.id] === 1 ? "letter" : "letters"}.` : "Not on any letter yet."),
        ...(ro
          ? []
          : [
              field("Name", n),
              s.meme && field("Group", ci),
              s.meme && dl,
              toggle("In the stamp book", "When off, nobody can pick it. Letters that already wear it keep it.", !v.off, (x) => (v.off = !x)),
              s.meme && toggle("18+", "Covered until someone says they’re 18.", v.adult, (x) => (v.adult = x)),
              s.meme && toggle("Show under “New”", null, v.fresh, (x) => (v.fresh = x)),
              go,
              del
            ])
      ].filter(Boolean)
    });
  }
  const find = h("input", { cls: "in", type: "search", placeholder: "Search stamps", "aria-label": "Search stamps" });
  find.addEventListener("input", () => ((q = find.value.toLowerCase().trim()), draw()));
  page.replaceChildren(
    h("div", { cls: "title" }, h("h1", {}, "Stamps"), can("editor") && btn("mini red", "Add stamps", () => pick.click(), "plus")),
    pick,
    find,
    chips(
      [
        ["all", "All"],
        ["mine", "Added here"],
        ["on", "In the book"],
        ["off", "Taken out"],
        ["new", "New"],
        ["adult", "18+"]
      ].map(([id, name]) => ({ id, name })),
      show,
      (v) => ((show = v), draw()),
      true
    ),
    count,
    grid
  );
  draw();
  return () => store.set("bhai_18", was || null);
}
