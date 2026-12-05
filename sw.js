// Gemmer appen på tabletten, så den virker uden internet.
// Når der er internet, hentes altid den nyeste version af filerne (så rettelser kommer med af sig selv).
importScripts('tegninger/liste.js');
const CACHE = 'tegneapp';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './tegninger/liste.js',
  ...TEGNINGER.map(n => './tegninger/' + encodeURIComponent(n))];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Først nettet, ellers den gemte kopi
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    // cache: 'no-cache' = spørg altid serveren, om filen er ændret (ellers kan browseren vise en gammel version i op til 10 minutter)
    fetch(e.request, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
