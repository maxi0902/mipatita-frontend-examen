// =====================================================================
// CONFIGURACIÓN DE JEST (archivo de la BASE)
// Jest es el corredor de pruebas: busca los archivos .spec.js / .spec.jsx
// de src/tests, los ejecuta y muestra el resultado en la terminal.
//   npm test                -> corre todas las pruebas
//   npm run test:cobertura  -> además genera el reporte de cobertura
// =====================================================================
module.exports = {
  // jsdom simula un navegador (document, window, localStorage...) dentro de Node
  testEnvironment: 'jsdom',

  // se ejecuta antes de cada archivo de pruebas (agrega toBeInTheDocument, etc.)
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],

  // dónde están las pruebas
  testMatch: ['<rootDir>/src/tests/**/*.spec.{js,jsx}'],

  // después de cada prueba, los mocks (jest.spyOn) vuelven a la función real
  restoreMocks: true,

  moduleNameMapper: {
    // los archivos .css no se pueden ejecutar en Node: se reemplazan por un objeto vacío
    '\\.css$': 'identity-obj-proxy',
    // axios viene como módulo ESM; para Jest usamos su versión CommonJS
    '^axios$': 'axios/dist/browser/axios.cjs'
  },

  // cobertura: solo del código de la app, no de las pruebas
  collectCoverageFrom: ['src/**/*.{js,jsx}', '!src/tests/**', '!src/main.jsx', '!src/setupTests.js']
};
