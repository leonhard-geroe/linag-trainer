const CACHE = "meister-v3";
const FILES = ["./", "index.html", "app.css", "app.js", "data/k2.js", "data/zoo.js", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png",
  "../fonts/stix-text-Regular.woff2", "../fonts/stix-text-Italic.woff2", "../fonts/stix-math.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("meister-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request, { cache: "no-store" }).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request)));
});
