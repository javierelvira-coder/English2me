// Configuración web de Firebase. Con null, la app funciona solo en este dispositivo,
// sin usuarios, ranking ni retos. Pasos en docs/SETUP.md.
// Estos valores son públicos por diseño: la seguridad está en firestore.rules.
const produccion = {
  apiKey: 'AIzaSyCsT3IJ5Z4A2-eDCG3gaEFg8NijEvnGHwY',
  authDomain: 'english2me-67d3e.firebaseapp.com',
  projectId: 'english2me-67d3e',
  appId: '1:417090421546:web:c074b8505e92f28dc25453'
};
// Preproducción (/dev/): nunca debe usar el proyecto real. Con null funciona sin usuarios.
const pruebas = null;
export default E2.dev ? pruebas : produccion;
