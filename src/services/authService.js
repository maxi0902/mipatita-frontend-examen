// =====================================================
// Servicio de autenticación
// Habla con POST /api/auth/login y guarda la sesión en sessionStorage.
//
// ¿Por qué sessionStorage y no localStorage?
// sessionStorage se borra al cerrar la pestaña, así la sesión no queda
// abierta para siempre en un computador compartido.
// =====================================================
import api, { CLAVE_TOKEN } from '../api/axiosConfig.js';

const CLAVE_USUARIO = 'mipatita-usuario';

const authService = {
  // envía correo y contraseña; si son correctos guarda el token y los datos del usuario
  login: async function (email, password) {
    const respuesta = await api.post('/auth/login', { email: email, password: password });
    const datos = respuesta.data;

    const usuario = { nombre: datos.nombre, email: datos.email, rol: datos.rol };
    sessionStorage.setItem(CLAVE_TOKEN, datos.token);
    sessionStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuario));
    return usuario;
  },

  // cierra la sesión: borra el token y el usuario
  logout: function () {
    sessionStorage.removeItem(CLAVE_TOKEN);
    sessionStorage.removeItem(CLAVE_USUARIO);
  },

  // devuelve el usuario guardado, o null si no hay sesión
  obtenerUsuario: function () {
    const guardado = sessionStorage.getItem(CLAVE_USUARIO);
    if (guardado === null) {
      return null;
    }
    return JSON.parse(guardado);
  }
};

export default authService;
