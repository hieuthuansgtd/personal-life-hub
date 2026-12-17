const CACHE_NAME = 'plh-marty-v2';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/favicon-32x32.png',
  './assets/apple-touch-icon.png',
  './assets/logo-navbar.png',
  './assets/icon-192x192.png',
  './assets/icon-512x512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  // Không cache các request gọi API Google Apps Script để luôn lấy dữ liệu mới nhất
  if (event.request.url.includes('script.google.com')) {
    return;
  }
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
