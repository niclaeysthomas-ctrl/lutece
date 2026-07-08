/* LUTÈCE — service worker
   - shell (index.html) : network-first, cache en secours → les mises à jour passent,
     et l'app marche quand même sans réseau
   - tuiles & le reste : cache-first → zéro réseau sous terre */
const C = 'lutece-v2';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'index.html'])).then(() => self.skipWaiting()));
});
const KEEP = [C, 'lutece-static']; /* lutece-static = tuiles téléchargées, jamais purgées */
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => !KEEP.includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  const isShell = url.pathname.endsWith('/') || url.pathname.endsWith('index.html') || url.pathname.endsWith('sw.js');
  if (isShell) {
    e.respondWith(
      fetch(e.request).then(resp => {
        const cp = resp.clone();
        caches.open(C).then(c => c.put(e.request, cp));
        return resp;
      }).catch(() => caches.match(e.request, { ignoreSearch: true }))
    );
  } else {
    e.respondWith(
      caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(resp => {
        if (resp.ok) { const cp = resp.clone(); caches.open(C).then(c => c.put(e.request, cp)); }
        return resp;
      }))
    );
  }
});
