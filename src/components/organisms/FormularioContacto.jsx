import { useState } from 'react';
import MensajeError from '../atoms/MensajeError.jsx';
import { validarNombre, validarCorreo, validarMascota, validarMensaje } from '../../utils/validaciones.js';

// ORGANISMO: formulario de contacto con validaciones en tiempo real
function FormularioContacto() {
  // un estado para cada campo del formulario
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [mascota, setMascota] = useState('');
  const [mensaje, setMensaje] = useState('');

  // estado con los errores de cada campo ("" = sin error)
  const [errores, setErrores] = useState({
    nombre: '',
    correo: '',
    mascota: '',
    mensaje: ''
  });

  // mensaje verde que aparece cuando se envia bien
  const [mensajeExito, setMensajeExito] = useState('');

  // ---- funciones que se ejecutan cada vez que el usuario escribe ----
  // guardan lo escrito y validan ese campo (validacion en tiempo real)

  function cambiarNombre(evento) {
    const valor = evento.target.value;
    setNombre(valor);
    setErrores({ ...errores, nombre: validarNombre(valor) });
  }

  function cambiarCorreo(evento) {
    const valor = evento.target.value;
    setCorreo(valor);
    setErrores({ ...errores, correo: validarCorreo(valor) });
  }

  function cambiarMascota(evento) {
    const valor = evento.target.value;
    setMascota(valor);
    setErrores({ ...errores, mascota: validarMascota(valor) });
  }

  function cambiarMensaje(evento) {
    const valor = evento.target.value;
    setMensaje(valor);
    setErrores({ ...errores, mensaje: validarMensaje(valor) });
  }

  // ---- se ejecuta al apretar "Enviar Mensaje" ----
  function enviarFormulario(evento) {
    evento.preventDefault(); // evita que la pagina se recargue

    // validamos los 4 campos para mostrar todos los errores juntos
    const nuevosErrores = {
      nombre: validarNombre(nombre),
      correo: validarCorreo(correo),
      mascota: validarMascota(mascota),
      mensaje: validarMensaje(mensaje)
    };
    setErrores(nuevosErrores);

    if (
      nuevosErrores.nombre === '' &&
      nuevosErrores.correo === '' &&
      nuevosErrores.mascota === '' &&
      nuevosErrores.mensaje === ''
    ) {
      setMensajeExito('¡Mensaje enviado! 🐾 Te responderemos pronto.');
      // limpiamos el formulario
      setNombre('');
      setCorreo('');
      setMascota('');
      setMensaje('');
    } else {
      setMensajeExito('');
    }
  }

  // si el campo tiene error le ponemos la clase is-invalid de Bootstrap (borde rojo)
  function clasesCampo(error) {
    if (error !== '') {
      return 'form-control is-invalid';
    }
    return 'form-control';
  }

  return (
    <form id="formularioContacto" className="formulario-contacto" onSubmit={enviarFormulario} noValidate>
      <div className="row">
        {/* en celular cada campo ocupa todo el ancho, desde tablet van lado a lado */}
        <div className="col-12 col-md-6 mb-3">
          <label htmlFor="nombre" className="form-label">Nombre:</label>
          <input
            type="text"
            id="nombre"
            className={clasesCampo(errores.nombre)}
            maxLength={100}
            placeholder="Escribe tu nombre"
            autoComplete="name"
            value={nombre}
            onChange={cambiarNombre}
          />
          <MensajeError texto={errores.nombre} />
        </div>

        <div className="col-12 col-md-6 mb-3">
          <label htmlFor="correo" className="form-label">Correo:</label>
          <input
            type="email"
            id="correo"
            className={clasesCampo(errores.correo)}
            maxLength={100}
            placeholder="ejemplo@duoc.cl"
            autoComplete="email"
            value={correo}
            onChange={cambiarCorreo}
          />
          <MensajeError texto={errores.correo} />
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="mascota" className="form-label">Tipo de mascota:</label>
        <input
          type="text"
          id="mascota"
          className={clasesCampo(errores.mascota)}
          list="listaMascotas"
          placeholder="Selecciona o escribe una mascota"
          value={mascota}
          onChange={cambiarMascota}
        />
        <datalist id="listaMascotas">
          <option value="Perro" />
          <option value="Gato" />
          <option value="Conejo" />
          <option value="Hurón" />
        </datalist>
        <MensajeError texto={errores.mascota} />
      </div>

      <div className="mb-3">
        <label htmlFor="mensaje" className="form-label">Mensaje:</label>
        <textarea
          id="mensaje"
          className={clasesCampo(errores.mensaje)}
          rows={5}
          maxLength={500}
          placeholder="Escribe tu consulta aquí"
          value={mensaje}
          onChange={cambiarMensaje}
        ></textarea>
        <small className="contador" id="contadorMensaje">{mensaje.length}/500 caracteres</small>
        <MensajeError texto={errores.mensaje} />
      </div>

      <button type="submit" className="btn btn-patita w-100">
        Enviar Mensaje
      </button>

      {mensajeExito !== '' && (
        <p className="mensaje-exito mt-3 mb-0" role="status">{mensajeExito}</p>
      )}
    </form>
  );
}

export default FormularioContacto;
