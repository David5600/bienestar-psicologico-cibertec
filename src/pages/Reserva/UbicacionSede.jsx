import { CONTACTO } from "../../data/contacto";

/* Tarjeta con el mapa, los datos de contacto y el acceso a WhatsApp. */
export default function UbicacionSede() {
  return (
    <section className="tarjeta mapa" aria-labelledby="titulo-centro">
      <div className="encabezado">
        <div className="icono">●</div>
        <div>
          <h2 id="titulo-centro">Cibertec Lima Centro</h2>
          <p>
            Sede Lima Centro, Cercado de Lima
            <br />
            Lima, Perú
          </p>
        </div>
      </div>

      <div className="caja-mapa">
        <iframe
          title="Ubicación de Cibertec Lima Centro en Google Maps"
          src={CONTACTO.mapaIncrustado}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      <a
        className="como-llegar"
        href={CONTACTO.mapaRuta}
        target="_blank"
        rel="noopener noreferrer"
      >
        Ver cómo llegar
      </a>

      <div className="datos">
        <div>
          <i>☎</i>
          <strong>Teléfono</strong>
          <a href={CONTACTO.telefonoHref}>{CONTACTO.telefono}</a>
        </div>
        <div>
          <i>✉</i>
          <strong>Correo</strong>
          <a href={CONTACTO.correoHref}>{CONTACTO.correo}</a>
        </div>
        <div>
          <i>◷</i>
          <strong>Horario</strong>
          <span>{CONTACTO.horario}</span>
        </div>
      </div>

      <a
        className="whatsapp"
        href={CONTACTO.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>☏</span> Consultar por WhatsApp
      </a>

      <div className="mensaje">
        <span>♡</span>
        <p>
          Tu bienestar emocional
          <br />
          es nuestra misión
        </p>
        <span>❯</span>
      </div>
    </section>
  );
}
