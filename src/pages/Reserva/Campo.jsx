/* Campo del formulario con su mensaje de error. */
export default function Campo({
  como: Etiqueta = "div",
  id,
  etiqueta,
  error,
  className = "campo",
  children,
}) {
  return (
    <>
      <Etiqueta className={`${className}${error ? " invalido" : ""}`}>
        {etiqueta && <label htmlFor={id}>{etiqueta}</label>}
        {children}
      </Etiqueta>
      {error && (
        <small className="error" role="alert">
          {error}
        </small>
      )}
    </>
  );
}
