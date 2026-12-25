const prefix = "sicp:" + self.registration.scope + ":";
const name = prefix + "d8ddc744bfdb97d7";
const files = ["index.html","style.css","app.js","worker.js","academy.svg","professor.svg","icon.svg","icon-192.png","icon-512.png","manifest.webmanifest","book.json","lessons.json","tutorial.json","kids.json","exercises.json","labels.json","kit.json","solutions.json","zh.json","credits.txt","GPL-3.txt"];
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(name)
      .then((cache) => cache.addAll(files))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key.startsWith(prefix) && key !== name).map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  const file = url.href.split("?")[0].slice(self.registration.scope.length) || "index.html";
  if (!url.href.startsWith(self.registration.scope) || !files.includes(file)) return;
  event.respondWith(
    caches
      .open(name)
      .then((cache) => cache.match(file))
      .then((response) => response || fetch(event.request)),
  );
});
