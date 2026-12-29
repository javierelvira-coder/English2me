// Aviso de versión nueva. Compara la versión cargada con la publicada; nunca interrumpe un ejercicio ni recarga por su cuenta.
import mine from './version.js';
import {L} from './i18n.js';
let found=null,skip=null,last=0,busy=()=>false,before=async()=>{};
const box=document.querySelector('#update');
export const show=()=>{const on=found&&found!=skip&&!busy();if(!on){if(!box.hidden){box.hidden=true;box.textContent=''}return}
 const key=found+L('es','en');if(!box.hidden&&box.dataset.key==key)return;box.dataset.key=key;box.hidden=false;
 box.innerHTML=`<div class="wrap"><span>${L('Hay una versión nueva.','A new version is available.')}</span><button data-update="now">${L('Actualizar','Update')}</button><button data-update="later" aria-label="${L('Ahora no','Not now')}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>`};
export async function check(){if(document.visibilityState!='visible'||Date.now()-last<6e4)return;last=Date.now();
 try{const r=await fetch(`js/version.js?${last}`,{cache:'no-store'});if(!r.ok)return;const v=(await r.text()).match(/export default '([\w.-]+)'/)?.[1];found=v&&v!=mine?v:null;show()}catch{}}
export function init(o){busy=o.busy;before=o.before;
 box.addEventListener('click',async e=>{const d=e.target.closest('[data-update]')?.dataset.update;if(!d)return;e.stopPropagation();if(d=='later'){skip=found;return show()}
  e.target.disabled=true;const wait=ms=>new Promise(r=>setTimeout(r,ms));
  // Guarda y renueva los ficheros antes de recargar, para que el navegador no use copias antiguas.
  await Promise.race([before().catch(()=>{}),wait(4000)]);
  const files=[...new Set(['./',...performance.getEntriesByType('resource').map(x=>x.name.split('?')[0]).filter(x=>x.startsWith(location.origin)&&/\.(js|css|json)$/.test(x))])];
  await Promise.race([Promise.allSettled(files.map(f=>fetch(f,{cache:'reload'}))),wait(6000)]);location.reload()});
 check();setInterval(check,3e5);document.addEventListener('visibilitychange',check);addEventListener('online',check)}
