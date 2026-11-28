/* Offline podpora pre Kartičky.
   Pri novej verzii stránky stačí zvýšiť číslo verzie nižšie. */
const CACHE = "karticky-v4";
const FILES = ["./", "index.html", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "manifest.webmanifest"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Najprv z cache (funguje offline), na pozadí sa stiahne novšia verzia na ďalšie spustenie. */
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  const key = req.mode === "navigate" ? "index.html" : req;
  const fresh = fetch(req)
    .then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); }
      return res;
    })
    .catch(() => null);
  e.waitUntil(fresh);
  e.respondWith(
    caches.match(key, { ignoreSearch: true }).then(async cached =>
      cached || (await fresh) ||
      new Response("Offline", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } })
    )
  );
});
