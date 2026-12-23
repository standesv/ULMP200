// Service worker minimal : cache l'app pour l'installation et le hors-ligne de base.
const CACHE = 'p200-sim-v1';
const ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS).catch(()=>{}))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(resp => {
    try { const cp = resp.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); } catch(_){}
    return resp;
  }).catch(() => caches.match('./index.html'))));
});
