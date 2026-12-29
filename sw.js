// Funcionamiento sin conexión. Sube VERSION al cambiar un audio, un icono, una fuente o vendor/.
const VERSION='e2-5';
const FILES=[
 "./",
 "index.html",
 "manifest.webmanifest",
 "css/styles.css",
 "css/designs.css",
 "fonts/schibsted-grotesk.woff2",
 "fonts/source-serif-4.woff2",
 "audio/u1-listening.mp3",
 "audio/u1-vocab.mp3",
 "audio/u2-listening.mp3",
 "audio/u2-vocab.mp3",
 "audio/u3-listening.mp3",
 "audio/u3-vocab.mp3",
 "audio/u4-listening.mp3",
 "audio/u4-vocab.mp3",
 "js/app.js",
 "js/cloud.js",
 "js/config.js",
 "js/i18n.js",
 "js/store.js",
 "units/u1.json",
 "units/u2.json",
 "units/u3.json",
 "units/u4.json",
 "units/en/u1.json",
 "units/en/u2.json",
 "units/en/u3.json",
 "units/en/u4.json",
 "vendor/firebase.js",
 "img/arrozal.webp",
 "img/escocia-w.webp",
 "img/escocia.webp",
 "img/mini-escocia.webp",
 "img/mini-paisajes.webp",
 "img/mini-vietnam.webp",
 "img/paisaje-u1.webp",
 "img/paisaje-u2.webp",
 "img/paisaje-u3.webp",
 "img/paisaje-u4.webp",
 "img/tela-1.webp",
 "img/tela-2.webp",
 "img/tela-3.webp",
 "img/tela-4.webp",
 "img/vietnam-w.webp",
 "img/vietnam.webp",
 "icons/icon-192.png",
 "icons/icon-512.png"
];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('e2-')&&x!=VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 const fixed=/\.(mp3|png|webp|woff2)$|\/vendor\//.test(u.pathname);
 const net=()=>fetch(e.request,fixed?{}:{cache:'no-cache'}).then(r=>{if(r.status==200){const c=r.clone();e.waitUntil(caches.open(VERSION).then(x=>x.put(e.request,c)))}return r});
 e.respondWith(fixed?caches.match(e.request).then(r=>r||net()):net().catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
