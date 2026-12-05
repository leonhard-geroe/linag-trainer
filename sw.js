// Netzwerk zuerst (damit neue Fragen sofort ankommen), offline aus dem Cache.
const CACHE = "linag-v8";
const FILES = ["./", "index.html", "app.css", "app.js", "manifest.webmanifest",
  "data/sections.js", "data/q_exam1.js", "data/q_exam2.js", "data/q_exam3.js", "data/q_new.js", "data/q_new2.js", "data/mc.js", "data/mc2.js", "data/hints.js", "data/theory.js", "data/glossary.js",
  "data/xpl1.js", "data/xpl2.js", "data/xpl3.js", "data/xpl4.js", "data/xpl5.js", "data/xpl6.js", "data/xpl7.js", "data/xpl_mc1.js", "data/xpl_mc2.js",
  "fonts/stix-text-Regular.woff2", "fonts/stix-text-Italic.woff2", "fonts/stix-math.woff2",
  "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("linag-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request, { cache: "no-cache" }).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
