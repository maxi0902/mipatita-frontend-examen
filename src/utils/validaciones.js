// =====================================================
// Validaciones del formulario de contacto
// Cada funcion recibe lo que escribio el usuario y devuelve:
//   - un texto con el error, si algo esta mal
//   - "" (texto vacio) si esta todo bien
// =====================================================

// Nombre: obligatorio y maximo 100 caracteres
export function validarNombre(nombre) {
  const valor = nombre.trim();

  if (valor === '') {
    return 'El nombre es obligatorio.';
  }
  if (valor.length > 100) {
    return 'El nombre no puede tener más de 100 caracteres.';
  }
  return '';
}

// Correo: obligatorio, maximo 100 caracteres y solo algunos dominios
export function validarCorreo(correo) {
  const valor = correo.trim().toLowerCase();

  if (valor === '') {
    return 'El correo es obligatorio.';
  }
  if (valor.length > 100) {
    return 'El correo no puede tener más de 100 caracteres.';
  }
  if (valor.indexOf('@') < 1) {
    return 'Escribe un correo válido, por ejemplo: nombre@duoc.cl';
  }
  if (!valor.endsWith('@duoc.cl') && !valor.endsWith('@profesor.duoc.cl') && !valor.endsWith('@gmail.com')) {
    return 'Solo se aceptan correos @duoc.cl, @profesor.duoc.cl o @gmail.com';
  }
  return '';
}

// Tipo de mascota: obligatorio
// (en la version HTML esta funcion se llamaba pero no existia, por eso el formulario fallaba)
export function validarMascota(mascota) {
  const valor = mascota.trim();

  if (valor === '') {
    return 'Selecciona o escribe el tipo de mascota.';
  }
  if (valor.length > 50) {
    return 'El tipo de mascota no puede tener más de 50 caracteres.';
  }
  return '';
}

// Mensaje: obligatorio y maximo 500 caracteres
export function validarMensaje(mensaje) {
  const valor = mensaje.trim();

  if (valor === '') {
    return 'Escribe tu mensaje.';
  }
  if (valor.length > 500) {
    return 'El mensaje no puede tener más de 500 caracteres.';
  }
  return '';
}
