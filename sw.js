const C = 'stoa-v2';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'apple-touch-icon.png', 'favicon-32.png', 'texts/index.json'];
self.addEventListener('install', e => {
  // pre-cache the app shell so it opens offline even after a single visit
  e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== C).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
// everything else: network first (updates land immediately), cache as offline fallback; same-origin GETs only
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  // the texts hardly ever change: answer from the cache at once and refresh it quietly for next time
  if (u.pathname.includes('/texts/')) {
    e.respondWith(caches.open(C).then(async c => {
      const hit = await c.match(e.request, { ignoreSearch: true });
      const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
      if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
      return net;
    }));
    return;
  }
  // the app page itself: ask the server every time (a quick 'not modified' when unchanged) so updates aren't held back by the browser's cache
  const page = e.request.mode === 'navigate' || /\/(index\.html)?$/.test(u.pathname);
  e.respondWith(
    (page ? fetch(u.href, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(e.request))
      .then(r => { if (r.ok) { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); } return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : undefined)))
  );
});
