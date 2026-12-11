// =====================================================================
// CLIENTE AXIOS (archivo de la BASE)
// Todas las llamadas al backend salen de esta instancia.
// P3 la usa en productosService.js.
// P2 le agrega los interceptores (token y manejo de errores).
// =====================================================================
import axios from 'axios';

// dirección del backend Spring Boot
export const API_URL = 'http://localhost:8080/api';

// nombre con el que se guarda el token en sessionStorage (lo usan P2 y P4)
export const CLAVE_TOKEN = 'mipatita-token';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

export default api;
