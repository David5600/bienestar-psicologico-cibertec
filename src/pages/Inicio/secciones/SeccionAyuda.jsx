import { Link } from 'react-router'
import Revelar from '../../../components/ui/Revelar'
import { RUTAS } from '../../../data/contacto'
import { SERVICIOS_INICIO } from '../../../data/servicios'
import { useFalloImagen } from '../../../hooks/useFalloImagen'
import EncabezadoSeccion from './EncabezadoSeccion'

const DIRECCIONES = ['izquierda', 'abajo', 'derecha']

function TarjetaServicio({ servicio, posicion }) {
  const [fallo, alFallar] = useFalloImagen()
  const imagen = servicio.imagenes[0]

  return (
    <Revelar
      como="article"
      className="ayuda-tarjeta"
      direccion={DIRECCIONES[posicion % 3]}
      retraso={(posicion % 3) * 0.12}
    >
      <div className={`ayuda-imagen${fallo ? ' sin-foto' : ''}`}>
        <div className="ayuda-fondo" style={{ backgroundImage: `url('${imagen}')` }} />
        <img src={imagen} alt={servicio.inicio.titulo} loading="lazy" onError={alFallar} />
        <span className="ayuda-numero">{posicion + 1}</span>
      </div>
      <div className="ayuda-cuerpo">
        <h3>{servicio.inicio.titulo}</h3>
        <p>{servicio.inicio.texto}</p>
        <Link className="boton-perfil" to={`${RUTAS.servicios}#${servicio.id}`}>
          Conocer más
        </Link>
      </div>
    </Revelar>
  )
}

export default function SeccionAyuda() {
  return (
    <section className="seccion" id="ayuda">
      <div className="contenedor">
        <EncabezadoSeccion
          titulo="¿En qué podemos ayudarte?"
          subtitulo="Elige el tema que más se parece a lo que estás viviendo y conoce cómo te acompañamos."
        />
        <div className="ayuda-lista">
          {SERVICIOS_INICIO.map((servicio, i) => (
            <TarjetaServicio key={servicio.id} servicio={servicio} posicion={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
