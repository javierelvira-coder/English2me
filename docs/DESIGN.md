# Diseño

Público: estudiantes de 16 a 18 años, en móvil, tableta y ordenador. Estilo **minimalista y sobrio, nada infantil**: sin mascotas, ilustraciones ni exclamaciones.

## Ideas que sostienen el diseño

- **Hoy propone una sola cosa.** `next()` elige el siguiente paso del path activo: ejercicios nuevos, fallos por recuperar o, al terminar, otro path. El paso, la parte y los minutos van en una línea con tramos (`stepLine`), justo encima del botón. El objetivo del día va después. El repaso y el resto, en una lista discreta.
- **El inglés se lee en Source Serif 4, siempre con `lang="en"`; la interfaz, en Schibsted Grotesk.** Dentro de una explicación en español va además en cursiva. Las dos están en `fonts/` con su licencia (OFL).
- **La frase se completa.** Al responder, el hueco se rellena con la solución marcada en amarillo, y la explicación sale en un panel. En móvil el panel queda fijo abajo y «Continuar» no cambia de sitio.
- **Al terminar se ve lo que has fallado**, con la frase corregida. No se repiten en el momento: vuelven tras otros 10 ejercicios.
- **La unidad se nombra siempre como «Path / Unidad»** (`trail` y `crumb`), salvo en listas donde el path ya es el título.
- **Los números van en cifra** en la interfaz.
- **Las filas con flecha se abren**; las que no la llevan solo informan.
- **El amarillo marca lo que aprendes y lo tuyo**: la expresión, la solución, la frase que da la respuesta, los XP ganados. El marcador de retos y tu fila del ranking usan los colores de cada diseño (`--you`).
- **Lo cerrado va en segundo plano.** Una unidad cerrada (`ucard`) lleva candado y cuándo se abre, sin ceros ni filas. Lo mismo en Paths: primero los que se pueden empezar.
- **La unidad enseña su meta**: una barra con lo que está bien y una marca donde se supera.
- **En Escocia la tela es un adorno y se ve siempre entera.** El avance va en una barra normal: una tela a medias parecía una imagen rota.
- **En Listening, el audio queda fijo arriba en móvil** mientras se responde.
- **Tamaños de letra:** 14, 16, 18, 20, 24, 32 y 44, más 12 y 13 en contadores y menú inferior. Solo los títulos grandes crecen con la pantalla.
- **En Hoy, la foto se reconoce siempre.** El velo cubre solo el texto y cuelga de él, así que crece con los títulos largos. Nunca un velo oscuro sobre toda la foto.
- **Tres diseños, una sola estructura.** La persona elige Vietnam (por defecto), Escocia o Paisajes en Ajustes. Cambian la imagen, los colores y la composición, no el contenido.
- **El avance se da en porcentajes** sobre los ejercicios resueltos, sin contar el vídeo (`upct`, `ppct`). Las estrellas van aparte y piden el 80 %.
- **En Reading, texto y pregunta se ven a la vez**: en columnas desde 760 px y, en móvil, con la pregunta en un panel que sube desde abajo.
- **El saludo de Hoy va siempre en inglés**, con el nickname y un solo dato. Los textos y sus condiciones están en `js/greetings.js`; en pruebas se ven todos en `#saludos`.
- **Pocas lecturas y escrituras.** Se envía cada 15 minutos (10 con un reto) y al salir; se consulta al abrir Retos o Ranking y cada 10 minutos. Ahí se ve la antigüedad del dato y «Actualizar». Los tiempos están al principio de «sincronización», en `app.js`.
- **En ordenador la cabecera queda fija** y toma fondo al bajar (`scrolled` en `<html>`). La ruta, las pestañas y la barra de pruebas se desplazan.
- **Los textos largos (`.text`) van justificados** desde 760 px; en móvil, no.
- **En Admin, cada estado tiene su color** (`--st-*`), siempre con número y texto.
- **El vídeo empieza sin subtítulos.** El botón para activarlos sale solo si el reproductor de Vimeo dice que los tiene en inglés.
- **Durante una sesión desaparece el menú.**

Cortes: 760 px (tableta) y 960 px (ordenador, menú arriba).

## Dónde tocar

- `css/styles.css`: tipografía, espacio y componentes comunes a los tres diseños.
- `css/designs.css`: variables de color y radio de cada diseño, imagen de fondo y composición propia (secciones 6, 7 y 8).
- `img/`: `vietnam`, `arrozal` y `escocia` (fotos creadas con IA; `-w` es la versión apaisada), `paisaje-u1…u4` (unidades 1 a 4; las demás las reutilizan con otro tono), `tela-1…4` (tejidos de Escocia) y `mini-*` (muestras de Ajustes).
- Logo: un bocadillo sobre folios, de la familia del icono de UntidyDesk. Tres folios en el icono del móvil y en la cabecera en móvil y tableta; dos en ordenador y en la pestaña, donde tres se emborronan. En la cabecera va dibujado en `index.html`, delante del nombre, y cambia con el tema. `icons/untidy.svg` y `untidy-192.png` son la pestaña; `icons/untidy-app-*.png`, el icono del móvil.
- `js/app.js`: el HTML de cada pantalla está en su función: `landing`, `access`, `home`, `units`, `unit`, `ranking`, `challenges`, `profile`, `ask`, `resolve`, `finish`.
- `js/paths.js`: textos de los paths.
- No hace falta tocar `store.js`, `cloud.js` ni `firestore.rules`.

## Pantallas

| Hash | Contenido |
|---|---|
| (sin sesión) | Portada: qué es la app, crear usuario, entrar o probar tres ejercicios sin guardar nada. Con sesión no se ve |
| `#crear`, `#entrar` | Registro y acceso |
| `#inicio` | Siguiente paso, objetivo diario y racha, marcador del reto en curso, alternativas y expresión del día |
| `#unidades` | Path activo: unidades, las que están «Próximamente» y las opcionales |
| `#paths` | Elegir o cambiar de path. Sale sola si no hay ninguno elegido |
| `#path-b1` | Unidades de otro path |
| `#guia`, `#guia-b1` | Ficha y reglas. La primera vez que se entra en un path sale en Hoy, con «Entendido» |
| `#u1` … `#u15` | Estado de la unidad, siguiente paso y repaso por dificultad |
| `#u1-grammar`, `-reading`, `-listening`, `-video`, `-words`, `-cards` | Secciones. `-cards` es Vocabulario: da puntos, pero no cuenta para superar la unidad |
| `#ranking` | Semana, total y reto del día |
| `#retos` | Reto en curso, recibidos, enviado, nuevo e historial |
| `#ajustes` | Idioma (español o inglés), diseño (Vietnam por defecto, Escocia o Paisajes) y tema (sistema, claro u oscuro). También sin sesión, desde el icono de la cabecera |
| `#perfil` | Datos, logros y cuenta |
| `#privacidad` | Privacidad y créditos. Se abre también sin sesión. Desde el registro sale en una ventana, para no perder lo escrito |
| (aceptación pendiente) | «Antes de seguir»: las dos casillas, para quien no ha aceptado el texto vigente. Función `consent` |
| `#admin` | Solo para el administrador: resumen de uso, usuarios y código. La pestaña no existe para los demás; función `administration` |

La sesión de ejercicios ocupa `#view` sin cambiar el hash. El reto del día guarda cada respuesta en el dispositivo (`e2-day-…`) y se retoma por la siguiente: no se puede empezar de nuevo.

## Qué no se debe romper

- Los atributos `data-*` y los `id` de formularios y campos: los eventos dependen de ellos. En las opciones, `data-o="0"` es siempre la correcta.
- `L('español','English')` en todo texto visible: cada cadena nueva necesita los dos idiomas.
- El diseño va en `data-design` y el tema claro u oscuro en `data-theme`, los dos en `<html>`; se combinan. En `<body>`, `data-s` es la pantalla, `data-scene` el tipo de fondo (`full`, `band` o `none`) y `data-u` la unidad: los pone `scene()` en `app.js`. Un diseño nuevo es un bloque de variables, su composición en `designs.css`, su nombre en `DESIGNS` (`app.js`), en `i18n.js` y en `e2look` (`index.html`), y su `mini-*.webp`. Los colores usan `light-dark()`; nunca `prefers-color-scheme` en el CSS.
- El texto sobre una foto se comprueba en claro y oscuro, en 360 × 640, tableta y ordenador.
- `esc()` en todo dato que venga de otros usuarios.
- `lang="en"` en los textos en inglés, `aria-live`, `aria-current`, las etiquetas de los campos y el foco visible.
- Tema claro y oscuro, 360 px de ancho sin desplazamiento horizontal y zonas táctiles de 44 px.
- Rutas relativas (la app vive en un subdirectorio) y ningún recurso externo, tampoco las fuentes, para que funcione sin conexión. La única excepción es el vídeo, que se carga al pulsar. Un fichero nuevo se añade a `FILES` en `sw.js`.

## Estados que hay que cubrir

Aviso de versión nueva (`#update`, bajo la cabecera): no sale durante un ejercicio ni mientras se escribe en un formulario.

Sin conexión, sin repasos pendientes, ranking vacío, reto recibido, enviado, en curso, cerrándose, rechazado y caducado, sin plazas libres, PIN o código incorrectos, y modo local (`js/config.js` con `null`), donde la portada muestra «Empezar» y solo sale la primera vez.
