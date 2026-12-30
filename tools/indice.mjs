// Genera js/indice.js: la dificultad de cada ejercicio de todas las unidades, para calcular progreso, estrellas y logros
// sin descargar el contenido. Ejecútalo cada vez que cambie units/: node tools/indice.mjs
import fs from 'node:fs';
const dir=new URL('../',import.meta.url),out={};
const ids=fs.readdirSync(new URL('units/',dir)).filter(f=>/^u\d+\.json$/.test(f)).map(f=>f.slice(0,-5)).sort((a,b)=>a.slice(1)-b.slice(1));
for(const u of ids){const d=JSON.parse(fs.readFileSync(new URL(`units/${u}.json`,dir))),s=a=>(a||[]).map(q=>q.s).join('');out[u]=[s(d.grammar),s(d.reading.qs),s(d.listening.qs),s(d.video?.qs),d.vocab.length,...(d.words?[d.words.length]:[])].join('|')}
fs.writeFileSync(new URL('js/indice.js',dir),`// Generado con tools/indice.mjs: no lo edites a mano. Dificultad de gramática | reading | listening | vídeo | n.º de expresiones | n.º de tarjetas de vocabulario, si las hay.\nexport default {\n${Object.entries(out).map(([k,v])=>` ${k}:'${v}'`).join(',\n')}\n};\n`);
console.log(ids.length,'unidades');
