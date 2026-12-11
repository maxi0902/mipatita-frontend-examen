import { validarCorreo, validarMensaje } from '../utils/validaciones.js';

// Pruebas de las REGLAS DEL FORMULARIO (utils/validaciones.js)
describe('Validaciones del formulario (utils/validaciones.js)', () => {
  it('#3 validarCorreo solo acepta correos @duoc.cl, @profesor.duoc.cl y @gmail.com', () => {
    // correos validos -> devuelve "" (sin error)
    expect(validarCorreo('alumno@duoc.cl')).toBe('');
    expect(validarCorreo('profe@profesor.duoc.cl')).toBe('');
    expect(validarCorreo('Persona@Gmail.com')).toBe(''); // no importan las mayusculas

    // correos invalidos -> devuelve el texto del error
    expect(validarCorreo('')).toBe('El correo es obligatorio.');
    expect(validarCorreo('persona@hotmail.com')).toBe('Solo se aceptan correos @duoc.cl, @profesor.duoc.cl o @gmail.com');
    expect(validarCorreo('sinarroba.cl')).toContain('Escribe un correo válido');
  });

  it('#4 validarMensaje exige escribir algo y no pasar los 500 caracteres', () => {
    expect(validarMensaje('')).toBe('Escribe tu mensaje.');
    expect(validarMensaje('     ')).toBe('Escribe tu mensaje.'); // solo espacios tampoco sirve

    const mensajeLargo = 'a'.repeat(501);
    expect(validarMensaje(mensajeLargo)).toBe('El mensaje no puede tener más de 500 caracteres.');

    expect(validarMensaje('Hola, quiero saber si tienen comida para gatos')).toBe('');
  });
});
