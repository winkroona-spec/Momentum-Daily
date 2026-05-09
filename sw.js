const CACHE_NAME = 'momentum-v1.2';
const ASSETS = [
  'momentum_daily_v1.2.html',
  'manifest.json',
  'https://api.fontshare.com/v2/css?f=satoshi@400,500,700,900&display=swap'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
