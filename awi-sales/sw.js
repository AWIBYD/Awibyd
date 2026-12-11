// Service worker AWI Sales: simpan kerangka app supaya tetap terbuka saat sinyal hilang.
// Data (API n8n) tidak pernah disimpan di cache.
var V = 'awi-sales-v3';
var SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(V).then(function (c) { return c.addAll(SHELL); }).catch(function () {}));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var u = new URL(req.url);
  if (u.origin !== self.location.origin) return;
  e.respondWith(fetch(req, req.mode === 'navigate' ? { cache: 'no-cache' } : {}).then(function (r) {
    if (r.ok) { var c = r.clone(); caches.open(V).then(function (x) { x.put(req, c); }); }
    return r;
  }).catch(function () {
    return caches.match(req).then(function (m) { return m || caches.match('./'); });
  }));
});
