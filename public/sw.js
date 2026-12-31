// Keeps the site opening instantly, and offline. Pages come from the network
// first, so an update is never stuck behind an old copy.
const V = "bhai-4d099b4f", SHELL = ["/","/a/main-WBMVUEII.js","/a/chunk-644BZYOJ.js","/a/chunk-PWT2W2FJ.js","/a/chunk-LJK2SRDT.js","/a/chunk-WXRA3V37.js","/a/chunk-6PZPHNSL.js","/a/chunk-7J2YY46T.js","/a/chunk-HNLEK7JM.js","/a/styles-W3IZ4RVN.css","/icon.png","/f/anek.woff2","/f/rozha.woff2","/f/kalam.woff2"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(V).then((c) => Promise.allSettled(SHELL.map((u) => c.add(u)))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== V && x !== "bhai-media").map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api/")) return;
  if (e.request.mode === "navigate") return e.respondWith(fetch(e.request).catch(() => caches.match("/")));
  if (/^\/(a|f)\//.test(u.pathname)) return e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then((n) => { if (n.ok) { const c = n.clone(); caches.open(V).then((k) => k.put(e.request, c)); } return n; })));
  if (/^\/((s|p)\/|m\/[tx]-)/.test(u.pathname)) return e.respondWith(caches.open("bhai-media").then((c) => c.match(e.request).then((r) => r || fetch(e.request).then((n) => { if (n.ok) c.put(e.request, n.clone()); return n; }))));
});
