# Untidy English (antes English2me)

- **Todo cambio va primero a `dev` (preproducción) y pasa a `main` (producción) solo cuando el propietario lo valida.** También los arreglos pequeños.
- **Solo el hilo «Despliegues» sube a `dev` y a `main`**, y solo él edita el registro de cambios y `js/version.js`. Si no eres ese hilo, no subas ni unas nada en esas ramas, tampoco arreglos pequeños: prepara el cambio en una rama `preparado/<tema>` creada desde lo último de `dev`, súbela y anota tu propuesta en la página del registro de cambios. Pasos: documento `claude/registro-de-cambios.md` del proyecto.
- Antes de empezar, descarga lo último: hay más de un hilo trabajando en el repositorio.
- `main` se publica en https://javierelvira-coder.github.io/English2me/ y `dev` en `/dev/`, con `.github/workflows/publicar.yml`. Las dos se abren también en https://untidydesk.com/untidyenglish/ y `/untidyenglish/dev/` (la anterior, `/english2me/`, lleva a la nueva): un programa de Cloudflare muestra la página de GitHub. No pongas dominio propio en GitHub Pages.
- `/dev/` pide una clave: es el secreto `DEV_CLAVE` del repositorio (Settings > Secrets and variables > Actions). No la escribas en ningún fichero. Para cambiarla, edita el secreto y lanza el proceso Publicar.
- Las dos comparten dominio: toda clave de `localStorage` pasa por `E2.key()` y toda caché de `sw.js` lleva `PRE`. `dev` nunca debe usar el proyecto de Firebase de producción (`js/config.js`).
- En cada publicación que deban notar los usuarios, el hilo «Despliegues» sube la versión en `js/version.js` (fecha y número). Sin eso, quien tenga la app abierta no ve el aviso «Hay una versión nueva».
- Al añadir o cambiar unidades (`units/`), ejecuta `node tools/indice.mjs`: regenera `js/indice.js`, con el que la app calcula el progreso sin descargar el contenido. Cada unidad nueva necesita su línea `[data-u=uN]` en `css/designs.css`; sin ella, el diseño Paisajes queda en blanco.
- Al cambiar un `<script>` de `index.html`, ejecuta `node tools/csp.mjs`: sin eso, el navegador lo bloquea. Si la app necesita cargar algo de otra web, añádelo a la lista de ese fichero.
- Al cambiar `firestore.rules`, avisa: hay que publicarlas a mano en Firebase.
- El repositorio es público: ni nombres de usuarios, ni el código de invitación, ni progreso.
- Diseño: `docs/DESIGN.md`. Firebase: `docs/SETUP.md`.
