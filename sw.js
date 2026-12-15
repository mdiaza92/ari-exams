const CACHE_NAME = 'ari-exams-cache-v2';

const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './Dic26/religion_inicial.html',
  './Dic26/personal_social_inicial.html',
  './Dic26/matematica_inicial.html',
  './Dic26/ciencia_tecnologia_inicial.html',
  './Dic26/comunicacion_inicial.html',
  './Dic26/educacion_fisica_inicial.html',
  './Dic26/ingles_inicial.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
