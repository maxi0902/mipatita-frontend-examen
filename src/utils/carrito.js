// =====================================================
// Funciones con la logica del carrito
// Las dejamos separadas de los componentes para:
//   1) poder usarlas en varios lugares
//   2) poder probarlas facil con Jasmine
// =====================================================

// nombre con el que guardamos el carrito en el localStorage
const CLAVE_CARRITO = 'carritoMiPatita';

// Agrega un producto y devuelve un carrito NUEVO.
// En React no se debe cambiar el estado directamente (con push sobre el mismo arreglo),
// por eso primero copiamos el arreglo y despues agregamos.
export function agregarProducto(carrito, producto) {
  const nuevoCarrito = [...carrito];
  nuevoCarrito.push(producto);
  return nuevoCarrito;
}

// Quita el producto que esta en la posicion indicada.
// Tambien devuelve un carrito nuevo, el original no se toca.
export function eliminarProducto(carrito, posicion) {
  const nuevoCarrito = [];
  for (let i = 0; i < carrito.length; i++) {
    if (i !== posicion) {
      nuevoCarrito.push(carrito[i]);
    }
  }
  return nuevoCarrito;
}

// Suma el precio de todos los productos del carrito
export function calcularTotal(carrito) {
  let total = 0;
  for (let i = 0; i < carrito.length; i++) {
    total = total + carrito[i].precio;
  }
  return total;
}

// Devuelve el precio con formato chileno. Ejemplo: 22990 -> "$22.990"
export function formatearPrecio(precio) {
  return '$' + precio.toLocaleString('es-CL');
}

// Guarda el carrito en el localStorage del navegador (como texto JSON)
export function guardarCarrito(carrito) {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
}

// Lee el carrito guardado. Si no hay nada guardado devuelve un carrito vacio
export function cargarCarrito() {
  const guardado = localStorage.getItem(CLAVE_CARRITO);

  if (guardado === null) {
    return [];
  }

  return JSON.parse(guardado);
}
