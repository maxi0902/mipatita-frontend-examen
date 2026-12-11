import { render, screen, fireEvent } from '@testing-library/react';
import ProductoCard from '../components/molecules/ProductoCard.jsx';

// Pruebas del componente ProductoCard (props y eventos)
describe('Componente ProductoCard', () => {
  // producto de prueba (mock de datos) para no depender de productos.json
  const productoMock = {
    id: 99,
    nombre: 'Snack de Prueba',
    categoria: 'Snacks',
    descripcion: 'Producto inventado solo para la prueba',
    precio: 12990,
    imagen: '/assets/Comida5.jpg',
    seccion: 'adultos',
    destacado: false
  };

  it('#5 muestra los datos que recibe por props', () => {
    render(<ProductoCard producto={productoMock} mostrarBoton={true} onAgregar={() => {}} />);

    // buscamos en la pantalla los textos que le mandamos por props
    expect(screen.getByText('Snack de Prueba')).toBeTruthy();
    expect(screen.getByText('Snacks')).toBeTruthy();
    expect(screen.getByText('Producto inventado solo para la prueba')).toBeTruthy();
    expect(screen.getByText('$12.990')).toBeTruthy(); // precio con formato chileno
    expect(screen.getByAltText('Snack de Prueba')).toBeTruthy(); // imagen con texto alternativo
  });

  it('#6 al hacer click en "Agregar al carrito" llama a onAgregar con el producto', () => {
    // MOCK de funcion: un "espia" que recuerda si lo llamaron y con que datos
    const onAgregarEspia = jasmine.createSpy('onAgregar');

    render(<ProductoCard producto={productoMock} mostrarBoton={true} onAgregar={onAgregarEspia} />);

    // simulamos el click del usuario
    fireEvent.click(screen.getByText('Agregar al carrito'));

    expect(onAgregarEspia).toHaveBeenCalledTimes(1);
    expect(onAgregarEspia).toHaveBeenCalledWith(productoMock);
  });
});
