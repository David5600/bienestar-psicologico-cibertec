import { useRef } from 'react'
import { Link } from 'react-router'
import Banner from '../../../components/ui/Banner'
import Contador from '../../../components/ui/Contador'
import { RUTAS } from '../../../data/contacto'
import { useFalloImagen } from '../../../hooks/useFalloImagen'

const FOTOS = [
  { clase: 'foto1', capa: 14, src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=700&q=80' },
  { clase: 'foto2', capa: -18, src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&q=80' },
  { clase: 'foto3', capa: 22, src: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=700&q=80' },
]

const CIFRAS = [
  { meta: 6, texto: 'psicólogos' },
  { meta: 6, texto: 'servicios' },
  { meta: 2, texto: 'modalidades' },
]

const INSIGNIAS = [
  { icono: '♡', texto: 'Espacio seguro' },
  { icono: '✦', texto: 'Presencial y virtual' },
  { icono: '◷', texto: 'Lun - Sáb' },
]

function FotoFlotante({ clase, capa, src }) {
  const [fallo, alFallar] = useFalloImagen()

  return (
    <div className={`foto-flotante ${clase}${fallo ? ' sin-foto' : ''}`} data-capa={capa}>
      <img src={src} alt="" referrerPolicy="no-referrer" onError={alFallar} />
    </div>
  )
}

export default function BannerInicio() {
  const collage = useRef(null)

  /* Las fotos siguen el puntero. */
  const moverFotos = (evento) => {
    const contenedor = collage.current
    if (!contenedor) return

    const caja = contenedor.getBoundingClientRect()
    const x = (evento.clientX - (caja.left + caja.width / 2)) / caja.width
    const y = (evento.clientY - (caja.top + caja.height / 2)) / caja.height

    contenedor.querySelectorAll('[data-capa]').forEach((capa) => {
      const fuerza = Number(capa.dataset.capa)
      capa.style.translate = `${x * fuerza}px ${y * fuerza}px`
    })
  }

  return (
    <Banner
      onPointerMove={moverFotos}
      titulo={
        <>
          Tu bienestar también es parte de tu <span className="resaltado">formación</span>
        </>
      }
      texto="En Cibertec contamos con un espacio de orientación y acompañamiento psicológico para nuestros estudiantes."
      acciones={
        <>
          <Link className="boton-principal" to={RUTAS.reserva}>
            Reservar una cita
          </Link>
          <Link className="boton-secundario" to="#ayuda">
            ¿En qué podemos ayudarte?
          </Link>
        </>
      }
      extra={
        <div className="cifras">
          {CIFRAS.map(({ meta, texto }) => (
            <div key={texto}>
              <Contador meta={meta} activo />
              <span>{texto}</span>
            </div>
          ))}
        </div>
      }
    >
      <div className="collage" id="collage" ref={collage} aria-hidden="true">
        <div className="aro" />
        <div className="onda onda1" />
        <div className="onda onda2" />

        {FOTOS.map((foto) => (
          <FotoFlotante key={foto.clase} {...foto} />
        ))}

        {INSIGNIAS.map(({ icono, texto }, i) => (
          <div key={texto} className={`insignia insignia${i + 1}`}>
            <i>{icono}</i>
            {texto}
          </div>
        ))}
      </div>

      <svg className="ola" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0,40 C240,95 480,0 720,35 C960,70 1200,95 1440,30 L1440,90 L0,90 Z"
          fill="#ffffff"
        />
      </svg>
    </Banner>
  )
}
