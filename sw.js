// Keeps the whole game on the phone so it works with no signal.
// Files are always served as one complete saved version. Change the number below on every update:
// the phone then downloads the full new set in the background and switches over.
const CACHE = 'high-country-2';
const FILES = ['./', 'index.html', 'app.js', 'scene.js', 'data.js', 'vendor/three.min.js', 'vendor/national-park.woff2', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('high-country-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const fromCache = () => caches.open(CACHE).then(c => c.match(e.request, {ignoreSearch: true}).then(r => r || (e.request.mode === 'navigate' ? c.match('index.html') : null)));
  e.respondWith(fromCache().then(r => r || fetch(e.request)));
});
