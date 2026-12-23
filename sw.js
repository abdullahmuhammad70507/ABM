/* ABM service worker v11: never serve stale code (same approach as OWNWRLD).
   Everything is network-first with no-store; cache is offline-only fallback.
   New versions activate immediately and old caches are deleted, so the
   installed app updates itself without uninstalling. */
const CACHE='abm-v11';
const ASSETS=['./','index.html','manifest.json','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','privacy.html','vendor/pdf.min.js','vendor/pdf.worker.min.js','vendor/pdf-lib.min.js'];
function precache(){
  return caches.open(CACHE).then(c=>Promise.all(ASSETS.map(a=>
    fetch(new Request(a,{cache:'no-store'})).then(r=>{ if(r.ok) return c.put(a,r); }).catch(()=>{})
  )));
}
self.addEventListener('install',e=>{e.waitUntil(precache().then(()=>self.skipWaiting()).catch(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>precache()).catch(()=>{}).then(()=>self.clients.claim())
);});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request.url,{cache:'no-store',credentials:'same-origin'}).then(r=>{
    if(r.ok){ const copy=r.clone(); caches.open(CACHE).then(c=>c.put(e.request,copy)); }
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})
    .then(r=>r||caches.match('index.html'))));
});
