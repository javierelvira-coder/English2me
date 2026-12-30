// Reportes de problemas: formulario, lista del usuario y panel del administrador. La red está en cloud.js.
import * as C from './cloud.js';
import * as I from './i18n.js';
import {IT,U,where} from './store.js';
import version from './version.js';
const L=I.L,esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),DAY=864e5;
const CONTENT=['key','text','expl','media'],APP=['load','points','duels','look','other'];
const why=k=>({key:L('Respuesta mal corregida','Answer marked wrongly'),text:L('Texto con errores','Mistakes in the text'),expl:L('Explicación confusa','Confusing explanation'),media:L('Audio o vídeo','Audio or video'),load:L('No carga o se bloquea','Does not load or freezes'),points:L('Puntos o racha','Points or streak'),duels:L('Retos','Duels'),look:L('Se ve mal','Looks wrong'),other:L('Otro problema','Another problem')})[k]||k;
const STATES=['new','dev','ok','ign'];
// El usuario ve «Cerrado» donde el administrador ve «Ignorado».
const state=(k,admin)=>({new:L('Nuevo','New'),dev:L('En desarrollo','In progress'),ok:L('Resuelto','Resolved'),ign:admin?L('Ignorado','Ignored'):L('Cerrado','Closed')})[k]||k;
const states=k=>({new:L('Nuevos','New'),dev:L('En desarrollo','In progress'),ok:L('Resueltos','Resolved'),ign:L('Ignorados','Ignored')})[k];
const tag=(k,admin)=>`<span class="tag ${k}">${state(k,admin)}</span>`;
const date=t=>new Date(t).toLocaleDateString(L('es','en-GB'),{day:'numeric',month:'short',year:'numeric'});
const isOpen=i=>i.st=='new'||i.st=='dev',days=i=>Math.max(0,Math.floor((Date.now()-i.at)/DAY));
const age=i=>isOpen(i)?days(i)<1?L('Hoy','Today'):days(i)==1?L('1 día','1 day'):L(`${days(i)} días`,`${days(i)} days`):'–';
const plain=h=>{const t=document.createElement('template');t.innerHTML=h;return t.content.textContent.replace(/\s+/g,' ').trim()};
const place=id=>{const u=id.split('-')[0];if(!U[u])return id;const{p,n,opt}=where(u);return L(`${p.name} / ${opt?'Opcional':'Unidad'} ${n} / Ejercicio ${id}`,`${p.name} / ${opt?'Optional':'Unit'} ${n} / Exercise ${id}`)};
const device=()=>{const a=navigator.userAgent,s=/Android/.test(a)?'Android':/iPhone|iPad/.test(a)?'iOS':/Windows/.test(a)?'Windows':/Mac/.test(a)?'Mac':/Linux|CrOS/.test(a)?'Linux':'Otro',b=/Edg\//.test(a)?'Edge':/Firefox/.test(a)?'Firefox':/Chrome|CriOS/.test(a)?'Chrome':/Safari/.test(a)?'Safari':'';return`${s} ${b} ${innerWidth}×${innerHeight}`.slice(0,40)};
// ---------- formulario, en una ventana sobre la pantalla para no perder el ejercicio
let box,ctx,user,sent=()=>{};
export const busy=()=>!!box?.open;
export const close=()=>box?.open&&box.close();
export function open(s,cur,done){user=s;sent=done;ctx=cur?{ex:cur.it.id,q:plain(cur.it.q+(cur.it.sub?` (${cur.it.sub})`:'')).slice(0,300),ans:String(cur.ans||'').slice(0,120)}:{ex:'',q:'',ans:''};
 if(!box){box=document.createElement('dialog');box.className='report';box.setAttribute('aria-labelledby','report-t');document.body.append(box);
  box.addEventListener('click',e=>{if(e.target==box||e.target.closest('[data-shut]'))close()});
  box.addEventListener('submit',e=>{e.preventDefault();e.stopPropagation();send()});
  box.addEventListener('input',e=>{if(e.target.id=='det')box.querySelector('#left').textContent=200-e.target.value.length})}
 const group=(t,a)=>`<optgroup label="${t}">${a.map(k=>`<option value="${k}">${why(k)}</option>`).join('')}</optgroup>`;
 box.innerHTML=`<form><h2 id="report-t">${L('Reportar un problema','Report a problem')}</h2>${ctx.ex?`<p class="muted">${L('Se enviará junto con este ejercicio y tu respuesta.','This exercise and your answer will be sent with it.')}</p>`:''}
 <label>${L('Qué pasa','What is wrong')}<select id="why" name="why" required><option value="">${L('Elige un motivo','Choose a reason')}</option>${ctx.ex?group(L('En el ejercicio','In the exercise'),CONTENT)+group(L('En la app','In the app'),APP):group(L('En la app','In the app'),APP)+group(L('En el contenido','In the content'),CONTENT)}</select></label>
 <label style="margin-top:16px">${L('Detalle, si quieres','Details, if you like')}<textarea id="det" rows="3" maxlength="200"></textarea></label><p class="muted small between row"><span>${L('No escribas nombres ni datos personales.','Do not write names or personal details.')}</span><span>${L('Quedan','Left:')} <span id="left">200</span></span></p>
 <p class="error" role="alert"></p><div class="row"><button class="primary">${L('Enviar','Send')}</button><button type="button" data-shut>${L('Cancelar','Cancel')}</button></div></form>`;
 box.showModal();box.scrollTop=0}
async function send(){const f=box.querySelector('form'),b=f.querySelector('.primary'),m=f.querySelector('.error');b.disabled=true;m.textContent='';
 try{const n=await C.report(user,{why:f.why.value,det:f.querySelector('#det').value.trim(),...ctx,ver:version,dev:device()});
  box.innerHTML=`<h2 id="report-t">${L('Reporte enviado','Report sent')}</h2><p role="status">${L(`Es el número ${n}. Puedes ver su estado en Perfil.`,`It is number ${n}. You can see its status in Profile.`)}</p><button class="primary" data-shut>${L('Cerrar','Close')}</button>`;box.querySelector('button').focus();sent()}
 catch(e){m.textContent=e.message;b.disabled=false}}
// ---------- usuario
export const mine=(list,muted)=>`<a class="back" href="#perfil">${L('Perfil','Profile')}</a><h1>${L('Problemas reportados','Reported problems')}</h1><p class="muted">${L('Aquí ves en qué estado está cada uno. Si el problema está en un ejercicio, repórtalo desde ese ejercicio.','Here you can see the status of each one. If the problem is in an exercise, report it from that exercise.')}</p>
 ${muted?`<p class="notice">${C.MUTED()}</p>`:`<button class="primary" data-report>${L('Reportar un problema','Report a problem')}</button>`}
 ${!list?`<p class="muted" style="margin-top:24px">${L('No se han podido cargar tus reportes. Comprueba la conexión.','Your reports could not be loaded. Check your connection.')}</p>`:list.length?`<ul class="badges" style="margin-top:24px">${list.map(i=>`<li><span><b>${why(i.why)}</b><br><span class="muted small">${L('N.º','No.')} ${i.n}, ${date(i.at)}</span></span>${tag(i.st)}</li>`).join('')}</ul>`:`<p class="muted" style="margin-top:24px">${L('No has reportado ningún problema.','You have not reported any problems.')}</p>`}`;
// ---------- administrador
export const fresh=list=>(list||[]).filter(i=>i.st=='new').length;
const failed=()=>`<p class="notice">${L('No se han podido cargar los issues. Comprueba la conexión y que las reglas nuevas estén publicadas en Firebase.','The issues could not be loaded. Check your connection and that the new rules are published in Firebase.')}</p>`;
const range=a=>{const top=Math.max(1,...a.map(x=>x[1]));return`<ul class="bars">${a.map(([t,n,c,type])=>`<li><${type?`button data-only="open" data-type="${type}"`:'span'}>${t}</${type?'button':'span'}><b>${n}</b><progress class="${c}" max="${top}" value="${n}" aria-hidden="true"></progress></li>`).join('')}</ul>`};
// total es el último número asignado; con él se sabe cuántos se han borrado.
export function dashboard(list,total){if(!list)return failed();const all=Math.max(total||0,list.length),gone=all-list.length;if(!all)return`<h2>Issues</h2><p class="muted">${L('Nadie ha reportado ningún problema.','Nobody has reported any problems.')}</p>`;
 const op=list.filter(isOpen),n=f=>op.filter(f).length,ex={};for(const i of list)if(i.ex)ex[i.ex]=(ex[i.ex]||0)+1;const worst=Object.entries(ex).sort((a,b)=>b[1]-a[1]).slice(0,5),q=[...STATES.map(k=>[k,list.filter(i=>i.st==k).length,states(k)]),['del',gone,L('Borrados','Deleted')]];
 return`<h2>Issues</h2><div class="panel1"><h3>${L(all==1?'1 recibido':`${all} recibidos`,`${all} received`)}</h3><div class="stack" aria-hidden="true">${q.filter(x=>x[1]).map(([k,v])=>`<i class="st-${k}" style="flex-grow:${v}"></i>`).join('')}</div>
 <div class="legend">${q.map(([k,v,t])=>k=='del'?`<div><b>${v}</b><span><i class="st-${k}" aria-hidden="true"></i>${t}</span></div>`:`<button data-only="${k}"><b>${v}</b><span><i class="st-${k}" aria-hidden="true"></i>${t}</span></button>`).join('')}</div></div>
 <div class="trio"><section class="panel1"><h3>${L('Antigüedad de los abiertos','Age of open issues')}</h3>${range([[L('0 a 2 días','0 to 2 days'),n(i=>days(i)<3),'ok'],[L('3 a 7 días','3 to 7 days'),n(i=>days(i)>2&&days(i)<8),'dev'],[L('Más de 7 días','Over 7 days'),n(i=>days(i)>7),'late']])}</section>
 <section class="panel1"><h3>${L('Tipo de los abiertos','Type of open issues')}</h3>${range([[L('Contenido','Content'),n(i=>CONTENT.includes(i.why)),'new','content'],['App',n(i=>APP.includes(i.why)),'new','app']])}</section>
 ${worst.length?`<section class="panel1"><h3>${L('Ejercicios más reportados','Most reported exercises')}</h3>${range(worst.map(([k,v])=>[esc(place(k)),v,'']))}</section>`:''}</div>`}
export const filter={st:'',type:''};
const kept=i=>(!filter.st||(filter.st=='open'?isOpen(i):i.st==filter.st))&&(!filter.type||(filter.type=='app'?APP:CONTENT).includes(i.why));
export function table(list,name){if(!list)return failed();const a=list.filter(kept),sel=(id,t,o)=>`<label>${t}<select id="${id}" data-filter="${id.slice(2)}">${o.map(([v,x])=>`<option value="${v}" ${v==filter[id.slice(2)]?'selected':''}>${x}</option>`).join('')}</select></label>`;
 return`<div class="filters">${sel('f-st',L('Estado','Status'),[['',L('Todos','All')],['open',L('Abiertos','Open')],...STATES.map(k=>[k,state(k,1)])])}${sel('f-type',L('Tipo','Type'),[['',L('Todos','All')],['content',L('Contenido','Content')],['app','App']])}</div>
 ${a.length?`<table class="issues"><thead><tr><th scope="col">Id</th><th scope="col">Nickname</th><th scope="col">${L('Fecha','Date')}</th><th scope="col">Issue</th><th scope="col">${L('Estado','Status')}</th><th scope="col" class="num">${L('Antigüedad','Age')}</th></tr></thead><tbody>${a.map(i=>`<tr><td>${i.n}</td><td>${esc(name(i.s))}</td><td>${date(i.at)}</td><td><a href="#admin-issue-${i.n}">${esc(why(i.why))}</a></td><td>${tag(i.st,1)}</td><td class="num">${age(i)}</td></tr>`).join('')}</tbody></table>`:`<p class="muted">${list.length?L('Ningún issue cumple estos filtros.','No issues match these filters.'):L('Nadie ha reportado ningún problema.','Nobody has reported any problems.')}</p>`}`}
export function detail(list,n,name){if(!list)return failed();const i=list.find(x=>x.n==n),back=`<a class="back" href="#admin-issues">${L('Todos los issues','All issues')}</a>`;if(!i)return back+`<p class="notice">${L('Este issue ya no existe.','This issue no longer exists.')}</p>`;
 const it=IT[i.ex],row=(t,v)=>v?`<div><dt>${t}</dt><dd>${v}</dd></div>`:'',en=x=>`<span lang="en">${esc(x)}</span>`;
 return`${back}<h2 style="margin-top:8px">${L('N.º','No.')} ${i.n}. ${esc(why(i.why))}</h2><dl class="facts">${row('Nickname',esc(name(i.s)))}${row(L('Fecha','Date'),`${date(i.at)}${isOpen(i)?` (${age(i).toLowerCase()})`:''}`)}${row(L('Detalle','Details'),esc(i.det))}${row(L('Ejercicio','Exercise'),i.ex&&esc(place(i.ex)))}${row(L('Enunciado','Question'),i.q&&en(i.q))}${row(L('Su respuesta','Their answer'),i.ans&&en(i.ans))}${row(L('Solución actual','Current answer'),it&&en(plain(it.t=='mc'?it.o[0]:it.a[0])))}${row(L('Versión y dispositivo','Version and device'),esc(`${i.ver}, ${i.dev}`))}</dl>
 ${it?`<button data-try="${esc(i.ex)}">${L('Abrir el ejercicio','Open the exercise')}</button>`:''}
 <div class="form" style="margin-top:24px"><label>${L('Estado','Status')}<select id="st" data-state="${esc(i.id)}">${STATES.map(k=>`<option value="${k}" ${k==i.st?'selected':''}>${state(k,1)}</option>`).join('')}</select></label></div>
 <div class="row" style="margin-top:24px"><button class="danger" data-drop="${esc(i.id)}">${L('Borrar issue','Delete issue')}</button><a href="#admin-usuarios">${L('Gestionar al usuario','Manage the user')}</a></div>`}
