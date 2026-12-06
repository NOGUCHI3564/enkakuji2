// Service Worker: 完全オフライン PWA キャッシュ
const CACHE_NAME = "jp-teacher-coach-pwa-v1";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./questions.js",
  "./coach.js",
  "./manifest.json",
  "./icon.svg",
  "../ai-boyfriend/model_ja.js",
  "../ai-boyfriend/assets/char_butler.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        // 同一オリジンまたは ONNX モデル等の静的資産をキャッシュ
        if (res && res.status === 200 && (req.url.startsWith(self.location.origin) || req.url.includes(".onnx"))) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      }).catch(() => cached);
    })
  );
});
