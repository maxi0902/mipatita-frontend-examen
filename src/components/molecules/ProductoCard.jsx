import Precio from '../atoms/Precio.jsx';

// MOLECULA: tarjeta de un producto (imagen + datos + precio + boton)
// props:
//   - producto:     objeto con nombre, categoria, descripcion, precio e imagen
//   - mostrarBoton: true para mostrar el boton "Agregar al carrito"
//   - onAgregar:    funcion del padre que se llama al apretar el boton
function ProductoCard({ producto, mostrarBoton, onAgregar }) {
  // cuando se aprieta el boton le avisamos al componente padre
  function manejarClick() {
    onAgregar(producto);
  }

  return (
    <article className="card h-100 tarjeta-producto">
      <img src={producto.imagen} className="card-img-top" alt={producto.nombre} />

      <div className="card-body d-flex flex-column text-center">
        <p className="categoria">{producto.categoria}</p>
        <h4 className="card-title h5">{producto.nombre}</h4>
        <p className="card-text">{producto.descripcion}</p>

        <Precio valor={producto.precio} />

        {/* el boton solo se muestra si nos mandan mostrarBoton = true */}
        {mostrarBoton === true && (
          <button type="button" className="btn btn-patita mt-auto" onClick={manejarClick}>
            Agregar al carrito
          </button>
        )}
      </div>
    </article>
  );
}

export default ProductoCard;
