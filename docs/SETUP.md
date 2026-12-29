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

## Al cambiar las reglas

Las reglas no se publican solas. Cuando cambie `firestore.rules`, repite el paso 4 en cada proyecto de Firebase (pruebas y producción) **antes** de publicar la versión de la app que las necesita. Las reglas nuevas funcionan también con la versión anterior de la app.

Al restablecer un PIN, el usuario entra con su nickname y el PIN nuevo que elija. Hasta que lo haga, la cuenta queda abierta, así que conviene hacerlo en el momento.

## Privacidad

- Al registrarse, cada usuario declara que tiene 14 años o más y acepta el texto de privacidad. En `consents/{nickname}` quedan la versión y la fecha. Los usuarios anteriores lo aceptan al volver a entrar.
- Hasta que publiques las reglas nuevas, la aceptación no se guarda ni se pide a los usuarios anteriores, y eliminar un usuario puede fallar.
- Al eliminar un usuario se borran también sus retos, reportes y aceptación. Los retos se borran solos a los 30 días.
- Si el usuario lo eliminas tú, o tras restablecer un PIN, queda su cuenta interna antigua. Bórrala en Firebase → Authentication: empieza por su nickname y un punto. Tras un cambio de PIN, borra la del número menor.

## Reportes de problemas

Cada usuario puede enviar 5 reportes al día (día UTC) y solo ve los suyos: número, fecha, problema y estado. No hay respuestas ni mensajes. El estado «Ignorado» lo ve como «Cerrado». Un issue borrado desaparece también de su lista. Al eliminar un usuario se borran sus reportes.

## Bloqueos

En Admin → Usuarios → Gestionar:

- **Bloquear reportes:** sigue usando la app, pero no puede enviar reportes.
- **Bloquear acceso:** no puede entrar ni guardar, sale del ranking y se cancelan sus retos sin terminar. Conserva la plaza y el progreso, y se puede desbloquear. Con el código de invitación podría registrarse con otro nickname, así que conviene cambiarlo.

## Límites

Los puntos se calculan en cada dispositivo. Las reglas impiden tocar los datos de otros, pero no que alguien con conocimientos falsee los suyos.
