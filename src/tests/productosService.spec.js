import api from '../api/axiosConfig.js';
import productosService from '../services/productosService.js';

describe('Servicio REST de productos', () => {
  const producto = { id: 1, nombre: 'Arena', precio: 12990 };

  it('#31 consulta la lista y un producto por id', async () => {
    const get = jest.spyOn(api, 'get').mockResolvedValueOnce({ data: [producto] }).mockResolvedValueOnce({ data: producto });
    await expect(productosService.obtenerProductos()).resolves.toEqual([producto]);
    await expect(productosService.obtenerProducto(1)).resolves.toEqual(producto);
    expect(get).toHaveBeenNthCalledWith(1, '/productos');
    expect(get).toHaveBeenNthCalledWith(2, '/productos/1');
  });

  it('#32 envia POST, PUT y DELETE a las rutas correspondientes', async () => {
    const datos = { nombre: 'Arena', precio: 12990 };
    const post = jest.spyOn(api, 'post').mockResolvedValue({ data: producto });
    const put = jest.spyOn(api, 'put').mockResolvedValue({ data: producto });
    const eliminar = jest.spyOn(api, 'delete').mockResolvedValue({ status: 204 });
    await productosService.crearProducto(datos);
    await productosService.actualizarProducto(1, datos);
    await productosService.eliminarProducto(1);
    expect(post).toHaveBeenCalledWith('/productos', datos);
    expect(put).toHaveBeenCalledWith('/productos/1', datos);
    expect(eliminar).toHaveBeenCalledWith('/productos/1');
  });
});
