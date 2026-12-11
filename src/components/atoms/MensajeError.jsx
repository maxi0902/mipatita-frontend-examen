// ATOMO: texto rojo que aparece debajo de un campo cuando tiene un error
// props:
//   - texto: el mensaje de error ("" si no hay error)
function MensajeError({ texto }) {
  // si no hay error no mostramos nada
  if (texto === '') {
    return null;
  }

  return <p className="invalid-feedback d-block mb-0">{texto}</p>;
}

export default MensajeError;
