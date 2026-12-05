import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Revelar from '../../../components/ui/Revelar'
import { TESTIMONIOS } from '../../../data/inicio'
import { REDUCIR_MOVIMIENTO } from '../../../utils/movimiento'
import EncabezadoSeccion from './EncabezadoSeccion'

const INTERVALO = 6000

/* Carrusel de testimonios: cambia solo y se pausa con el mouse encima. */
export default function Testimonios() {
  const [actual, setActual] = useState(0)
  const [pausado, setPausado] = useState(false)
  const lista = useRef(null)
  const items = useRef([])

  // Usa el alto del testimonio visible.
  useLayoutEffect(() => {
    const ajustarAlto = () => {
      if (lista.current && items.current[actual]) {
        lista.current.style.height = `${items.current[actual].offsetHeight}px`
      }
    }
    ajustarAlto()
    window.addEventListener('resize', ajustarAlto)
    return () => window.removeEventListener('resize', ajustarAlto)
  }, [actual])

  // Reinicia el contador al cambiar de testimonio.
  useEffect(() => {
    if (REDUCIR_MOVIMIENTO || pausado) return undefined
    const temporizador = setTimeout(
      () => setActual((actual + 1) % TESTIMONIOS.length),
      INTERVALO,
    )
    return () => clearTimeout(temporizador)
  }, [actual, pausado])

  return (
    <section className="seccion fondo-suave" id="testimonios">
      <div className="contenedor contenedor-medio">
        <EncabezadoSeccion titulo="Lo que dicen los estudiantes" />

        <Revelar
          className="testimonios"
          onMouseEnter={() => setPausado(true)}
          onMouseLeave={() => setPausado(false)}
        >
          <div className="testimonios-lista" ref={lista}>
            {TESTIMONIOS.map((testimonio, i) => (
              <figure
                key={testimonio.autor}
                className={`testimonio${i === actual ? ' activo' : ''}`}
                ref={(elemento) => {
                  items.current[i] = elemento
                }}
              >
                <span className="testimonio-comillas" aria-hidden="true">
                  “
                </span>
                <blockquote>{testimonio.texto}</blockquote>
                <figcaption>{testimonio.autor}</figcaption>
              </figure>
            ))}
          </div>

          <div className="testimonios-puntos">
            {TESTIMONIOS.map((testimonio, i) => (
              <button
                key={testimonio.autor}
                type="button"
                aria-label={`Ver testimonio ${i + 1}`}
                aria-current={i === actual}
                onClick={() => setActual(i)}
              />
            ))}
          </div>
        </Revelar>
      </div>
    </section>
  )
}
