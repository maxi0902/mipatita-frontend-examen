import { calcularTotal, formatearPrecio } from '../../utils/carrito.js';

// ORGANISMO: carrito de compras (lista, cantidad, total y botones)
// Este componente NO guarda el carrito, solo lo muestra.
// El carrito lo maneja App y llega por props.
// props:
//   - carrito:    arreglo con los productos agregados
//   - mensaje:    texto que se muestra abajo (ej: "Carrito vaciado")
//   - onEliminar: funcion para quitar un producto (recibe la posicion)
//   - onVaciar:   funcion para vaciar el carrito
function Carrito({ carrito, mensaje, onEliminar, onVaciar }) {
  // el total se calcula cada vez que el componente se dibuja
  const total = calcularTotal(carrito);

  return (
    <aside id="carrito" className="carrito sticky-lg-top">
      <h3>Tu carrito 🛒</h3>
      <p className="mb-1">Productos: <strong id="cantidadCarrito">{carrito.length}</strong></p>
      <p>Total: <strong id="totalCarrito">{formatearPrecio(total)}</strong></p>

      <ul className="list-group mb-3" id="listaCarrito">
        {carrito.length === 0 && (
          <li className="list-group-item text-muted">Tu carrito está vacío</li>
        )}

        {carrito.map((producto, posicion) => (
          <li key={posicion} className="list-group-item d-flex justify-content-between align-items-center gap-2">
            <span>{producto.nombre} - {formatearPrecio(producto.precio)}</span>
            <button
              type="button"
              className="btn btn-sm btn-outline-danger"
              onClick={() => onEliminar(posicion)}
              aria-label={'Quitar ' + producto.nombre}
            >
              X
            </button>
          </li>
        ))}
      </ul>

      <button type="button" className="btn btn-patita w-100" onClick={onVaciar}>
        Vaciar carrito
      </button>

      {mensaje !== '' && <p className="mensaje-carrito mt-3 mb-0">{mensaje}</p>}
    </aside>
  );
}

export default Carrito;
