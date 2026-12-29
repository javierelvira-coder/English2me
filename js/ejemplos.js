// Solo en pruebas y sin Firebase: usuarios e issues ficticios para ver la pestaña Admin.
// Viven en memoria: al recargar vuelven a su estado inicial. Con Firebase conectado no se usan.
import * as C from './cloud.js';
import {IT,day,monday} from './store.js';
import version from './version.js';
const cut=(a,f)=>{const i=a.findIndex(f);return i<0?null:a.splice(i,1)[0]};
export function load(){
 const user=(s,xp)=>({s,nick:s,xp,wk:xp,week:monday(),stars:0,streak:1,last:day(),cd:'',cs:0,w:0,l:0,t:0}),users=[user('test1',40),user('test2',0)],blocks=[];
 const it=IT['u1-g0'],issue=(n,s,why,det,days,o={})=>({id:`${s}-ejemplo-${n}`,n,s,why,det,ex:'',q:'',ans:'',ver:version,dev:'Android Chrome 390×844',st:'new',at:Date.now()-days*864e5,...o});
 const issues=[issue(2,'test2','load','test2: issue ficticio sobre la app.',4),issue(1,'test1','key','test1: issue ficticio sobre un ejercicio.',0,{ex:it.id,q:it.q,ans:it.o?.[1]||''})];
 let code='codigo-de-ejemplo';const block=s=>blocks.find(b=>b.s==s);
 const wipe=s=>{cut(users,u=>u.s==s);cut(blocks,b=>b.s==s);while(cut(issues,i=>i.s==s));};
 Object.assign(C.admin,{code:async()=>code,setCode:async c=>{code=c},resetPin:async()=>{},remove:async s=>wipe(s),issues:async()=>issues,blocks:async()=>blocks,
  state:async(id,st)=>{issues.find(i=>i.id==id).st=st},drop:async id=>{cut(issues,i=>i.id==id)},
  mute:async(s,r)=>{const b=block(s);if(b)b.r=r;else blocks.push({s,a:false,r})},
  bar:async s=>{const u=cut(users,x=>x.s==s),b=block(s);if(b)Object.assign(b,{a:true,u});else blocks.push({s,a:true,r:false,u})},
  unbar:async s=>{const b=block(s);users.push(b.u);b.a=false;delete b.u}});
 return{users,issues,blocks,code}}
