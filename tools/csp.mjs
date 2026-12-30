// Lista de lo que el navegador puede cargar (Content-Security-Policy). Escribe en index.html la huella de cada <script> que lleva dentro.
// Ejecuta `node tools/csp.mjs` al cambiar un script de index.html: sin eso, el navegador lo bloquea. Con --check solo comprueba.
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const F=new URL('../index.html',import.meta.url),old=readFileSync(F,'utf8'),body=old.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>\n/,'');
const hashes=[...body.matchAll(/<script(?: type="module")?>([\s\S]*?)<\/script>/g)].map(m=>`'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
const csp=["default-src 'self'",`script-src 'self' ${hashes.join(' ')}`,"style-src 'self' 'unsafe-inline'","img-src 'self' data:","media-src 'self' blob:",
 "connect-src 'self' https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://firestore.googleapis.com",
 'frame-src https://player.vimeo.com https://www.youtube-nocookie.com',"object-src 'none'","base-uri 'none'","form-action 'self'"].join('; ');
const now=body.replace('<meta charset="utf-8">\n',`<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="${csp}">\n`);
if(process.argv.includes('--check')){if(now!=old){console.error('index.html ha cambiado: ejecuta node tools/csp.mjs');process.exit(1)}console.log('Correcto')}else{writeFileSync(F,now);console.log(`${hashes.length} scripts`)}
