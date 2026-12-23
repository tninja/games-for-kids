const prefix = "sdf-conservatory:" + self.registration.scope + ":";
const cacheName = prefix + "b142dc932ed37697";
const assets = ["index.html","style.css","app.js","worker.js","icon.svg","manifest.webmanifest","labels.json","book.json","figures.json","lessons.json","exercises.json","warmup.json","credits.txt"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) => cache.addAll(assets))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k.startsWith(prefix) && k !== cacheName).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  const file = url.href.split("?")[0].slice(self.registration.scope.length) || "index.html";
  if (!url.href.startsWith(self.registration.scope) || !assets.includes(file)) return;
  event.respondWith(
    caches
      .open(cacheName)
      .then((cache) => cache.match(file))
      .then((res) => res || fetch(event.request)),
  );
});
