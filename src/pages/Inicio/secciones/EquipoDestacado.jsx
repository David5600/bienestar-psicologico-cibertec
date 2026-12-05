import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import Revelar from '../../../components/ui/Revelar'
import { RUTAS } from '../../../data/contacto'
import { PSICOLOGOS } from '../../../data/psicologos'
import { useFalloImagen } from '../../../hooks/useFalloImagen'
import { REDUCIR_MOVIMIENTO } from '../../../utils/movimiento'
import EncabezadoSeccion from './EncabezadoSeccion'

const INTERVALO_AUTOAVANCE = 3500

function TarjetaEquipo({ psicologo }) {
  const [fallo, alFallar] = useFalloImagen()

  return (
    <Link className="equipo-tarjeta" to={RUTAS.psicologos}>
      <div className={`equipo-foto${fallo ? ' sin-foto' : ''}`}>
        <img
          src={psicologo.foto}
          alt={`Foto de ${psicologo.nombre}`}
          loading="lazy"
          onError={alFallar}
        />
      </div>
      <h3>{psicologo.nombre}</h3>
      <p>{psicologo.rol}</p>
    </Link>
  )
}

/* Carrusel horizontal con flechas y avance automático (se pausa al interactuar). */
export default function EquipoDestacado() {
  const pista = useRef(null)
  const [pausado, setPausado] = useState(false)

  const mover = useCallback((direccion) => {
    const elemento = pista.current
    const tarjeta = elemento?.querySelector('.equipo-tarjeta')
    if (!tarjeta) return

    const paso = tarjeta.offsetWidth + 20
    const final = elemento.scrollWidth - elemento.clientWidth - 4

    if (direccion > 0 && elemento.scrollLeft >= final) {
      elemento.scrollTo({ left: 0 })
    } else if (direccion < 0 && elemento.scrollLeft <= 4) {
      elemento.scrollTo({ left: final + 4 })
    } else {
      elemento.scrollBy({ left: direccion * paso })
    }
  }, [])

  useEffect(() => {
    if (REDUCIR_MOVIMIENTO || pausado) return undefined
    const temporizador = setInterval(() => mover(1), INTERVALO_AUTOAVANCE)
    return () => clearInterval(temporizador)
  }, [pausado, mover])

  return (
    <section className="seccion" id="psicologos">
      <div className="contenedor">
        <EncabezadoSeccion
          titulo="Nuestros psicólogos destacados"
          subtitulo="Profesionales cercanos, listos para escucharte durante tu etapa de formación."
        />

        <Revelar
          className="carrusel-equipo"
          onMouseEnter={() => setPausado(true)}
          onMouseLeave={() => setPausado(false)}
          onFocus={() => setPausado(true)}
          onBlur={() => setPausado(false)}
          onTouchStart={() => setPausado(true)}
        >
          <button
            type="button"
            className="flecha flecha-anterior"
            aria-label="Psicólogo anterior"
            onClick={() => mover(-1)}
          >
            ‹
          </button>
          <div className="equipo-pista" ref={pista}>
            {PSICOLOGOS.map((psicologo) => (
              <TarjetaEquipo key={psicologo.id} psicologo={psicologo} />
            ))}
          </div>
          <button
            type="button"
            className="flecha flecha-siguiente"
            aria-label="Psicólogo siguiente"
            onClick={() => mover(1)}
          >
            ›
          </button>
        </Revelar>

        <Revelar className="centrado">
          <Link className="boton-principal" to={RUTAS.psicologos}>
            Conocer a los psicólogos
          </Link>
        </Revelar>
      </div>
    </section>
  )
}
