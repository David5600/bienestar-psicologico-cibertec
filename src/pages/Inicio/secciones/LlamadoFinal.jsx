import { Link } from 'react-router'
import Revelar from '../../../components/ui/Revelar'
import { CONTACTO, RUTAS } from '../../../data/contacto'

export default function LlamadoFinal() {
  return (
    <section className="llamado-final">
      <Revelar className="llamado-final-contenido">
        <h2>Da el primer paso hoy</h2>
        <p>
          Tu bienestar también es parte de tu formación. Reserva tu cita en pocos minutos.
        </p>
        <div className="llamado-final-botones">
          <Link className="boton-blanco" to={RUTAS.reserva}>
            Reservar una cita
          </Link>
          <a
            className="boton-contorno"
            href={CONTACTO.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            Escribir por WhatsApp
          </a>
        </div>
      </Revelar>
      <span className="burbuja-final burbuja-final1" />
      <span className="burbuja-final burbuja-final2" />
      <span className="burbuja-final burbuja-final3" />
    </section>
  )
}
