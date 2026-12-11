import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import Login from '../pages/Login.jsx';
import { AuthProvider } from '../context/AuthContext.jsx';
import authService from '../services/authService.js';

describe('Formulario de inicio de sesion', () => {
  function mostrarLogin() {
    jest.spyOn(authService, 'obtenerUsuario').mockReturnValue(null);
    render(<MemoryRouter initialEntries={['/login']}><AuthProvider><Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/admin" element={<h1>Panel de administracion</h1>} />
    </Routes></AuthProvider></MemoryRouter>);
  }

  it('#25 no llama al servicio con campos vacios', () => {
    const login = jest.spyOn(authService, 'login').mockResolvedValue({ rol: 'ADMIN' });
    mostrarLogin();
    fireEvent.click(screen.getByRole('button', { name: 'Ingresar' }));
    expect(screen.getByText('El correo es obligatorio.')).toBeInTheDocument();
    expect(screen.getByText('La contraseña es obligatoria.')).toBeInTheDocument();
    expect(login).not.toHaveBeenCalled();
  });

  it('#26 inicia sesion y redirige al administrador', async () => {
    const login = jest.spyOn(authService, 'login').mockResolvedValue({ rol: 'ADMIN' });
    mostrarLogin();
    fireEvent.change(screen.getByLabelText('Correo'), { target: { value: 'admin@mipatita.cl' } });
    fireEvent.change(screen.getByLabelText('Contraseña'), { target: { value: 'Admin123' } });
    fireEvent.click(screen.getByRole('button', { name: 'Ingresar' }));
    expect(await screen.findByText('Panel de administracion')).toBeInTheDocument();
    expect(login).toHaveBeenCalledWith('admin@mipatita.cl', 'Admin123');
  });
});
