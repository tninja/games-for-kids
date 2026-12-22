const prefix = `agent_command:${self.registration.scope}:`;
const cacheName = `${prefix}a3397a418c3bcc87`;
const assetFiles = JSON.parse("[\"index.html\",\"style.css\",\"catalog.json\",\"app.js\"]");

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) => cache.addAll(assetFiles))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(prefix) && key !== cacheName)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  let url;
  try {
    url = new URL(event.request.url);
  } catch {
    return;
  }
  const rel = url.href.split("?")[0].slice(self.registration.scope.length) || "index.html";
  if (!url.href.startsWith(self.registration.scope) || !assetFiles.includes(rel)) {
    return;
  }
  event.respondWith(
    caches
      .open(cacheName)
      .then((cache) => cache.match(rel))
      .then((cached) => cached || fetch(event.request)),
  );
});
