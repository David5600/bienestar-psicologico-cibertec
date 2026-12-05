import { useRef, useState } from "react";

/* Carrusel con controles, teclado y gestos táctiles. */
export default function Carrusel({ titulo, imagenes }) {
  const [actual, setActual] = useState(0);
  const [ronda, setRonda] = useState(0); // reinicia la barra de progreso
  const inicioX = useRef(null);
  const total = imagenes.length;

  const irA = (numero) => {
    setActual((numero + total) % total);
    setRonda((r) => r + 1);
  };

  const alTerminarToque = (evento) => {
    if (inicioX.current === null) return;
    const diferencia = evento.changedTouches[0].clientX - inicioX.current;
    if (Math.abs(diferencia) > 40) irA(actual + (diferencia < 0 ? 1 : -1));
    inicioX.current = null;
  };

  return (
    <div
      className="carrusel"
      role="region"
      aria-roledescription="carrusel"
      aria-label={`Imágenes de ${titulo}`}
      onKeyDown={(evento) => {
        if (evento.key === "ArrowLeft") irA(actual - 1);
        if (evento.key === "ArrowRight") irA(actual + 1);
      }}
      onTouchStart={(evento) => {
        inicioX.current = evento.touches[0].clientX;
      }}
      onTouchEnd={alTerminarToque}
    >
      <div
        className="carrusel-pista"
        style={{ transform: `translateX(-${actual * 100}%)` }}
      >
        {imagenes.map((ruta, i) => (
          <div
            key={ruta}
            className="carrusel-diapositiva"
            role="group"
            aria-label={`Imagen ${i + 1} de ${total}`}
          >
            <div
              className="carrusel-fondo"
              style={{ backgroundImage: `url('${ruta}')` }}
            />
            <img src={ruta} alt={`${titulo}: imagen ${i + 1}`} loading="lazy" />
          </div>
        ))}
      </div>

      <button
        type="button"
        className="carrusel-anterior"
        aria-label="Imagen anterior"
        onClick={() => irA(actual - 1)}
      >
        ‹
      </button>
      <button
        type="button"
        className="carrusel-siguiente"
        aria-label="Imagen siguiente"
        onClick={() => irA(actual + 1)}
      >
        ›
      </button>

      <div className="carrusel-puntos">
        {imagenes.map((ruta, i) => (
          <button
            key={ruta}
            type="button"
            className="carrusel-punto"
            aria-label={`Ir a la imagen ${i + 1}`}
            aria-current={i === actual}
            onClick={() => irA(i)}
          />
        ))}
      </div>

      <div className="carrusel-progreso">
        <i key={ronda} onAnimationEnd={() => irA(actual + 1)} />
      </div>
    </div>
  );
}
