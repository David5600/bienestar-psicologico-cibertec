import { useFalloImagen } from "../../hooks/useFalloImagen";

function iniciales(nombre) {
  return nombre
    .split(" ")
    .slice(0, 2)
    .map((palabra) => palabra[0])
    .join("");
}

/* Foto de un profesional. Si no carga, muestra sus iniciales. */
export default function FotoPersona({ psicologo, loading }) {
  const [fallo, alFallar] = useFalloImagen();

  if (fallo)
    return <span className="foto-inicial">{iniciales(psicologo.nombre)}</span>;

  return (
    <img
      src={psicologo.foto}
      alt={`Foto de Lic. ${psicologo.nombre}`}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={alFallar}
    />
  );
}
