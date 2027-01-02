// Service worker AWI Sales: simpan kerangka app supaya tetap terbuka saat sinyal hilang.
// Data (API n8n) tidak pernah disimpan di cache.
var V = 'awi-sales-v36';
// Cache 'awi-push' menyimpan token sesi (ditulis app) dan id notifikasi terakhir; jangan ikut dihapus.
var P = 'awi-push';
var API2 = 'https://n8n.srv1955808.hstgr.cloud/webhook/awi-app-api2';
var SHELL = ['./', 'index.html', 'target.js?v=16', 'rencana.js?v=16', 'lanjutan.js?v=16', 'handover.js?v=24', 'reels.js?v=22', 'sirup.js?v=10', 'reels-tipis.otf', 'reels-serif.ttf', 'frame-handover.png', 'frame-font.ttf', 'frame-logo.png', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(V).then(function (c) { return c.addAll(SHELL); }).catch(function () {}));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== V && k !== P; }).map(function (k) { return caches.delete(k); }));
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

// Web Push tanpa payload: saat ada dorongan, ambil isi notifikasi dari API.
function baca(k) {
  return caches.open(P).then(function (c) { return c.match(k); }).then(function (r) { return r ? r.text() : ''; });
}
function tulis(k, v) {
  return caches.open(P).then(function (c) { return c.put(k, new Response(String(v))); });
}
function tampil(judul, isi, tag, url, nid) {
  return self.registration.showNotification(judul || 'AWI Sales', {
    body: isi || '', tag: tag, icon: 'icon-192.png', badge: 'icon-192.png', data: { url: url || '', nid: nid || 'terbaru' }
  });
}
function umum() { return tampil('AWI Sales', 'Ada kabar baru. Buka app untuk lihat.', 'awi-umum'); }
self.addEventListener('push', function (e) {
  e.waitUntil(Promise.all([baca('/__tok'), baca('/__last')]).then(function (x) {
    var tok = x[0], last = Number(x[1]) || 0;
    if (!tok) return umum();
    return fetch(API2, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'notif', token: tok }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var d = (j && j.data) || [];
        if (!d.length) return umum();
        var baru = d.filter(function (n) { return Number(n.id) > last; }).slice(0, last ? 3 : 1);
        if (!baru.length) baru = d.slice(0, 1);
        return Promise.all(baru.map(function (n) { return tampil(n.judul, n.isi, 'awi-' + n.id, n.url, n.id); }))
          .then(function () { return tulis('/__last', Math.max(last, Number(d[0].id) || 0)); });
      });
  }).catch(umum));
});
// Klik notifikasi: langsung buka isinya di dalam app. Tautan ke luar app dibuka apa adanya.
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var d = e.notification.data || {}, scope = self.registration.scope, url = d.url || '';
  if (/^https:\/\//.test(url) && url.indexOf(scope) !== 0) { e.waitUntil(self.clients.openWindow(url)); return; }
  var hash = url.indexOf('#') >= 0 && !/#n=terbaru$/.test(url) ? url.slice(url.indexOf('#')) : '#n=' + (d.nid || 'terbaru');
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    var app = list.filter(function (c) { return c.url.indexOf(scope) === 0; })[0];
    if (!app) return self.clients.openWindow(scope + hash);
    app.postMessage({ buka: hash });
    return app.focus();
  }));
});
