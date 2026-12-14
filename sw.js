// Service worker: сайт працює без інтернету.
// Код/сторінки — спершу мережа (щоб правки з'являлися одразу), фото — спершу кеш.
const CACHE = 'secrets-v1';
const PHOTOS = [1,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20].map(n => `img/Hero/${n}.jpg`);
const CORE = ['./', 'index.html', 'css/style.css', 'js/script.js', 'js/finale.js', 'js/notify.js',
   'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', ...PHOTOS];

self.addEventListener('install', e => {
   e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
   e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
   const req = e.request, url = new URL(req.url);
   if (req.method !== 'GET' || url.origin !== location.origin) return;
   const save = res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; };
   if (/\.(jpe?g|png|webp)$/i.test(url.pathname)) {
      e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(save)));
   } else {
      e.respondWith(fetch(req).then(save).catch(() => caches.match(req).then(hit => hit || caches.match('index.html'))));
   }
});
