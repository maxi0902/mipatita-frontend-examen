import { validarEmailLogin, validarPasswordLogin } from '../utils/validacionesLogin.js';

describe('Validaciones del login', () => {
  it('#11 rechaza un correo vacio o invalido', () => {
    expect(validarEmailLogin('')).toBe('El correo es obligatorio.');
    expect(validarEmailLogin('correo-invalido')).not.toBe('');
  });
  it('#12 rechaza una contraseña vacia o corta', () => {
    expect(validarPasswordLogin('')).toBe('La contraseña es obligatoria.');
    expect(validarPasswordLogin('12345')).not.toBe('');
  });
  it('#13 acepta credenciales con formato valido', () => {
    expect(validarEmailLogin(' cliente@mipatita.cl ')).toBe('');
    expect(validarPasswordLogin('Cliente123')).toBe('');
  });
});
