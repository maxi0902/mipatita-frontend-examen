import { useEffect, useState } from 'react';
import { Alert, Badge, Button, Card, Col, Form, Row, Spinner, Table } from 'react-bootstrap';
import productosService from '../services/productosService.js';
import { formatearPrecio } from '../utils/carrito.js';
import { validarProducto, hayErrores } from '../utils/validaciones.js';

// =====================================================
// Panel de administración: CRUD de productos (solo ADMIN)
//   Leer      -> al abrir la página (GET)
//   Crear     -> formulario vacío + "Crear producto" (POST)
//   Actualizar-> botón "Editar" llena el formulario + "Guardar cambios" (PUT)
//   Eliminar  -> botón "Eliminar" con confirmación (DELETE)
// =====================================================

const FORMULARIO_VACIO = {
  nombre: '',
  categoria: '',
  descripcion: '',
  precio: '',
  imagen: '',
  seccion: '',
  destacado: false
};

const ERRORES_VACIOS = { nombre: '', categoria: '', descripcion: '', precio: '', imagen: '', seccion: '' };

function AdminProductos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [formulario, setFormulario] = useState(FORMULARIO_VACIO);
  const [errores, setErrores] = useState(ERRORES_VACIOS);
  const [editandoId, setEditandoId] = useState(null); // null = creando; un id = editando
  const [mensaje, setMensaje] = useState('');          // mensaje de éxito
  const [errorServidor, setErrorServidor] = useState('');
  const [enviando, setEnviando] = useState(false);

  // pide la lista al backend
  async function cargarProductos() {
    try {
      setCargando(true);
      const datos = await productosService.obtenerProductos();
      setProductos(datos);
    } catch (error) {
      setErrorServidor(error.message);
    } finally {
      setCargando(false);
    }
  }

  // se ejecuta una vez al abrir la página
  useEffect(() => {
    cargarProductos();
  }, []);

  // un solo manejador para todos los campos (usa el "name" de cada input)
  function cambiarCampo(evento) {
    const { name, value, type, checked } = evento.target;
    const nuevoValor = type === 'checkbox' ? checked : value;
    const nuevoFormulario = { ...formulario, [name]: nuevoValor };
    setFormulario(nuevoFormulario);

    // valida en vivo solo el campo que se está escribiendo
    if (name in ERRORES_VACIOS) {
      setErrores({ ...errores, [name]: validarProducto(nuevoFormulario)[name] });
    }
  }

  function limpiarFormulario() {
    setFormulario(FORMULARIO_VACIO);
    setErrores(ERRORES_VACIOS);
    setEditandoId(null);
  }

  async function guardar(evento) {
    evento.preventDefault();
    setMensaje('');
    setErrorServidor('');

    const nuevosErrores = validarProducto(formulario);
    setErrores(nuevosErrores);
    if (hayErrores(nuevosErrores)) {
      return; // con errores no se llama al backend
    }

    // el JSON que espera Spring Boot: precio como número y textos sin espacios extra
    const datos = {
      nombre: formulario.nombre.trim(),
      categoria: formulario.categoria.trim(),
      descripcion: formulario.descripcion.trim(),
      precio: Number(formulario.precio),
      imagen: formulario.imagen.trim(),
      seccion: formulario.seccion,
      destacado: formulario.destacado
    };

    setEnviando(true);
    try {
      if (editandoId === null) {
        await productosService.crearProducto(datos);
        setMensaje('Producto "' + datos.nombre + '" creado.');
      } else {
        await productosService.actualizarProducto(editandoId, datos);
        setMensaje('Producto "' + datos.nombre + '" actualizado.');
      }
      limpiarFormulario();
      await cargarProductos();
    } catch (error) {
      setErrorServidor(error.message);
    } finally {
      setEnviando(false);
    }
  }

  // pasa los datos del producto al formulario para editarlo
  function editar(producto) {
    setEditandoId(producto.id);
    setFormulario({
      nombre: producto.nombre,
      categoria: producto.categoria,
      descripcion: producto.descripcion,
      precio: String(producto.precio),
      imagen: producto.imagen || '',
      seccion: producto.seccion,
      destacado: producto.destacado === true
    });
    setErrores(ERRORES_VACIOS);
    setMensaje('');
  }

  async function eliminar(producto) {
    const confirmado = window.confirm('¿Eliminar "' + producto.nombre + '"? Esta acción no se puede deshacer.');
    if (!confirmado) {
      return;
    }
    setMensaje('');
    setErrorServidor('');
    try {
      await productosService.eliminarProducto(producto.id);
      setMensaje('Producto "' + producto.nombre + '" eliminado.');
      if (editandoId === producto.id) {
        limpiarFormulario();
      }
      await cargarProductos();
    } catch (error) {
      setErrorServidor(error.message);
    }
  }

  return (
    <section>
      <h2 className="mb-3">Administrar productos</h2>

      {mensaje !== '' && <Alert variant="success" onClose={() => setMensaje('')} dismissible>{mensaje}</Alert>}
      {errorServidor !== '' && (
        <Alert variant="danger" onClose={() => setErrorServidor('')} dismissible>{errorServidor}</Alert>
      )}

      <Row className="g-4">
        {/* Formulario: en celular arriba, desde pantallas grandes a la izquierda */}
        <Col xs={12} lg={5}>
          <Card className="shadow-sm">
            <Card.Header as="h3" className="h5">
              {editandoId === null ? 'Nuevo producto' : 'Editando producto #' + editandoId}
            </Card.Header>
            <Card.Body>
              <Form noValidate onSubmit={guardar}>
                <Form.Group className="mb-3" controlId="productoNombre">
                  <Form.Label>Nombre</Form.Label>
                  <Form.Control
                    name="nombre"
                    autoComplete="off"
                    maxLength={100}
                    placeholder="Ej: Purina Pro Plan Cachorros"
                    value={formulario.nombre}
                    onChange={cambiarCampo}
                    isInvalid={errores.nombre !== ''}
                  />
                  <Form.Control.Feedback type="invalid">{errores.nombre}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3" controlId="productoCategoria">
                  <Form.Label>Categoría</Form.Label>
                  <Form.Control
                    name="categoria"
                    list="listaCategorias"
                    autoComplete="off"
                    maxLength={60}
                    placeholder="Selecciona o escribe una categoría"
                    value={formulario.categoria}
                    onChange={cambiarCampo}
                    isInvalid={errores.categoria !== ''}
                  />
                  {/* datalist: sugerencias mientras se escribe */}
                  <datalist id="listaCategorias">
                    <option value="Comidas Secas" />
                    <option value="Comidas Húmedas" />
                    <option value="Comida Adultos" />
                    <option value="Snacks y Premios" />
                    <option value="Accesorios" />
                    <option value="Higiene" />
                  </datalist>
                  <Form.Control.Feedback type="invalid">{errores.categoria}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3" controlId="productoDescripcion">
                  <Form.Label>Descripción</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    name="descripcion"
                    maxLength={300}
                    placeholder="Describe el producto en una o dos frases"
                    value={formulario.descripcion}
                    onChange={cambiarCampo}
                    isInvalid={errores.descripcion !== ''}
                  />
                  <Form.Text muted>{formulario.descripcion.length}/300 caracteres</Form.Text>
                  <Form.Control.Feedback type="invalid">{errores.descripcion}</Form.Control.Feedback>
                </Form.Group>

                <Row>
                  <Col sm={6}>
                    <Form.Group className="mb-3" controlId="productoPrecio">
                      <Form.Label>Precio (CLP)</Form.Label>
                      <Form.Control
                        name="precio"
                        type="number"
                        inputMode="numeric"
                        min={1}
                        placeholder="Ej: 22990"
                        value={formulario.precio}
                        onChange={cambiarCampo}
                        isInvalid={errores.precio !== ''}
                      />
                      <Form.Control.Feedback type="invalid">{errores.precio}</Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col sm={6}>
                    <Form.Group className="mb-3" controlId="productoSeccion">
                      <Form.Label>Sección</Form.Label>
                      <Form.Select
                        name="seccion"
                        value={formulario.seccion}
                        onChange={cambiarCampo}
                        isInvalid={errores.seccion !== ''}
                      >
                        <option value="">Selecciona...</option>
                        <option value="cachorros">Cachorros y gatos</option>
                        <option value="adultos">Adultos</option>
                      </Form.Select>
                      <Form.Control.Feedback type="invalid">{errores.seccion}</Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3" controlId="productoImagen">
                  <Form.Label>Imagen (opcional)</Form.Label>
                  <Form.Control
                    name="imagen"
                    autoComplete="off"
                    placeholder="/assets/Comida1.jpg"
                    value={formulario.imagen}
                    onChange={cambiarCampo}
                    isInvalid={errores.imagen !== ''}
                  />
                  <Form.Control.Feedback type="invalid">{errores.imagen}</Form.Control.Feedback>
                </Form.Group>

                <Form.Check
                  className="mb-4"
                  type="switch"
                  id="productoDestacado"
                  name="destacado"
                  label="Mostrar como destacado en el Inicio"
                  checked={formulario.destacado}
                  onChange={cambiarCampo}
                />

                <div className="d-flex gap-2">
                  <Button type="submit" variant="patita" className="flex-grow-1" disabled={enviando}>
                    {editandoId === null ? 'Crear producto' : 'Guardar cambios'}
                  </Button>
                  {editandoId !== null && (
                    <Button variant="outline-secondary" onClick={limpiarFormulario}>Cancelar</Button>
                  )}
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        {/* Tabla: responsive agrega scroll horizontal en pantallas chicas */}
        <Col xs={12} lg={7}>
          <Card className="shadow-sm">
            <Card.Header as="h3" className="h5">Productos en la tienda ({productos.length})</Card.Header>
            <Card.Body>
              {cargando ? (
                <div className="text-center py-4">
                  <Spinner animation="border" role="status" />
                </div>
              ) : (
                <Table striped hover responsive className="align-middle mb-0">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Nombre</th>
                      <th>Sección</th>
                      <th>Precio</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {productos.map((producto) => (
                      <tr key={producto.id}>
                        <td>{producto.id}</td>
                        <td>
                          {producto.nombre}{' '}
                          {producto.destacado === true && <Badge bg="warning" text="dark">Destacado</Badge>}
                        </td>
                        <td>{producto.seccion}</td>
                        <td>{formatearPrecio(producto.precio)}</td>
                        <td>
                          <div className="d-flex gap-2">
                            <Button size="sm" variant="outline-primary" onClick={() => editar(producto)}>
                              Editar
                            </Button>
                            <Button size="sm" variant="outline-danger" onClick={() => eliminar(producto)}>
                              Eliminar
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </section>
  );
}

export default AdminProductos;