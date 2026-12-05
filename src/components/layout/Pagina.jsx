import { useEffect } from "react";
import Cabecera from "./Cabecera";
import Pie from "./Pie";

/* Estructura base de cada página y sus metadatos. */
export default function Pagina({ nombre, titulo, descripcion, children }) {
  useEffect(() => {
    document.title = `${titulo} | Bienestar Psicológico Cibertec`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", descripcion);
  }, [titulo, descripcion]);

  return (
    <div className={`pagina-${nombre}`}>
      <Cabecera />
      {children}
      <Pie />
    </div>
  );
}
