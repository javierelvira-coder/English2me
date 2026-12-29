// Lógica de juego y progreso. No toca la pantalla ni la red.
import {L} from './i18n.js';
export const UNITS=['u1','u2','u3','u4','u5','u6','u7'];
export const SECTIONS={grammar:['Gramática','g'],reading:['Reading','r'],listening:['Listening','l'],video:['Vídeo','w'],words:['Expresiones','v']};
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
// du: retos terminados · dd: puntos por ejercicio en el reto activo
export const clean=o=>{const r={i:{},x:{},ch:{},bo:{},du:{},dd:{}};o=o&&typeof o=='object'?o:{};
 for(const k in o.i||{})if(/^u\d+-[a-z]\d+(-\d)?$/.test(k)){const a=o.i[k]||{};r.i[k]={b:+a.b||0,d:D.test(a.d)?a.d:day(),r:+a.r||0,t:+a.t||0}}
 for(const k in o.x||{})if(/^\d{4}-\d\d-\d\d_\w+$/.test(k))r.x[k]=+o.x[k]||0;
 for(const k in o.ch||{})if(D.test(k))r.ch[k]=+o.ch[k]||0;
 for(const k in o.bo||{})if(/^u\d+$/.test(k))r.bo[k]=1;
 for(const k in o.du||{}){const a=o.du[k]||{};if(ID.test(k)&&D.test(a.d))r.du[k]={x:+a.x||0,d:a.d,r:String(a.r||'').slice(0,20),w:'wltn'.includes(a.w)?a.w:'n'}}
 for(const k in o.dd||{})if(ID.test(k)){r.dd[k]={};for(const i in o.dd[k])if(/^u\d+-[a-z]\d+(-\d)?$/.test(i))r.dd[k][i]=+o.dd[k][i]||0}
 return r};
export const merge=(a,b)=>{const r=clean(a);b=clean(b);
 for(const k in b.i){const c=r.i[k];if(!c||b.i[k].t>c.t)r.i[k]={...b.i[k],r:Math.max(b.i[k].r,c?.r||0)};else c.r=Math.max(c.r,b.i[k].r)}
 for(const k in b.x)r.x[k]=Math.max(r.x[k]||0,b.x[k]);
 for(const k in b.ch)if(!(k in r.ch))r.ch[k]=b.ch[k];
 Object.assign(r.bo,b.bo);for(const k in b.du)r.du[k]??=b.du[k];
 for(const k in b.dd){r.dd[k]??={};for(const i in b.dd[k])r.dd[k][i]=Math.max(r.dd[k][i]||0,b.dd[k][i])}
 for(const k in r.dd)if(r.du[k])delete r.dd[k];return r};
export const open=key=>{S.key='e2-s-'+key;S.p=clean(ls.get(S.key));
 // Una sola vez: recupera lo jugado antes de tener usuario en este dispositivo.
 if(key!='local'&&!ls.get('e2-taken')){S.p=merge(S.p,ls.get('e2-s-local'));ls.set('e2-taken',1)}
 if(!ls.get('e2-legacy')){let w=null;try{w=localStorage.getItem(E2.key('e2-who'))}catch{}if(w=='p1'||w=='p2'||ls.get('e2-p1'))S.p=merge(S.p,ls.get('e2-'+(w=='p2'?'p2':'p1')));ls.set('e2-legacy',1);keep()}};
export const keep=()=>ls.set(S.key,S.p);
export const absorb=o=>{S.p=merge(S.p,o);keep()};
export const xp=(f=()=>1)=>Object.entries(S.p.x).reduce((a,[k,v])=>a+(f(k.slice(0,10))?v:0),0)+Object.values(S.p.du).reduce((a,v)=>a+(f(v.d)?v.x:0),0);
export const today=()=>xp(k=>k==day()),week=()=>xp(k=>k>=monday());
export const levelOf=x=>{let n=0;while(LEVELS[n+1]&&x>=LEVELS[n+1])n++;return{n:n+1,next:LEVELS[n+1]}};
export const streak=()=>{let n=0,o=today()>=30?0:-1;while(xp(k=>k==day(o))>=30){n++;o--}return n};
export const items=(u,f=()=>1)=>Object.values(IT).filter(i=>(!u||i.u==u)&&f(i));
export const done=i=>S.p.i[i.id]?.r>0;
export const mastery=(u,s)=>{const a=items(u,i=>i.s==s),n=a.filter(done).length,need=Math.ceil(a.length*.8);return{n,need,won:n>=need}};
export const stars=u=>[1,2,3].map(s=>mastery(u,s).won);
export const allStars=()=>UNITS.reduce((a,u)=>a+stars(u).filter(Boolean).length,0);
export const due=()=>items(0,i=>S.p.i[i.id]&&S.p.i[i.id].d<=day());
export const record=()=>{const r={w:0,l:0,t:0};for(const d of Object.values(S.p.du))if(d.w in r)r[d.w]++;return r};
export const summary=()=>{const r=record();return{xp:xp(),wk:week(),week:monday(),stars:allStars(),streak:streak(),last:day(),cd:day() in S.p.ch?day():'',cs:S.p.ch[day()]??0,...r}};
const kind=(k,n)=>items(0,i=>k.includes(i.k)&&done(i)).length>=n;
export const badges=()=>[[L('Primer acierto','First success'),L('Resuelve un ejercicio','Solve an exercise'),()=>items(0,done).length>0],[L('Constancia','Consistency'),L('3 días seguidos','3 days in a row'),()=>streak()>=3],[L('Semana completa','Full week'),L('7 días seguidos','7 days in a row'),()=>streak()>=7],[L('Nivel alto','High level'),L('10 ejercicios de ★★★','10 ★★★ exercises'),()=>items(0,i=>i.s==3&&done(i)).length>=10],[L('Oído fino','Sharp ear'),L('15 aciertos en listening o vídeo','15 correct in listening or video'),()=>kind('lw',15)],[L('Lectura atenta','Careful reader'),L('15 aciertos en reading','15 correct in reading'),()=>kind('r',15)],[L('Vocabulario','Vocabulary'),L('40 aciertos en expresiones','40 correct in expressions'),()=>kind('v',40)],[L('Prueba superada','Test passed'),L('Supera una prueba final','Pass a final test'),()=>Object.keys(S.p.bo).length>0],[L('Curso completo','Course completed'),L('Supera todas las pruebas finales','Pass every final test'),()=>UNITS.every(u=>S.p.bo[u])],[L('Doce estrellas','Twelve stars'),L('Consigue 12 estrellas','Earn 12 stars'),()=>allStars()>=12],[L('Rival','Rival'),L('Gana un reto','Win a duel'),()=>record().w>0]];
export const give=x=>{if(x){const k=day()+'_'+dev;S.p.x[k]=(S.p.x[k]||0)+x}};
// q: 1 a la primera, .5 a la segunda, 0 fallo. Devuelve el XP ganado.
export const answer=(it,q,combo,duel)=>{const e=S.p.i[it.id],full=!e||e.d<=day(),x=q?(full?Math.round(it.s*10*q)+(combo>2?5:0):2):0,b=q==1?(full?(e?.b??-1)+1:e.b):0;
 S.p.i[it.id]={b:Math.min(b,4),d:q==1&&!full?e.d:day([1,3,7,16,35][Math.min(b,4)]),r:(e?.r||0)+(q?1:0),t:Date.now()};give(x);
 // En un reto cada ejercicio puntúa una vez, aunque ya estuviera dominado.
 if(duel&&q){const d=S.p.dd[duel]??={};d[it.id]??=it.s*10*q}keep();return x};
export const duelPoints=id=>Object.values(S.p.dd[id]||{}).reduce((a,b)=>a+b,0);
// Premio: 50 XP al ganador, 25 en empate; uno al día como máximo contra el mismo rival.
export const settle=(id,w,rival,d)=>{if(S.p.du[id])return 0;const paid=Object.values(S.p.du).some(o=>o.r==rival&&o.d==d&&o.x>0),x=paid?0:{w:50,t:25}[w]||0;S.p.du[id]={x,d,r:rival,w};delete S.p.dd[id];keep();return x};
const initials=s=>s.split(' ').map(w=>w.length<3?w:w[0]+'…').join(' ');
const RAW={};
export const addUnit=(d,en)=>{RAW[d.id]={d,en}};
// Contenido en el idioma elegido. En inglés, units/en/ sustituye solo las explicaciones, pistas y significados.
export const loadUnits=()=>{Object.assign(SECTIONS.grammar,[L('Gramática','Grammar')]);Object.assign(SECTIONS.video,[L('Vídeo','Video')]);Object.assign(SECTIONS.words,[L('Expresiones','Expressions')]);
 for(const u of UNITS){const{d,en}=RAW[u],q=(a,b)=>a.map((x,i)=>{const[w,h]=[b[i]].flat();return{...x,w,...(x.h?{h}:{})}});
  loadUnit(L(d,{...d,topic:en.topic,theory:d.theory.map((x,i)=>({...x,...en.theory[i]})),grammar:q(d.grammar,en.grammar),reading:{...d.reading,qs:q(d.reading.qs,en.reading)},listening:{...d.listening,qs:q(d.listening.qs,en.listening)},video:{...d.video,who:en.who,qs:q(d.video.qs,en.video)},vocab:d.vocab.map((x,i)=>({...x,m:en.vocab[i]}))}))}};
const loadUnit=d=>{const u=d.id;U[u]=d;const add=(k,a)=>(a||[]).forEach((q,n)=>{const id=`${u}-${k}${n}`;IT[id]={...q,id,u,k}});
 add('g',d.grammar);add('r',d.reading.qs);add('l',d.listening.qs);add('w',d.video?.qs);
 d.vocab.forEach((v,n)=>{const bl=v.x.match(/\[(.+?)\]/)[1],b={u,k:'v',p:v.p,w:`${v.e}: ${v.m}. ${v.x.replace(/[\[\]]/g,'')}`},id=`${u}-v${n}-`,a=[...new Set([v.e,bl,...(v.a||[])])],c=bl.split(' ').length;
  IT[id+1]={...b,id:id+1,s:1,t:'mc',q:L(`¿Cómo se dice «${v.m}»?`,`Which expression means “${v.m}”?`),o:[v.e,...[3,6,9].map(z=>d.vocab[(n+z)%d.vocab.length].e)]};
  IT[id+2]={...b,id:id+2,s:2,t:'gap',q:v.x.replace(/\[.+?\]/,'___'),sub:`${v.m} · ${initials(bl)}`,a,h:L(`Tiene ${c} ${c>1?'palabras':'palabra'}. Revisa la ortografía.`,`It has ${c} ${c>1?'words':'word'}. Check your spelling.`)};
  IT[id+3]={...b,id:id+3,s:3,t:'gap',q:L(`Di «${v.i}» con una expresión más natural.`,`Say “${v.i}” with a more natural expression.`),sub:v.m,a,h:L('Empieza así: ','It starts like this: ')+initials(bl)}})};
const norm=s=>s.toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.,!?;:"“”…]/g,' ').replace(/-/g,' ').replace(/can't|can not/g,'cannot').replace(/won't/g,'will not').replace(/n't\b/g,' not').replace(/\bi'm\b/g,'i am').replace(/'re\b/g,' are').replace(/'ve\b/g,' have').replace(/'ll\b/g,' will').replace(/\s+/g,' ').trim();
export const isRight=(it,v)=>{v=norm(v);const s=it.st&&norm(it.st)+' ';if(s&&v.startsWith(s))v=v.slice(s.length);return it.a.some(a=>norm(a)==v)};
const rnd=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const shuffle=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
export const daily=()=>{const r=rnd(+day().replace(/-/g,'')),pick=(s,n)=>shuffle(items(0,i=>i.s==s&&'gv'.includes(i.k)).sort((a,b)=>a.id<b.id?-1:1),r).slice(0,n);return[...pick(1,4),...pick(2,3),...pick(3,3)].map(i=>i.id)};
