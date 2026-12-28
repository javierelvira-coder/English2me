// Sube VERSION al cambiar cualquier audio, fuente o icono.
const VERSION='e2-1';
const FILES=[
 "./",
 "index.html",
 "manifest.webmanifest",
 "audio/u1-listening.mp3",
 "audio/u1-vocab.mp3",
 "audio/u2-listening.mp3",
 "audio/u2-vocab.mp3",
 "audio/u3-listening.mp3",
 "audio/u3-vocab.mp3",
 "audio/u4-listening.mp3",
 "audio/u4-vocab.mp3",
 "fonts/cabin-latin-400-normal.woff2",
 "fonts/cabin-latin-600-normal.woff2",
 "fonts/cabin-latin-700-normal.woff2",
 "fonts/hammersmith-one-latin-400-normal.woff2",
 "units/u1.json",
 "units/u2.json",
 "units/u3.json",
 "units/u4.json",
 "icons/icon-192.png",
 "icons/icon-512.png"
];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('e2-')&&x!=VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 const fixed=/\.(mp3|woff2|png)$/.test(u.pathname);
 const net=()=>fetch(e.request).then(r=>{if(r.status==200){const c=r.clone();e.waitUntil(caches.open(VERSION).then(x=>x.put(e.request,c)))}return r});
 e.respondWith(fixed?caches.match(e.request).then(r=>r||net()):net().catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
