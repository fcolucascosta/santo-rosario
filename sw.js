const CACHE_NAME = 'rosario-cache-v1';
const urlsToCache = [
  '/',
  'rosario.html',
  'manifest.json',
  'icon-192x192.png',
  'icon-512x512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Cache aberto');
      return cache.addAll(urlsToCache);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      // Se o arquivo estiver no cache, retorna ele. Senão, busca na rede.
      return response || fetch(event.request);
    })
  );
});
