// Configuración web de Firebase. Con null, la app funciona solo en este dispositivo,
// sin usuarios, ranking ni retos. Pasos en docs/SETUP.md.
// Estos valores son públicos por diseño: la seguridad está en firestore.rules.
const produccion = {
  apiKey: 'AIzaSyCsT3IJ5Z4A2-eDCG3gaEFg8NijEvnGHwY',
  authDomain: 'english2me-67d3e.firebaseapp.com',
  projectId: 'english2me-67d3e',
  appId: '1:417090421546:web:c074b8505e92f28dc25453'
};
// Preproducción (/dev/): proyecto aparte, con sus propios usuarios. Nunca debe usar el real.
const pruebas = {
  apiKey: 'AIzaSyAYspWPKI8Vc_qsT8wGYTs4fPIugwhwyCc',
  authDomain: 'english2me-dev.firebaseapp.com',
  projectId: 'english2me-dev',
  appId: '1:310486097422:web:b8d74b70aab924fcb0e65f'
};
export default E2.dev ? pruebas : produccion;
