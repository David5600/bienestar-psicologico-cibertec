import Contador from '../../../components/ui/Contador'
import { useVisible } from '../../../hooks/useVisible'

const CIFRAS = [
  { meta: 6, texto: 'psicólogos que te acompañan' },
  { meta: 6, texto: 'servicios de orientación' },
  { meta: 6, texto: 'días de atención a la semana' },
  { meta: 10, texto: 'horas de atención al día' },
]

/* Cada cifra aparece y empieza a contar cuando entra en pantalla. */
function Cifra({ meta, texto, retraso }) {
  const [ref, visible] = useVisible()

  return (
    <div
      ref={ref}
      className={`revelar desde-abajo${visible ? ' visible' : ''}`}
      style={retraso ? { '--retraso': `${retraso}s` } : undefined}
    >
      <Contador meta={meta} activo={visible} />
      <span>{texto}</span>
    </div>
  )
}

export default function FranjaCifras() {
  return (
    <section className="franja-cifras">
      <div className="contenedor franja-cifras-lista">
        {CIFRAS.map((cifra, i) => (
          <Cifra key={cifra.texto} {...cifra} retraso={i * 0.1} />
        ))}
      </div>
    </section>
  )
}
