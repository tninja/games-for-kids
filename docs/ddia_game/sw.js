const prefix = "ddia:" + self.registration.scope + ":";
const name = prefix + "61a2c8f87ff871d0";
const shellFiles = ["index.html","style.css","app.js","worker.js"];
const files = ["index.html","style.css","app.js","worker.js","audio/sea.mp3","audio/harbor.mp3","audio/isles.mp3","audio/storm.mp3","audio/endless.mp3","audio/orient.mp3"];
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(name)
      .then((cache) => cache.addAll(shellFiles))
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
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  const file = url.href.split("?")[0].slice(self.registration.scope.length) || "index.html";
  if (!url.href.startsWith(self.registration.scope) || !files.includes(file)) return;
  // Network-First with Cache Fallback so online users immediately receive updates,
  // while offline reloads continue working seamlessly from cache.
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(name).then((cache) => cache.put(file, copy)).catch(() => {});
        }
        return response;
      })
      .catch(() => caches.open(name).then((cache) => cache.match(file))),
  );
});
