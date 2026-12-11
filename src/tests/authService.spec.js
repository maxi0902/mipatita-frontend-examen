import api, { CLAVE_TOKEN } from '../api/axiosConfig.js';
import authService from '../services/authService.js';

describe('Servicio de autenticacion', () => {
  beforeEach(() => sessionStorage.clear());
  afterEach(() => sessionStorage.clear());

  it('#23 guarda token y usuario despues del login', async () => {
    const usuario = { nombre: 'Admin', email: 'admin@mipatita.cl', rol: 'ADMIN' };
    const post = jest.spyOn(api, 'post').mockResolvedValue({ data: { ...usuario, token: 'token-de-prueba' } });
    await expect(authService.login(usuario.email, 'Admin123')).resolves.toEqual(usuario);
    expect(post).toHaveBeenCalledWith('/auth/login', { email: usuario.email, password: 'Admin123' });
    expect(sessionStorage.getItem(CLAVE_TOKEN)).toBe('token-de-prueba');
    expect(authService.obtenerUsuario()).toEqual(usuario);
  });

  it('#24 cierra sesion y elimina los datos guardados', () => {
    sessionStorage.setItem(CLAVE_TOKEN, 'token-de-prueba');
    sessionStorage.setItem('mipatita-usuario', JSON.stringify({ rol: 'ADMIN' }));
    authService.logout();
    expect(sessionStorage.getItem(CLAVE_TOKEN)).toBeNull();
    expect(authService.obtenerUsuario()).toBeNull();
  });
});
