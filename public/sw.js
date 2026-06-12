const CACHE_NAME = 'superanaliz-v9';
const ASSETS = [
    './',
    './analisa.html',
    './style.css',
    './manifest.json'
];

self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS).catch(err => console.log("Cache hatası (önemsiz):", err));
        }).then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.map((key) => {
                    if (key !== CACHE_NAME) {
                        console.log("Old cache deleted:", key);
                        return caches.delete(key);
                    }
                })
            );
        }).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (e) => {
    // Canlı veri isteklerini (API) cache'den değil ağdan çekmeye zorla
    if (e.request.url.includes('api.espn.com') || e.request.url.includes('api.allorigins.win') || e.request.url.includes('/api/')) {
        e.respondWith(fetch(e.request));
        return;
    }

    e.respondWith(
        caches.match(e.request).then((response) => {
            return response || fetch(e.request);
        })
    );
});
