# Activar usuarios, ranking y retos

Hace falta un proyecto gratuito de Firebase (plan Spark, sin tarjeta). Mejor desde un ordenador.

1. **Proyecto.** En https://console.firebase.google.com crea un proyecto, por ejemplo `english2me`. Google Analytics no hace falta.
2. **Acceso.** Authentication → Comenzar → Método de acceso → **Correo electrónico/contraseña** → Habilitar (solo la primera opción). La app lo usa por dentro con identificadores ficticios: nadie escribe su correo.
3. **Base de datos.** Firestore Database → Crear base de datos → edición Standard, ubicación europea, **modo de producción**.
4. **Reglas.** Firestore → Reglas: sustituye todo por el contenido de `firestore.rules` y pulsa Publicar.
5. **Código de invitación.** Firestore → Datos → Iniciar colección:
   - ID de la colección: `config`
   - ID del documento: `invite`
   - Campo `code` (string): el código que quieras, de 6 a 40 caracteres
   - Campo `admin` (string): tu nickname en minúsculas, sin espacios, tildes ni símbolos
6. **Conectar la app.** Configuración del proyecto → Tus apps → Web (`</>`) → registra la app sin Hosting. Copia los valores de `firebaseConfig` en `js/config.js`:

```js
export default {
  apiKey: "…",
  authDomain: "…",
  projectId: "…",
  appId: "…"
};
```

Estos valores son públicos por diseño. El código de invitación, en cambio, no debe escribirse nunca en el repositorio.

7. **Regístrate tú primero**, con el nickname que pusiste en `admin`. Verás una pestaña Admin en el menú, con el resumen, los usuarios y los issues.

## Limitar las claves web

En Google Cloud, en cada proyecto (`english2me-dev` y `english2me-67d3e`) → APIs y servicios → Credenciales → la clave de navegador que usa `js/config.js`:

1. Restricciones de aplicaciones → Sitios web: `https://untidydesk.com/*` y `https://javierelvira-coder.github.io/*`.
2. Restricciones de API → Restringir clave: **Identity Toolkit API**, **Token Service API** y **Cloud Firestore API**.
3. Guarda, espera cinco minutos y comprueba que puedes entrar desde las dos direcciones. Hazlo primero en pruebas.

La limpieza automática usa otra clave y no se ve afectada.

## Al cambiar las reglas

Las reglas no se publican solas. Cuando cambie `firestore.rules`, repite el paso 4 en cada proyecto de Firebase (pruebas y producción) **antes** de publicar la versión de la app que las necesita. Las reglas nuevas funcionan también con la versión anterior de la app.

Los PIN nuevos llevan 6 cifras o más, y el del administrador, 8 o más. Quien tenga uno de 4 puede seguir usándolo y cambiarlo en Ajustes, menos el administrador, que lo cambia al entrar. Lo comprueba la app, no Firebase.

Al restablecer un PIN, Admin enseña un código de 12 cifras que sirve una vez. El usuario entra con su nickname, el PIN nuevo que elija y ese código. Hasta que lo haga no puede entrar nadie con ese nickname. Si se pierde el código, se restablece otra vez.

## Privacidad

- Al registrarse, cada usuario declara que tiene 14 años o más y acepta el texto de privacidad. En `consents/{nickname}` quedan la versión y la fecha. Los usuarios anteriores lo aceptan al volver a entrar.
- Hasta que publiques las reglas nuevas, la aceptación no se guarda ni se pide a los usuarios anteriores, y eliminar un usuario puede fallar.
- Al eliminar un usuario se borran también sus retos, reportes y aceptación. Los retos se borran solos a los 30 días.
- Si el usuario lo eliminas tú, o tras restablecer un PIN, queda su cuenta interna antigua. La borra la limpieza automática.

## Limpieza automática de cuentas

`.github/workflows/limpieza.yml` borra cada día las cuentas internas que sobran en Firebase Authentication. Actúa en los dos proyectos, cada uno con su propia clave, que se crea una vez:

1. En Google Cloud, proyecto `english2me-dev` (pruebas) o `english2me-67d3e` (producción) → IAM y administración → Cuentas de servicio → Crear cuenta de servicio, con el nombre `limpieza`.
2. Dale solo dos roles: **Firebase Authentication Admin** y **Cloud Datastore Viewer**.
3. Ábrela → Claves → Agregar clave → Crear clave nueva → JSON. Se descarga un fichero.
4. En GitHub → Settings → Secrets and variables → Actions → New repository secret: nombre `FIREBASE_DEV` (pruebas) o `FIREBASE_PROD` (producción) y, como valor, el contenido entero del fichero. Después bórralo del ordenador.

La clave no se escribe nunca en el repositorio. El registro de Actions es público, así que el proceso solo muestra cantidades.

- La programación diaria solo funciona cuando el fichero está en `main`. En `dev` se lanza al cambiarlo, o con «Re-run jobs» en la pestaña Actions.
- GitHub la pausa si el repositorio pasa 60 días sin cambios, y avisa por correo. Se reactiva en Actions → Limpieza.
- No toca cuentas de menos de una hora ni las que no haya creado la app. Mientras no pase, el nickname de un usuario eliminado puede no estar disponible.

## Reportes de problemas

Cada usuario puede enviar 5 reportes al día (día UTC) y solo ve los suyos: número, fecha, problema y estado. No hay respuestas ni mensajes. El estado «Ignorado» lo ve como «Cerrado». Un issue borrado desaparece también de su lista. Al eliminar un usuario se borran sus reportes.

## Bloqueos

En Admin → Usuarios → Gestionar:

- **Bloquear reportes:** sigue usando la app, pero no puede enviar reportes.
- **Bloquear acceso:** no puede entrar ni guardar, sale del ranking y se cancelan sus retos sin terminar. Conserva la plaza y el progreso, y se puede desbloquear. Con el código de invitación podría registrarse con otro nickname, así que conviene cambiarlo.

## Límites

Los puntos se calculan en cada dispositivo. Las reglas impiden tocar los datos de otros, pero no que alguien con conocimientos falsee los suyos.
