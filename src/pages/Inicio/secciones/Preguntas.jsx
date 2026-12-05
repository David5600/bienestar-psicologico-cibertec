import Desplegables from '../../../components/ui/Desplegables'
import { PREGUNTAS } from '../../../data/inicio'
import EncabezadoSeccion from './EncabezadoSeccion'

export default function Preguntas() {
  return (
    <section className="seccion" id="preguntas">
      <div className="contenedor contenedor-angosto">
        <EncabezadoSeccion
          titulo="Preguntas frecuentes"
          subtitulo="Resolvemos las dudas más comunes antes de tu primera cita."
        />
        <Desplegables items={PREGUNTAS} />
      </div>
    </section>
  )
}
