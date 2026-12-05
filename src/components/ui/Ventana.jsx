import { useEffect, useRef } from "react";

/* Modal con cierre por botón, fondo o Escape. */
export default function Ventana({
  onCerrar,
  idTitulo,
  bloquearScroll = false,
  children,
}) {
  const botonCerrar = useRef(null);
  const alCerrar = useRef(onCerrar);

  useEffect(() => {
    alCerrar.current = onCerrar;
  });

  useEffect(() => {
    const quienAbrio = document.activeElement;
    const raiz = document.documentElement;

    if (bloquearScroll) raiz.classList.add("sin-scroll");
    botonCerrar.current?.focus();

    const alPulsarTecla = (evento) => {
      if (evento.key === "Escape") alCerrar.current();
    };
    document.addEventListener("keydown", alPulsarTecla);

    return () => {
      document.removeEventListener("keydown", alPulsarTecla);
      if (bloquearScroll) raiz.classList.remove("sin-scroll");
      quienAbrio?.focus?.({ preventScroll: true });
    };
  }, [bloquearScroll]);

  return (
    <div
      className="ventana visible"
      role="dialog"
      aria-modal="true"
      aria-labelledby={idTitulo}
      onClick={(evento) => {
        if (evento.target === evento.currentTarget) onCerrar();
      }}
    >
      <div className="ventana-caja">
        <button
          ref={botonCerrar}
          className="cerrar"
          type="button"
          aria-label="Cerrar"
          onClick={onCerrar}
        >
          ×
        </button>
        {children}
      </div>
    </div>
  );
}
