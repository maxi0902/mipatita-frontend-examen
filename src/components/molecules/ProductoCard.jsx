import { Button, Card } from 'react-bootstrap';
import Precio from '../atoms/Precio.jsx';

// =====================================================
// ProductoCard (molecula) con React-Bootstrap
// Card reemplaza al <article className="card"> que armabamos a mano.
// Recibe por props:
//   - producto: el objeto con los datos
//   - mostrarBoton: true para mostrar "Agregar al carrito"
//   - onAgregar: funcion que se llama al hacer click
// =====================================================
function ProductoCard({ producto, mostrarBoton, onAgregar }) {
  function manejarClick() {
    onAgregar(producto);
  }

  // si el producto no tiene imagen (lo crearon sin ella), usamos una por defecto
  const imagen = producto.imagen ? producto.imagen : '/assets/Perro_menu_productos.jpg';

  return (
    <Card as="article" className="h-100 tarjeta-producto">
      <Card.Img variant="top" src={imagen} alt={producto.nombre} />
      <Card.Body className="d-flex flex-column text-center">
        <p className="categoria">{producto.categoria}</p>
        <Card.Title as="h4" className="h5">{producto.nombre}</Card.Title>
        <Card.Text>{producto.descripcion}</Card.Text>
        <Precio valor={producto.precio} />

        {/* el boton solo se muestra si nos mandan mostrarBoton = true */}
        {mostrarBoton === true && (
          <Button variant="patita" className="mt-auto" onClick={manejarClick}>
            Agregar al carrito
          </Button>
        )}
      </Card.Body>
    </Card>
  );
}

export default ProductoCard;