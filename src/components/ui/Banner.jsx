/* Banner reutilizable para las páginas. */
export default function Banner({
  titulo,
  texto,
  acciones,
  extra,
  children,
  ...resto
}) {
  return (
    <section className="banner" id="banner" {...resto}>
      <div className="banner-texto">
        <span className="etiqueta">BIENESTAR PSICOLÓGICO CIBERTEC</span>
        <h1>{titulo}</h1>
        <p>{texto}</p>
        {acciones && <div className="banner-botones">{acciones}</div>}
        {extra}
      </div>
      {children}
    </section>
  );
}
