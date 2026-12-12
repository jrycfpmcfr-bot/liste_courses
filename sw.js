// Garde l'appli et le module de lecture des photos sur l'appareil : tout marche hors connexion.
const CACHE = "courses-v3";
const CORE = ["./", "index.html", "manifest.webmanifest", "icon.svg"];
const VENDOR = [
  "vendor/tesseract/tesseract.min.js",
  "vendor/tesseract/worker.min.js",
  "vendor/tesseract/tesseract-core-lstm.wasm.js",
  "vendor/tesseract/fra.traineddata.gz",
  "vendor/zxing/zxing.min.js"
];

self.addEventListener("install", e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll([...CORE, ...VENDOR])).then(() => self.skipWaiting())));

self.addEventListener("activate", e => e.waitUntil(
  caches.keys()
    .then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim())));

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;

  // Fichiers du module de lecture : ils ne changent pas, on prend le cache d'abord.
  if (new URL(req.url).pathname.includes("/vendor/")) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return r;
    })));
    return;
  }

  // La page : le réseau d'abord (pour avoir la dernière version), le cache sans connexion.
  e.respondWith(fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return r;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match("index.html"))));
});
