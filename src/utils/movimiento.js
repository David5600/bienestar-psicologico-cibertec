/* Respeta la preferencia del sistema "reducir movimiento" (se lee una vez al cargar). */
export const REDUCIR_MOVIMIENTO =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
