import { useState } from 'react';
import { Alert, Button, Col, Form, Row } from 'react-bootstrap';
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

  // React-Bootstrap: Form.Group une la etiqueta con su campo (controlId = id del input)
  // e isInvalid le pone la clase is-invalid de Bootstrap (borde rojo)
  return (
    <Form id="formularioContacto" className="formulario-contacto" onSubmit={enviarFormulario} noValidate>
      <Row>
        {/* en celular cada campo ocupa todo el ancho, desde tablet van lado a lado */}
        <Col xs={12} md={6} className="mb-3">
          <Form.Group controlId="nombre">
            <Form.Label>Nombre:</Form.Label>
            <Form.Control
              type="text"
              maxLength={100}
              placeholder="Escribe tu nombre"
              autoComplete="name"
              value={nombre}
              onChange={cambiarNombre}
              isInvalid={errores.nombre !== ''}
            />
            <MensajeError texto={errores.nombre} />
          </Form.Group>
        </Col>

        <Col xs={12} md={6} className="mb-3">
          <Form.Group controlId="correo">
            <Form.Label>Correo:</Form.Label>
            <Form.Control
              type="email"
              maxLength={100}
              placeholder="ejemplo@duoc.cl"
              autoComplete="email"
              value={correo}
              onChange={cambiarCorreo}
              isInvalid={errores.correo !== ''}
            />
            <MensajeError texto={errores.correo} />
          </Form.Group>
        </Col>
      </Row>

      <Form.Group className="mb-3" controlId="mascota">
        <Form.Label>Tipo de mascota:</Form.Label>
        <Form.Control
          type="text"
          list="listaMascotas"
          autoComplete="off"
          placeholder="Selecciona o escribe una mascota"
          value={mascota}
          onChange={cambiarMascota}
          isInvalid={errores.mascota !== ''}
        />
        {/* datalist: sugerencias mientras se escribe */}
        <datalist id="listaMascotas">
          <option value="Perro" />
          <option value="Gato" />
          <option value="Conejo" />
          <option value="Hurón" />
        </datalist>
        <MensajeError texto={errores.mascota} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="mensaje">
        <Form.Label>Mensaje:</Form.Label>
        <Form.Control
          as="textarea"
          rows={5}
          maxLength={500}
          autoComplete="off"
          placeholder="Escribe tu consulta aquí"
          value={mensaje}
          onChange={cambiarMensaje}
          isInvalid={errores.mensaje !== ''}
        />
        <small className="contador" id="contadorMensaje">{mensaje.length}/500 caracteres</small>
        <MensajeError texto={errores.mensaje} />
      </Form.Group>

      <Button type="submit" variant="patita" className="w-100">
        Enviar Mensaje
      </Button>

      {mensajeExito !== '' && (
        <Alert variant="success" className="mt-3 mb-0">{mensajeExito}</Alert>
      )}
    </Form>
  );
}

export default FormularioContacto;