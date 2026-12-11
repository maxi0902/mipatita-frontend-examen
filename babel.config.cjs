// BABEL (archivo de la BASE)
// Jest usa Babel para entender el JSX y los import/export de nuestros archivos.
// (Vite no usa este archivo: tiene su propio plugin de React.)
module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    ['@babel/preset-react', { runtime: 'automatic' }]
  ]
};
