# Diseño

Público: estudiantes de 16 a 18 años, en móvil, tableta y ordenador. Estilo **minimalista y sobrio, nada infantil**: sin mascotas, ilustraciones ni exclamaciones.

## Ideas que sostienen el diseño

- **Hoy propone una sola cosa.** `next()` elige: repasos pendientes, siguiente dificultad de la unidad actual o sección que falta. El resto va en una lista discreta.
- **El inglés se lee en Source Serif 4; la interfaz, en Schibsted Grotesk.** Las dos están en `fonts/` con su licencia (OFL).
- **La frase se completa.** Al responder, el hueco se rellena con la solución marcada en amarillo, y la explicación sale en un panel. En móvil el panel queda fijo abajo y «Continuar» no cambia de sitio.
- **Al terminar se ve lo que has fallado**, con la frase corregida y un botón para repetir solo esos ejercicios.
- **Las filas con flecha se abren**; las que no la llevan solo informan.
- **El amarillo es lo tuyo**: la expresión que aprendes, la solución, la frase que da la respuesta, tus puntos y tu fila del ranking. No se usa para nada más.
- **El avance se da en porcentajes** sobre todos los ejercicios (`pct`). Las estrellas van aparte y piden el 80 %.
- **En Reading, texto y pregunta se ven a la vez**: en columnas desde 760 px y, en móvil, con la pregunta en un panel que sube desde abajo.
- **Durante una sesión desaparece el menú.**

Cortes: 760 px (tableta) y 960 px (ordenador, menú arriba).

## Dónde tocar

- `css/styles.css`: sección 1, variables de color, tipografía, espacio y radio. Las demás secciones agrupan componentes.
- `js/app.js`: el HTML de cada pantalla está en su función: `landing`, `access`, `home`, `units`, `unit`, `ranking`, `challenges`, `profile`, `ask`, `resolve`, `finish`.
- No hace falta tocar `store.js`, `cloud.js` ni `firestore.rules`.

## Pantallas

| Hash | Contenido |
|---|---|
| (sin sesión) | Portada: qué es la app, crear usuario, entrar o probar tres ejercicios sin guardar nada. Con sesión no se ve |
| `#crear`, `#entrar` | Registro y acceso |
| `#inicio` | Siguiente paso, objetivo diario y racha, marcador del reto en curso, alternativas y expresión del día |
| `#unidades` | Porcentaje por unidad y sección |
| `#u1` … `#u4` | Resumen de la unidad, niveles y prueba final |
| `#u1-grammar`, `-reading`, `-listening`, `-video`, `-words` | Secciones |
| `#ranking` | Semana, total y reto del día |
| `#retos` | Reto en curso, recibidos, enviado, nuevo e historial |
| `#ajustes` | Idioma (español o inglés), color (Salvia por defecto o Rosa) y tema (sistema, claro u oscuro). También sin sesión, desde el icono de la cabecera |
| `#perfil` | Datos, logros, administración y cuenta |

La sesión de ejercicios ocupa `#view` sin cambiar el hash. El reto del día guarda cada respuesta en el dispositivo (`e2-day-…`) y se retoma por la siguiente: no se puede empezar de nuevo.

## Qué no se debe romper

- Los atributos `data-*` y los `id` de formularios y campos: los eventos dependen de ellos. En las opciones, `data-o="0"` es siempre la correcta.
- `L('español','English')` en todo texto visible: cada cadena nueva necesita los dos idiomas.
- El color va en `data-color` y el tema claro u oscuro en `data-theme`, los dos en `<html>`; se combinan. Un color nuevo es otro bloque de variables como el de Rosa. Los colores usan `light-dark()`: ningún color fijo fuera de las variables, ni `prefers-color-scheme` en el CSS.
- `esc()` en todo dato que venga de otros usuarios.
- `lang="en"` en los textos en inglés, `aria-live`, `aria-current`, las etiquetas de los campos y el foco visible.
- Tema claro y oscuro, 360 px de ancho sin desplazamiento horizontal y zonas táctiles de 44 px.
- Rutas relativas (la app vive en un subdirectorio) y ningún recurso externo, tampoco las fuentes, para que funcione sin conexión. Un fichero nuevo se añade a `FILES` en `sw.js`.

## Estados que hay que cubrir

Sin conexión, sin repasos pendientes, ranking vacío, reto recibido, enviado, en curso, cerrándose, rechazado y caducado, 15 plazas ocupadas, PIN o código incorrectos, y modo local (`js/config.js` con `null`), donde la portada muestra «Empezar» y solo sale la primera vez.
