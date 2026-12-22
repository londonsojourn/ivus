// Offline support for the IVUS trainer. Bump the version when you change any file.
const P = 'makoto-ivus-v', C = P + '1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith(P) && k !== C).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url), same = u.origin === location.origin;
  if (!same && !/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return;
  const put = r => { if (r.ok || r.type === 'opaque') { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; };
  e.respondWith(same
    ? fetch(e.request).then(put).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match(new URL('index.html', self.registration.scope))))
    : caches.match(e.request).then(r => r || fetch(e.request).then(put)));
});
