// Gemmer appen på tabletten, så den virker uden internet.
//
// Appen starter ALTID fra den gemte kopi på tabletten, så den åbner med det samme,
// også med dårligt eller "falsk" internet (f.eks. wifi der kræver login).
// Samtidig hentes en frisk version i baggrunden, som bruges næste gang appen åbnes.
importScripts('tegninger/liste.js');
const CACHE = 'tegneapp';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './tegninger/liste.js',
  ...TEGNINGER.map(n => './tegninger/' + encodeURIComponent(n))];
const TIMEOUT_MS = 8000; // så længe der højst ventes på nettet, når en fil ikke er gemt endnu

// Gem alle filer. En enkelt fil der fejler (f.eks. en tegning der mangler) stopper ikke resten.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => Promise.allSettled(FILES.map(f =>
      fetch(f, { cache: 'no-cache' }).then(async res => { if (await goodResponse(res, f)) return c.put(f, res); }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Kun rigtige svar fra vores egen side må gemmes (ikke login-sider fra et wifi, fejlsider osv.)
async function goodResponse(res, url) {
  if (!res || !res.ok || res.redirected || res.type !== 'basic') return false;
  const type = res.headers.get('content-type') || '';
  const path = new URL(url, self.location).pathname;
  if (path.endsWith('.svg')) return type.includes('svg');
  if (path.endsWith('.js')) return type.includes('javascript');
  if (path.endsWith('.png')) return type.includes('image');
  if (path.endsWith('.json')) return type.includes('json');
  // HTML: tjek at det virkelig er tegneappen og ikke en login-side fra et wifi
  if (!type.includes('html')) return false;
  const text = await res.clone().text();
  return text.includes('id="draw"');
}

function withTimeout(promise, ms) {
  return Promise.race([promise, new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), ms))]);
}

function update(request) {
  return fetch(request, { cache: 'no-cache' }).then(async res => {
    if (await goodResponse(res, request.url)) {
      const c = await caches.open(CACHE);
      await c.put(request, res.clone());
    }
    return res;
  });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    let cached = await caches.match(req, { ignoreSearch: true });
    if (!cached && req.mode === 'navigate') cached = await caches.match('./index.html');
    if (cached) {
      e.waitUntil(update(req).catch(() => {})); // hent ny version i baggrunden
      return cached;
    }
    // Ikke gemt endnu: prøv nettet, men vent ikke for evigt
    try {
      return await withTimeout(update(req), TIMEOUT_MS);
    } catch (err) {
      return new Response('', { status: 504, statusText: 'Offline' });
    }
  })());
});
