# Nota para el rediseño

El diseño actual es una base neutra, pensada para sustituirse. Público: estudiantes de 16 a 18 años, sobre todo en móvil. Se busca un estilo **minimalista y sobrio, nada infantil**: sin mascotas, ilustraciones ni exclamaciones.

## Dónde tocar

- `css/styles.css`: sección 1, variables de color, tipografía, espacio y radio. Las demás secciones agrupan componentes.
- `js/app.js`: el HTML de cada pantalla está en su función: `access`, `home`, `unit`, `ranking`, `challenges`, `profile`, `ask`, `resolve`, `finish`.
- No hace falta tocar `store.js`, `cloud.js` ni `firestore.rules`.

## Pantallas

| Hash | Contenido |
|---|---|
| (sin sesión) | Crear usuario o entrar |
| `#inicio` | Objetivo diario, repaso, reto del día, expresión del día, unidades |
| `#u1` … `#u4` | Resumen de la unidad, niveles y prueba final |
| `#u1-grammar`, `-reading`, `-listening`, `-video`, `-words` | Secciones |
| `#ranking` | Semana, total y reto del día |
| `#retos` | Reto en curso, recibidos, enviado, nuevo e historial |
| `#perfil` | Datos, logros, administración y cuenta |

La sesión de ejercicios ocupa `#view` sin cambiar el hash.

## Qué no se debe romper

- Los atributos `data-*` y los `id` de formularios y campos: los eventos dependen de ellos. En las opciones, `data-o="0"` es siempre la correcta.
- `esc()` en todo dato que venga de otros usuarios.
- `lang="en"` en los textos en inglés, `aria-live`, `aria-current`, las etiquetas de los campos y el foco visible.
- Tema claro y oscuro, 360 px de ancho sin desplazamiento horizontal y zonas táctiles de 44 px.
- Rutas relativas (la app vive en un subdirectorio) y ningún recurso externo, para que funcione sin conexión. Un fichero nuevo se añade a `FILES` en `sw.js`.

## Estados que hay que cubrir

Sin conexión, sin repasos pendientes, ranking vacío, reto recibido, enviado, en curso, cerrándose, rechazado y caducado, 15 plazas ocupadas, PIN o código incorrectos, y modo local (`js/config.js` con `null`).
