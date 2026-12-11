import { render, screen, fireEvent } from '@testing-library/react';
import FormularioContacto from '../components/organisms/FormularioContacto.jsx';

// Pruebas del formulario de contacto (estado + manipulacion del DOM)
describe('Componente FormularioContacto', () => {
  it('#8 si se envia vacio muestra los 4 errores y marca los campos en rojo', () => {
    const { container } = render(<FormularioContacto />);

    // antes de enviar no hay errores
    expect(container.querySelectorAll('.is-invalid').length).toBe(0);

    // el usuario aprieta "Enviar Mensaje" sin escribir nada
    fireEvent.click(screen.getByText('Enviar Mensaje'));

    // aparecen los mensajes de error
    expect(screen.getByText('El nombre es obligatorio.')).toBeTruthy();
    expect(screen.getByText('El correo es obligatorio.')).toBeTruthy();
    expect(screen.getByText('Selecciona o escribe el tipo de mascota.')).toBeTruthy();
    expect(screen.getByText('Escribe tu mensaje.')).toBeTruthy();

    // los 4 campos quedaron con la clase is-invalid de Bootstrap (borde rojo)
    expect(container.querySelectorAll('.is-invalid').length).toBe(4);
    expect(container.querySelector('#nombre').classList.contains('is-invalid')).toBe(true);

    // y NO aparece el mensaje de exito
    expect(screen.queryByText(/Mensaje enviado/)).toBeNull();
  });
});
