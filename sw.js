// Netzwerk zuerst (damit neue Fragen sofort ankommen). Offline, bei Serverfehlern und wenn das Netz
// länger als 3 Sekunden braucht, kommt die gespeicherte Datei.
const CACHE = "linag-v11";
const FILES = [
  "./",
  "index.html",
  "app.css",
  "app.js",
  "manifest.webmanifest",
  "data/sections.js",
  "data/kap1.js",
  "data/kap2.js",
  "data/kap3.js",
  "data/kap4.js",
  "data/kap5.js",
  "data/kap7.js",
  "data/stoff.js",
  "katex/katex.min.js",
  "katex/katex.css",
  "katex/fonts/KaTeX_AMS-Regular.woff2",
  "katex/fonts/KaTeX_Main-Bold.woff2",
  "katex/fonts/KaTeX_Main-Italic.woff2",
  "katex/fonts/KaTeX_Main-Regular.woff2",
  "katex/fonts/KaTeX_Math-Italic.woff2",
  "katex/fonts/KaTeX_Size1-Regular.woff2",
  "katex/fonts/KaTeX_Size2-Regular.woff2",
  "katex/fonts/KaTeX_Size3-Regular.woff2",
  "katex/fonts/KaTeX_Size4-Regular.woff2",
  "fonts/sans-bold.woff2",
  "fonts/sans-regular.woff2",
  "fonts/text-bold.woff2",
  "fonts/text-regular.woff2",
  "icons/icon-192.png",
  "icons/icon-512.png",
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("linag-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
let langsamBis = 0; // Hat das Netz einmal zu lange gebraucht, kommen die übrigen Dateien gleich aus dem Cache.
async function holen(anfrage) {
  const cache = await caches.open(CACHE);
  const gespeichert = await cache.match(anfrage, { ignoreSearch: true });
  const netz = fetch(anfrage, { cache: "no-cache" }).then(r => {
    if (r.ok) cache.put(anfrage, r.clone());
    return r;
  });
  if (!gespeichert) return netz;
  const brauchbar = netz.then(r => r.ok ? r : gespeichert).catch(() => gespeichert);
  if (Date.now() < langsamBis) return gespeichert;
  let uhr;
  const warten = new Promise(fertig => {
    uhr = setTimeout(() => { langsamBis = Date.now() + 30000; fertig(gespeichert); }, 3000);
  });
  return Promise.race([brauchbar.finally(() => clearTimeout(uhr)), warten]);
}
self.addEventListener("fetch", e => {
  if (e.request.method === "GET") e.respondWith(holen(e.request));
});
