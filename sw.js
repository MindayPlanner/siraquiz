/* ==========================================================================
   SiraQuiz — Service worker (uniquement lorsque l'app est servie en https)
   Rôle : mettre en cache les fichiers de l'application pour un
   fonctionnement 100 % hors connexion. Il ne contacte AUCUN serveur tiers :
   il ne gère que les fichiers du dossier SiraQuiz lui-même.
   Pour publier une mise à jour, incrémentez CACHE_VERSION.
   ========================================================================== */
const CACHE_VERSION = 'siraquiz-v3';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './progression.js',
  './data/questions-sira.js',
  './data/questions-adoration.js',
  './data/questions-coran.js',
  './data/questions-prophetes.js',
  './data/questions-ethique.js',
  './manifest.webmanifest',
  './icons/favicon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_VERSION).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Stratégie « cache d'abord » pour les fichiers de l'application (même origine uniquement)
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
