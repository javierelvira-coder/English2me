// Lógica de juego y progreso. No toca la pantalla ni la red.
import {L} from './i18n.js';
import {PATHS,PATH} from './paths.js';
import INDEX from './indice.js';
// Unidades publicadas de un path, en orden, y de todos.
export const made=p=>p.units.map(u=>u[3]).filter(Boolean);
export const extras=p=>p.extra.map(u=>u[3]).filter(Boolean);
export const UNITS=PATHS.flatMap(p=>[...made(p),...extras(p)]);
export const SECTIONS={grammar:['Gramática','g'],reading:['Reading','r'],listening:['Listening','l'],video:['Vídeo','w'],words:['Expresiones','v'],cards:['Vocabulario','c']};
// Las tarjetas de vocabulario van llegando por unidades: la sección solo sale donde ya hay palabras.
export const sections=u=>Object.entries(SECTIONS).filter(([k])=>k!='cards'||items(u,i=>i.k=='c').length);
export const LEVELS=[0,300,800,1600,2800,4500,7000];
export const U={},IT={};
export const S={p:null,key:null};
const ls={del(k){try{localStorage.removeItem(E2.key(k))}catch{}},get(k){try{return JSON.parse(localStorage.getItem(E2.key(k)))}catch{return null}},set(k,v){try{localStorage.setItem(E2.key(k),JSON.stringify(v))}catch{}}};
export {ls};
export const dayOf=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
export const day=(o=0)=>{const d=new Date();d.setHours(12);d.setDate(d.getDate()+o);return dayOf(d)};
export const monday=()=>day(-((new Date().getDay()+6)%7));
let dev=ls.get('e2-dev2');if(!dev){dev=Math.random().toString(36).slice(2,8);ls.set('e2-dev2',dev)}
const D=/^\d{4}-\d\d-\d\d$/,ID=/^[\w-]{1,40}$/;
// i: ejercicios · x: XP por día y dispositivo · ch: reto del día · bo: pruebas finales
// du: retos terminados (el nickname del rival, r, solo se conserva 7 días) · dd: puntos por ejercicio en el reto activo
// pt: paths. a, el activo, y at, cuándo se eligió · s: reglas vistas (v) y día en que se superó (ok) · l: unidades con el listening aplazado
export const clean=o=>{const r={i:{},x:{},ch:{},bo:{},du:{},dd:{},pt:{a:null,at:0,s:{},l:{}}};o=o&&typeof o=='object'?o:{};
 for(const k in o.i||{})if(/^u\d+-[a-z]\d+(-\d)?$/.test(k)){const a=o.i[k]||{};r.i[k]={b:+a.b||0,d:D.test(a.d)?a.d:day(),r:+a.r||0,t:+a.t||0,...(+a.f?{f:+a.f}:{})}}
 for(const k in o.x||{})if(/^\d{4}-\d\d-\d\d_\w+$/.test(k))r.x[k]=+o.x[k]||0;
 for(const k in o.ch||{})if(D.test(k))r.ch[k]=+o.ch[k]||0;
 for(const k in o.bo||{})if(/^u\d+$/.test(k))r.bo[k]=1;
 for(const k in o.du||{}){const a=o.du[k]||{};if(ID.test(k)&&D.test(a.d))r.du[k]={x:+a.x||0,d:a.d,r:a.d<day(-7)?'':String(a.r||'').slice(0,20),w:'wltn'.includes(a.w)?a.w:'n'}}
 for(const k in o.dd||{})if(ID.test(k)){r.dd[k]={};for(const i in o.dd[k])if(/^u\d+-[a-z]\d+(-\d)?$/.test(i))r.dd[k][i]=+o.dd[k][i]||0}
 const t=o.pt||{};if(PATH[t.a]){r.pt.a=t.a;r.pt.at=+t.at||1}
 for(const k in t.s||{})if(PATH[k]){const a=t.s[k]||{};r.pt.s[k]={...(a.v?{v:1}:{}),...(D.test(a.ok)?{ok:a.ok}:{})}}
 for(const k in t.l||{})if(/^u\d+$/.test(k))r.pt.l[k]=1;
 return r};
export const merge=(a,b)=>{const r=clean(a);b=clean(b);
 for(const k in b.i){const c=r.i[k];if(!c||b.i[k].t>c.t)r.i[k]={...b.i[k],r:Math.max(b.i[k].r,c?.r||0)};else c.r=Math.max(c.r,b.i[k].r)}
 for(const k in b.x)r.x[k]=Math.max(r.x[k]||0,b.x[k]);
 for(const k in b.ch)if(!(k in r.ch))r.ch[k]=b.ch[k];
 Object.assign(r.bo,b.bo);for(const k in b.du)r.du[k]??=b.du[k];
 for(const k in b.dd){r.dd[k]??={};for(const i in b.dd[k])r.dd[k][i]=Math.max(r.dd[k][i]||0,b.dd[k][i])}
 for(const k in r.dd)if(r.du[k])delete r.dd[k];
 if(b.pt.at>r.pt.at)Object.assign(r.pt,{a:b.pt.a,at:b.pt.at});Object.assign(r.pt.l,b.pt.l);
 for(const k in b.pt.s){const x=r.pt.s[k]??={},y=b.pt.s[k];if(y.v)x.v=1;if(y.ok&&!(x.ok<=y.ok))x.ok=y.ok}
 return r};
// Quien ya practicaba antes de los paths sigue en 1º de Bachillerato, con todo su progreso.
const settlePath=()=>{const t=S.p.pt;if(!t.a&&Object.keys(S.p.i).some(k=>/^u[1-7]-/.test(k))){t.a='bach1';t.at=1}};
export const open=key=>{S.key='e2-s-'+key;S.p=clean(ls.get(S.key));
 // Una sola vez: recupera lo jugado antes de tener usuario en este dispositivo.
 if(key!='local'&&!ls.get('e2-taken')){S.p=merge(S.p,ls.get('e2-s-local'));ls.set('e2-taken',1)}
 if(!ls.get('e2-legacy')){let w=null;try{w=localStorage.getItem(E2.key('e2-who'))}catch{}if(w=='p1'||w=='p2'||ls.get('e2-p1'))S.p=merge(S.p,ls.get('e2-'+(w=='p2'?'p2':'p1')));ls.set('e2-legacy',1);keep()}settlePath()};
export const keep=()=>ls.set(S.key,S.p);
export const absorb=o=>{S.p=merge(S.p,o);settlePath();keep()};
export const xp=(f=()=>1)=>Object.entries(S.p.x).reduce((a,[k,v])=>a+(f(k.slice(0,10))?v:0),0)+Object.values(S.p.du).reduce((a,v)=>a+(f(v.d)?v.x:0),0);
export const today=()=>xp(k=>k==day()),week=()=>xp(k=>k>=monday());
export const levelOf=x=>{let n=0;while(LEVELS[n+1]&&x>=LEVELS[n+1])n++;return{n:n+1,next:LEVELS[n+1]}};
export const streak=()=>{let n=0,o=today()>=30?0:-1;while(xp(k=>k==day(o))>=30){n++;o--}return n};
const IDS={};
export const items=(u,f=()=>1)=>(u?(IDS[u]||[]).map(k=>IT[k]):Object.values(IT)).filter(i=>f(i));
export const done=i=>S.p.i[i.id]?.r>0;
export const mastery=(u,s)=>{const a=items(u,i=>i.s==s&&i.k!='c'),n=a.filter(done).length,need=Math.ceil(a.length*.8);return{n,need,won:n>=need}};
export const stars=u=>[1,2,3].map(s=>mastery(u,s).won);
export const allStars=()=>UNITS.reduce((a,u)=>a+stars(u).filter(Boolean).length,0);
// ---------- paths
// Modo revisión: solo en /dev/ y activado de serie. Abre todo y no guarda lo que se responde.
export const review=()=>E2.dev&&ls.get('e2-rev')!==0;
export const path=()=>PATH[S.p?.pt.a];
// opt: es una unidad opcional, con su propia numeración.
export const where=u=>{for(const p of PATHS)for(const a of[p.units,p.extra]){const n=a.findIndex(x=>x[3]==u);if(n>=0)return{p,n:n+1,opt:a==p.extra}}};
// Unidades con las que se puede practicar en un path: las suyas y, al superarlo, las opcionales.
export const mine=p=>[...made(p),...(review()||beaten(p)?extras(p):[])];
export const choose=id=>{S.p.pt.a=id;S.p.pt.at=Date.now();keep()};
export const read=id=>{(S.p.pt.s[id]??={}).v=1;keep()};
export const postpone=u=>{S.p.pt.l[u]=1;keep()};
export const tried=i=>!!S.p.i[i.id];
// Lo que cuenta para superar una unidad: todo menos el vídeo, que depende de otra web, y las tarjetas, que son práctica libre.
export const core=u=>items(u,i=>!'wc'.includes(i.k));
export const canCards=u=>review()||where(u).p==path()&&opened(u);
export const need=u=>Math.ceil(core(u).length*.8);
export const passed=u=>{const a=core(u);return a.every(tried)&&a.filter(done).length>=need(u)};
export const beaten=p=>!!S.p.pt.s[p.id]?.ok;
export const opened=u=>{if(review())return true;const{p,opt}=where(u),a=made(p),n=a.indexOf(u);if(opt)return beaten(p);return!n||beaten(p)||a.slice(0,n).every(passed)};
// Un fallo vuelve cuando ya se han hecho otros 10 ejercicios distintos.
const failed=i=>tried(i)&&!done(i);
const ready=i=>failed(i)&&Object.values(S.p.i).filter(e=>e.t>S.p.i[i.id].t).length>=10;
// Se puede practicar fuera del orden: lo ya resuelto y los fallos que toca recuperar.
export const free=i=>review()||done(i)||ready(i);
// Con dos fallos seguidos, antes de repetirlo se enseña la teoría.
export const stuck=i=>!review()&&'gv'.includes(i.k)&&failed(i)&&S.p.i[i.id].f>1;
// Orden de una unidad. Las tres formas de una expresión quedan separadas y el vídeo va aparte.
const run=(a,b,f)=>Array.from({length:b-a},(_,i)=>f(a+i));
export function steps(u){const g=(a,b)=>run(a,b,i=>`${u}-g${i}`),v=(a,b,k)=>run(a,b,i=>`${u}-v${i}-${k}`),all=k=>items(u,i=>i.k==k).map(i=>i.id),
  a=[{k:'mix',ids:[...g(0,4),...v(0,6,1)]},{k:'reading',ids:all('r')},{k:'mix',ids:[...g(4,8),...v(6,12,1)]},{k:'listening',ids:all('l')},{k:'mix',ids:[...g(8,12),...v(0,6,2)]},{k:'mix',ids:[...v(6,12,2),...v(0,6,3)]},{k:'mix',ids:v(6,12,3)}];
 if(S.p.pt.l[u])a.push(...a.splice(3,1));return a}
export const SKILLS=['grammar','reading','listening','words'];
export const skill=(p,k)=>{const a=made(p).flatMap(u=>items(u,i=>i.k==SECTIONS[k][1]));return a.length?a.filter(done).length/a.length:0};
// Por dónde va un path. s: step, siguiente paso · fix, recuperar fallos · skill, destreza por debajo del 60 % · wait, faltan unidades por publicar · end, superado.
const old=x=>x.sort((x,y)=>ready(y)-ready(x)||S.p.i[x.id].t-S.p.i[y.id].t).slice(0,12).map(i=>i.id);
// Siguiente paso dentro de una unidad, o null si ya está superada.
export function at(u){if(passed(u))return null;const{p}=where(u),st=steps(u),j=st.findIndex(s=>s.ids.some(i=>!S.p.i[i]));
 if(j<0)return{s:'fix',p,u,k:'mix',ids:old(core(u).filter(failed)),left:need(u)-core(u).filter(done).length};
 const ids=st[j].ids.filter(i=>!S.p.i[i]),back=st[j].k=='mix'?mine(p).flatMap(core).filter(ready).slice(0,3).map(i=>i.id):[];
 return{s:'step',p,u,j,of:st.length,k:st[j].k,ids:[...back,...ids]}}
export function now(p=path()){const a=made(p);for(const u of a){const w=at(u);if(w)return w}
 const u=a.at(-1);if(beaten(p))return{s:'end',p,u};if(a.length<p.units.length)return{s:'wait',p,u};
 const k=SKILLS.find(k=>skill(p,k)<.6);return k?{s:'skill',p,u,k:'mix',skill:k,ids:old(a.flatMap(core).filter(i=>i.k==SECTIONS[k][1]&&failed(i)))}:{s:'end',p,u}}
// Porcentaje de un path, contando también las unidades que aún no están publicadas.
export const share=p=>{const a=made(p);return a.length?a.reduce((n,u)=>n+core(u).filter(done).length/core(u).length,0)/p.units.length:0};
export const lastOf=p=>{const a=[...made(p),...extras(p)];return Math.max(0,...Object.entries(S.p.i).filter(([k])=>a.includes(k.split('-')[0])).map(([,e])=>e.t))};
// ¿Se puede entrar ya en una sección con ejercicios? La teoría y las expresiones están siempre abiertas.
export function reach(u,k){if(review())return true;const c=SECTIONS[k][1];if('gvc'.includes(c)||items(u,i=>i.k==c).some(tried))return true;if(where(u).p!=path()||!opened(u))return false;
 if(k=='video'||S.p.pt.l[u]&&k=='listening')return true;const w=where(u).opt?at(u):now();return w?.u==u&&w.k==k}
// Gramática y expresiones ya vistas del path activo: de ahí salen el reto del día y los retos entre usuarios.
const active=()=>path()?mine(path()):[];
export const seen=()=>{const a=active();return items(0,i=>a.includes(i.u)&&'gv'.includes(i.k)&&tried(i))};
// Practicar un path más fácil que otro ya superado da los puntos mínimos.
const easy=it=>{const r=where(it.u).p.rank;return PATHS.some(p=>beaten(p)&&p.rank>r)};
export const due=()=>{const a=active();return items(0,i=>a.includes(i.u)&&tried(i)&&S.p.i[i.id].d<=day()&&free(i))};
export const record=()=>{const r={w:0,l:0,t:0};for(const d of Object.values(S.p.du))if(d.w in r)r[d.w]++;return r};
export const summary=()=>{const r=record();return{xp:xp(),wk:week(),week:monday(),stars:allStars(),streak:streak(),last:day(),cd:day() in S.p.ch?day():'',cs:S.p.ch[day()]??0,...r}};
const kind=(k,n)=>items(0,i=>k.includes(i.k)&&done(i)).length>=n;
export const badges=()=>[[L('Primer acierto','First success'),L('Resuelve un ejercicio','Solve an exercise'),()=>items(0,done).length>0],[L('Constancia','Consistency'),L('3 días seguidos','3 days in a row'),()=>streak()>=3],[L('Semana completa','Full week'),L('7 días seguidos','7 days in a row'),()=>streak()>=7],[L('Nivel alto','High level'),L('10 ejercicios de ★★★','10 ★★★ exercises'),()=>items(0,i=>i.s==3&&done(i)).length>=10],[L('Oído fino','Sharp ear'),L('15 aciertos en listening o vídeo','15 correct in listening or video'),()=>kind('lw',15)],[L('Lectura atenta','Careful reader'),L('15 aciertos en reading','15 correct in reading'),()=>kind('r',15)],[L('Vocabulario','Vocabulary'),L('40 aciertos en expresiones','40 correct in expressions'),()=>kind('v',40)],[L('Unidad superada','Unit passed'),L('Supera una unidad de un path','Pass a unit of a path'),()=>UNITS.some(passed)],[L('Path superado','Path passed'),L('Supera todas las unidades de un path','Pass every unit of a path'),()=>PATHS.some(beaten)],[L('12 estrellas','12 stars'),L('Consigue 12 estrellas','Earn 12 stars'),()=>allStars()>=12],[L('Rival','Rival'),L('Gana un reto','Win a duel'),()=>record().w>0],
 // Las pruebas finales ya no existen: quien las superó conserva su logro.
 ...(Object.keys(S.p.bo).length?[[L('Prueba superada','Test passed'),L('Superaste una prueba final','You passed a final test'),()=>true]]:[]),...([1,2,3,4,5,6,7].every(n=>S.p.bo['u'+n])?[[L('Curso completo','Course completed'),L('Superaste todas las pruebas finales','You passed every final test'),()=>true]]:[])];
export const give=x=>{if(x){const k=day()+'_'+dev;S.p.x[k]=(S.p.x[k]||0)+x}};
// q: 1 a la primera, .5 a la segunda, 0 fallo. Devuelve el XP ganado.
export const answer=(it,q,combo,duel)=>{if(review())return 0;const e=S.p.i[it.id],full=!e||e.d<=day()||!e.r,pts=full?Math.round(it.s*10*q)+(combo>2?5:0):2,x=q?easy(it)?Math.min(2,pts):pts:0,b=q==1?(full?(e?.b??-1)+1:e.b):0;
 S.p.i[it.id]={b:Math.min(b,4),d:q==1&&!full?e.d:day([1,3,7,16,35][Math.min(b,4)]),r:(e?.r||0)+(q?1:0),t:Date.now(),...(q?{}:{f:(e?.f||0)+1})};give(x);
 const p=path();if(p&&!beaten(p)&&now(p).s=='end')(S.p.pt.s[p.id]??={}).ok=day();
 // En un reto cada ejercicio puntúa una vez, aunque ya estuviera dominado.
 if(duel&&q){const d=S.p.dd[duel]??={};d[it.id]??=it.s*10*q}keep();return x};
export const duelPoints=id=>Object.values(S.p.dd[id]||{}).reduce((a,b)=>a+b,0);
// Premio: 50 XP al ganador, 25 en empate; uno al día como máximo contra el mismo rival.
export const settle=(id,w,rival,d)=>{if(S.p.du[id])return 0;const paid=Object.values(S.p.du).some(o=>o.r==rival&&o.d==d&&o.x>0),x=paid?0:{w:50,t:25}[w]||0;S.p.du[id]={x,d,r:rival,w};delete S.p.dd[id];keep();return x};
const initials=s=>s.split(' ').map(w=>w.length<3?w:w[0]+'…').join(' ');
// De todas las unidades se conoce el título y la dificultad de cada ejercicio (INDEX). El contenido se añade al descargarlo.
const RAW={};
export const full=u=>!!RAW[u];
export const addUnit=(d,en)=>{RAW[d.id]={d,en};fill(d.id)};
const outline=(u,[title,es,en])=>{U[u]={id:u,title,topic:L(es,en)};const[g,r,l,w,v,c]=INDEX[u].split('|'),own=IDS[u]=[],put=(id,k,s)=>{own.push(id);IT[id]={id,u,k,s}},add=(k,a)=>[...a].forEach((s,n)=>put(`${u}-${k}${n}`,k,+s));
 add('g',g);add('r',r);add('l',l);add('w',w);for(let n=0;n<+v;n++)for(const s of[1,2,3])put(`${u}-v${n}-${s}`,'v',s);for(let n=0;n<+(c||0);n++)put(`${u}-c${n}`,'c',1)};
// Contenido en el idioma elegido. En inglés, units/en/ sustituye solo las explicaciones, pistas y significados.
export const loadUnits=()=>{Object.assign(SECTIONS.grammar,[L('Gramática','Grammar')]);Object.assign(SECTIONS.video,[L('Vídeo','Video')]);Object.assign(SECTIONS.words,[L('Expresiones','Expressions')]);Object.assign(SECTIONS.cards,[L('Vocabulario','Vocabulary')]);
 for(const p of PATHS)for(const x of[...p.units,...p.extra])if(x[3]){outline(x[3],x);if(RAW[x[3]])fill(x[3])}};
const fill=u=>{const{d,en}=RAW[u],q=(a,b)=>a.map((x,i)=>{const[w,h]=[b[i]].flat();return{...x,w,...(x.h?{h}:{})}});
  loadUnit(L(d,{...d,topic:en.topic,theory:d.theory.map((x,i)=>({...x,...en.theory[i]})),grammar:q(d.grammar,en.grammar),reading:{...d.reading,qs:q(d.reading.qs,en.reading)},listening:{...d.listening,qs:q(d.listening.qs,en.listening)},video:{...d.video,who:en.who,qs:q(d.video.qs,en.video)},vocab:d.vocab.map((x,i)=>({...x,m:en.vocab[i]}))}))};
// Una palabra es un solo ejercicio con dos formas: elegir el significado o escribirla en inglés. En la app en inglés, el significado es la definición.
export const written=it=>{const v=U[it.u].words[+it.id.match(/c(\d+)/)[1]],m=L(v.m,v.d),n=v.e.replace(/ /g,'').length;return{...it,s:2,t:'gap',q:L(`¿Cómo se dice «${m}»?`,`Which word means “${m}”?`),sub:`${L('Pista','Clue')}: ${initials(v.e)}`,a:[v.e,'to '+v.e],h:L(`Tiene ${n} letras. Revisa la ortografía.`,`It has ${n} letters. Check your spelling.`)}};
const loadUnit=d=>{const u=d.id;U[u]=d;const add=(k,a)=>(a||[]).forEach((q,n)=>{const id=`${u}-${k}${n}`;IT[id]={...q,id,u,k}});
 add('g',d.grammar);add('r',d.reading.qs);add('l',d.listening.qs);add('w',d.video?.qs);
 d.words?.forEach((v,n)=>{const id=`${u}-c${n}`,o=d.words.map(w=>L(w.m,w.d));IT[id]={u,k:'c',id,s:1,t:'mc',p:v.p,q:L(`¿Qué significa <i lang="en">${v.e}</i>?`,`What does <i lang="en">${v.e}</i> mean?`),o:[o[n],...[4,7,11].map(z=>o[(n+z)%o.length])],w:`<i lang="en">${v.e}</i>: ${o[n]}. <i lang="en">${v.x.replace(/[\[\]]/g,'')}</i>`}});
 d.vocab.forEach((v,n)=>{const bl=v.x.match(/\[(.+?)\]/)[1],b={u,k:'v',p:v.p,w:`<i lang="en">${v.e}</i>: ${v.m}. <i lang="en">${v.x.replace(/[\[\]]/g,'')}</i>`},id=`${u}-v${n}-`,a=[...new Set([v.e,bl,...(v.a||[])])],c=bl.split(' ').length;
  IT[id+1]={...b,id:id+1,s:1,t:'mc',q:L(`¿Cómo se dice «${v.m}»?`,`Which expression means “${v.m}”?`),o:[v.e,...[3,6,9].map(z=>d.vocab[(n+z)%d.vocab.length].e)]};
  IT[id+2]={...b,id:id+2,s:2,t:'gap',q:v.x.replace(/\[.+?\]/,'___'),sub:`${v.m} · ${initials(bl)}`,a,h:L(`Tiene ${c} ${c>1?'palabras':'palabra'}. Revisa la ortografía.`,`It has ${c} ${c>1?'words':'word'}. Check your spelling.`)};
  IT[id+3]={...b,id:id+3,s:3,t:'gap',q:L(`Di <i lang="en">«${v.i}»</i> con una expresión más natural.`,`Say “${v.i}” with a more natural expression.`),sub:v.m,a,h:L('Empieza así: ','It starts like this: ')+initials(bl)}})};
const norm=s=>s.toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.,!?;:"“”…]/g,' ').replace(/-/g,' ').replace(/can't|can not/g,'cannot').replace(/won't/g,'will not').replace(/n't\b/g,' not').replace(/\bi'm\b/g,'i am').replace(/'re\b/g,' are').replace(/'ve\b/g,' have').replace(/'ll\b/g,' will').replace(/\s+/g,' ').trim();
export const isRight=(it,v)=>{v=norm(v);const s=it.st&&norm(it.st)+' ';if(s&&v.startsWith(s))v=v.slice(s.length);return it.a.some(a=>norm(a)==v)};
const rnd=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const shuffle=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// Diez ejercicios ya vistos, de fácil a difícil. Vacío si todavía no hay diez.
export const daily=()=>{const a=seen();if(a.length<10)return[];const r=rnd(+day().replace(/-/g,'')),m=shuffle(a.sort((a,b)=>a.id<b.id?-1:1),r),out=[[1,4],[2,3],[3,3]].flatMap(([s,n])=>m.filter(i=>i.s==s).slice(0,n));
 return[...out,...m.filter(i=>!out.includes(i))].slice(0,10).sort((a,b)=>a.s-b.s).map(i=>i.id)};
