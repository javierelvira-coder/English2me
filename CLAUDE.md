# English2me

- **Todo cambio va primero a `dev` (preproducción) y pasa a `main` (producción) solo cuando el propietario lo valida.** También los arreglos pequeños.
- Antes de empezar, descarga lo último: hay más de un hilo trabajando en el repositorio.
- `main` se publica en https://javierelvira-coder.github.io/English2me/ y `dev` en `/dev/`, con `.github/workflows/publicar.yml`.
- Las dos comparten dominio: toda clave de `localStorage` pasa por `E2.key()` y toda caché de `sw.js` lleva `PRE`. `dev` nunca debe usar el proyecto de Firebase de producción (`js/config.js`).
- Al cambiar `firestore.rules`, avisa: hay que publicarlas a mano en Firebase.
- El repositorio es público: ni nombres de usuarios, ni el código de invitación, ni progreso.
- Diseño: `docs/DESIGN.md`. Firebase: `docs/SETUP.md`.
