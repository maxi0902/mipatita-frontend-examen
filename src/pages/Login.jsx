import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Alert, Button, Card, Col, Form, Row } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext.jsx';
import { validarEmailLogin, validarPasswordLogin } from '../utils/validacionesLogin.js';

// =====================================================
// Página de inicio de sesión
// 1) valida los campos en JavaScript antes de enviar
// 2) si están bien, llama al backend (POST /api/auth/login)
// 3) si el login es correcto, guarda la sesión y redirige
// =====================================================
function Login() {
  const { iniciarSesion } = useAuth();
  const navegar = useNavigate();
  const ubicacion = useLocation();

  // campos controlados: React es dueño del valor de cada input
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errores, setErrores] = useState({ email: '', password: '' });
  const [errorServidor, setErrorServidor] = useState('');
  const [enviando, setEnviando] = useState(false);

  function cambiarEmail(evento) {
    const valor = evento.target.value;
    setEmail(valor);
    setErrores({ ...errores, email: validarEmailLogin(valor) });
  }

  function cambiarPassword(evento) {
    const valor = evento.target.value;
    setPassword(valor);
    setErrores({ ...errores, password: validarPasswordLogin(valor) });
  }

  async function enviar(evento) {
    evento.preventDefault(); // evita que el formulario recargue la página

    const nuevosErrores = {
      email: validarEmailLogin(email),
      password: validarPasswordLogin(password)
    };
    setErrores(nuevosErrores);
    if (nuevosErrores.email !== '' || nuevosErrores.password !== '') {
      return; // no se envía nada al backend si hay errores
    }

    setEnviando(true);
    setErrorServidor('');
    try {
      const usuario = await iniciarSesion(email.trim(), password);
      // vuelve a la página que pidió antes de loguearse, o a la que corresponde a su rol
      let destino = '/';
      if (ubicacion.state && ubicacion.state.desde) {
        destino = ubicacion.state.desde;
      } else if (usuario.rol === 'ADMIN') {
        destino = '/admin';
      }
      navegar(destino, { replace: true });
    } catch (error) {
      setErrorServidor(error.message); // ej: "Correo o contraseña incorrectos"
    } finally {
      setEnviando(false);
    }
  }

  return (
    <Row className="justify-content-center">
      <Col xs={12} sm={10} md={7} lg={5}>
        <Card className="shadow-sm">
          <Card.Body className="p-4">
            <h2 className="text-center mb-4">Iniciar sesión</h2>

            {errorServidor !== '' && <Alert variant="danger">{errorServidor}</Alert>}

            <Form noValidate onSubmit={enviar}>
              <Form.Group className="mb-3" controlId="loginEmail">
                <Form.Label>Correo</Form.Label>
                <Form.Control
                  type="email"
                  autoComplete="username"
                  placeholder="nombre@mipatita.cl"
                  value={email}
                  onChange={cambiarEmail}
                  isInvalid={errores.email !== ''}
                />
                <Form.Control.Feedback type="invalid">{errores.email}</Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-4" controlId="loginPassword">
                <Form.Label>Contraseña</Form.Label>
                <Form.Control
                  type="password"
                  autoComplete="current-password"
                  placeholder="Tu contraseña"
                  value={password}
                  onChange={cambiarPassword}
                  isInvalid={errores.password !== ''}
                />
                <Form.Control.Feedback type="invalid">{errores.password}</Form.Control.Feedback>
              </Form.Group>

              <Button type="submit" variant="patita" className="w-100" disabled={enviando}>
                {enviando ? 'Ingresando...' : 'Ingresar'}
              </Button>
            </Form>

            <p className="text-muted small mt-3 mb-0">
              Usuarios de prueba: admin@mipatita.cl / Admin123 · cliente@mipatita.cl / Cliente123
            </p>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}

export default Login;
