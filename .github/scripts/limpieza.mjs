// Borra de Firebase Authentication las cuentas internas que ya no usa nadie: las de usuarios eliminados desde Admin
// y las antiguas que quedan al restablecer un PIN. La app no puede hacerlo: una web no puede borrar la cuenta de otro.
// El registro de GitHub Actions es público: aquí solo se escriben cantidades, nunca nicknames ni identificadores.
import {createSign} from 'node:crypto';
const {CLAVE,PROYECTO,AUTH_URL='https://identitytoolkit.googleapis.com',DB_URL='https://firestore.googleapis.com',ESPERA_MIN='60'}=process.env;
const stop=m=>{console.log(`::error::${m}`);process.exit(1)};
if(!CLAVE){console.log('::warning::Falta el secreto con la clave de Firebase: no se ha limpiado nada. Pasos en docs/SETUP.md.');process.exit(0)}
let key;try{key=JSON.parse(CLAVE)}catch{stop('El secreto no contiene una clave válida: copia el fichero JSON entero.')}
if(key.project_id!=PROYECTO)stop('La clave es de otro proyecto de Firebase.');
const b64=x=>Buffer.from(JSON.stringify(x)).toString('base64url');
async function login(){if(key.prueba)return'owner';const t=Math.floor(Date.now()/1000),j=b64({alg:'RS256',typ:'JWT'})+'.'+b64({iss:key.client_email,scope:'https://www.googleapis.com/auth/cloud-platform',aud:'https://oauth2.googleapis.com/token',iat:t,exp:t+600});
 const r=await fetch('https://oauth2.googleapis.com/token',{method:'POST',body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion:j+'.'+createSign('RSA-SHA256').update(j).sign(key.private_key,'base64url')})});
 if(!r.ok)stop(`Google no acepta la clave (${r.status}). Puede estar borrada o desactivada.`);return(await r.json()).access_token}
const token=await login();
async function api(what,url,body){const r=await fetch(url,{method:body?'POST':'GET',headers:{authorization:`Bearer ${token}`,...(body?{'content-type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});if(!r.ok)stop(`No se ha podido ${what} (${r.status}). Revisa los permisos de la clave.`);return r.json()}
// Primero las cuentas y después los nicknames: así nadie que se registre entre medias parece sobrar.
const accounts=[];for(let p='';;){const d=await api('leer las cuentas',`${AUTH_URL}/v1/projects/${PROYECTO}/accounts:batchGet?maxResults=500${p&&'&nextPageToken='+encodeURIComponent(p)}`);accounts.push(...d.users||[]);if(!(d.users?.length&&(p=d.nextPageToken)))break}
const nicks=new Map();for(let p='';;){const d=await api('leer los usuarios',`${DB_URL}/v1/projects/${PROYECTO}/databases/(default)/documents/nicks?pageSize=300${p&&'&pageToken='+encodeURIComponent(p)}`);for(const x of d.documents||[])nicks.set(x.name.split('/').pop(),+x.fields.v.integerValue);if(!(p=d.nextPageToken))break}
// Siempre queda al menos el administrador. Si no aparece nadie, algo va mal y no se toca nada.
if(accounts.length&&!nicks.size)stop('No aparece ningún usuario en la base de datos: por seguridad no se borra nada.');
// Solo se tocan las cuentas creadas por la app (nickname.versión) y con más de una hora, por si hay un registro a medias.
const spare=accounts.filter(a=>{const m=/^([a-z0-9]{3,16})\.(\d+)@english2me\.example\.com$/.exec(a.email||'');return m&&Date.now()-a.createdAt>=ESPERA_MIN*6e4&&!(nicks.has(m[1])&&+m[2]===nicks.get(m[1]))});
for(const a of spare)await api('borrar una cuenta',`${AUTH_URL}/v1/projects/${PROYECTO}/accounts:delete`,{localId:a.localId});
console.log(`Cuentas revisadas: ${accounts.length}. Usuarios: ${nicks.size}. Cuentas borradas: ${spare.length}.`);
