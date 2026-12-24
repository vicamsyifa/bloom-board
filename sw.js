// Service worker: aplikasi tetap bisa dibuka tanpa internet. Jaringan dulu, salinan tersimpan saat offline.
const CACHE = 'bloom-v10';
const FILES = ['./', './index.html', './css/app.css?v=5', './js/firebase-config.js?v=1', './js/app.js?v=10', './manifest.webmanifest',
  './data/peluang.js', './data/cuan.js', './data/bacaan.js', './data/arah.js', './data/skd.js', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const ok = url.origin === location.origin || /^(fonts\.googleapis\.com|fonts\.gstatic\.com|www\.gstatic\.com)$/.test(url.hostname);
  if (!ok) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: url.origin !== location.origin }).then(r => r || caches.match('./index.html'))));
});
