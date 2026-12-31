// The site moved from bhai-christmas.vercel.app to bhaitree.vercel.app. Browsers keep saved things per address,
// tree keys included, so the old address hands them over in the part of the link that is never sent to a server.
const OLD = "bhai-christmas.vercel.app",
  NEW = "bhaitree.vercel.app",
  SKIP = ["bhai_site", "bhai_admin_seen"], // copies that are fetched again anyway
  MARK = "#moved=";
const json = (v) => {
  try {
    return JSON.parse(v);
  } catch {
    return null;
  }
};
const plain = (x) => x && typeof x === "object" && !Array.isArray(x);
// What's already saved here wins. Lists of keys and counts are joined, so nobody loses a tree.
export function merge(store, kept) {
  for (const [k, v] of Object.entries(kept)) {
    if (!/^bhai_\w+$/.test(k) || SKIP.includes(k) || typeof v !== "string") continue;
    const here = store.getItem(k);
    if (here === null) store.setItem(k, v);
    else {
      const a = json(here),
        b = json(v);
      if (plain(a) && plain(b)) store.setItem(k, JSON.stringify({ ...b, ...a }));
    }
  }
}
function leave() {
  // Sent straight back means the new address isn't answering yet, so stay and don't try again this visit.
  if (location.hash.startsWith(MARK)) {
    sessionStorage.setItem("bhai_stay", "1");
    history.replaceState(null, "", location.pathname + location.search + (json(decodeURIComponent(location.hash.slice(MARK.length)))?.hash || ""));
    return;
  }
  if (sessionStorage.getItem("bhai_stay")) return;
  const kept = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (/^bhai_\w+$/.test(k) && !SKIP.includes(k)) kept[k] = localStorage.getItem(k);
  }
  location.replace(`https://${NEW}${location.pathname}${location.search}${MARK}${encodeURIComponent(JSON.stringify({ kept, hash: location.hash }))}`);
}
function arrive() {
  if (!location.hash.startsWith(MARK)) return;
  const d = json(decodeURIComponent(location.hash.slice(MARK.length)));
  history.replaceState(null, "", location.pathname + location.search + (typeof d?.hash === "string" ? d.hash : ""));
  // Only the old address may hand things over, so a link made by someone else can't plant anything.
  if (plain(d?.kept) && document.referrer.startsWith(`https://${OLD}/`)) merge(localStorage, d.kept);
}
try {
  if (location.hostname === OLD) leave();
  else if (location.hostname === NEW) arrive();
} catch {}
