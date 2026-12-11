import api, { API_URL, CLAVE_TOKEN } from '../api/axiosConfig.js';

describe('Configuracion de Axios', () => {
  beforeEach(() => sessionStorage.clear());
  afterEach(() => sessionStorage.clear());

  it('#17 configura la direccion base de la API', () => {
    expect(api.defaults.baseURL).toBe(API_URL);
    expect(API_URL).toBe('http://localhost:8080/api');
  });

  it('#18 agrega Authorization Bearer solo cuando hay token', () => {
    const interceptor = api.interceptors.request.handlers[0].fulfilled;
    expect(interceptor({ headers: {} }).headers.Authorization).toBeUndefined();
    sessionStorage.setItem(CLAVE_TOKEN, 'token-de-prueba');
    expect(interceptor({ headers: {} }).headers.Authorization).toBe('Bearer token-de-prueba');
  });

  it('#19 transforma errores del backend en mensajes legibles', async () => {
    const rechazar = api.interceptors.response.handlers[0].rejected;
    await expect(rechazar({ response: { status: 403, data: { mensaje: 'No tienes permiso para esta acción' } } }))
      .rejects.toMatchObject({ status: 403, message: 'No tienes permiso para esta acción' });
    await expect(rechazar({ response: { status: 400, data: { detalles: { precio: 'Precio invalido', nombre: 'Nombre obligatorio' } } } }))
      .rejects.toMatchObject({ status: 400, message: 'Precio invalido | Nombre obligatorio' });
    await expect(rechazar({}))
      .rejects.toMatchObject({ status: null, message: 'No se pudo conectar con el servidor.' });
  });
});
