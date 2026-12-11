import { useState, useEffect } from 'react';
import { Col, Row } from 'react-bootstrap';
import productosService from '../services/productosService.js';
import SeccionProductos from '../components/organisms/SeccionProductos.jsx';
import Carrito from '../components/organisms/Carrito.jsx';

// PAGINA: Productos (catalogo + carrito)
// props (vienen desde App):
//   - carrito:    productos que estan en el carrito
//   - onAgregar:  funcion de App para agregar un producto
//   - onEliminar: funcion de App para quitar un producto
//   - onVaciar:   funcion de App para vaciar el carrito
function Productos({ carrito, onAgregar, onEliminar, onVaciar }) {
  // estados propios de esta pagina
  const [productos, setProductos] = useState([]);   // lista que llega del servicio
  const [cargando, setCargando] = useState(true);   // true mientras se cargan
  const [mensaje, setMensaje] = useState('');       // mensaje debajo del carrito

  // se ejecuta una sola vez al abrir la pagina
  useEffect(() => {
    productosService.obtenerProductos()
      .then((datos) => {
        setProductos(datos);
        setCargando(false);
      })
      .catch(() => {
        setMensaje('No se pudieron cargar los productos.');
        setCargando(false);
      });
  }, []);

  // separamos los productos por seccion (igual que en la version HTML)
  const cachorros = [];
  const adultos = [];
  for (let i = 0; i < productos.length; i++) {
    if (productos[i].seccion === 'cachorros') {
      cachorros.push(productos[i]);
    } else {
      adultos.push(productos[i]);
    }
  }

  // agregamos el producto (en App) y mostramos un mensaje (aca)
  function manejarAgregar(producto) {
    onAgregar(producto);
    setMensaje(producto.nombre + ' se agregó al carrito 🐾');
  }

  function manejarVaciar() {
    if (carrito.length === 0) {
      setMensaje('El carrito ya está vacío');
      return;
    }
    onVaciar();
    setMensaje('Carrito vaciado');
  }

  return (
    <>
      <section className="text-center mb-4">
        <h2>Catálogo de Productos</h2>
        <p>
          Descubre nuestra selección de alimentos premium y accesorios. Ofrecemos opciones
          de alta digestibilidad, perfectas para cuidar el pelaje y la piel de razas delicadas
          como el Shar Pei, además de deliciosas recetas de salmón para mantener a tu gato sano y feliz.
        </p>
      </section>

      {/* Grilla principal:
          celular/tablet  -> catalogo arriba y carrito abajo (12 + 12)
          pantalla grande -> catalogo a la izquierda (8) y carrito a la derecha (4) */}
      <Row className="g-4">
        <Col xs={12} lg={8}>
          {cargando === true ? (
            <p className="text-center">Cargando productos...</p>
          ) : (
            <>
              <SeccionProductos
                titulo="Alimento para Cachorros y Gatos"
                productos={cachorros}
                onAgregar={manejarAgregar}
              />
              <SeccionProductos
                titulo="Alimento para Adultos"
                productos={adultos}
                onAgregar={manejarAgregar}
              />
            </>
          )}
        </Col>

        <Col xs={12} lg={4}>
          <Carrito
            carrito={carrito}
            mensaje={mensaje}
            onEliminar={onEliminar}
            onVaciar={manejarVaciar}
          />
        </Col>
      </Row>
    </>
  );
}

export default Productos;