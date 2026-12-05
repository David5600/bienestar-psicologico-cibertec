import { useState } from 'react'
import Revelar from '../../../components/ui/Revelar'
import EncabezadoSeccion from './EncabezadoSeccion'

const MODALIDADES = [
  {
    clave: 'presencial',
    pestana: 'Presencial',
    icono: '⌂',
    titulo: 'Atención presencial en la sede Lima Centro',
    puntos: [
      'Un espacio tranquilo dentro de Cibertec, pensado para conversar con calma.',
      'Atención de lunes a sábado, de 9:00 a 19:00.',
      'Ideal si prefieres hablar frente a frente.',
    ],
  },
  {
    clave: 'virtual',
    pestana: 'Virtual',
    icono: '☏',
    titulo: 'Atención virtual, estés donde estés',
    puntos: [
      'Te atiendes desde tu casa o desde donde te sientas cómodo.',
      'Solo necesitas conexión a internet y un lugar tranquilo.',
      'Ideal si tu horario de clases es ajustado.',
    ],
  },
]

/* Pestañas para elegir entre atención presencial y virtual. */
export default function Modalidades() {
  const [activa, setActiva] = useState(MODALIDADES[0].clave)

  return (
    <section className="seccion fondo-suave" id="modalidades">
      <div className="contenedor contenedor-medio">
        <EncabezadoSeccion
          titulo="Elige cómo atenderte"
          subtitulo="Presencial o virtual: tú decides lo que te resulta más cómodo."
        />

        <Revelar className="pestanas">
          <div className="pestanas-botones" role="tablist" aria-label="Modalidades de atención">
            {MODALIDADES.map(({ clave, pestana }) => (
              <button
                key={clave}
                type="button"
                className={`pestana-boton${activa === clave ? ' activo' : ''}`}
                role="tab"
                aria-selected={activa === clave}
                aria-controls={`panel-${clave}`}
                id={`pestana-${clave}`}
                onClick={() => setActiva(clave)}
              >
                {pestana}
              </button>
            ))}
          </div>

          {MODALIDADES.map(({ clave, icono, titulo, puntos }) => (
            <div
              key={clave}
              className={`pestana-panel${activa === clave ? ' visible' : ''}`}
              id={`panel-${clave}`}
              role="tabpanel"
              aria-labelledby={`pestana-${clave}`}
              hidden={activa !== clave}
            >
              <div className="pestana-icono">{icono}</div>
              <div>
                <h3>{titulo}</h3>
                <ul>
                  {puntos.map((punto) => (
                    <li key={punto}>{punto}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </Revelar>
      </div>
    </section>
  )
}
