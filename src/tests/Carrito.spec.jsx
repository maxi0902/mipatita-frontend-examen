import { render, screen, fireEvent } from '@testing-library/react';
import Carrito from '../components/organisms/Carrito.jsx';

// Pruebas del componente Carrito (lo que se muestra en el DOM)
describe('Componente Carrito', () => {
  it('#7 muestra la cantidad, el total y el boton X avisa que producto quitar', () => {
    // carrito simulado con 2 productos
    const carritoMock = [
      { id: 1, nombre: 'Producto A', precio: 10000 },
      { id: 2, nombre: 'Producto B', precio: 5990 }
    ];
    const onEliminarEspia = jasmine.createSpy('onEliminar');

    const { container } = render(
      <Carrito carrito={carritoMock} mensaje="" onEliminar={onEliminarEspia} onVaciar={() => {}} />
    );

    // revisamos el DOM: cantidad y total
    expect(container.querySelector('#cantidadCarrito').textContent).toBe('2');
    expect(container.querySelector('#totalCarrito').textContent).toBe('$15.990');

    // hay un <li> por cada producto
    expect(container.querySelectorAll('#listaCarrito li').length).toBe(2);

    // click en la X del segundo producto (posicion 1)
    const botonesQuitar = screen.getAllByText('X');
    fireEvent.click(botonesQuitar[1]);
    expect(onEliminarEspia).toHaveBeenCalledWith(1);
  });
});
