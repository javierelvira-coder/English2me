// Ajustes de este dispositivo: idioma, diseño y tema. L('texto en español','text in English') elige según el idioma.
const read=(k,ok,def)=>{try{const v=localStorage.getItem(E2.key(k));return ok.includes(v)?v:def}catch{return def}},write=(k,v)=>{try{localStorage.setItem(E2.key(k),v)}catch{}};
export let lang=read('e2-lang',['es','en'],'es');
export let theme=read('e2-theme',['light','dark','system'],'system');
export let design=read('e2-design',['vietnam','escocia','paisajes'],'vietnam');
export const L=(es,en)=>lang=='en'?en:es;
export const setLang=v=>{lang=v;write('e2-lang',v);document.documentElement.lang=v};
// El diseño y el tema guardados se aplican antes de pintar en index.html; aquí, al cambiarlos.
export const setTheme=v=>{theme=v;write('e2-theme',v);window.e2look?.(design,v)};
export const setDesign=v=>{design=v;write('e2-design',v);window.e2look?.(v,theme)};
document.documentElement.lang=lang;
