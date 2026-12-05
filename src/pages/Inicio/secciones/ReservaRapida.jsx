import { useState } from 'react'
import { Link } from 'react-router'
import Revelar from '../../../components/ui/Revelar'
import { RUTAS } from '../../../data/contacto'
import { nombreCorto, psicologosDeServicio } from '../../../data/psicologos'
import { SERVICIOS_INICIO } from '../../../data/servicios'

/* Atajo para empezar una reserva con el servicio ya elegido. */
export default function ReservaRapida() {
  const [servicio, setServicio] = useState(SERVICIOS_INICIO[0].nombre)
  const atienden = psicologosDeServicio(servicio).map(nombreCorto).join(', ')

  return (
    <section className="contenedor reserva-rapida-zona">
      <Revelar className="reserva-rapida">
        <div className="reserva-rapida-titulo">
          <strong>Reserva rápida</strong>
          <span>Elige lo que necesitas y sigue en un clic.</span>
        </div>
        <label className="reserva-rapida-campo">
          <span>¿Qué necesitas?</span>
          <select
            id="rapida-servicio"
            value={servicio}
            onChange={(evento) => setServicio(evento.target.value)}
          >
            {SERVICIOS_INICIO.map((item) => (
              <option key={item.id} value={item.nombre}>
                {item.inicio.titulo}
              </option>
            ))}
          </select>
        </label>
        <p className="reserva-rapida-atienden">
          Atienden: <strong>{atienden}</strong>
        </p>
        <Link
          className="boton-principal"
          to={`${RUTAS.reserva}?servicio=${encodeURIComponent(servicio)}`}
        >
          Continuar con mi reserva
        </Link>
      </Revelar>
    </section>
  )
}
