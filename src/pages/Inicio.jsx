import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import productosService from '../services/productosService.js';
import ProductoCard from '../components/molecules/ProductoCard.jsx';

// PAGINA: Inicio
function Inicio() {
  // estado con los productos destacados que se muestran abajo
  const [destacados, setDestacados] = useState([]);

  // useEffect con [] se ejecuta una sola vez, cuando se abre la pagina
  useEffect(() => {
    productosService.obtenerProductos()
      .then((datos) => {
        // nos quedamos solo con los productos que tienen destacado = true
        const soloDestacados = [];
        for (let i = 0; i < datos.length; i++) {
          if (datos[i].destacado === true) {
            soloDestacados.push(datos[i]);
          }
        }
        setDestacados(soloDestacados);
      })
      .catch((error) => {
        console.log('Error al cargar los productos destacados', error);
      });
  }, []);

  return (
    <>
      {/* Bienvenida: en celular el texto va arriba y la foto abajo,
          desde tablet (md) quedan lado a lado (6 + 6 columnas) */}
      <section className="row align-items-center g-4 mb-5">
        <div className="col-12 col-md-6 text-center text-md-start">
          <h2>Bienvenido a MiPatita Shop</h2>
          <p>
            En MiPatita Shop encontrarás todo lo que necesitas para cuidar,
            consentir y acompañar a tu mascota en cada etapa de su vida.
          </p>
          <p>
            Tenemos productos para perros, gatos y otras mascotas,
            seleccionados pensando en su bienestar, comodidad y diversión.
          </p>
          <Link to="/productos" className="btn btn-patita btn-lg">Ver productos</Link>
        </div>

        <div className="col-12 col-md-6">
          <img
            src="/assets/Perro_menu_productos.jpg"
            alt="Dos cachorros blancos en brazos de su dueña"
            className="img-fluid rounded-3 imagen-inicio"
          />
        </div>
      </section>

      <section>
        <h2 className="text-center">Productos destacados</h2>
        <p className="text-center">
          Descubre algunos de nuestros productos favoritos para hacer
          más feliz el día a día de tu mascota.
        </p>

        <div className="row g-4">
          {destacados.map((producto) => (
            <div className="col-12 col-sm-6 col-lg-4" key={producto.id}>
              {/* reutilizamos la misma tarjeta, pero sin boton */}
              <ProductoCard producto={producto} mostrarBoton={false} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Inicio;
