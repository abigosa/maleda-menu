// Maleda service worker: makes the menu open instantly and work offline.
const VERSION = "maleda-v1";
const CORE = ["/", "/index.html", "/style.css", "/app.js", "/menu.js", "/site.webmanifest", "/favicon.svg",
  "/icon-192.png", "/icon-512.png", "/img/platter.webp", "/img/logo-dark.svg", "/img/symbol-dark.svg"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET") return;
  if (url.origin !== location.origin) {
    // fonts: cache after first use
    if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) e.respondWith(cacheFirst(req));
    return;
  }
  if (url.pathname.startsWith("/api/")) return; // always live
  if (req.mode === "navigate" || /\.(html|js|css|webmanifest)$/.test(url.pathname) || url.pathname === "/") {
    e.respondWith(networkFirst(req)); // fresh prices when online, cached menu when offline
  } else {
    e.respondWith(cacheFirst(req)); // images & icons
  }
});
async function networkFirst(req) {
  const c = await caches.open(VERSION);
  try {
    const res = await fetch(req);
    if (res.ok) c.put(req.mode === "navigate" ? "/" : req, res.clone());
    return res;
  } catch (err) {
    return (await c.match(req.mode === "navigate" ? "/" : req, { ignoreSearch: true })) || (await c.match("/")) || Response.error();
  }
}
async function cacheFirst(req) {
  const c = await caches.open(VERSION);
  const hit = await c.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === "opaque") c.put(req, res.clone());
  return res;
}
