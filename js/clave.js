// Puerta de la versión de pruebas (/dev/). La real no la usa.
// clave.json lo genera publicar.yml a partir del secreto DEV_CLAVE: lleva una huella, nunca la clave. Sin él, se queda cerrada.
// Evita curiosos y confusiones; no oculta el código, que es público.
import {L} from './i18n.js';
const K=E2.key('e2-clave'),hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join(''),utf=s=>new TextEncoder().encode(s);
const load=()=>{try{return localStorage.getItem(K)}catch{return null}},keep=v=>{try{localStorage.setItem(K,v)}catch{}};
const print=async t=>hex(await crypto.subtle.digest('SHA-256',utf(t)));
const derive=async(p,c)=>hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:utf(c.sal),iterations:c.vueltas},await crypto.subtle.importKey('raw',utf(p),'PBKDF2',false,['deriveBits']),256));
export async function abrir(){let c=null,saved=load();
 try{const r=await fetch('clave.json',{cache:'no-store'});if(r.ok)c=await r.json()}catch{if(saved)return}
 if(c&&saved&&await print(saved)==c.huella)return;
 document.body.classList.add('focus');const V=document.querySelector('#view');
 V.innerHTML=`<h1>${L('Versión de pruebas','Test version')}</h1><p>${L('Aquí se prueban los cambios antes de publicarlos. Tus puntos y tus amigos están en la app.','Changes are tested here before they are released. Your points and friends are in the app.')}</p><p style="margin-top:16px"><a class="button primary" href="../">${L('Ir a Untidy English','Go to Untidy English')}</a></p>
 ${c?`<form class="form" id="f-clave" style="margin-top:40px"><label>${L('Clave de acceso','Access password')}<input id="clave" type="password" autocomplete="current-password" required></label><p class="error" role="alert"></p><button>${L('Entrar en pruebas','Enter test version')}</button></form>`:`<p class="muted" style="margin-top:40px">${L('El acceso está cerrado.','Access is closed.')}</p>`}`;
 if(!c)return new Promise(()=>{});
 return new Promise(ok=>{const f=V.querySelector('form'),b=f.querySelector('button');f.addEventListener('submit',async e=>{e.preventDefault();e.stopPropagation();b.disabled=true;const d=await derive(f.clave.value,c);
  if(await print(d)==c.huella){keep(d);document.body.classList.remove('focus');V.innerHTML='';ok()}else{f.querySelector('.error').textContent=L('La clave no es correcta.','The password is not correct.');b.disabled=false;f.clave.select()}})})}
