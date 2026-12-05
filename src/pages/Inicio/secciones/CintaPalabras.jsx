import { PALABRAS_CINTA } from '../../../data/inicio'

const REPETICIONES = 4

/* Cinta decorativa de palabras que se desplaza sin fin. */
export default function CintaPalabras() {
  return (
    <div className="cinta" aria-hidden="true">
      <div className="cinta-pista">
        {Array.from({ length: REPETICIONES }, (_, vuelta) =>
          PALABRAS_CINTA.map((palabra) => <span key={`${vuelta}-${palabra}`}>{palabra}</span>),
        )}
      </div>
    </div>
  )
}
