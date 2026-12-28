const CACHE='setu-ritesh-card-v4';
const FILES=['ritesh.html','manifest.webmanifest','Ritesh_Kapoor.vcf','assets/ritesh.png','assets/setu-groups.png','assets/tech-mark.webp','assets/flow-mark.webp','assets/trade-mark.webp','assets/track-blue.webp','assets/workspace-hd.png','assets/finaveli-hd.webp','assets/card-qr.png','assets/app-192.png','assets/app-512.png','assets/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new URL(f,self.registration.scope).href))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('setu-ritesh-card-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 const url=new URL(e.request.url);
 if(!FILES.some(f=>new URL(f,self.registration.scope).pathname===url.pathname))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));
});
