// Offline support for the IVUS trainer. Bump the version when you change any file.
const P = 'makoto-ivus-v', C = P + '4';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png',
  'img/calcium.jpg', 'img/chemogram.jpg', 'img/fibrous.jpg', 'img/flap.jpg', 'img/haematoma.jpg', 'img/lipid.jpg', 'img/nirs.jpg', 'img/nodule.jpg', 'img/normal.jpg', 'img/oct-calcium.jpg', 'img/oct-cracks.jpg', 'img/oct-dissection.jpg', 'img/oct-edge.jpg', 'img/oct-erosion.jpg', 'img/oct-fibrous.jpg', 'img/oct-lipid.jpg', 'img/oct-malapposition.jpg', 'img/oct-neo.jpg', 'img/oct-nodule.jpg', 'img/oct-normal.jpg', 'img/oct-rupture.jpg', 'img/rupture-map.jpg', 'img/rupture.jpg', 'img/thrombus-b.jpg', 'img/undersized.jpg'];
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
