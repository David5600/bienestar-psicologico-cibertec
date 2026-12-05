import { useId, useState } from "react";
import Revelar from "./Revelar";

/* Lista de acordeones: solo uno permanece abierto a la vez. */
export default function Desplegables({ items, direccion = "abajo" }) {
  const idBase = useId();
  const [abierto, setAbierto] = useState(null);

  return (
    <Revelar className="desplegables" direccion={direccion}>
      {items.map((item, i) => {
        const estaAbierto = abierto === i;
        const idPanel = `${idBase}-${i}`;

        return (
          <div
            key={item.titulo}
            className={`desplegable${estaAbierto ? " abierto" : ""}`}
          >
            <button
              type="button"
              className="desplegable-boton"
              aria-expanded={estaAbierto}
              aria-controls={idPanel}
              onClick={() => setAbierto(estaAbierto ? null : i)}
            >
              <span>{item.titulo}</span>
              <i aria-hidden="true">+</i>
            </button>
            <div className="desplegable-panel" id={idPanel}>
              <div>
                <p>{item.texto}</p>
              </div>
            </div>
          </div>
        );
      })}
    </Revelar>
  );
}
