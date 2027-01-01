// Usuarios, ranking y retos con Firebase (Auth + Firestore). Las reglas están en firestore.rules.
import cfg from './config.js';
import {L} from './i18n.js';
export const on=!!cfg;
// Plazas: 15 si el administrador no ha fijado otro número en config/limits. TOP es el máximo que admiten las reglas.
export const DEFAULT=15,TOP=40;
export let MAX=DEFAULT,DAILY=5;
async function limits(){try{const d=(await F.getDoc(ref('config','limits'))).data()||{};MAX=d.max||DEFAULT;DAILY=d.rep||5}catch{}}
let F,auth,db;
const HOST='@english2me.example.com'; // dominio reservado: no existe ni recibe correo
const mail=(s,v)=>`${s}.${v}${HOST}`,pass=(s,p)=>`e2-${s}-${p}`;
const ref=(...p)=>F.doc(db,...p);
export const slugOf=n=>n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
const fail=m=>Object.assign(new Error(m),{user:1});
const code=e=>e?.code||'';
export const denied=e=>/permission-denied/.test(code(e));
const say=e=>{if(e.user)return e;const c=code(e);return fail(/network|unavailable|deadline/.test(c)?L('No hay conexión. Inténtalo de nuevo.','You are offline. Try again.'):/too-many/.test(c)?L('Demasiados intentos. Espera unos minutos.','Too many attempts. Wait a few minutes.'):/invalid-credential|wrong-password|user-not-found/.test(c)?L('El PIN no es correcto.','The PIN is not correct.'):L('No se ha podido completar. Inténtalo de nuevo.','It could not be completed. Try again.'))};
export async function start(){if(!on)return null;F=await import('../vendor/firebase.js');const app=F.initializeApp(cfg);auth=F.initializeAuth(app,{persistence:[F.indexedDBLocalPersistence,F.browserLocalPersistence]});db=F.getFirestore(app);
 if(cfg.emulator){F.connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});F.connectFirestoreEmulator(db,'127.0.0.1',8080)}
 await Promise.all([auth.authStateReady(),limits()]);return me()}
export const me=()=>auth?.currentUser?.email?.split('.')[0]||null;
// Las reglas dejan ver una plaza libre y niegan la lectura de una ocupada.
const taken=async n=>{try{return(await F.getDoc(ref('slots',n))).exists()}catch(e){if(denied(e))return true;throw e}};
async function join(slug,nick,invite,sum){const all=Array.from({length:TOP},(_,i)=>String(i+1)),busy=await Promise.all(all.map(taken)),used=new Set(all.filter((_,i)=>busy[i]));let n=1;await limits();while(used.has(String(n)))n++;if(n>MAX||used.size>=MAX)throw fail(L(`No quedan plazas (máximo de usuarios: ${MAX}). Pide al administrador que libere una.`,`There are no places left (maximum number of users: ${MAX}). Ask the administrator to free one.`));
 const b=F.writeBatch(db);b.set(ref('joins',slug),{code:invite});b.set(ref('slots',String(n)),{s:slug});b.set(ref('nicks',slug),{v:1,open:false,slot:n});b.set(ref('users',slug),{nick,...sum});await b.commit()}
// Los mismos caracteres que admite okNick() en firestore.rules.
// PIN: los nuevos, de 6 cifras o más (8 el administrador). Los de 4 de antes siguen valiendo para entrar.
export const PIN=6,PINADMIN=8;
const isPin=(p,n)=>/^\d{4,12}$/.test(p)&&p.length>=n,few=n=>fail(L(`El PIN debe tener entre ${n} y 12 cifras.`,`The PIN must have ${n} to 12 digits.`));
const NICK=/^[a-z0-9áàâäãåéèêëíìîïóòôöõúùûüñç ._-]+$/i;
export async function register(nick,pin,invite,sum){nick=nick.normalize('NFC').trim().replace(/\s+/g,' ');const slug=slugOf(nick);
 if(nick.length<3||nick.length>16||slug.length<3)throw fail(L('El nickname debe tener entre 3 y 16 caracteres, con al menos 3 letras o números.','The nickname must have 3 to 16 characters, with at least 3 letters or numbers.'));
 if(!NICK.test(nick))throw fail(L('El nickname solo puede llevar letras, números, espacios, puntos y guiones.','The nickname can only have letters, numbers, spaces, dots and hyphens.'));
 if(!isPin(pin,PIN))throw few(PIN);if(!invite.trim())throw fail(L('Falta el código de invitación.','The invitation code is missing.'));
 let made=null;try{
  if((await F.getDoc(ref('nicks',slug))).exists())throw fail(L('Ese nickname ya existe. Elige otro o entra con tu PIN.','That nickname already exists. Choose another or log in with your PIN.'));
  try{made=(await F.createUserWithEmailAndPassword(auth,mail(slug,1),pass(slug,pin))).user}
  catch(e){if(!/email-already/.test(code(e)))throw e;try{await F.signInWithEmailAndPassword(auth,mail(slug,1),pass(slug,pin))}catch(x){throw /invalid|wrong/.test(code(x))?fail(L('Ese nickname no está disponible. Elige otro.','That nickname is not available. Choose another.')):x}}
  try{await join(slug,nick,invite.trim(),sum)}catch(e){if(!denied(e))throw e;try{await join(slug,nick,invite.trim(),sum)}catch(x){throw denied(x)?fail(L('El código de invitación no es correcto.','The invitation code is not correct.')):x}}
  return slug}
 catch(e){try{made?await F.deleteUser(made):await F.signOut(auth)}catch{}throw say(e)}}
// Tras restablecer el PIN, el código de un solo uso que da el administrador forma parte de la cuenta interna nueva: sin él no se puede crear.
export async function login(nick,pin,once=''){const slug=slugOf(nick);if(slug.length<3)throw fail(L('Escribe tu nickname.','Enter your nickname.'));if(!isPin(pin,4))throw few(4);
 try{const n=await F.getDoc(ref('nicks',slug));if(!n.exists())throw fail(L('No existe ningún usuario con ese nickname.','There is no user with that nickname.'));const{v,open}=n.data();
  if(open){const c=once.replace(/\D/g,'');if(!c)throw Object.assign(fail(L('El administrador ha restablecido tu PIN. Elige uno nuevo y escribe el código que te ha dado.','The administrator has reset your PIN. Choose a new one and enter the code they gave you.')),{reset:1});
   const wrong=()=>Object.assign(fail(L('El código no es correcto. Pide otro al administrador si lo has perdido.','The code is not correct. Ask the administrator for another one if you have lost it.')),{reset:1});if(!/^[1-9]\d{11}$/.test(c))throw wrong();if(!isPin(pin,PIN))throw Object.assign(few(PIN),{reset:1});
   let made=null;try{made=(await F.createUserWithEmailAndPassword(auth,mail(slug,c),pass(slug,pin))).user}catch(e){if(!/email-already/.test(code(e)))throw e;await F.signInWithEmailAndPassword(auth,mail(slug,c),pass(slug,pin))}
   try{const b=F.writeBatch(db);b.update(ref('nicks',slug),{v:+c,open:false});b.delete(ref('resets',slug));await b.commit()}catch(e){if(!denied(e))throw e;try{made?await F.deleteUser(made):await F.signOut(auth)}catch{}throw wrong()}}
  else await F.signInWithEmailAndPassword(auth,mail(slug,v),pass(slug,pin));
  if((await block(slug)).a){await F.signOut(auth);throw fail(BLOCKED())}return slug}catch(e){throw say(e)}}
export const BLOCKED=()=>L('Tu acceso está bloqueado.','Your access is blocked.');
// Bloqueos propios: a, acceso; r, reportes. Si no se pueden leer, no hay bloqueo que mostrar: las reglas mandan igualmente.
export const block=async s=>{try{const d=await F.getDoc(ref('blocks',s));return d.exists()?d.data():{}}catch{return{}}};
// Aceptación del texto de privacidad: versión y fecha. undefined si no se puede leer; null si no consta.
export const agree=(s,v)=>{const b=F.writeBatch(db);b.set(ref('consents',s),{v,at:F.serverTimestamp()});return b.commit()};
export async function agreed(s){try{const d=await F.getDoc(ref('consents',s));return d.exists()?d.data().v:null}catch{return undefined}}
export const logout=()=>F.signOut(auth);
export async function load(s){const d=await F.getDoc(ref('progress',s));return d.exists()?JSON.parse(d.data().j):null}
export async function save(s,p,sum){const b=F.writeBatch(db);b.set(ref('progress',s),{j:JSON.stringify(p)});b.update(ref('users',s),sum);await b.commit()}
export async function users(){return(await F.getDocs(F.collection(db,'users'))).docs.map(d=>({s:d.id,...d.data()}))}
const ms=t=>t?.toMillis?.()||0,H=36e5;
export async function duels(){const q=F.query(F.collection(db,'duels'),F.where('at','>',F.Timestamp.fromMillis(Date.now()-14*24*H)),F.orderBy('at','desc'),F.limit(200));
 return(await F.getDocs(q)).docs.map(d=>{const x=d.data(),at=ms(x.at),s=ms(x.start);return{...x,id:d.id,at,start:s,end:s?s+x.h*H:0,st:x.st=='pend'&&Date.now()>at+24*H?'late':x.st}})}
// El identificador lleva usuario, día (UTC) y número de orden, como en los reportes: las reglas no admiten más de PERDAY retos al día.
const PERDAY=20;
export async function challenge(a,b,h){try{const day=a+'-'+new Date().toISOString().slice(0,10).replace(/-/g,'')+'-',used=new Set((await F.getDocs(F.query(F.collection(db,'duels'),F.where('a','==',a)))).docs.map(d=>d.id));let k=1;while(used.has(day+k))k++;
  if(k>PERDAY)throw fail(L(`Has llegado al límite de ${PERDAY} retos por día. Inténtalo mañana.`,`You have reached the limit of ${PERDAY} duels a day. Try again tomorrow.`));
  const w=F.writeBatch(db);w.set(ref('duels',day+k),{a,b,h,st:'pend',pa:0,pb:0,at:F.serverTimestamp()});await w.commit()}catch(e){throw say(e)}}
export const reply=(id,yes)=>F.updateDoc(ref('duels',id),yes?{st:'on',start:F.serverTimestamp()}:{st:'no'}).catch(e=>{throw say(e)});
export const points=(id,k,n)=>F.updateDoc(ref('duels',id),{[k]:n});
// Los retos de hace más de 30 días se borran: la app solo enseña los de los últimos 14.
export async function sweep(){try{const d=(await F.getDocs(F.query(F.collection(db,'duels'),F.where('at','<',F.Timestamp.fromMillis(Date.now()-30*24*H)),F.limit(100)))).docs;if(!d.length)return;const b=F.writeBatch(db);for(const x of d)b.delete(x.ref);await b.commit()}catch{}}
export const finish=async id=>{const d=(await F.getDoc(ref('duels',id))).data();if(d.st=='on')await F.updateDoc(ref('duels',id),{st:'end',win:d.pa>d.pb?'a':d.pb>d.pa?'b':d.pa?'=':''})};
// ---------- reportes de problemas
const asIssue=d=>({id:d.id,...d.data(),at:ms(d.data().at)}),newest=a=>a.sort((x,y)=>y.n-x.n);
const written=async s=>(await F.getDocs(F.query(F.collection(db,'issues'),F.where('s','==',s)))).docs;
export const issues=async s=>newest((await written(s)).map(asIssue));
export async function report(s,x){const go=async()=>{const day=s+'-'+new Date().toISOString().slice(0,10).replace(/-/g,'')+'-',used=new Set((await written(s)).map(d=>d.id));let k=1;while(used.has(day+k))k++;
  if(k>DAILY)throw fail(L(`Has llegado al límite de ${DAILY} reportes por día. Inténtalo mañana.`,`You have reached the limit of ${DAILY} reports a day. Try again tomorrow.`));
  const id=day+k,c=await F.getDoc(ref('counters','issues')),n=(c.data()?.n||0)+1,b=F.writeBatch(db);b.set(ref('counters','issues'),{n,id});b.set(ref('issues',id),{n,s,st:'new',at:F.serverTimestamp(),...x});await b.commit();return n};
 // Si dos usuarios reportan a la vez, el segundo pierde el número y lo intenta de nuevo.
 for(let i=0;;i++)try{return await go()}catch(e){if(!denied(e)||i>1)throw say(e);if((await block(s)).r)throw fail(MUTED())}}
export const MUTED=()=>L('El envío de reportes está desactivado para tu usuario.','Sending reports is turned off for your user.');
async function wipe(s,slot,byAdmin){const b=F.writeBatch(db);if(byAdmin)b.delete(ref('resets',s));let own=[];try{own=await written(s)}catch(e){if(!denied(e))throw e}for(const d of own)b.delete(ref('issues',d.id));
 // Sus retos también llevan el nickname, igual que el contador si el último reporte fue suyo.
 const mine=await Promise.all(['a','b'].map(k=>F.getDocs(F.query(F.collection(db,'duels'),F.where(k,'==',s)))));for(const q of mine)for(const d of q.docs)b.delete(d.ref);
 const last=await F.getDoc(ref('counters','issues'));if(last.data()?.id?.startsWith(s+'-'))b.update(ref('counters','issues'),{id:''});
 if(await agreed(s))b.delete(ref('consents',s));
 if((await block(s)).r!=null)b.delete(ref('blocks',s));for(const c of['progress','users','joins','nicks'])b.delete(ref(c,s));b.delete(ref('slots',String(slot)));await b.commit()}
export async function removeMe(s,pin){try{const n=(await F.getDoc(ref('nicks',s))).data();const u=(await F.signInWithEmailAndPassword(auth,mail(s,n.v),pass(s,pin))).user;await wipe(s,n.slot);await F.deleteUser(u)}catch(e){throw say(e)}}
// Cambiar el PIN cierra las demás sesiones de ese usuario. Se entra otra vez con el nuevo para seguir en este dispositivo.
export async function changePin(s,old,pin,min=PIN){if(!isPin(pin,min))throw few(min);if(pin==old)throw fail(L('El PIN nuevo es igual que el actual.','The new PIN is the same as the current one.'));
 try{const m=mail(s,(await F.getDoc(ref('nicks',s))).data().v),u=(await F.signInWithEmailAndPassword(auth,m,pass(s,old))).user;
  const r=await fetch(`${cfg.emulator?'http://127.0.0.1:9099/identitytoolkit.googleapis.com':'https://identitytoolkit.googleapis.com'}/v1/accounts:update?key=${cfg.apiKey}`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({idToken:await u.getIdToken(),password:pass(s,pin),returnSecureToken:false})});
  if(!r.ok)throw new Error('pin');await F.signInWithEmailAndPassword(auth,m,pass(s,pin))}catch(e){throw say(e)}}
const putLimits=x=>{const b=F.writeBatch(db);b.set(ref('config','limits'),x);return b.commit()};
export const admin={
 async code(){try{return(await F.getDoc(ref('config','invite'))).data()?.code??null}catch{return null}},
 async setMax(n){try{await putLimits({max:n,rep:DAILY});MAX=n}catch(e){throw denied(e)?fail(L('Firebase no lo permite todavía: hay que publicar las reglas nuevas.','Firebase does not allow it yet: the new rules must be published.')):say(e)}},
 // En pruebas se admiten 50 reportes al día, para poder revisar contenido.
 async testLimits(){if(DAILY>=50)return;try{await putLimits({max:MAX,rep:50});DAILY=50}catch{}},
 setCode:c=>F.updateDoc(ref('config','invite'),{code:c}).catch(e=>{throw say(e)}),
 // Devuelve el código de un solo uso, de 12 cifras. Restablecer otra vez anula el anterior.
 async resetPin(s){try{const[x,y]=crypto.getRandomValues(new Uint32Array(2)),v=1e11+((x&0xfffff)*2**32+y)%9e11,b=F.writeBatch(db);b.set(ref('resets',s),{v});b.update(ref('nicks',s),{open:true});await b.commit();return String(v).replace(/(\d{4})(?=\d)/g,'$1 ')}catch(e){throw say(e)}},
 async remove(s){try{await wipe(s,(await F.getDoc(ref('nicks',s))).data().slot,true)}catch(e){throw say(e)}},
 async issues(){return newest((await F.getDocs(F.collection(db,'issues'))).docs.map(asIssue))},
 // Los issues se numeran sin huecos: los borrados son los números que ya no existen.
 async total(){try{return(await F.getDoc(ref('counters','issues'))).data()?.n||0}catch{return null}},
 // Cuándo se cambió el máximo: null si nunca, undefined si no se puede leer.
 async limitDate(){try{const r=await fetch(`${cfg.emulator?'http://127.0.0.1:8080':'https://firestore.googleapis.com'}/v1/projects/${cfg.projectId}/databases/(default)/documents/config/limits?key=${cfg.apiKey}`,{cache:'no-store'});if(r.status==404)return null;return r.ok?new Date((await r.json()).updateTime):undefined}catch{return undefined}},
 async blocks(){return(await F.getDocs(F.collection(db,'blocks'))).docs.map(d=>({s:d.id,...d.data()}))},
 state:(id,st)=>F.updateDoc(ref('issues',id),{st}).catch(e=>{throw say(e)}),
 drop:async id=>{try{const b=F.writeBatch(db);b.delete(ref('issues',id));await b.commit()}catch(e){throw say(e)}},
 async mute(s,r){try{const o=await F.getDoc(ref('blocks',s)),b=F.writeBatch(db),d=o.data()||{a:false};if(!r&&!d.a)b.delete(ref('blocks',s));else b.set(ref('blocks',s),{...d,r});await b.commit()}catch(e){throw say(e)}},
 // Bloquear el acceso guarda la ficha del usuario fuera del ranking; desbloquear la devuelve. El progreso no se toca.
 async bar(s,list){try{const[u,o]=await Promise.all([F.getDoc(ref('users',s)),F.getDoc(ref('blocks',s))]);if(o.data()?.a)return;const b=F.writeBatch(db);b.set(ref('blocks',s),{a:true,r:!!o.data()?.r,u:u.data()});b.delete(ref('users',s));await b.commit();
   await Promise.allSettled(list.filter(d=>(d.a==s||d.b==s)&&['pend','on'].includes(d.st)).map(d=>F.updateDoc(ref('duels',d.id),{st:'no'})))}catch(e){throw say(e)}},
 async unbar(s){try{const o=(await F.getDoc(ref('blocks',s))).data();if(!o?.a)return;const b=F.writeBatch(db);b.set(ref('users',s),o.u);if(o.r)b.set(ref('blocks',s),{a:false,r:true});else b.delete(ref('blocks',s));await b.commit()}catch(e){throw say(e)}}};
