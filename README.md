# English2me

Web app para practicar inglés de 1º de Bachillerato: gramática, reading, listening, vídeo y expresiones, con ejercicios de una a tres estrellas, ranking y retos entre un máximo de 15 usuarios. Sin compilación: GitHub Pages publica `main` (producción) y `dev` (preproducción, en `/dev/`) con `.github/workflows/publicar.yml`.

| Ruta | Qué contiene |
|---|---|
| `index.html` | Estructura |
| `fonts/` | Tipografías, con su licencia |
| `css/styles.css` | Estilos comunes |
| `css/designs.css`, `img/` | Los tres diseños que se eligen en Ajustes y sus imágenes |
| `js/app.js` | Pantallas y eventos |
| `js/i18n.js` | Idioma, diseño y tema de cada dispositivo |
| `js/store.js` | Lógica de juego y progreso |
| `js/cloud.js`, `js/config.js` | Usuarios, ranking y retos (Firebase) |
| `firestore.rules` | Seguridad de la base de datos |
| `units/`, `audio/` | Contenido y audios (voces sintéticas Piper) |
| `vendor/firebase.js` | SDK de Firebase 13.5.1 (auth + firestore/lite), empaquetado con esbuild |
| `sw.js` | Funcionamiento sin conexión |

- Activar usuarios, ranking y retos: [docs/SETUP.md](docs/SETUP.md)
- Rediseño: [docs/DESIGN.md](docs/DESIGN.md)

## Añadir una unidad

1. Copia un fichero de `units/`, cambia `id` y el contenido. Cada ejercicio lleva `s` (1 a 3 estrellas) y `t`: `mc` opciones, con la correcta la primera; `gap` hueco; `re` reescribir. Son 12 expresiones por unidad, cada una con su transcripción fonética británica en `p`, sin barras.
2. Añade sus audios en `audio/`. En `vocab`, `c` es el inicio y el fin de cada expresión, en segundos.
   Las frases de gramática no llevan audio: las lee la voz inglesa del dispositivo.
3. Crea su versión inglesa en `units/en/`: mismas posiciones que el original, con `[explicación, pista]` cuando el ejercicio lleva pista.
4. Añade el identificador a `UNITS` en `js/store.js` y los ficheros a `FILES` en `sw.js`, y sube `VERSION`.

Los identificadores de los ejercicios dependen de su posición: añade los nuevos al final para no alterar el progreso guardado.

Los vídeos se enlazan a elllo.org y no se copian aquí.
