import { useState } from 'react'
import { Link } from 'react-router'
import Revelar from '../../../components/ui/Revelar'
import { RUTAS } from '../../../data/contacto'
import { SENTIMIENTOS } from '../../../data/inicio'
import { nombreCorto, psicologosDeServicio } from '../../../data/psicologos'
import { servicioPorNombre } from '../../../data/servicios'
import EncabezadoSeccion from './EncabezadoSeccion'

function Recomendacion({ sentimiento }) {
  const servicio = servicioPorNombre(sentimiento.servicio)
  const equipo = psicologosDeServicio(sentimiento.servicio)

  return (
    <div className="sentir-respuesta">
      <span className="sentir-etiqueta">Te recomendamos</span>
      <h3>{servicio.inicio.titulo}</h3>
      <p>{servicio.inicio.texto}</p>
      <div className="sentir-equipo">
        {equipo.map((p) => (
          <img key={p.id} src={p.foto} alt={p.nombre} title={p.nombre} />
        ))}
        <span>Atienden: {equipo.map(nombreCorto).join(', ')}</span>
      </div>
      <div className="sentir-botones">
        <Link
          className="boton-principal"
          to={`${RUTAS.reserva}?servicio=${encodeURIComponent(servicio.nombre)}`}
        >
          Reservar este servicio
        </Link>
        <Link className="boton-secundario" to={`${RUTAS.servicios}#${servicio.id}`}>
          Conocer más
        </Link>
      </div>
    </div>
  )
}

/* "¿Cómo te sientes hoy?": recomienda un servicio según lo que elija la persona. */
export default function Sentimientos() {
  const [elegido, setElegido] = useState(null)

  return (
    <section className="seccion fondo-suave" id="sentir">
      <div className="contenedor">
        <EncabezadoSeccion
          titulo="¿Cómo te sientes hoy?"
          subtitulo="Cuéntanos qué te pasa y te sugerimos el servicio y los psicólogos que pueden acompañarte."
        />

        <div className="sentir-grilla">
          <Revelar
            className="sentir-opciones"
            direccion="izquierda"
            role="group"
            aria-label="Cómo te sientes"
          >
            {SENTIMIENTOS.map((sentimiento, i) => (
              <button
                key={sentimiento.texto}
                type="button"
                className="sentir-boton"
                aria-pressed={elegido === i}
                onClick={() => setElegido(i)}
              >
                {sentimiento.texto}
              </button>
            ))}
          </Revelar>

          <Revelar className="sentir-resultado" direccion="derecha" aria-live="polite">
            {elegido === null ? (
              <div className="sentir-vacio">
                <span>♡</span>
                <p>Elige una opción y te mostramos el servicio que mejor te puede ayudar.</p>
              </div>
            ) : (
              <Recomendacion sentimiento={SENTIMIENTOS[elegido]} />
            )}
          </Revelar>
        </div>
      </div>
    </section>
  )
}
