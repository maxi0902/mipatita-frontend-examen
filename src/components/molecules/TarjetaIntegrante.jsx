// MOLECULA: tarjeta con un integrante del equipo
// props:
//   - nombre: nombre del integrante
//   - rol:    lo que hizo en el proyecto
//   - icono:  emoji que se muestra arriba
function TarjetaIntegrante({ nombre, rol, icono }) {
  return (
    <div className="card h-100 text-center tarjeta-integrante">
      <div className="card-body">
        <p className="icono-integrante">{icono}</p>
        <h4 className="h6 mb-1">{nombre}</h4>
        <p className="small text-muted mb-0">{rol}</p>
      </div>
    </div>
  );
}

export default TarjetaIntegrante;
