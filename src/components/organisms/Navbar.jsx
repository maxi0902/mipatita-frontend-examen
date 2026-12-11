import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

// ORGANISMO: encabezado + menu de navegacion
// props:
//   - cantidadCarrito: numero de productos que hay en el carrito
function Navbar({ cantidadCarrito }) {
  // estado para abrir y cerrar el menu en celulares (boton hamburguesa)
  const [menuAbierto, setMenuAbierto] = useState(false);

  function cambiarMenu() {
    setMenuAbierto(!menuAbierto);
  }

  function cerrarMenu() {
    setMenuAbierto(false);
  }

  // si el menu esta abierto le agregamos la clase "show" de Bootstrap
  let clasesMenu = 'collapse navbar-collapse';
  if (menuAbierto === true) {
    clasesMenu = 'collapse navbar-collapse show';
  }

  return (
    <header>
      <div className="encabezado text-center py-4 px-3">
        <h1>MiPatita Shop 🐾</h1>
        <p className="mb-0">Artículos para Mascotas 🐾</p>
      </div>

      {/* navbar-expand-md: desde tablet (768px) el menu se ve completo,
          en celulares se esconde detras del boton hamburguesa */}
      <nav className="navbar navbar-expand-md navbar-dark menu-principal">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/" onClick={cerrarMenu}>
            🐾 MiPatita
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            onClick={cambiarMenu}
            aria-label="Abrir menú"
            aria-expanded={menuAbierto}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={clasesMenu}>
            {/* NavLink le pone la clase "active" al link de la pagina actual */}
            <ul className="navbar-nav mx-auto">
              <li className="nav-item">
                <NavLink className="nav-link" to="/" end onClick={cerrarMenu}>Inicio</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/productos" onClick={cerrarMenu}>Productos</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/nosotros" onClick={cerrarMenu}>Nosotros</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/contacto" onClick={cerrarMenu}>Contáctanos</NavLink>
              </li>
            </ul>

            <Link to="/productos" className="btn btn-carrito" onClick={cerrarMenu}>
              🛒 Carrito <span className="badge bg-light text-dark" id="contadorNavbar">{cantidadCarrito}</span>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
