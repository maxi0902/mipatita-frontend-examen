import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';
import productosService from '../services/productosService.js';

// Prueba del FLUJO DEL USUARIO en la app completa
// (navegacion + estado compartido entre Navbar y Productos)
describe('App completa (flujo del usuario)', () => {
  const productosMock = [
    {
      id: 1,
      nombre: 'Producto Destacado Mock',
      categoria: 'Snacks',
      descripcion: 'Producto falso para la prueba',
      precio: 4990,
      imagen: '/assets/Comida2.jpg',
      seccion: 'cachorros',
      destacado: true
    }
  ];

  beforeEach(() => {
    localStorage.clear(); // partimos siempre con el carrito vacio
    spyOn(productosService, 'obtenerProductos').and.returnValue(Promise.resolve(productosMock));
  });

  afterEach(() => {
    localStorage.clear(); // limpiamos para no afectar otras pruebas
  });

  it('#10 el usuario entra a Productos, agrega un producto y el contador del Navbar sube a 1', async () => {
    // MemoryRouter es un router "de mentira" para las pruebas (parte en "/")
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    // 1) parte en el Inicio con el carrito en 0
    expect(screen.getByText('Bienvenido a MiPatita Shop')).toBeTruthy();
    expect(document.getElementById('contadorNavbar').textContent).toBe('0');

    // 2) hace click en "Productos" en el menu
    fireEvent.click(screen.getByRole('link', { name: 'Productos' }));

    // 3) espera que carguen los productos y aprieta "Agregar al carrito"
    const botonAgregar = await screen.findByText('Agregar al carrito');
    fireEvent.click(botonAgregar);

    // 4) el estado de App cambio y se actualizaron DOS componentes distintos
    expect(document.getElementById('contadorNavbar').textContent).toBe('1');   // Navbar
    expect(document.getElementById('cantidadCarrito').textContent).toBe('1');  // Carrito
    expect(screen.getByText('Producto Destacado Mock se agregó al carrito 🐾')).toBeTruthy();

    // 5) el carrito tambien quedo guardado en localStorage
    expect(localStorage.getItem('carritoMiPatita')).toContain('Producto Destacado Mock');
  });
});
