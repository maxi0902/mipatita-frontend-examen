// =====================================================
// RutaProtegida: envuelve las páginas privadas en App.jsx.
//   - sin sesión        -> redirige a /login (y recuerda a dónde quería ir)
//   - con otro rol      -> muestra "Acceso denegado"
//   - con el rol pedido -> muestra la página
// Ojo: esto protege la PANTALLA. Los datos los protege el backend,
// que igual rechaza (401/403) cualquier petición sin el token correcto.
// =====================================================
import { Navigate, useLocation } from 'react-router-dom';
import { Alert } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext.jsx';

function RutaProtegida({ rol, children }) {
  const { usuario } = useAuth();
  const ubicacion = useLocation();

  if (usuario === null) {
    return <Navigate to="/login" replace state={{ desde: ubicacion.pathname }} />;
  }

  if (rol && usuario.rol !== rol) {
    return (
      <Alert variant="danger" className="mt-4">
        <strong>Acceso denegado.</strong> Esta sección es solo para usuarios con rol {rol}.
      </Alert>
    );
  }

  return children;
}

export default RutaProtegida;
