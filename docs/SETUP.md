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

7. **Regístrate tú primero**, con el nickname que pusiste en `admin`. En Perfil verás la sección Administración: cambiar el código, restablecer un PIN o eliminar usuarios.

Al restablecer un PIN, el usuario entra con su nickname y el PIN nuevo que elija. Hasta que lo haga, la cuenta queda abierta, así que conviene hacerlo en el momento.

Los puntos se calculan en cada dispositivo. Las reglas impiden tocar los datos de otros, pero no que alguien con conocimientos falsee los suyos.
