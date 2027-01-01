# Untidy English

Web app para practicar inglés por paths, del A1 al C1, con ESO, Bachillerato e inglés profesional: gramática, reading, listening, vídeo y expresiones, con ejercicios de una a tres estrellas, ranking y retos. El administrador fija el máximo de usuarios, 15 de serie y 40 como tope. Sin compilación: GitHub Pages publica `main` (producción) y `dev` (preproducción, en `/dev/`) con `.github/workflows/publicar.yml`.

| Ruta | Qué contiene |
|---|---|
| `index.html` | Estructura |
| `fonts/` | Tipografías, con su licencia |
| `css/styles.css` | Estilos comunes |
| `css/designs.css`, `img/` | Los tres diseños que se eligen en Ajustes y sus imágenes |
| `js/app.js` | Pantallas y eventos |
| `js/i18n.js` | Idioma, diseño y tema de cada dispositivo |
| `js/paths.js` | Los nueve paths: fichas, reglas para el usuario y títulos de todas las unidades |
| `js/store.js` | Lógica de juego, reglas de los paths y progreso |
| `js/cloud.js`, `js/config.js` | Usuarios, ranking y retos (Firebase) |
| `js/privacy.js` | Texto de privacidad, créditos y casillas del registro |
| `firestore.rules` | Seguridad de la base de datos |
| `units/`, `audio/` | Contenido y audios (voces sintéticas, ver «Voces») |
| `vendor/firebase.js` | SDK de Firebase 13.5.1 (auth + firestore/lite), empaquetado con esbuild |
| `sw.js` | Funcionamiento sin conexión |

- Activar usuarios, ranking y retos: [docs/SETUP.md](docs/SETUP.md)
- Rediseño: [docs/DESIGN.md](docs/DESIGN.md)

## Añadir una unidad

1. Copia un fichero de `units/`, cambia `id` y el contenido. Cada ejercicio lleva `s` (1 a 3 estrellas) y `t`: `mc` opciones, con la correcta la primera; `gap` hueco; `re` reescribir. En gramática, `n` es el punto de teoría (0 a 3) que se repasa tras dos fallos. Son 12 expresiones por unidad, cada una con su transcripción fonética británica en `p`, sin barras.
2. Añade sus audios en `audio/`. En `vocab`, `c` es el inicio y el fin de cada expresión, en segundos.
   - `words` es opcional: 15 palabras con `e` (inglés), `p` (fonética), `m` (traducción), `d` (definición en inglés), `x` (ejemplo, con la palabra entre corchetes) y `c` (corte en `audio/uN-words.mp3`). Con `g:1` sale también en «Palabras difíciles» del reading; con `g:2`, solo al terminar sus preguntas, porque es la respuesta de una. Sin `words`, la unidad no enseña la sección Vocabulario.
   Las frases de gramática no llevan audio: las lee la voz inglesa del dispositivo.
3. Crea su versión inglesa en `units/en/`: mismas posiciones que el original, con `[explicación, pista]` cuando el ejercicio lleva pista.
4. Añade el identificador a su unidad en `js/paths.js`, los dos JSON a `FILES` en `sw.js` y sus imágenes (`data-u`) en `css/designs.css`, y sube `VERSION`. Los audios no van en `FILES`: la app guarda los del path activo.

Cada unidad necesita 12 ejercicios de gramática, 5 de reading, 5 de listening y 12 expresiones: `steps()` (`js/store.js`) los reparte en siete pasos.

Los identificadores de los ejercicios dependen de su posición: añade los nuevos al final para no alterar el progreso guardado.

Cada vídeo lleva 5 preguntas y `embed`, la dirección del reproductor de Vimeo o YouTube. No se copian aquí: son de elllo.org, se cargan solo al pulsar «Ver vídeo» y siempre se enlaza su página.

En las explicaciones en español, el inglés va entre `<i lang="en">` y `</i>` para que salga en su letra. Las etiquetas quedan fuera de las comillas de una cita.

## Privacidad y créditos

El texto está en `js/privacy.js`, en español e inglés. `TERMS` es su versión: si cambia lo que se guarda, para qué o quién lo ve, súbela y todos los usuarios tendrán que aceptarlo de nuevo. Al guardar un dato nuevo, actualiza el texto y bórralo también en `wipe()` (`js/cloud.js`). `OWNER` es la persona responsable.

## Revisar contenido

En `/dev/` hay un modo revisión, activado de serie: abre todas las unidades, no guarda nada y añade a cada unidad la página `#revisar-uN`, con todos los ejercicios y sus soluciones. Se apaga en Perfil para probar las reglas reales. En producción no existe.

## Voces

Sintetizadas con [Piper](https://github.com/OHF-Voice/piper1-gpl): `alba` (Centre for Speech Technology Research, Universidad de Edimburgo, CC BY 4.0), `cori` (grabaciones de LibriVox, dominio público) y los hablantes p226, p252, p274 y p300 de `vctk` ([corpus VCTK 0.92](https://datashare.ed.ac.uk/handle/10283/3443), CC BY 4.0). No uses `alan`: su licencia no es libre.

Las palabras sueltas de Vocabulario (`audio/uN-words.mp3`) usan sobre todo [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0) con voces británicas, porque Piper se come la primera consonante cuando la palabra va sola.
