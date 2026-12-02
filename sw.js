const CACHE_NAME = "absensi-darul-ulum-shell-v1";
self.addEventListener("install", event => {
  self.skipWaiting();
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  // Jangan cache halaman aplikasi atau data; ambil selalu dari server.
  if (req.mode === "navigate" || url.pathname.includes("/rest/") || url.pathname.includes("/auth/")) return;
});
