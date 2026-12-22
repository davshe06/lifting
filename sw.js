// Keeps the whole game on the phone so it works with no signal. Online, it always prefers the newest files.
const CACHE = 'high-country-1';
const FILES = ['./', 'index.html', 'app.js', 'scene.js', 'data.js', 'vendor/three.min.js', 'vendor/national-park.woff2', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('high-country-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const fromCache = () => caches.match(e.request, {ignoreSearch: true}).then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()));
  if (u.pathname.includes('/vendor/') || u.pathname.includes('/icons/')) { e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))); return; }
  // Gyms have weak signal: give the network three seconds, then use the saved copy.
  e.respondWith(new Promise(done => {
    const t = setTimeout(() => fromCache().then(done), 3000);
    fetch(e.request, {cache: 'no-cache'}).then(r => { clearTimeout(t); if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(k => k.put(e.request, c))); } done(r); }).catch(() => { clearTimeout(t); fromCache().then(done); });
  }));
});
