// Keeps the site opening instantly, and offline. Pages come from the network
// first, so an update is never stuck behind an old copy.
const V = "bhai-bcc243f0", SHELL = ["/","/a/main-CJ3BIOJO.js","/a/chunk-45CGQ577.js","/a/chunk-6XHPTUJY.js","/a/chunk-4UYOUBIZ.js","/a/chunk-HNLEK7JM.js","/a/chunk-MYKPL47C.js","/a/stage-GJP3UR4Z.js","/a/styles-GDWTMOZ2.css","/icon.png","/f/anek.woff2","/f/rozha.woff2","/f/kalam.woff2"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(V).then((c) => Promise.allSettled(SHELL.map((u) => c.add(u)))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== V && x !== "bhai-media").map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api/")) return;
  if (e.request.mode === "navigate") return e.respondWith(fetch(e.request).catch(() => caches.match("/")));
  if (/^\/(a|f)\//.test(u.pathname)) return e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then((n) => { if (n.ok) { const c = n.clone(); caches.open(V).then((k) => k.put(e.request, c)); } return n; })));
  if (/^\/((s|p)\/|m\/[tx]-)/.test(u.pathname)) return e.respondWith(caches.open("bhai-media").then((c) => c.match(e.request).then((r) => r || fetch(e.request).then((n) => { if (n.ok) c.put(e.request, n.clone()); return n; }))));
});
