// =====================================================
// Contexto de autenticación
// Guarda QUIÉN inició sesión en un estado compartido por toda la app.
// Cualquier componente lo lee con:  const { usuario } = useAuth();
// (así el Navbar, el Login y RutaProtegida usan el mismo dato)
// =====================================================
import { createContext, useContext, useState } from 'react';
import authService from '../services/authService.js';

// valor por defecto (sin sesión): se usa si un componente no está dentro de AuthProvider,
// por ejemplo en una prueba que no lo necesita
const AuthContext = createContext({
  usuario: null,
  iniciarSesion: async () => null,
  cerrarSesion: () => {}
});

export function AuthProvider({ children }) {
  // parte con el usuario guardado (si se recargó la página, la sesión sigue)
  const [usuario, setUsuario] = useState(authService.obtenerUsuario());

  async function iniciarSesion(email, password) {
    const datos = await authService.login(email, password);
    setUsuario(datos); // al cambiar el estado, se actualizan Navbar y rutas
    return datos;
  }

  function cerrarSesion() {
    authService.logout();
    setUsuario(null);
  }

  return (
    <AuthContext.Provider value={{ usuario, iniciarSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  );
}

// atajo para leer el contexto desde cualquier componente
export function useAuth() {
  return useContext(AuthContext);
}
