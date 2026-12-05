import { useEffect, useRef, useState } from "react";

const SCROLL_PARA_MOSTRAR_BOTON = 700;

/* Barra superior de progreso de lectura y botón para volver arriba. */
export default function ProgresoLectura() {
  const barra = useRef(null);
  const [botonVisible, setBotonVisible] = useState(false);

  useEffect(() => {
    const alHacerScroll = () => {
      const alto = document.documentElement.scrollHeight - window.innerHeight;
      if (barra.current) {
        barra.current.style.transform = `scaleX(${alto > 0 ? window.scrollY / alto : 0})`;
      }
      setBotonVisible(window.scrollY > SCROLL_PARA_MOSTRAR_BOTON);
    };

    window.addEventListener("scroll", alHacerScroll, { passive: true });
    return () => window.removeEventListener("scroll", alHacerScroll);
  }, []);

  return (
    <>
      <div className="progreso-lectura" ref={barra} aria-hidden="true" />
      <button
        type="button"
        className={`subir${botonVisible ? " visible" : ""}`}
        aria-label="Volver arriba"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>
    </>
  );
}
