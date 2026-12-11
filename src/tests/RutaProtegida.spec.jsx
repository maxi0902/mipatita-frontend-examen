import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import RutaProtegida from '../components/RutaProtegida.jsx';
import { AuthProvider } from '../context/AuthContext.jsx';
import authService from '../services/authService.js';

describe('Seguridad de rutas protegidas', () => {
  
  function entrarA(usuario) {
    jest.spyOn(authService, 'obtenerUsuario').mockReturnValue(usuario);
    render(
      <MemoryRouter initialEntries={['/admin']}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<h1>Pagina de login</h1>} />
            <Route path="/admin" element={
              <RutaProtegida rol="ADMIN"><h1>Panel de administracion</h1></RutaProtegida>
            } />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );
  }

  it('#20 redirige al login si no hay sesion', async () => {
    entrarA(null);
    expect(await screen.findByText('Pagina de login')).toBeInTheDocument();
    expect(screen.queryByText('Panel de administracion')).not.toBeInTheDocument();
  });

  it('#21 deniega el acceso a un cliente', () => {
    entrarA({ nombre: 'Cliente', rol: 'CLIENTE' });
    expect(screen.getByText('Acceso denegado.')).toBeInTheDocument();
    expect(screen.queryByText('Panel de administracion')).not.toBeInTheDocument();
  });

  it('#22 permite el acceso al administrador', () => {
    entrarA({ nombre: 'Admin', rol: 'ADMIN' });
    expect(screen.getByText('Panel de administracion')).toBeInTheDocument();
    expect(screen.queryByText('Acceso denegado.')).not.toBeInTheDocument();
  });
});
