// =====================================================
// Servicio de productos (con Axios)
// Antes leía public/data/productos.json con fetch.
// Ahora habla con la API REST de Spring Boot:
//   GET    /api/productos       -> obtenerProductos
//   GET    /api/productos/{id}  -> obtenerProducto
//   POST   /api/productos       -> crearProducto       (solo ADMIN)
//   PUT    /api/productos/{id}  -> actualizarProducto  (solo ADMIN)
//   DELETE /api/productos/{id}  -> eliminarProducto    (solo ADMIN)
//
// Lo dejamos dentro de un objeto para que en las pruebas podamos
// reemplazar cada función con un MOCK usando jest.spyOn.
// El token lo agrega solo el interceptor de axiosConfig.js.
// =====================================================
import api from '../api/axiosConfig.js';

const productosService = {
  obtenerProductos: async function () {
    const respuesta = await api.get('/productos');
    return respuesta.data;
  },

  obtenerProducto: async function (id) {
    const respuesta = await api.get('/productos/' + id);
    return respuesta.data;
  },

  crearProducto: async function (producto) {
    const respuesta = await api.post('/productos', producto);
    return respuesta.data;
  },

  actualizarProducto: async function (id, producto) {
    const respuesta = await api.put('/productos/' + id, producto);
    return respuesta.data;
  },

  eliminarProducto: async function (id) {
    await api.delete('/productos/' + id);
  }
};

export default productosService;