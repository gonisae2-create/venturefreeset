const CACHE = "vf-cache-v1";
const ASSETS = [
  "/",
  "/index.html",
  "/articles.html",
  "/post.html",
  "/assets/style.css",
  "/assets/app.js",
  "/assets/posts.js"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(response => response || fetch(e.request))
  );
});