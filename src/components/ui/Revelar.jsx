import { useVisible } from "../../hooks/useVisible";

/* Muestra el contenido al entrar en pantalla. */
export default function Revelar({
  como: Etiqueta = "div",
  direccion = "abajo",
  retraso,
  umbral = 0.15,
  className = "",
  style,
  children,
  ...resto
}) {
  const [ref, visible] = useVisible(umbral);

  const clases = [
    "revelar",
    `desde-${direccion}`,
    visible && "visible",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const estilo =
    retraso == null ? style : { ...style, "--retraso": `${retraso}s` };

  return (
    <Etiqueta ref={ref} className={clases} style={estilo} {...resto}>
      {children}
    </Etiqueta>
  );
}
