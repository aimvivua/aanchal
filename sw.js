const C = 'aanchal-v3';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png',
  './data1.js', './data2.js', './data3.js', './data4.js', './app1.js', './app2.js', './app3.js', './lock.js', './data5.js', './who.js', './app4.js', './games.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== C).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // network first for the app's own files so updates arrive; cache as fallback offline
  const same = new URL(e.request.url).origin === location.origin;
  if (same) {
    e.respondWith(fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(C).then(c => c.put(e.request.mode === 'navigate' ? './index.html' : e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request.mode === 'navigate' ? './index.html' : e.request, {ignoreSearch: true})));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); }
    return r;
  })));
});
