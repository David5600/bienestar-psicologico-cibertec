import { useEffect, useState } from 'react'
import Revelar from '../../../components/ui/Revelar'

const FASES = [
  { nombre: 'Inhala', segundos: 4, escala: 1.35 },
  { nombre: 'Sostén', segundos: 2, escala: 1.35 },
  { nombre: 'Exhala', segundos: 6, escala: 1 },
]
const TOTAL_CICLOS = 5

const MENSAJES = {
  inicial: 'Respira siguiendo el círculo durante 1 minuto.',
  detenida: 'Pausa detenida. Puedes retomarla cuando quieras.',
  completa: '¡Muy bien! Si lo necesitas, puedes reservar una cita con nosotros.',
}

/* Ejercicio de respiración guiada: 5 ciclos de inhalar, sostener y exhalar. */
export default function Respiracion() {
  const [activo, setActivo] = useState(false)
  const [ciclo, setCiclo] = useState(0)
  const [fase, setFase] = useState(0)
  const [resultado, setResultado] = useState('inicial')

  // Al terminar cada fase, pasa a la siguiente.
  useEffect(() => {
    if (!activo) return undefined

    const temporizador = setTimeout(() => {
      if (fase < FASES.length - 1) {
        setFase(fase + 1)
      } else if (ciclo + 1 < TOTAL_CICLOS) {
        setCiclo(ciclo + 1)
        setFase(0)
      } else {
        setActivo(false)
        setResultado('completa')
      }
    }, FASES[fase].segundos * 1000)

    return () => clearTimeout(temporizador)
  }, [activo, fase, ciclo])

  const alPulsarBoton = () => {
    if (activo) {
      setActivo(false)
      setResultado('detenida')
      return
    }
    setCiclo(0)
    setFase(0)
    setActivo(true)
  }

  const faseActual = FASES[fase]
  const estiloCirculo = activo
    ? { transitionDuration: `${faseActual.segundos}s`, transform: `scale(${faseActual.escala})` }
    : { transitionDuration: '0.6s', transform: 'scale(1)' }

  let textoBoton = 'Comenzar'
  if (activo) textoBoton = 'Detener'
  else if (resultado === 'completa') textoBoton = 'Comenzar de nuevo'

  return (
    <Revelar className="respiracion" direccion="izquierda">
      <div className="respiracion-circulo" style={estiloCirculo}>
        <span>{activo ? faseActual.nombre : 'Listo'}</span>
      </div>
      <p className="respiracion-estado" aria-live="polite">
        {activo ? `Ciclo ${ciclo + 1} de ${TOTAL_CICLOS}` : MENSAJES[resultado]}
      </p>
      <button type="button" className="boton-principal" onClick={alPulsarBoton}>
        {textoBoton}
      </button>
    </Revelar>
  )
}
