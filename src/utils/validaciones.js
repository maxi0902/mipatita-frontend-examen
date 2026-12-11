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
// =====================================================
// Validaciones del formulario de PRODUCTOS (panel de administración)
// Mismas reglas que el backend (Producto.java), así el usuario ve el
// error antes de enviar y no hace una petición que va a fallar.
// =====================================================

// Nombre: obligatorio y máximo 100 caracteres
export function validarNombreProducto(nombre) {
  const valor = nombre.trim();

  if (valor === '') {
    return 'El nombre del producto es obligatorio.';
  }
  if (valor.length > 100) {
    return 'El nombre no puede tener más de 100 caracteres.';
  }
  return '';
}

// Categoría: obligatoria y máximo 60 caracteres
export function validarCategoria(categoria) {
  const valor = categoria.trim();

  if (valor === '') {
    return 'La categoría es obligatoria.';
  }
  if (valor.length > 60) {
    return 'La categoría no puede tener más de 60 caracteres.';
  }
  return '';
}

// Descripción: obligatoria y máximo 300 caracteres
export function validarDescripcion(descripcion) {
  const valor = descripcion.trim();

  if (valor === '') {
    return 'La descripción es obligatoria.';
  }
  if (valor.length > 300) {
    return 'La descripción no puede tener más de 300 caracteres.';
  }
  return '';
}

// Precio: obligatorio, número entero, mayor a 0 y razonable
export function validarPrecio(precio) {
  const texto = String(precio).trim();

  if (texto === '') {
    return 'El precio es obligatorio.';
  }
  const numero = Number(texto);
  if (!Number.isInteger(numero)) {
    return 'El precio debe ser un número entero, sin puntos ni decimales.';
  }
  if (numero <= 0) {
    return 'El precio debe ser mayor a 0.';
  }
  if (numero > 10000000) {
    return 'El precio no puede superar $10.000.000.';
  }
  return '';
}

// Imagen: opcional, pero si se escribe debe ser /assets/... o una URL http(s)
export function validarImagen(imagen) {
  const valor = imagen.trim();

  if (valor === '') {
    return '';
  }
  if (!valor.startsWith('/assets/') && !valor.startsWith('http://') && !valor.startsWith('https://')) {
    return 'La imagen debe ser una ruta /assets/... o una dirección http(s).';
  }
  if (valor.length > 255) {
    return 'La ruta de la imagen es muy larga.';
  }
  return '';
}

// Sección: solo cachorros o adultos
export function validarSeccion(seccion) {
  if (seccion !== 'cachorros' && seccion !== 'adultos') {
    return 'Elige una sección.';
  }
  return '';
}

// Valida el producto completo y devuelve un objeto con el error de cada campo
export function validarProducto(producto) {
  return {
    nombre: validarNombreProducto(producto.nombre),
    categoria: validarCategoria(producto.categoria),
    descripcion: validarDescripcion(producto.descripcion),
    precio: validarPrecio(producto.precio),
    imagen: validarImagen(producto.imagen),
    seccion: validarSeccion(producto.seccion)
  };
}

// true si al menos un campo tiene error
export function hayErrores(errores) {
  return Object.values(errores).some((error) => error !== '');
}