// =====================================================================
// PREPARACIÓN DE LAS PRUEBAS (archivo de la BASE)
// Jest ejecuta este archivo antes de cada archivo de pruebas.
// =====================================================================

// Agrega comparaciones como toBeInTheDocument(), toHaveTextContent(), toHaveClass()
import '@testing-library/jest-dom';

// React Router usa TextEncoder, que el navegador simulado (jsdom) no trae
import { TextEncoder, TextDecoder } from 'util';

if (!global.TextEncoder) {
  global.TextEncoder = TextEncoder;
  global.TextDecoder = TextDecoder;
}
