// =====================================================================
// CLIENTE AXIOS
// Todas las llamadas al backend salen de esta instancia.
// Los interceptores son "filtros" que corren antes de enviar cada petición
// y antes de entregar cada respuesta.
// =====================================================================
import axios from 'axios';

// dirección del backend Spring Boot
export const API_URL = 'http://localhost:8080/api';

// nombre con el que se guarda el token en sessionStorage
export const CLAVE_TOKEN = 'mipatita-token';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

// Interceptor de PETICIONES: si hay sesión, agrega el token en el encabezado
//   Authorization: Bearer <token>
// Así el backend sabe quién hace la petición y qué rol tiene.
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem(CLAVE_TOKEN);
  if (token) {
    config.headers.Authorization = 'Bearer ' + token;
  }
  return config;
});

// Interceptor de RESPUESTAS: convierte los errores del backend en un mensaje
// legible que las páginas muestran en una alerta.
api.interceptors.response.use(
  (respuesta) => respuesta,
  (error) => {
    const datos = error.response ? error.response.data : null;
    let mensaje = 'No se pudo conectar con el servidor.';

    if (datos && datos.detalles) {
      // errores de validación: { detalles: { precio: "El precio debe ser mayor a 0" } }
      mensaje = Object.values(datos.detalles).join(' | ');
    } else if (datos && datos.mensaje) {
      // 401, 403, 404...: { mensaje: "No tienes permiso para esta acción" }
      mensaje = datos.mensaje;
    }

    const errorLegible = new Error(mensaje);
    errorLegible.status = error.response ? error.response.status : null;
    return Promise.reject(errorLegible);
  }
);

export default api;
