import Desplegables from '../../../components/ui/Desplegables'
import { CONSEJOS } from '../../../data/inicio'
import EncabezadoSeccion from './EncabezadoSeccion'
import Respiracion from './Respiracion'

export default function Pausa() {
  return (
    <section className="seccion" id="pausa">
      <div className="contenedor">
        <EncabezadoSeccion
          titulo="Tómate una pausa"
          subtitulo="Un minuto para ti y algunos consejos para el día a día."
        />

        <div className="pausa-grilla">
          <Respiracion />
          <Desplegables items={CONSEJOS} direccion="derecha" />
        </div>
      </div>
    </section>
  )
}
