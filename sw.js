// FILAVIEW Origin – Offline-Cache
const V='fvo-1';const FILES=['./','index.html','filaview.html','seed.json','zxing.min.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','fonts/inter.woff2','fonts/space-grotesk.woff2','fonts/exo2.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 // erst Netz (für Updates), sonst Cache
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
