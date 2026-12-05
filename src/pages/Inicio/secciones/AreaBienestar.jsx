import { Link } from 'react-router'
import Revelar from '../../../components/ui/Revelar'
import { RUTAS } from '../../../data/contacto'
import { useFalloImagen } from '../../../hooks/useFalloImagen'

function FotoArea({ clase, direccion, src, alt }) {
  const [fallo, alFallar] = useFalloImagen()

  return (
    <Revelar
      className={`area-foto ${clase} foto-flotante${fallo ? ' sin-foto' : ''}`}
      direccion={direccion}
    >
      <img src={src} alt={alt} loading="lazy" referrerPolicy="no-referrer" onError={alFallar} />
    </Revelar>
  )
}

export default function AreaBienestar() {
  return (
    <section className="seccion area" id="area">
      <div className="contenedor area-grilla">
        <FotoArea
          clase="area-foto1"
          direccion="izquierda"
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=700&q=80"
          alt="Estudiantes de Cibertec conversando"
        />

        <Revelar className="area-texto">
          <h2>Área de Bienestar Psicológico</h2>
          <p>
            En Cibertec buscamos acompañar a nuestros estudiantes durante su formación
            académica, brindándoles un espacio de orientación, escucha y apoyo psicológico.
            Nuestro objetivo es contribuir al bienestar emocional de los estudiantes y
            ofrecerles herramientas para afrontar diferentes situaciones de su vida
            académica y personal.
          </p>
          <Link className="boton-principal" to={RUTAS.reserva}>
            Reservar una cita
          </Link>
        </Revelar>

        <FotoArea
          clase="area-foto2"
          direccion="derecha"
          src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=700&q=80"
          alt="Momento de calma y bienestar"
        />
      </div>
    </section>
  )
}
