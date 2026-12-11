import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Button, Container, Nav, Navbar as BarraBootstrap } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext.jsx';

// =====================================================
// Navbar con React-Bootstrap
// - En celulares el menú se esconde detrás del botón hamburguesa (expand="md")
// - Muestra "Iniciar sesión" o el nombre del usuario y "Cerrar sesión"
// - El link "Administrar" solo aparece si el usuario es ADMIN
// =====================================================
function Navbar({ cantidadCarrito }) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const { usuario, cerrarSesion } = useAuth();
  const navegar = useNavigate();

  function cerrarMenu() {
    setMenuAbierto(false);
  }

  function salir() {
    cerrarSesion();
    cerrarMenu();
    navegar('/');
  }

  return (
    <header>
      <div className="encabezado text-center py-4 px-3">
        <h1>MiPatita Shop 🐾</h1>
        <p className="mb-0">Artículos para Mascotas 🐾</p>
      </div>

      <BarraBootstrap
        expand="md"
        variant="dark"
        className="menu-principal"
        expanded={menuAbierto}
        onToggle={setMenuAbierto}
      >
        <Container>
          <BarraBootstrap.Brand as={Link} to="/" className="fw-bold" onClick={cerrarMenu}>
            🐾 MiPatita
          </BarraBootstrap.Brand>
          <BarraBootstrap.Toggle aria-controls="menu-principal" aria-label="Abrir menú" />

          <BarraBootstrap.Collapse id="menu-principal">
            <Nav className="mx-auto">
              <Nav.Link as={NavLink} to="/" end onClick={cerrarMenu}>Inicio</Nav.Link>
              <Nav.Link as={NavLink} to="/productos" onClick={cerrarMenu}>Productos</Nav.Link>
              <Nav.Link as={NavLink} to="/nosotros" onClick={cerrarMenu}>Nosotros</Nav.Link>
              <Nav.Link as={NavLink} to="/contacto" onClick={cerrarMenu}>Contáctanos</Nav.Link>
              {usuario !== null && usuario.rol === 'ADMIN' && (
                <Nav.Link as={NavLink} to="/admin" onClick={cerrarMenu}>Administrar</Nav.Link>
              )}
            </Nav>

            <div className="d-flex flex-wrap align-items-center gap-2">
              <Link to="/productos" className="btn btn-carrito" onClick={cerrarMenu}>
                🛒 Carrito <span className="badge bg-light text-dark" id="contadorNavbar">{cantidadCarrito}</span>
              </Link>

              {usuario !== null ? (
                <>
                  <span className="text-white small">Hola, {usuario.nombre}</span>
                  <Button variant="outline-light" size="sm" onClick={salir}>Cerrar sesión</Button>
                </>
              ) : (
                <Link to="/login" className="btn btn-outline-light btn-sm" onClick={cerrarMenu}>
                  Iniciar sesión
                </Link>
              )}
            </div>
          </BarraBootstrap.Collapse>
        </Container>
      </BarraBootstrap>
    </header>
  );
}

export default Navbar;
