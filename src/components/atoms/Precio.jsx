import { formatearPrecio } from '../../utils/carrito.js';

// ATOMO: muestra un precio con formato chileno ($22.990)
// props:
//   - valor: numero con el precio
function Precio({ valor }) {
  return <p className="precio">{formatearPrecio(valor)}</p>;
}

export default Precio;
