// Service worker of the web version: keeps a copy of the app, so that it opens without an
// internet connection and cards can be studied offline. Only registered by the web version
// (see app.js).
//
// .github/workflows/pages.yml replaces "__BUILD__" with the commit, so that every published
// version is downloaded as a whole and files of different versions are never mixed.
const CACHE = 'suguanki-__BUILD__';
const FILES = [
  './', 'style.css', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'fonts/corporate-logo-500.woff2', 'fonts/corporate-logo-700.woff2',
  'purify.min.js', 'gemini.js', 'card.js', 'registered.js', 'ts-fsrs.js', 'wordbook.js', 'study.js', 'scan.js', 'setup.js', 'landing.js', 'app.js'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE)
    .then(cache => cache.addAll(FILES.map(file => new Request(file, { cache: 'reload' }))))
    .then(() => self.skipWaiting())); // used from the next time the app is opened
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(names => Promise.all(names.filter(name => name.startsWith('suguanki-') && name !== CACHE).map(name => caches.delete(name))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith(caches.open(CACHE)
    .then(cache => cache.match(request, { ignoreSearch: request.mode === 'navigate' }))
    .then(cached => cached || fetch(request)));
});
