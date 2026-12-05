import { Link } from 'react-router'
import Revelar from '../../../components/ui/Revelar'
import { CONTACTO, RUTAS } from '../../../data/contacto'
import EncabezadoSeccion from './EncabezadoSeccion'

const DATOS = [
  { icono: '⌂', titulo: 'Sede Lima Centro', texto: 'Cercado de Lima, Lima, Perú' },
  { icono: '◷', titulo: 'Horario', texto: CONTACTO.horario },
  { icono: '☎', titulo: 'Teléfono', texto: CONTACTO.telefono },
  { icono: '✉', titulo: 'Correo', texto: CONTACTO.correo },
]

export default function Ubicacion() {
  return (
    <section className="seccion fondo-suave" id="ubicacion">
      <div className="contenedor">
        <EncabezadoSeccion titulo="Visítanos" subtitulo="Estamos en la sede Cibertec Lima Centro." />

        <div className="ubicacion-grilla">
          <Revelar className="ubicacion-datos" direccion="izquierda">
            {DATOS.map(({ icono, titulo, texto }) => (
              <div key={titulo}>
                <i>{icono}</i>
                <div>
                  <strong>{titulo}</strong>
                  <span>{texto}</span>
                </div>
              </div>
            ))}
            <Link className="boton-principal" to={RUTAS.reserva}>
              Reservar una cita
            </Link>
          </Revelar>

          <Revelar className="ubicacion-mapa" direccion="derecha">
            <iframe
              title="Ubicación de Cibertec Lima Centro en Google Maps"
              src={CONTACTO.mapaIncrustado}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Revelar>
        </div>
      </div>
    </section>
  )
}
