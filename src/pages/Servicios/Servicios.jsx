import { Link } from "react-router";
import Pagina from "../../components/layout/Pagina";
import Banner from "../../components/ui/Banner";
import { Ondas } from "../../components/ui/Decoracion";
import Revelar from "../../components/ui/Revelar";
import { RUTAS } from "../../data/contacto";
import { SERVICIOS } from "../../data/servicios";
import Carrusel from "./Carrusel";
import "./servicios.css";

export default function Servicios() {
  return (
    <Pagina
      nombre="servicios"
      titulo="Servicios"
      descripcion="Servicios de Bienestar Psicológico de Cibertec Lima Centro: orientación, manejo del estrés, relaciones y más."
    >
      <Banner
        titulo="Nuestros servicios"
        texto="Encuentra el acompañamiento que necesitas durante tu etapa de formación en Cibertec."
        acciones={
          <>
            <Link className="boton-principal" to="#servicios">
              Ver servicios
            </Link>
            <Link className="boton-secundario" to={RUTAS.reserva}>
              Reservar una cita
            </Link>
          </>
        }
      >
        <div className="ilustracion">
          <Ondas cantidad={2} />
          <div className="nucleo" aria-hidden="true">
            <span>♡</span>
          </div>

          {SERVICIOS.map((servicio, i) => (
            <Link
              key={servicio.id}
              className={`etiqueta-servicio etiqueta${i + 1}`}
              to={`#${servicio.id}`}
            >
              {servicio.nombre}
            </Link>
          ))}
        </div>
      </Banner>

      <main className="seccion-servicios" id="servicios">
        <div className="lista-servicios">
          {SERVICIOS.map((servicio, posicion) => {
            const invertido = posicion % 2 === 1;

            return (
              <article
                key={servicio.id}
                className={`servicio${invertido ? " invertido" : ""}`}
                id={servicio.id}
              >
                <Revelar
                  className="servicio-texto"
                  direccion={invertido ? "derecha" : "izquierda"}
                  umbral={0.12}
                >
                  <h2>{servicio.nombre}</h2>
                  <p className="servicio-descripcion">{servicio.descripcion}</p>

                  <h3>Beneficios</h3>
                  <ul className="beneficios">
                    {servicio.beneficios.map((beneficio) => (
                      <li key={beneficio}>{beneficio}</li>
                    ))}
                  </ul>

                  <Link
                    className="boton-principal"
                    to={`${RUTAS.reserva}?servicio=${encodeURIComponent(servicio.nombre)}`}
                  >
                    Reservar una cita
                  </Link>
                </Revelar>

                <Revelar
                  className="servicio-imagenes"
                  direccion={invertido ? "izquierda" : "derecha"}
                  umbral={0.12}
                >
                  <Carrusel
                    titulo={servicio.nombre}
                    imagenes={servicio.imagenes}
                  />
                </Revelar>
              </article>
            );
          })}
        </div>
      </main>
    </Pagina>
  );
}
