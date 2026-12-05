// Meister ist nach /linag-meister/ umgezogen: diesen Service Worker entfernen.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.registration.unregister()));
