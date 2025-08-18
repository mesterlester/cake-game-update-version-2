const CACHE_NAME = 'cake-game-cache-v1'; // Updated cache version
const URLS_TO_CACHE = [
  './',
  './html.html',
  './cake-icon-192.png', // Cache the icons
  './cake-icon-512.png'
];

// Install: Cache the app shell
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Service Worker: Caching app shell');
        return cache.addAll(URLS_TO_CACHE);
      })
  );
});

// Activate: Clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('Service Worker: Clearing old cache', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Fetch: Network falling back to cache
self.addEventListener('fetch', event => {
  event.respondWith(
    // Try the network first
    fetch(event.request).catch(() => {
      // If the network fails, serve from cache
      return caches.match(event.request);
    })
  );
});