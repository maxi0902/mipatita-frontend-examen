import { agregarProducto, eliminarProducto, calcularTotal } from '../utils/carrito.js';

// Pruebas de la LOGICA DE NEGOCIO del carrito (utils/carrito.js)
describe('Logica del carrito (utils/carrito.js)', () => {
  // productos de prueba: datos simulados, no usamos los reales
  const productoA = { id: 1, nombre: 'Producto A', precio: 10000 };
  const productoB = { id: 2, nombre: 'Producto B', precio: 5990 };

  it('#1 calcularTotal suma los precios de todos los productos', () => {
    // con dos productos: 10000 + 5990
    expect(calcularTotal([productoA, productoB])).toBe(15990);

    // con el carrito vacio el total tiene que ser 0
    expect(calcularTotal([])).toBe(0);
  });

  it('#2 agregarProducto y eliminarProducto devuelven un carrito nuevo sin modificar el original', () => {
    const carritoOriginal = [productoA];

    // agregar
    const carritoConB = agregarProducto(carritoOriginal, productoB);
    expect(carritoConB.length).toBe(2);
    expect(carritoOriginal.length).toBe(1); // el original NO cambio

    // eliminar el de la posicion 0 (productoA)
    const carritoSinA = eliminarProducto(carritoConB, 0);
    expect(carritoSinA).toEqual([productoB]);
    expect(carritoConB.length).toBe(2); // tampoco cambio
  });
});
