// TOP IN TOWN FONEFIXER — Service Worker (v10.26.14-r2)
const CACHE_VERSION = "fonefixer-v10.26.14-r2";
const CACHE_NAME = `fonefixer-${CACHE_VERSION}`;

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./PartnerLogin.html",
  "./manifest.json",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png",
  "./favicon.png",
  "./favicon.ico",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-192.png",
  "./icons/icon-maskable-512.png"
];

const BYPASS_HOSTS = [
  "firebasedatabase.app",
  "firebaseio.com",
  "googleapis.com",
  "gstatic.com"
];

function shouldBypass(url) {
  if (url.origin !== self.location.origin) return true;
  return BYPASS_HOSTS.some((host) => url.hostname.includes(host));
}

function isHtmlRequest(req, url) {
  return (
    req.mode === "navigate" ||
    (req.headers.get("accept") || "").includes("text/html") ||
    url.pathname.endsWith(".html")
  );
}

// 1. Install: safely precache assets (one missing optional file won't abort install)
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        PRECACHE_URLS.map((url) =>
          cache.add(new Request(url, { cache: "reload" }))
        )
      )
    )
  );
  self.skipWaiting();
});

// 2. Activate: purge all older caches and take control immediately
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

// 3. Manual update trigger from PWA update banner
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

// 4. Fetch strategy
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // Bypass Service Worker for Firebase RTDB & external APIs (always live network)
  if (shouldBypass(url)) return;

  // Network-first for HTML pages so new releases load immediately
  if (isHtmlRequest(req, url)) {
    event.respondWith(
      fetch(new Request(req.url, { cache: "no-store" }))
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            const cacheKey = url.pathname === "/" ? "./index.html" : req.url;
            caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, clone));
          }
          return res;
        })
        .catch(() =>
          caches.match(req.url).then((hit) => hit || caches.match("./index.html"))
        )
    );
    return;
  }

  // Stale-while-revalidate for same-origin static assets & icons
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
