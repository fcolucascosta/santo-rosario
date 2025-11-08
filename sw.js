// ATUALIZE O NOME DO CACHE!
const CACHE_NAME = 'rosario-cache-v2';

// ATUALIZE A LISTA DE ARQUIVOS
const urlsToCache = [
  '/',
  'index.html',
  'outros-tercos.html', // Novo arquivo
  'style.css', // Novo arquivo
  'manifest.json',
  'icon-192x192.png',
  'icon-512x512.png',
];

// 1. Evento de Instalação (Install)
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Cache v2 aberto');
      return cache.addAll(urlsToCache);
    })
  );
});

// 2. Evento de Ativação (Activate) - LIMPA O CACHE ANTIGO
self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME]; // Só o cache 'v2' deve existir
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          // Se o cache NÃO ESTÁ na whitelist (ou seja, é o 'v1')
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log('Limpando cache antigo:', cacheName);
            return caches.delete(cacheName); // Deleta ele
          }
        })
      );
    })
  );
});

// 3. Evento de Busca (Fetch) - Cache-first
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      // Se o arquivo estiver no cache, retorna ele. Senão, busca na rede.
      return response || fetch(event.request);
    })
  );
});
