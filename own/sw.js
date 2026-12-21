/* Forge 自研库缓存：chunk/full 按内容哈希 URL 缓存优先（入库只换新 chunk，旧图不重下）；
   index/manifest/meta 网络优先保证新入库可见，断网回退缓存。 */
const C = "own-cache-v1";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const cacheFirst = /\/own\/\/?(data\/chunk-|full\/)/.test(u.pathname) || /\.(svg|png|ico)$/.test(u.pathname);
  if (cacheFirst) {
    e.respondWith(caches.open(C).then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const r = await fetch(e.request);
      if (r.ok) c.put(e.request, r.clone());
      return r;
    }));
  } else {
    e.respondWith(fetch(e.request).then(r => {
      if (r.ok) { const cl = r.clone(); caches.open(C).then(c => c.put(e.request, cl)); }
      return r;
    }).catch(() => caches.match(e.request)));
  }
});
