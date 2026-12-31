// Service worker : "reseau d'abord" pour la page et les scripts (les nouveautes arrivent
// automatiquement quand on est en ligne), cache pour le hors-ligne apres la 1ere visite.
const CACHE = 'p200-sim-v6';
const ASSETS = ['./', './index.html', './three.module.js', './manifest.json', './icon-192.png', './icon-512.png',
  './terrain/terrain.bin?v=1', './terrain/near.webp?v=1', './terrain/mid.webp?v=1', './terrain/far.webp?v=1', './terrain/gps.webp?v=1', './terrain/sol.png?v=1'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS).catch(()=>{})));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const isDoc = e.request.mode === 'navigate' || /\.(html|js)$/.test(url.pathname) || url.pathname.endsWith('/');
  if (isDoc) {
    // reseau d'abord : on recupere la derniere version, et on garde une copie pour le hors-ligne
    e.respondWith(
      fetch(e.request).then(resp => {
        try { const cp = resp.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); } catch(_){}
        return resp;
      }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
    );
  } else {
    // images, polices... : cache d'abord (rapide), sinon reseau puis mise en cache
    e.respondWith(
      caches.match(e.request).then(r => r || fetch(e.request).then(resp => {
        try { const cp = resp.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); } catch(_){}
        return resp;
      }).catch(()=>r))
    );
  }
});
