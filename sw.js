// Buget familie – funcționare offline. Mărește VERSIUNE la fiecare actualizare a aplicației.
const VERSIUNE = 'buget-v1';
const FISIERE = ['./', 'index.html', 'chart.umd.min.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSIUNE).then(c => c.addAll(FISIERE))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSIUNE).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // Google Script merge direct la rețea
  // Rețea întâi (ca să primești actualizările), cache dacă ești offline
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSIUNE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
