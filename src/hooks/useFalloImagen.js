import { useState } from "react";

/* Indica si una imagen no pudo cargarse, para mostrar un respaldo visual. */
export function useFalloImagen() {
  const [fallo, setFallo] = useState(false);
  return [fallo, () => setFallo(true)];
}
