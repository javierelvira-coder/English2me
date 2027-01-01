// Funcionamiento sin conexión. Sube VERSION al cambiar un audio, un icono, una fuente o vendor/.
// La versión de pruebas (/dev/) tiene su propia caché y la real no toca sus ficheros.
const BASE=new URL('./',self.location).pathname,DEV=BASE.endsWith('/dev/'),PRE=DEV?'dev-e2-':'e2-';
const VERSION=PRE+'16';
// Los audios de las unidades no van aquí: app.js guarda los del path activo (warm), igual que su contenido. u1 es el de la portada.
const FILES=[
 "./",
 "index.html",
 "manifest.webmanifest",
 "manifest.dev.webmanifest",
 "css/styles.css",
 "css/designs.css",
 "fonts/schibsted-grotesk.woff2",
 "fonts/source-serif-4.woff2",
 "js/app.js",
 "js/clave.js",
 "js/cloud.js",
 "js/config.js",
 "js/greetings.js",
 "js/i18n.js",
 "js/indice.js",
 "js/issues.js",
 "js/paths.js",
 "js/privacy.js",
 "js/store.js",
 "js/update.js",
 "js/version.js",
 "units/u1.json",
 "units/en/u1.json",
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
 "icons/untidy-192.png",
 "icons/untidy-app-192.png",
 "icons/untidy-app-512.png",
 "icons/untidy.svg"
];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
// Al cambiar de versión se conserva el contenido ya descargado, para que el path siga funcionando sin conexión.
const carry=async()=>{const n=await caches.open(VERSION);for(const k of await caches.keys())if(k.startsWith(PRE)&&k!=VERSION){const o=await caches.open(k);for(const q of await o.keys())if(/\/units\//.test(q.url)&&!await n.match(q))await n.put(q,await o.match(q))}};
self.addEventListener('activate',e=>e.waitUntil(carry().catch(()=>{}).then(()=>caches.keys()).then(k=>Promise.all(k.filter(x=>x.startsWith(PRE)&&x!=VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname==BASE+'js/version.js'&&u.search||!DEV&&u.pathname.startsWith(BASE+'dev/'))return;
 const fixed=/\.(mp3|png|webp|woff2)$|\/vendor\//.test(u.pathname);
 const net=()=>fetch(e.request,fixed?{}:{cache:'no-cache'}).then(r=>{if(r.status==200){const c=r.clone();e.waitUntil(caches.open(VERSION).then(x=>x.put(e.request,c)))}return r});
 const saved=()=>caches.match(e.request,{ignoreSearch:true});
 // GitHub puede dar un error unos segundos mientras publica: se usa la copia guardada. clave.json no, porque su 404 significa «cerrada».
 e.respondWith(fixed?caches.match(e.request).then(r=>r||net()):net().then(async r=>r.status>=400&&!u.pathname.endsWith('/clave.json')&&await saved()||r,()=>saved().then(r=>r||Response.error())))});
