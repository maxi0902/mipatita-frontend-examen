import { render, screen, within } from '@testing-library/react';
import Productos from '../pages/Productos.jsx';
import productosService from '../services/productosService.js';

// Pruebas de la pagina Productos usando un MOCK del servicio
describe('Pagina Productos (con servicio simulado)', () => {
  // productos falsos que va a "devolver" el servicio simulado
  const productosMock = [
    {
      id: 1,
      nombre: 'Comida Cachorro Mock',
      categoria: 'Comidas Secas',
      descripcion: 'Producto falso para cachorros',
      precio: 1000,
      imagen: '/assets/Comida1.jpg',
      seccion: 'cachorros',
      destacado: true
    },
    {
      id: 2,
      nombre: 'Comida Adulto Mock',
      categoria: 'Comida Adultos',
      descripcion: 'Producto falso para adultos',
      precio: 2000,
      imagen: '/assets/Comida3.jpg',
      seccion: 'adultos',
      destacado: false
    }
  ];

  beforeEach(() => {
    // MOCK: reemplazamos el servicio real (que usa fetch y necesita servidor)
    // por uno falso que responde al tiro con nuestros productos de prueba.
    // Asi probamos SOLO el componente, sin depender de internet ni del JSON.
    spyOn(productosService, 'obtenerProductos').and.returnValue(Promise.resolve(productosMock));
  });

  it('#9 muestra los productos que entrega el servicio, cada uno en su seccion', async () => {
    render(<Productos carrito={[]} onAgregar={() => {}} onEliminar={() => {}} onVaciar={() => {}} />);

    // mientras la promesa no termina se ve el texto de carga
    expect(screen.getByText('Cargando productos...')).toBeTruthy();

    // findByText ESPERA a que el componente se actualice con los datos
    expect(await screen.findByText('Comida Cachorro Mock')).toBeTruthy();
    expect(screen.getByText('Comida Adulto Mock')).toBeTruthy();

    // el componente si llamo al servicio
    expect(productosService.obtenerProductos).toHaveBeenCalled();

    // cada producto quedo en la seccion que le corresponde
    const secciones = document.querySelectorAll('.seccion-productos');
    expect(secciones.length).toBe(2);
    expect(within(secciones[0]).queryByText('Comida Cachorro Mock')).not.toBeNull();
    expect(within(secciones[0]).queryByText('Comida Adulto Mock')).toBeNull();
    expect(within(secciones[1]).queryByText('Comida Adulto Mock')).not.toBeNull();
  });
});
