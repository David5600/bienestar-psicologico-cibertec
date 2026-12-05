import { useEffect, useRef, useState } from "react";

/* Detecta cuando el elemento entra en pantalla. */
export function useVisible(umbral = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const elemento = ref.current;
    if (!elemento) return undefined;

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisible(true);
          observador.disconnect();
        }
      },
      { threshold: umbral },
    );

    observador.observe(elemento);
    return () => observador.disconnect();
  }, [umbral]);

  return [ref, visible];
}
