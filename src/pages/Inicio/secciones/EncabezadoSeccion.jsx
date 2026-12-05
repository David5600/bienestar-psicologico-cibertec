import Revelar from '../../../components/ui/Revelar'

/* Título y subtítulo que encabezan cada sección de Inicio. */
export default function EncabezadoSeccion({ titulo, subtitulo }) {
  return (
    <>
      <Revelar como="h2" className="titulo-seccion">
        {titulo}
      </Revelar>
      {subtitulo && (
        <Revelar como="p" className="subtitulo-seccion">
          {subtitulo}
        </Revelar>
      )}
    </>
  )
}
