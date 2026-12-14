// Offline support: the app shell is cached on install; fonts are cached the first time they load.
const CACHE = 'workouts-v3';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Pages: try the network first so updates arrive, fall back to the cached copy offline.
  // Always ask GitHub for a fresh copy (it otherwise lets phones reuse a 10-minute-old one).
  if (req.mode === 'navigate') {
    e.respondWith(fetch(new Request(req.url, { cache: 'no-store', credentials: 'same-origin' })).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); return r; }).catch(() => caches.match('index.html')));
    return;
  }
  // Update checks from the app go straight to the network and are never stored.
  if (url.origin === location.origin && url.searchParams.has('build')) return;
  // Everything else (icons, fonts): cache first.
  if (url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return r; })));
  }
});

// Rest timer notification: buttons talk to the open app; tapping the notification opens it.
self.addEventListener('notificationclick', e => {
  const act = e.action; e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    const c = cs[0];
    if (act && c) { c.postMessage({ rest: act }); return; }
    if (c) return c.focus();
    return self.clients.openWindow('./');
  }));
});
