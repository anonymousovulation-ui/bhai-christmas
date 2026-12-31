import "./move.js"; // first, so everything saved is here before anything reads it
// Things this phone remembers. The 2026 names are kept so nobody gets logged out.
const get = (k, d) => {
  try {
    const v = localStorage.getItem(k);
    return v == null ? d : v;
  } catch {
    return d;
  }
};
const set = (k, v) => {
  try {
    v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v);
  } catch {}
};
const json = (k, d) => {
  try {
    return JSON.parse(get(k, "")) ?? d;
  } catch {
    return d;
  }
};
export const store = {
  get,
  set,
  json,
  put: (k, v) => set(k, JSON.stringify(v)),
  keys: () => json("bhai_owner_sessions_v1", {}),
  keyFor: (slug) => json("bhai_owner_sessions_v1", {})[slug] || "",
  saveKey(slug, key) {
    const s = this.keys();
    s[slug] = key;
    this.put("bhai_owner_sessions_v1", s);
  },
  dropKey(slug) {
    const s = this.keys();
    delete s[slug];
    this.put("bhai_owner_sessions_v1", s);
    if (get("bhai_created_tree_v1", "") === slug) set("bhai_created_tree_v1", null);
  },
  moveKey(a, b) {
    const s = this.keys();
    if (s[a]) {
      s[b] = s[a];
      delete s[a];
      this.put("bhai_owner_sessions_v1", s);
    }
    if (get("bhai_created_tree_v1", "") === a) set("bhai_created_tree_v1", b);
  },
  myTree() {
    const k = this.keys(),
      m = get("bhai_created_tree_v1", "");
    return m && k[m] ? m : Object.keys(k)[0] || "";
  },
  fp() {
    let v = get("bhai_client_fp_v1", "");
    if (!v) set("bhai_client_fp_v1", (v = "fp_" + Math.random().toString(36).slice(2, 12) + Date.now().toString(36)));
    return v;
  },
  // One phone can leave a few gifts under a tree each Christmas. The first year's count is kept.
  left(slug, season, most = 3) {
    const was = season === 2026 ? json("bhai_device_gifts_v1", {})[slug] : 0,
      old = typeof was === "number" ? was : Math.max(Number(was?.count) || 0, was?.ids?.length || 0);
    return Math.max(0, most - old - (json("bhai_gifts_on_v2", {})[slug + ":" + season] || 0));
  },
  countGift(slug, season, by = 1) {
    const m = json("bhai_gifts_on_v2", {}),
      k = slug + ":" + season;
    m[k] = Math.max(0, (m[k] || 0) + by);
    this.put("bhai_gifts_on_v2", m);
  },
  // Letters you love, and looks you've saved. Kept on this phone.
  hearts: (slug) => json("bhai_hearts", {})[slug] || [],
  heart(slug, id) {
    const m = json("bhai_hearts", {}),
      L = m[slug] || [],
      on = !L.includes(id);
    m[slug] = on ? [...L, id].slice(-400) : L.filter((x) => x !== id);
    this.put("bhai_hearts", m);
    return on;
  },
  looks: () => json("bhai_looks", []),
  receipts: () => json("bhai_sent_v1", []),
  addReceipt(r) {
    this.put("bhai_sent_v1", [r, ...json("bhai_sent_v1", [])].slice(0, 100));
  },
  dropReceipt(r) {
    this.put(
      "bhai_sent_v1",
      json("bhai_sent_v1", []).filter((x) => x !== r)
    );
  }
};
