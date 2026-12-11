// =====================================================
// Servicio de productos
// Se encarga de traer la lista de productos. Funciona como una API:
// pide el archivo public/data/productos.json con fetch.
//
// Lo dejamos dentro de un objeto para que en las pruebas podamos
// reemplazar obtenerProductos con un MOCK usando spyOn de Jasmine.
// =====================================================

const productosService = {
  obtenerProductos: function () {
    return fetch('/data/productos.json')
      .then(function (respuesta) {
        return respuesta.json();
      });
  }
};

export default productosService;
