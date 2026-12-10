const root = new URL(self.registration.scope);
const index = new URL('index.html', root);
const prefix = 'ufar-mobile:' + root.href + ':';
const cacheName = prefix + 'elan-cloud-v23';
const assets = [
  "index.html",
  "app.webmanifest",
  "assets/styles/elan.css",
  "assets/icons/elan-192.png",
  "assets/icons/elan-512.png",
  "assets/icons/elan-maskable-512.png",
  "assets/icons/elan-apple-touch.png",
  "assets/scripts/catalogs.js",
  "assets/scripts/cloud-boot.js",
  "assets/scripts/cloud-client.bundle.js",
  "assets/scripts/student-account.js",
  "assets/scripts/academic-library.js",
  "assets/scripts/gradebook.js",
  "assets/scripts/exam-planner.js",
  "assets/scripts/site.js"
]
  .map(path => new URL(path, root).href);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(assets.map(url => new Request(url, {cache: 'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const oldCaches = (await caches.keys()).filter(key => key.startsWith(prefix) && key !== cacheName);
    await Promise.all(oldCaches.map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== root.origin) return;
  const isEntry = url.pathname === root.pathname || url.pathname === index.pathname;
  if (request.mode === 'navigate' && isEntry) {
    event.respondWith((async () => {
      try {
        const online = await fetch(request);
        if (online.ok || online.status < 500) return online;
      } catch { /* Use the installed copy when disconnected. */ }
      const cache = await caches.open(cacheName);
      return await cache.match(index.href) || Response.error();
    })());
  } else if (assets.includes(url.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      return await cache.match(url.href) || fetch(request);
    })());
  }
});
