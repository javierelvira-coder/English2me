// Pantallas y eventos. La lógica está en store.js y la red en cloud.js.
import * as G from './store.js';
import * as C from './cloud.js';
const {S,U,IT,UNITS,SECTIONS}=G,$=s=>document.querySelector(s),V=$('#view');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const star=n=>`<span class="stars" role="img" aria-label="Dificultad ${n} de 3">${'★'.repeat(n)}${'☆'.repeat(3-n)}</span>`;
const bar=(v,m=100)=>`<div class="bar"><i style="width:${m?Math.min(100,100*v/m):0}%"></i></div>`;
let me=null,nick='',users=[],duels=[],R=null,cur=null,online=true,invite=null,tab='week',poll,isAdmin=false;
const active=()=>duels.find(d=>d.st=='on'&&Date.now()<d.end&&(d.a==me||d.b==me));
const other=d=>d.a==me?d.b:d.a,name=s=>users.find(u=>u.s==s)?.nick||s;
const left=t=>{const m=Math.max(0,Math.ceil((t-Date.now())/6e4));return m>=60?`${Math.floor(m/60)} h ${m%60} min`:`${m} min`};
// ---------- sincronización
let timer,saving=false,dirty=false,err='';
const status=()=>{const l=S.p&&G.levelOf(G.xp());$('#status').textContent=l&&(me||!C.on)?`Nivel ${l.n} · ${G.xp()} XP · racha ${G.streak()}${C.on&&!online?' · sin conexión':''}`:''};
const later=()=>{status();if(!me)return;dirty=true;clearTimeout(timer);timer=setTimeout(push,3000)};
async function push(){if(!me||!dirty||saving)return;saving=true;dirty=false;const s=me;try{await C.save(s,S.p,G.summary());online=true;await sendPoints()}catch(e){dirty=true;if(C.denied(e))await check(s);else{online=false;clearTimeout(timer);timer=setTimeout(push,20000)}}saving=false;status()}
// Un permiso denegado significa que se ha cambiado el PIN o se ha borrado el usuario.
async function check(s){try{await C.users();return true}catch(e){if(C.denied(e)&&me==s){await C.logout();me=null;err='Tu sesión ya no es válida. Vuelve a entrar con tu PIN.';route()}return false}}
async function sendPoints(){const d=active();if(!d)return;const k=d.a==me?'pa':'pb',n=G.duelPoints(d.id);if(n>d[k]){try{await C.points(d.id,k,n);d[k]=n}catch{}}}
async function refresh(){if(!me)return;const s=me;try{[users,duels]=await Promise.all([C.users(),C.duels()]);online=true;if(me!=s)return;
  nick=name(me);let again=false;await sendPoints();
  for(const d of duels.filter(d=>d.a==me||d.b==me)){if(d.st=='on'&&Date.now()>d.end+2000){try{await C.finish(d.id);again=true}catch{}}
   if(d.st=='end'&&!S.p.du[d.id]){const k=d.a==me?'a':'b';G.settle(d.id,!d.win?'n':d.win=='='?'t':d.win==k?'w':'l',other(d),G.dayOf(d.end));later()}}
  if(again){duels=await C.duels();for(const d of duels.filter(d=>(d.a==me||d.b==me)&&d.st=='end'&&!S.p.du[d.id])){const k=d.a==me?'a':'b';G.settle(d.id,!d.win?'n':d.win=='='?'t':d.win==k?'w':'l',other(d),G.dayOf(d.end));later()}}
 }catch(e){if(C.denied(e)){await check(s);return}online=false}status()}
async function enter(s){me=s;err='';G.open(s);try{const p=await C.load(s);if(p)G.absorb(p)}catch(e){if(C.denied(e)){if(!await check(s))return}online=false}dirty=true;await refresh();push();invite=await C.admin.code();isAdmin=invite!=null}
// ---------- pantallas
const NAV=[['inicio','Inicio'],['ranking','Ranking'],['retos','Retos'],['perfil','Perfil']];
const nav=h=>{$('#nav').innerHTML=C.on&&!me?'':NAV.map(([k,n])=>`<a href="#${k}" ${k==h||(k=='inicio'&&U[h])?'aria-current="page"':''}>${n}${k=='retos'&&duels.some(d=>d.st=='pend'&&d.b==me)?' (1)':''}</a>`).join('')};
const pending=t=>`<h1>${t}</h1><p class="notice">Disponible cuando se conecte la base de datos. Mientras tanto, tu progreso se guarda en este dispositivo.</p>`;
function access(mode='new'){V.innerHTML=`<h1>${mode=='new'?'Crear usuario':'Entrar'}</h1><p class="muted">${mode=='new'?'Necesitas el código de invitación. Elige un nickname que no sea tu nombre completo: lo verán los demás usuarios.':'Con tu nickname y tu PIN.'}</p>
 <form class="form" id="${mode=='new'?'f-new':'f-in'}"><label>Nickname<input id="nick" maxlength="16" autocomplete="username" autocapitalize="off" required></label>
 <label>PIN de 4 cifras<input id="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="${mode=='new'?'new-password':'current-password'}" required></label>
 ${mode=='new'?'<p class="muted small">No uses el PIN del móvil ni el del banco.</p><label>Código de invitación<input id="invite" autocomplete="off" autocapitalize="off" maxlength="40" required></label>':''}
 <p class="error" role="alert">${esc(err)}</p><button class="primary">${mode=='new'?'Crear usuario':'Entrar'}</button></form><p style="margin-top:24px"><button data-access="${mode=='new'?'in':'new'}">${mode=='new'?'Ya tengo usuario':'Crear un usuario nuevo'}</button></p>`}
function home(){const t=G.today(),d=G.due().length,c=S.p.ch[G.day()],n=Math.floor(Date.now()/864e5),v=U[UNITS[n%UNITS.length]].vocab[n%12],a=active(),inc=duels.filter(d=>d.st=='pend'&&d.b==me);
 V.innerHTML=`${inc.length?`<p class="notice">${esc(name(inc[0].a))} te ha retado. <a href="#retos">Ver reto</a></p>`:''}${a?`<p class="notice">Reto contra ${esc(name(other(a)))}: quedan ${left(a.end)}. <a href="#retos">Ver marcador</a></p>`:''}
 <h1>Hoy</h1><div class="row between small muted"><span>${t} de 100 XP</span><span>${t>=100?'Objetivo cumplido':`Faltan ${100-t}`}</span></div>${bar(t)}
 <div class="row" style="margin-top:16px"><button class="primary" data-go="due" ${d?'':'disabled'}>${d?`Repasar (${d})`:'Sin repasos pendientes'}</button><button data-go="daily" ${c!=null?'disabled':''}>${c!=null?`Reto del día: ${c}/10`:'Reto del día'}</button></div>
 <h2>Expresión del día</h2><p><b lang="en">${v.e}</b>: ${v.m}</p><p class="muted" lang="en">${v.x.replace(/[\[\]]/g,'')}</p>
 <h2>Unidades</h2><ul class="list">${UNITS.map((u,i)=>`<li><a class="unit" href="#${u}"><h3>${i+1}. ${U[u].title}</h3><p class="muted">${U[u].topic}</p>${[1,2,3].map(s=>{const z=G.mastery(u,s);return`<div class="level">${star(s)}${bar(z.n,z.need)}<span class="right">${z.won?'Hecho':z.n+'/'+z.need}</span></div>`}).join('')}</a></li>`).join('')}</ul>`}
const levels=k=>`<div class="row" style="margin-block:16px">${[1,2,3].map(s=>`<button data-run="${k}" data-s="${s}">${star(s)}</button>`).join('')}<button class="primary" data-run="${k}" data-s="0">Todos los niveles</button></div>`;
function unit(u,s){const d=U[u],kind=SECTIONS[s]?.[1];let h=`<nav class="tabs" aria-label="Secciones"><a href="#${u}" ${s?'':'aria-current="page"'}>Unidad</a>${Object.entries(SECTIONS).map(([k,[n]])=>`<a href="#${u}-${k}" ${k==s?'aria-current="page"':''}>${n}</a>`).join('')}</nav><h1>${s?SECTIONS[s][0]:d.title}</h1>`;
 if(!s){const ok=G.stars(u)[0];h+=`<p>${d.topic}. Consigues cada estrella al resolver el 80 % de los ejercicios de ese nivel. Valen 10, 20 y 30 XP; al segundo intento, la mitad.</p>${levels('')}<ul class="list">${Object.entries(SECTIONS).map(([k,[n,c]])=>{const z=G.items(u,i=>i.k==c),r=z.filter(G.done).length;return`<li><a class="unit" href="#${u}-${k}"><div class="row between"><h3>${n}</h3><span class="muted small">${r}/${z.length}</span></div>${bar(r,z.length)}</a></li>`}).join('')}</ul>
 <h2>Prueba final</h2><p>10 preguntas de ★★ y ★★★. Se admiten dos fallos; al tercero termina. Superarla da 100 XP.</p><button data-go="final" data-u="${u}" ${ok?'':'disabled'}>${S.p.bo[u]?'Superada. Repetir':ok?'Empezar':'Disponible con la estrella ★'}</button>`}
 if(s=='grammar')h+=levels('g')+d.theory.map(t=>`<section class="theory"><h3>${t.t}</h3><p>${t.p}</p>${t.x.map(x=>`<em lang="en">${x}</em>`).join('')}<p class="watch">${t.w}</p></section>`).join('');
 if(s=='reading')h+=`<h3 lang="en">${d.reading.title}</h3><div class="text" lang="en">${d.reading.text.map(p=>`<p>${p}</p>`).join('')}</div><div id="q"></div>`;
 if(s=='listening')h+=`<h3 lang="en">${d.listening.title}</h3><p class="muted">Escúchalo dos veces, como en un examen. La transcripción aparece al terminar. Voces sintéticas británicas.</p><audio id="au" controls></audio><div class="row">${[.8,.9,1,1.15].map(r=>`<button data-rate="${r}" aria-pressed="${r==1}">${r}×</button>`).join('')}</div><div id="q"></div><div id="tr"></div>`;
 if(s=='video')h+=`<h3 lang="en">${d.video.title}</h3><p>${d.video.who}. Se abre en elllo.org, que incluye la transcripción. Míralo primero sin leerla y vuelve para responder.</p><a class="button primary" href="${d.video.url}" target="_blank" rel="noopener">Abrir el vídeo</a><div id="q"></div>`;
 if(s=='words')h+=levels('v')+`<ul class="list">${d.vocab.map((v,i)=>`<li class="word"><b lang="en">${v.e}</b><button data-say="${i}" aria-label="Escuchar ${esc(v.e)}">Oír</button><p>${v.m}</p><p lang="en">${v.x.replace('[','<b>').replace(']','</b>')}</p><p class="muted small">En lugar de: ${v.i}</p></li>`).join('')}</ul>`;
 V.innerHTML=h;
 if(s=='listening'){const f=`audio/${u}-listening.mp3`;sound(f).catch(()=>f).then(x=>{const a=$('#au');if(a)a.src=x})}
 if(['reading','listening','video'].includes(s)){if(!(R&&R.key==u+kind&&R.i<R.ids.length))R={key:u+kind,u,ids:G.items(u,i=>i.k==kind).map(i=>i.id),i:0,ok:0,co:0,xp:0,inline:1};ask()}}
function ranking(){if(!C.on)return V.innerHTML=pending('Ranking');const mo=G.monday(),td=G.day(),ye=G.day(-1),val={week:u=>u.week==mo?u.wk:0,all:u=>u.xp,day:u=>u.cd==td?u.cs:-1}[tab],a=users.filter(u=>tab!='day'||u.cd==td).sort((x,y)=>val(y)-val(x)||y.stars-x.stars||(x.nick<y.nick?-1:1));
 V.innerHTML=`<h1>Ranking</h1><nav class="tabs" aria-label="Periodo">${[['week','Semana'],['all','Total'],['day','Reto del día']].map(([k,n])=>`<a href="#ranking" data-tab="${k}" ${k==tab?'aria-current="page"':''}>${n}</a>`).join('')}</nav>
 ${a.length?`<table><thead><tr><th scope="col">N.º</th><th scope="col">Usuario</th><th scope="col" class="num">Nivel</th><th scope="col" class="num">★</th><th scope="col" class="num">Racha</th><th scope="col" class="num">${tab=='day'?'Aciertos':'XP'}</th></tr></thead><tbody>${a.map(u=>`<tr class="${u.s==me?'me':''}"><td>${1+a.filter(z=>val(z)>val(u)).length}</td><td>${esc(u.nick)}</td><td class="num">${G.levelOf(+u.xp).n}</td><td class="num">${+u.stars}</td><td class="num">${u.last>=ye?+u.streak:0}</td><td class="num">${tab=='day'?+u.cs+'/10':+val(u)}</td></tr>`).join('')}</tbody></table>`:`<p class="muted">${tab=='day'?'Nadie ha hecho todavía el reto de hoy.':'No se ha podido cargar el ranking.'}</p>`}<p class="muted small" style="margin-top:16px">${users.length} de ${C.MAX} usuarios. La semana empieza el lunes.</p>`}
function challenges(msg=''){if(!C.on)return V.innerHTML=pending('Retos');const mine=duels.filter(d=>d.a==me||d.b==me),a=active(),inc=mine.filter(d=>d.st=='pend'&&d.b==me),out=mine.find(d=>d.st=='pend'&&d.a==me),past=mine.filter(d=>['end','no','late'].includes(d.st)),closing=mine.some(d=>d.st=='on'&&Date.now()>=d.end),r=G.record(),rest=users.filter(u=>u.s!=me).sort((x,y)=>x.nick<y.nick?-1:1);
 const my=a?Math.max(G.duelPoints(a.id),a.a==me?a.pa:a.pb):0,his=a?(a.a==me?a.pb:a.pa):0,res=d=>d.st=='no'?'Rechazado o cancelado':d.st=='late'?'Caducado':d.win==''?'Sin puntos':d.win=='='?'Empate':(d.win=='a'?d.a:d.b)==me?'Ganado':'Perdido';
 V.innerHTML=`<h1>Retos</h1><p>Consigue más puntos que tu rival antes de que acabe el tiempo. El ganador suma 50 XP; en caso de empate, 25 para cada uno.</p><p class="error" role="alert">${esc(msg)}</p>
 ${a?`<section class="notice"><div class="row between"><b>En curso</b><span class="muted">Quedan ${left(a.end)}</span></div><div class="score"><div><b>${my}</b>${esc(nick)}</div><span class="muted">–</span><div class="right"><b>${his}</b>${esc(name(other(a)))}</div></div><button class="primary" data-go="duel">Sumar puntos</button><p class="muted small" style="margin-top:8px">Cuenta cualquier ejercicio con su valor completo, una sola vez por reto. Necesitas conexión.</p></section>`:''}
 ${closing?'<p class="notice">Cerrando el último reto…</p>':''}
 ${inc.map(d=>`<section class="notice"><p><b>${esc(name(d.a))}</b> te reta durante ${d.h} h.</p><div class="row"><button class="primary" data-yes="${d.id}" ${a?'disabled':''}>Aceptar</button><button data-no="${d.id}">Rechazar</button></div>${a?'<p class="muted small" style="margin-top:8px">Podrás aceptarlo cuando termine el reto en curso.</p>':''}</section>`).join('')}
 ${out?`<section class="notice"><p>Esperando a que <b>${esc(name(out.b))}</b> acepte. Caduca en ${left(out.at+864e5)}.</p><button data-no="${out.id}">Cancelar</button></section>`:''}
 ${a||out||closing?'':`<h2>Nuevo reto</h2>${rest.length?`<form class="form" id="f-duel"><label>Rival<select id="rival">${rest.map(u=>`<option value="${esc(u.s)}">${esc(u.nick)} · nivel ${G.levelOf(+u.xp).n}</option>`).join('')}</select></label><label>Duración<select id="hours"><option value="1">1 hora</option><option value="6">6 horas</option><option value="24" selected>24 horas</option></select></label><button class="primary">Retar</button></form>`:'<p class="muted">Todavía no hay otros usuarios.</p>'}`}
 <h2>Historial</h2><p class="muted">${r.w} ganados, ${r.l} perdidos, ${r.t} empatados</p>${past.length?`<ul class="list">${past.slice(0,20).map(d=>`<li class="row between"><span>${esc(name(other(d)))} <span class="muted small">${new Date(d.at).toLocaleDateString('es')}</span></span><span>${res(d)}${d.st=='end'?` · ${d.a==me?d.pa:d.pb}–${d.a==me?d.pb:d.pa}`:''}${S.p.du[d.id]?.x?` · +${S.p.du[d.id].x} XP`:''}</span></li>`).join('')}</ul>`:''}`}
function profile(msg=''){const l=G.levelOf(G.xp()),r=G.record();V.innerHTML=`<h1>${me?esc(nick||me):'Perfil'}</h1><p class="error" role="alert">${esc(msg)}</p><div class="stats"><div><b>${l.n}</b>Nivel</div><div><b>${G.xp()}</b>XP</div><div><b>${G.streak()}</b>Días de racha</div><div><b>${G.allStars()}/${UNITS.length*3}</b>Estrellas</div><div><b>${r.w}</b>Retos ganados</div></div><p class="muted">${l.next?`Faltan ${l.next-G.xp()} XP para el nivel ${l.n+1}.`:'Has llegado al nivel máximo.'}</p>
 <h2>Logros</h2><ul class="list">${G.BADGES.map(([n,t,f])=>{const y=f();return`<li class="badge ${y?'':'off'}"><span>${n}<br><span class="muted small">${t}</span></span><span>${y?'Conseguido':'Pendiente'}</span></li>`}).join('')}</ul>
 <h2>Más práctica</h2><p><a href="https://elllo.org/video/B2INT/index.htm" target="_blank" rel="noopener">Vídeos de elllo.org, nivel B2</a> · <a href="https://learnenglish.britishcouncil.org/free-resources/listening/b2" target="_blank" rel="noopener">Listening del British Council, nivel B2</a></p>
 ${isAdmin?`<h2>Administración</h2><form class="form" id="f-code"><label>Código de invitación<input id="code" value="${esc(invite)}" minlength="6" maxlength="40" required></label><button>Guardar código</button></form><ul class="list" style="margin-top:16px">${users.filter(u=>u.s!=me).map(u=>`<li class="row between"><span>${esc(u.nick)}</span><span class="row"><button data-reset="${esc(u.s)}">Restablecer PIN</button><button class="danger" data-del="${esc(u.s)}">Eliminar</button></span></li>`).join('')}</ul>`:''}
 ${me?`<h2>Cuenta</h2><p class="muted">Solo se guardan tu nickname y tu progreso.</p><button data-out>Cerrar sesión</button><details style="margin-top:16px"><summary>Eliminar mi usuario</summary><form class="form" id="f-del" style="margin-top:16px"><p>Se borrarán tu usuario y tu progreso. No se puede deshacer.</p><label>Tu PIN<input id="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="current-password" required></label><button class="danger">Eliminar definitivamente</button></form></details>`:''}`}
// ---------- audio
const urls={};async function sound(f){if(!urls[f]){const r=await fetch(f);if(!r.ok)throw 0;urls[f]=URL.createObjectURL(await r.blob())}return urls[f]}
let clip=null,ct;async function pronounce(u,c){try{clip??=new Audio();const s=await sound(`audio/${u}-vocab.mp3`),go=()=>{clip.currentTime=c[0];clip.play().catch(()=>{});ct=setTimeout(()=>clip.pause(),(c[1]-c[0])*1000)};clearTimeout(ct);if(clip.src!=s){clip.onloadedmetadata=()=>{clip.onloadedmetadata=null;go()};clip.src=s}else go()}catch{}}
// ---------- ejercicios
const start=o=>{if(!o.ids.length)return;R={i:0,ok:0,co:0,xp:0,...o};V.innerHTML=`<p><a href="${R.back}" data-quit>Volver</a></p><h1>${R.title}</h1><div id="q"></div>`;ask();scrollTo(0,0)};
function ask(){const q=$('#q');if(!q)return;if(R.i>=R.ids.length||R.li===0)return finish(q);const it=IT[R.ids[R.i]];cur={it,tr:0,done:0};
 q.innerHTML=`<div class="exercise"><div class="row between small muted"><span>${star(it.s)} ${it.s*10} XP</span>${R.li!=null?`<span>Fallos: ${3-R.li} de 3</span>`:R.co>2?`<span>${R.co} seguidas, +5 XP</span>`:''}<span>${R.i+1} de ${R.ids.length}</span></div>${bar(R.i,R.ids.length)}
 ${it.t=='re'?'<p class="muted small" style="margin-top:16px">Reescribe la frase sin cambiar el significado</p>':''}<p class="question">${it.q.replace('___','_____')}</p>${it.sub?`<p class="muted">${it.sub}</p>`:''}
 ${it.t=='mc'?`<div class="options">${G.shuffle(it.o.map((x,i)=>[x,i])).map(([x,i])=>`<button data-o="${i}">${x}</button>`).join('')}</div>`:`<form id="f-ans"><label>${it.st?`<span lang="en">${it.st}…</span>`:'Tu respuesta'}<input id="a" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="en"></label><div class="row" style="margin-top:12px"><button class="primary">Comprobar</button><button type="button" data-idk>No lo sé</button></div></form>`}<div id="fb" aria-live="polite"></div></div>`}
function resolve(q,own){if(cur.done)return;cur.done=1;const it=cur.it;R.co=q==1?R.co+1:0;const x=G.answer(it,q,R.co,active()?.id);R.xp+=x;if(q)R.ok++;else if(R.li!=null)R.li--;later();
 const sol=it.t=='mc'?it.o[0]:(it.st?it.st+' ':'')+it.a[0].replace(/\bi\b/g,'I').replace(/\bgerman\b/,'German').replace(/\blaura\b/,'Laura').replace(/\bjune\b/,'June');
 document.querySelectorAll('.options button,#f-ans button,#f-ans input').forEach(z=>z.disabled=true);
 $('#fb').innerHTML=`<div class="feedback"><b class="${q?'good':'bad'}">${q?`${q==1?'Correcto':'Correcto al segundo intento'} · +${x} XP`:'Incorrecto'}</b>${q==1&&it.t=='mc'?'':`<p style="margin-top:4px">Solución: <b lang="en">${sol}</b></p>`}<p>${it.w}</p><div class="row"><button class="primary" data-next>Continuar</button>${!q&&own?'<button data-mine>Mi respuesta también es válida</button>':''}</div></div>`;$('[data-next]').focus({preventScroll:true});$('#fb').scrollIntoView({block:'nearest'})}
function finish(q){const n=R.ids.length,pass=R.li!==0;if(!R.end){R.end=1;if(R.kind=='final'&&pass){S.p.bo[R.u]=1;G.give(100);R.xp+=100}if(R.kind=='daily')S.p.ch[G.day()]??=R.ok;G.keep();later()}
 q.innerHTML=`<div class="exercise"><h2 style="margin-top:0">${R.kind=='final'?pass?'Prueba superada':'Prueba no superada':'Sesión terminada'}</h2><p>${R.ok} de ${n} · +${R.xp} XP</p><p class="muted">Los fallos aparecerán en el repaso de mañana.</p><div class="row"><button class="primary" data-again>${R.kind=='daily'?'Ver ranking':R.kind=='duel'?'Ver marcador':'Repetir'}</button><a class="button" href="#inicio">Inicio</a></div></div>`;
 const tr=$('#tr');if(tr)tr.innerHTML=`<h2>Transcripción</h2><div class="text" lang="en">${U[R.u].listening.lines.map(([v,x])=>`<p>${x}</p>`).join('')}</div>`}
// ---------- navegación
const here=()=>location.hash.slice(1)||'inicio';
function route(){const h=here(),[u,s='']=h.split('-');status();nav(u);if(C.on&&!me)return access(err?'in':'new');if(U[u]&&(!s||SECTIONS[s]))unit(u,s);else({ranking,retos:()=>challenges(),perfil:()=>profile()}[u]||home)()}
const live=()=>['ranking','retos'].includes(here())&&!R;
async function reload(){if(!me)return;await refresh();if(!R&&me&&['ranking','retos','inicio'].includes(here())&&!V.contains(document.activeElement?.closest('form')))route();else nav(here().split('-')[0])}
const act=async(b,f)=>{b.disabled=true;try{await f()}catch(e){const p=$('.error');if(p)p.textContent=e.user?e.message:'No se ha podido completar. Inténtalo de nuevo.';b.disabled=false}};
document.addEventListener('click',e=>{const t=e.target.closest('button,a,summary');if(!t)return;const d=t.dataset;
 if(d.access){err='';access(d.access)}
 else if(d.tab){e.preventDefault();tab=d.tab;ranking()}
 else if(d.go=='due')start({title:'Repaso',ids:G.shuffle(G.due()).slice(0,12).map(i=>i.id),back:'#inicio'});
 else if(d.go=='daily')start({title:'Reto del día',kind:'daily',ids:G.daily(),back:'#inicio'});
 else if(d.go=='final')start({title:'Prueba final',kind:'final',u:d.u,li:3,ids:G.shuffle(G.items(d.u,i=>i.s>1&&'gv'.includes(i.k))).slice(0,10).map(i=>i.id),back:'#'+d.u});
 else if(d.go=='duel'){const a=active();if(!a)return route();const used=S.p.dd[a.id]||{};start({title:'Reto en curso',kind:'duel',ids:G.shuffle(G.items(0,i=>'gv'.includes(i.k)&&!used[i.id])).slice(0,12).map(i=>i.id),back:'#retos'})}
 else if(d.run!=null){const u=here().slice(0,2),s=+d.s,k=d.run,a=G.shuffle(G.items(u,i=>(!s||i.s==s)&&(k?i.k==k:'gv'.includes(i.k)))).sort((x,y)=>G.done(x)-G.done(y)).slice(0,12).sort((x,y)=>x.s-y.s);start({title:(k=='g'?'Gramática':k=='v'?'Expresiones':'Práctica mixta')+(s?' '+'★'.repeat(s):''),ids:a.map(i=>i.id),back:'#'+here()})}
 else if(d.o!=null&&!cur.done){const ok=d.o=='0';t.classList.add(ok?'right-answer':'wrong-answer');$('[data-o="0"]').classList.add('right-answer');resolve(ok?1:0)}
 else if('idk'in d)resolve(0);
 else if('mine'in d){S.p.i[cur.it.id].r++;R.ok++;if(R.li!=null)R.li++;G.give(cur.it.s*5);R.xp+=cur.it.s*5;G.keep();later();t.disabled=true;t.textContent='Contada como válida'}
 else if('next'in d){R.i++;ask();$('#a')?.focus({preventScroll:true})}
 else if('again'in d){const r=R;R=null;if(r.kind=='daily'){tab='day';location.hash='#ranking'}else if(r.kind=='duel'){location.hash='#retos';if(here()=='retos')route()}else if(r.inline)route();else start({...r,i:0,ok:0,co:0,xp:0,end:0,li:r.kind=='final'?3:undefined,ids:G.shuffle(r.ids)});push()}
 else if('quit'in d){R=null;if('#'+here()==t.getAttribute('href'))route()}
 else if(d.rate){$('#au').playbackRate=+d.rate;document.querySelectorAll('[data-rate]').forEach(b=>b.setAttribute('aria-pressed',b==t))}
 else if(d.say!=null){const u=here().slice(0,2);pronounce(u,U[u].vocab[d.say].c)}
 else if(d.yes)act(t,async()=>{await refresh();if(active())throw Object.assign(new Error('Ya tienes un reto en curso.'),{user:1});const r=duels.find(x=>x.id==d.yes)?.a;if(duels.some(x=>x.st=='on'&&Date.now()<x.end&&(x.a==r||x.b==r)))throw Object.assign(new Error('Tu rival tiene otro reto en curso. Podrás aceptarlo cuando termine.'),{user:1});await C.reply(d.yes,true);await refresh();route()});
 else if(d.no)act(t,async()=>{await C.reply(d.no,false);await refresh();route()});
 else if('out'in d)act(t,async()=>{await push();await C.logout();me=null;isAdmin=false;users=[];duels=[];R=null;location.hash='#inicio';route()});
 else if(d.reset||d.del){if(!t.dataset.sure){t.dataset.sure=1;t.textContent=d.reset?'Confirmar nuevo PIN':'Confirmar borrado';return}act(t,async()=>{if(d.reset)await C.admin.resetPin(d.reset);else await C.admin.remove(d.del);await refresh();profile();$('.error').textContent=d.reset?`Hecho. ${name(d.reset)} debe entrar cuanto antes con el PIN nuevo que elija.`:'Usuario eliminado.'})}
 else if(t.getAttribute('href')=='#'+here()&&!('tab'in d)){R=null;route()}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target.id,b=e.submitter||e.target.querySelector('button'),val=i=>$('#'+i).value;
 if(f=='f-ans'){const v=val('a');if(!v.trim()||cur.done)return;if(G.isRight(cur.it,v))resolve(cur.tr?.5:1);else if(!cur.tr){cur.tr=1;$('#fb').innerHTML=`<div class="feedback"><b class="bad">Todavía no. Te queda un intento</b><p style="margin:4px 0 0">Pista: ${cur.it.h||cur.it.w}</p></div>`;$('#a').focus()}else resolve(0,cur.it.t=='re')}
 else if(f=='f-new')act(b,async()=>{G.open('local');await enter(await C.register(val('nick'),val('pin'),val('invite'),G.summary()));route()});
 else if(f=='f-in')act(b,async()=>{await enter(await C.login(val('nick'),val('pin')));route()});
 else if(f=='f-duel')act(b,async()=>{const r=val('rival'),h=+val('hours');await refresh();if(duels.some(x=>x.st=='on'&&Date.now()<x.end&&(x.a==r||x.b==r)))throw Object.assign(new Error('Ese usuario ya tiene un reto en curso.'),{user:1});await C.challenge(me,r,h);await refresh();route()});
 else if(f=='f-code')act(b,async()=>{await C.admin.setCode(val('code').trim());invite=val('code').trim();profile('');$('.error').textContent='Código guardado.'});
 else if(f=='f-del')act(b,async()=>{const s=me;await C.removeMe(s,val('pin'));me=null;isAdmin=false;try{localStorage.removeItem('e2-s-'+s)}catch{}err='';location.hash='#inicio';route()})});
addEventListener('hashchange',()=>{if(R&&!R.inline)R=null;route();scrollTo(0,0);if(['ranking','retos'].includes(here()))reload()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='hidden')push();else reload()});
addEventListener('online',()=>{push();reload()});
poll=setInterval(()=>{if(document.visibilityState=='visible'&&me&&(live()||active()))reload()},30000);
// ---------- arranque
try{for(const d of await Promise.all(UNITS.map(async u=>{const r=await fetch(`units/${u}.json`);if(!r.ok)throw 0;return r.json()})))G.loadUnit(d);
 let s=null;if(C.on){try{s=await C.start()}catch{err='No se ha podido conectar. Comprueba la conexión y vuelve a abrir la app.'}}
 if(!C.on)G.open('local');else if(s){me=s;nick=s;G.open(s);route();await enter(s)}
 if(!R)route()}
catch{V.innerHTML='<p>No se ha podido cargar la app. Comprueba la conexión y vuelve a abrirla.</p>'}
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
