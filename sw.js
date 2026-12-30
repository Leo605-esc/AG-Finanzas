const C='agfin-v3';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','supabase.js','manifest.json','icon-192.png','icon-512.png'].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('agfin-')&&n!=C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// Primero la copia guardada; la versión nueva se baja por detrás.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
const red=fetch(r,{cache:'no-cache'}).then(async res=>{if(res.ok)await(await caches.open(C)).put(r,res.clone());return res});
e.waitUntil(red.catch(()=>{}));
e.respondWith(caches.open(C).then(c=>c.match(r,{ignoreSearch:true})).then(m=>m||red))});
