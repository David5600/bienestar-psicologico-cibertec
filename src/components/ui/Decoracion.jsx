/* Piezas decorativas de las ilustraciones de los banners. */

export function Ondas({ cantidad = 3 }) {
  return Array.from({ length: cantidad }, (_, i) => (
    <div key={i} className={`onda onda${i + 1}`} aria-hidden="true" />
  ));
}

/* Órbita con tres satélites (Psicólogos y Reserva). */
export function Orbita() {
  return (
    <div className="orbita">
      <span className="satelite satelite1">
        <i>♡</i>
      </span>
      <span className="satelite satelite2">
        <i>✦</i>
      </span>
      <span className="satelite satelite3">
        <i>☺</i>
      </span>
    </div>
  );
}

export function Burbujas({ textos }) {
  return textos.map((texto, i) => (
    <div key={texto} className={`burbuja burbuja${i + 1}`}>
      {texto}
    </div>
  ));
}
