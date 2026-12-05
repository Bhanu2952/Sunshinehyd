const CACHE_NAME = 'sunora-suites-v7';
const CORE_ASSETS = [
  './',
  './about',
  './rooms',
  './amenities',
  './gallery',
  './contact',
  './faq',
  './privacy',
  './terms',
  './404',
  './manifest.json',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/css/style.css',
  './assets/js/script.js',
  './assets/js/gallery.js',
  './assets/fonts/fontawesome/css/all.min.css',
  './assets/fonts/fontawesome/webfonts/fa-solid-900.woff2',
  './assets/fonts/fontawesome/webfonts/fa-brands-400.woff2',
  './assets/images/hero-main.jpg',
  './assets/images/hero-main-sm.jpg',
  './assets/images/about-interior.jpg',
  './assets/images/about-interior-sm.jpg',
  './assets/images/about-interior-2.jpg',
  './assets/images/about-interior-2-sm.jpg',
  './assets/images/bedroom.jpg',
  './assets/images/bedroom-sm.jpg',
  './assets/images/bedroom-2.jpg',
  './assets/images/bedroom-2-sm.jpg',
  './assets/images/living-room.jpg',
  './assets/images/living-room-sm.jpg',
  './assets/images/kitchen-dining.jpg',
  './assets/images/kitchen-dining-sm.jpg',
  './assets/images/kitchen-2.jpg',
  './assets/images/kitchen-2-sm.jpg',
  './assets/images/bathroom.jpg',
  './assets/images/bathroom-sm.jpg',
  './assets/images/bathroom-2.jpg',
  './assets/images/bathroom-2-sm.jpg',
  './assets/images/balcony.jpg',
  './assets/images/balcony-sm.jpg',
  './assets/images/exterior.jpg',
  './assets/images/exterior-sm.jpg',
  './assets/images/exterior-2.jpg',
  './assets/images/exterior-2-sm.jpg',
  './assets/images/fridge.jpg',
  './assets/images/fridge-sm.jpg',
  './assets/images/laundry.jpg',
  './assets/images/laundry-sm.jpg',
  './assets/images/hallway.jpg',
  './assets/images/hallway-sm.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).catch(() => {
        if (event.request.mode === 'navigate') return caches.match('./404');
        return undefined;
      });
    })
  );
});

