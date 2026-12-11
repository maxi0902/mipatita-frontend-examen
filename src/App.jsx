import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';

// organismos que se ven en todas las paginas
import Navbar from './components/organisms/Navbar.jsx';
import Footer from './components/organisms/Footer.jsx';

// protege las paginas privadas segun la sesion y el rol
import RutaProtegida from './components/RutaProtegida.jsx';

// paginas
import Inicio from './pages/Inicio.jsx';
import Productos from './pages/Productos.jsx';
import Nosotros from './pages/Nosotros.jsx';
import Contacto from './pages/Contacto.jsx';
import Login from './pages/Login.jsx';
import AdminProductos from './pages/AdminProductos.jsx';

// funciones con la logica del carrito
import { agregarProducto, eliminarProducto, cargarCarrito, guardarCarrito } from './utils/carrito.js';

// =====================================================
// App: componente principal
// Arma la estructura de todas las paginas (Navbar + contenido + Footer)
// y guarda el ESTADO DEL CARRITO.
// El carrito vive aca porque lo necesitan 2 componentes distintos:
//   - Navbar   -> para mostrar cuantos productos hay
//   - Productos -> para mostrar el carrito y agregar productos
// =====================================================
function App() {
  // estado del carrito: parte con lo que estaba guardado en localStorage
  const [carrito, setCarrito] = useState(cargarCarrito());

  // cada vez que el carrito cambia, lo guardamos en localStorage
  // (asi no se pierde si se recarga la pagina)
  useEffect(() => {
    guardarCarrito(carrito);
  }, [carrito]);

  // agrega un producto (esta funcion se la pasamos por props a Productos)
  function agregarAlCarrito(producto) {
    const nuevoCarrito = agregarProducto(carrito, producto);
    setCarrito(nuevoCarrito);
  }

  // quita el producto que esta en esa posicion del carrito
  function eliminarDelCarrito(posicion) {
    const nuevoCarrito = eliminarProducto(carrito, posicion);
    setCarrito(nuevoCarrito);
  }

  // deja el carrito vacio
  function vaciarCarrito() {
    setCarrito([]);
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar cantidadCarrito={carrito.length} />

      <main className="container flex-grow-1 my-4">
        <div className="contenido-principal">
          {/* segun la URL se muestra una pagina u otra */}
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route
              path="/productos"
              element={
                <Productos
                  carrito={carrito}
                  onAgregar={agregarAlCarrito}
                  onEliminar={eliminarDelCarrito}
                  onVaciar={vaciarCarrito}
                />
              }
            />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/login" element={<Login />} />
            {/* ruta privada: solo usuarios con rol ADMIN */}
            <Route
              path="/admin"
              element={
                <RutaProtegida rol="ADMIN">
                  <AdminProductos />
                </RutaProtegida>
              }
            />
          </Routes>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
