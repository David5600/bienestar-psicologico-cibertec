import { useEffect, useState } from "react";
import { REDUCIR_MOVIMIENTO } from "../utils/movimiento";

/* Cuenta de 0 hasta `meta` con una curva suave cuando `activo` pasa a true. */
export function useContador(meta, activo, duracion = 1400) {
  const [valor, setValor] = useState(0);

  useEffect(() => {
    if (!activo) return undefined;

    let cuadro;
    const inicio = performance.now();

    const paso = (ahora) => {
      const avance = REDUCIR_MOVIMIENTO
        ? 1
        : Math.min((ahora - inicio) / duracion, 1);
      setValor(Math.round(meta * (1 - Math.pow(1 - avance, 3))));
      if (avance < 1) cuadro = requestAnimationFrame(paso);
    };

    cuadro = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(cuadro);
  }, [meta, activo, duracion]);

  return valor;
}
