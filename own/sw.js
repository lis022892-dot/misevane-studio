/* Forge 自研库缓存：chunk/full 内容哈希 cache-first；index/manifest/meta stale-while-revalidate 秒开后台更新 */
const C="own-cache-v5";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add("./")).catch(()=>{}))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=="GET"||u.origin!==location.origin)return;
 const cacheFirst=/\/own\/\/?(data\/(lite-|chunk-)|full\/)/.test(u.pathname)||/\.(svg|png|ico)$/.test(u.pathname);
 const isNav=e.request.mode==="navigate"||/\/(own\/?)?$/.test(u.pathname)||u.pathname.endsWith("index.html");
 e.respondWith(caches.open(C).then(async c=>{
  const hit=await c.match(e.request);
  if(cacheFirst&&hit)return hit;
  if(isNav){try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}catch(_){if(hit)return hit;throw _}}
  const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>hit);
  return hit||net;
 }));
});
