import { validarPrecio, validarImagen, validarProducto, hayErrores } from '../utils/validaciones.js';

describe('Validaciones de productos', () => {
  it('#14 rechaza precios invalidos y acepta enteros positivos', () => {
    for (const precio of ['', 0, -1, 2.5, 'abc', 10000001]) {
      expect(validarPrecio(precio)).not.toBe('');
    }
    expect(validarPrecio('12990')).toBe('');
  });
  it('#15 valida la ruta opcional de imagen', () => {
    expect(validarImagen('')).toBe('');
    expect(validarImagen('/assets/Comida1.jpg')).toBe('');
    expect(validarImagen('https://example.com/foto.jpg')).toBe('');
    expect(validarImagen('foto.jpg')).not.toBe('');
  });
  it('#16 detecta errores en el formulario completo', () => {
    const producto = { nombre: 'Arena', categoria: 'Higiene', descripcion: 'Arena sanitaria', precio: '12990', imagen: '', seccion: 'adultos' };
    expect(hayErrores(validarProducto(producto))).toBe(false);
    expect(hayErrores(validarProducto({ ...producto, nombre: '', seccion: '' }))).toBe(true);
  });
});
