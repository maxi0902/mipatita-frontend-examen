import { Col, Row } from 'react-bootstrap';
import ProductoCard from '../molecules/ProductoCard.jsx';

// =====================================================
// SeccionProductos (organismo): un titulo + una grilla de tarjetas.
// Grilla de React-Bootstrap (Row y Col):
//   celular         = 1 columna  (xs={12})
//   tablet          = 2 columnas (sm={6})
//   pantalla grande = 3 columnas (xl={4})
// =====================================================
function SeccionProductos({ titulo, productos, onAgregar }) {
  return (
    <section className="seccion-productos mb-5">
      <h3 className="titulo-seccion">{titulo}</h3>
      <Row className="g-4">
        {productos.map((producto) => (
          <Col xs={12} sm={6} xl={4} key={producto.id}>
            <ProductoCard producto={producto} mostrarBoton={true} onAgregar={onAgregar} />
          </Col>
        ))}
      </Row>
    </section>
  );
}

export default SeccionProductos;