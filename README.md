# English2me

Juego web para practicar inglés de 1º de Bachillerato: gramática, reading, listening, vídeos y expresiones, con ejercicios de una a tres estrellas.

- `index.html`: la app completa, sin dependencias ni compilación.
- `units/u1.json` … `u4.json`: el contenido de cada unidad.
- `audio/`: listening y pronunciación de las expresiones (voces sintéticas Piper).
- `sw.js`: funcionamiento sin conexión.

## Añadir una unidad

1. Copia un fichero de `units/`, cambia `id` y el contenido. Cada ejercicio lleva `s` (1 a 3 estrellas) y `t` (`mc` opciones, con la correcta la primera; `gap` hueco; `re` reescribir).
2. Añade sus audios en `audio/` (`c` marca el inicio y el fin de cada expresión, en segundos).
3. Añade el identificador a `UN` en `index.html` y los ficheros a `FILES` en `sw.js`, y sube `VERSION`.

El autobús de la portada tiene cuatro ventanas: a partir de la quinta unidad hay que ampliarlo.

Los nombres y el progreso se guardan solo en cada navegador. No hay datos personales en el repositorio. Los vídeos se enlazan a elllo.org y no se copian aquí.
