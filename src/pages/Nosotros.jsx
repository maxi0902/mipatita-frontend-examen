import TarjetaIntegrante from '../components/molecules/TarjetaIntegrante.jsx';

// lista del equipo (la recorremos con map para no repetir codigo)
const integrantes = [
  { nombre: 'Camila', rol: 'Estilos, imágenes y productos', icono: '🐱' },
  { nombre: 'Constanza', rol: 'Estructura de las páginas', icono: '🐶' },
  { nombre: 'Maximiliano', rol: 'Lógica en JavaScript', icono: '🐰' },
  { nombre: 'Rodrigo', rol: 'Repositorio y control de versiones', icono: '🦜' }
];

// PAGINA: Nosotros
function Nosotros() {
  return (
    <section id="nosotros">
      <h2>Sobre Nosotros</h2>
      <p>
        En MiPatita Shop somos amantes de los animales y creemos que cada mascota
        merece recibir cuidado, cariño y productos de calidad.
      </p>
      <p>
        Nuestra tienda nace con el objetivo de ofrecer productos útiles y accesibles
        para perros, gatos y otras mascotas, ayudando a sus dueños a encontrar todo
        lo necesario en un solo lugar.
      </p>
      <p>
        Queremos acompañarte en el cuidado diario de tu mascota, entregando una
        experiencia simple, cómoda y pensada en su bienestar.
      </p>

      <h3 className="mt-5 mb-3">Nuestro equipo</h3>
      {/* celular: 2 tarjetas por fila (col-6) | desde tablet: 4 por fila (col-md-3) */}
      <div className="row g-3">
        {integrantes.map((integrante) => (
          <div className="col-6 col-md-3" key={integrante.nombre}>
            <TarjetaIntegrante
              nombre={integrante.nombre}
              rol={integrante.rol}
              icono={integrante.icono}
            />
          </div>
        ))}
      </div>

      <div className="video-nosotros">
        <h3>¡Un momento divertido! 📹</h3>
        {/* ratio-16x9 de Bootstrap hace que el video se achique sin deformarse */}
        <div className="ratio ratio-16x9 video-contenedor">
          <iframe
            src="https://www.youtube.com/embed/sshZ8B7YQDY"
            title="Video de mascotas"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}

export default Nosotros;
