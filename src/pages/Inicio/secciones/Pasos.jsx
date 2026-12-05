import { Link } from 'react-router'
import Revelar from '../../../components/ui/Revelar'
import { RUTAS } from '../../../data/contacto'
import EncabezadoSeccion from './EncabezadoSeccion'

const PASOS = [
  {
    titulo: 'Elige tu servicio',
    texto: 'Selecciona el área en la que necesitas apoyo: estrés, estudios, relaciones y más.',
    direccion: 'izquierda',
  },
  {
    titulo: 'Escoge psicólogo, fecha y hora',
    texto: 'Te mostramos a los profesionales que atienden ese servicio y los horarios disponibles.',
    direccion: 'abajo',
  },
  {
    titulo: 'Confirma tu cita',
    texto: 'Revisa el resumen, acepta las condiciones y listo: tu espacio queda reservado.',
    direccion: 'derecha',
  },
]

export default function Pasos() {
  return (
    <section className="seccion" id="pasos">
      <div className="contenedor">
        <EncabezadoSeccion
          titulo="Reserva tu cita en 3 pasos"
          subtitulo="Es rápido y se hace desde esta misma web."
        />

        <div className="pasos-lista">
          {PASOS.map((paso, i) => (
            <Revelar key={paso.titulo} como="article" className="paso" direccion={paso.direccion}>
              <span className="paso-numero">{i + 1}</span>
              <h3>{paso.titulo}</h3>
              <p>{paso.texto}</p>
            </Revelar>
          ))}
        </div>

        <Revelar className="centrado">
          <Link className="boton-principal" to={RUTAS.reserva}>
            Reservar una cita
          </Link>
        </Revelar>
      </div>
    </section>
  )
}
