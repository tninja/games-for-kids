const prefix = "ddia:" + self.registration.scope + ":";
const name = prefix + "bac65b23a3b76305";
const files = ["index.html","style.css","app.js","worker.js"];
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
