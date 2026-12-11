import { render, screen, fireEvent } from '@testing-library/react';
import AdminProductos from '../pages/AdminProductos.jsx';
import productosService from '../services/productosService.js';

describe('Administracion de productos', () => {
  const producto = { id: 1, nombre: 'Alimento de prueba', categoria: 'Comidas Secas', descripcion: 'Alimento para mascotas', precio: 9990, imagen: '', seccion: 'adultos', destacado: false };
  const nuevo = { nombre: 'Arena Sanitaria', categoria: 'Higiene', descripcion: 'Arena para gatos', precio: 12990, imagen: '', seccion: 'adultos', destacado: false };

  beforeEach(() => {
    jest.spyOn(productosService, 'obtenerProductos').mockResolvedValue([producto]);
    jest.spyOn(productosService, 'crearProducto').mockResolvedValue({ id: 2, ...nuevo });
    jest.spyOn(productosService, 'actualizarProducto').mockResolvedValue(producto);
    jest.spyOn(productosService, 'eliminarProducto').mockResolvedValue(undefined);
  });

  async function abrirPanel() {
    render(<AdminProductos />);
    await screen.findByText(producto.nombre);
  }

  function llenarFormulario() {
    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: nuevo.nombre } });
    fireEvent.change(screen.getByLabelText('Categoría'), { target: { value: nuevo.categoria } });
    fireEvent.change(screen.getByLabelText('Descripción'), { target: { value: nuevo.descripcion } });
    fireEvent.change(screen.getByLabelText('Precio (CLP)'), { target: { value: String(nuevo.precio) } });
    fireEvent.change(screen.getByLabelText('Sección'), { target: { value: nuevo.seccion } });
  }

  it('#27 lista los productos y valida un formulario vacio', async () => {
    await abrirPanel();
    expect(productosService.obtenerProductos).toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Crear producto' }));
    expect(screen.getByText('El nombre del producto es obligatorio.')).toBeInTheDocument();
    expect(productosService.crearProducto).not.toHaveBeenCalled();
  });

  it('#28 crea un producto con el JSON correcto y precio numerico', async () => {
    await abrirPanel();
    llenarFormulario();
    productosService.obtenerProductos.mockResolvedValue([producto, { id: 2, ...nuevo }]);
    fireEvent.click(screen.getByRole('button', { name: 'Crear producto' }));
    expect(await screen.findByText(nuevo.nombre)).toBeInTheDocument();
    expect(productosService.crearProducto).toHaveBeenCalledWith(nuevo);
    expect(screen.getByRole('alert')).toHaveTextContent('creado.');
  });

  it('#29 edita un producto y envia el precio actualizado', async () => {
    await abrirPanel();
    fireEvent.click(screen.getByRole('button', { name: 'Editar' }));
    expect(screen.getByLabelText('Nombre')).toHaveValue(producto.nombre);
    fireEvent.change(screen.getByLabelText('Precio (CLP)'), { target: { value: '14990' } });
    productosService.obtenerProductos.mockResolvedValue([{ ...producto, precio: 14990 }]);
    fireEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('actualizado.');
    const { id, ...datos } = producto;
    expect(productosService.actualizarProducto).toHaveBeenCalledWith(id, { ...datos, precio: 14990 });
    await screen.findByRole('button', { name: 'Crear producto' });
  });

  it('#30 elimina un producto despues de confirmar', async () => {
    await abrirPanel();
    jest.spyOn(window, 'confirm').mockReturnValue(true);
    productosService.obtenerProductos.mockResolvedValue([]);
    fireEvent.click(screen.getByRole('button', { name: 'Eliminar' }));
    expect(await screen.findByText('Productos en la tienda (0)')).toBeInTheDocument();
    expect(productosService.eliminarProducto).toHaveBeenCalledWith(1);
    expect(screen.queryByText(producto.nombre)).not.toBeInTheDocument();
  });
});
