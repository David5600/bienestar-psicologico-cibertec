import { useContador } from "../../hooks/useContador";

/* Número que cuenta de 0 a `meta` cuando `activo` es verdadero. */
export default function Contador({ meta, activo }) {
  const valor = useContador(meta, activo);
  return <strong>{valor}</strong>;
}
