import FormularioContacto from '../components/organisms/FormularioContacto.jsx';

// PAGINA: Contacto
function Contacto() {
  return (
    <section id="contacto" className="row justify-content-center">
      {/* el formulario no ocupa todo el ancho en pantallas grandes */}
      <div className="col-12 col-md-10 col-lg-8">
        <h2 className="text-center">Contáctanos 🐾</h2>
        <p className="text-center mb-4">
          Si tienes alguna duda, sugerencia o quieres saber más sobre
          MiPatita Shop, puedes enviarnos un mensaje a través del siguiente formulario.
        </p>

        <FormularioContacto />
      </div>
    </section>
  );
}

export default Contacto;
