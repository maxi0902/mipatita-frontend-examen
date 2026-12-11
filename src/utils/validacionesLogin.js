// =====================================================
// Validaciones del formulario de inicio de sesión
// Igual que en validaciones.js: devuelven el texto del error,
// o "" (texto vacío) si está todo bien.
// =====================================================

// Correo: obligatorio y con formato nombre@dominio.algo
export function validarEmailLogin(email) {
  const valor = email.trim();

  if (valor === '') {
    return 'El correo es obligatorio.';
  }
  // expresión regular: algo sin espacios + @ + algo + . + algo
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) {
    return 'Escribe un correo válido, por ejemplo: nombre@mipatita.cl';
  }
  return '';
}

// Contraseña: obligatoria y de al menos 6 caracteres
export function validarPasswordLogin(password) {
  if (password === '') {
    return 'La contraseña es obligatoria.';
  }
  if (password.length < 6) {
    return 'La contraseña debe tener al menos 6 caracteres.';
  }
  return '';
}
