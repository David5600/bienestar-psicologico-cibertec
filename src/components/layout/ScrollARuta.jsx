import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

/* Ajusta el scroll al cambiar de ruta o abrir un ancla. */
export default function ScrollARuta() {
  const { pathname, hash } = useLocation();
  const anterior = useRef(null);

  useEffect(() => {
    const clave = pathname + hash;
    const esPrimeraCarga = anterior.current === null;
    if (anterior.current === clave) return;
    anterior.current = clave;

    if (hash) {
      const seccion = document.getElementById(
        decodeURIComponent(hash.slice(1)),
      );
      if (seccion) {
        seccion.scrollIntoView();
        return;
      }
    }

    // Respeta la posición restaurada por el navegador.
    if (!esPrimeraCarga) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  return null;
}
