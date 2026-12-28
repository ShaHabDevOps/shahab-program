/* ShaHab 12W — service worker (offline cache-first) */
const CACHE = 'sbd12-v10';
const ASSETS = [
  './12-week.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((hit) => {
      if (hit) return hit;
      return fetch(e.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
          return res;
        })
        .catch(() => {
          /* only the app falls back to the app shell — other pages must fail honestly */
          const p = new URL(e.request.url).pathname;
          if (e.request.mode === 'navigate' && /(\/12-week\.html|\/shahab-program\/)$/.test(p)) return caches.match('./12-week.html');
          return Response.error();
        });
    })
  );
});
