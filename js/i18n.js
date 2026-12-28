// Ajustes de este dispositivo: idioma y tema. L('texto en español','text in English') elige según el idioma.
const read=(k,ok,def)=>{try{const v=localStorage.getItem(k);return ok.includes(v)?v:def}catch{return def}},write=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
export let lang=read('e2-lang',['es','en'],'es');
export let theme=read('e2-theme',['light','dark','system'],'system');
export const L=(es,en)=>lang=='en'?en:es;
export const setLang=v=>{lang=v;write('e2-lang',v);document.documentElement.lang=v};
// El tema guardado se aplica antes de pintar en index.html; aquí, al cambiarlo.
export const setTheme=v=>{theme=v;write('e2-theme',v);window.e2theme?.(v)};
document.documentElement.lang=lang;
