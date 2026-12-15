/* ==========================================================================
   SiraQuiz — Service worker (uniquement lorsque l'app est servie en https)
   Rôle : permettre le fonctionnement 100 % hors connexion. Il ne contacte
   AUCUN serveur tiers : il ne gère que les fichiers du dossier SiraQuiz.

   Stratégie « réseau d'abord » :
     - en ligne : la dernière version des fichiers est téléchargée à chaque
       ouverture, puis gardée en copie → les mises à jour arrivent seules ;
     - hors ligne : la dernière copie enregistrée est utilisée.
   Il n'est donc plus nécessaire de changer CACHE_VERSION à chaque mise à jour.
   (Le changer reste possible pour forcer un nettoyage complet des copies.)
   ========================================================================== */
const CACHE_VERSION = 'siraquiz-v4';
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
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(ASSETS.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(req.url, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true })
          .then((cached) => cached || caches.match('./index.html'))
      )
  );
});
