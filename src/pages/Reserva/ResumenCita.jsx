import { ICONO_CALENDARIO, ICONO_PERSONA } from "../../utils/iconos";
import { TOTAL_PASOS, resumir } from "./logicaReserva";

const FILAS = {
  nombre: { icono: ICONO_PERSONA, etiqueta: "Estudiante" },
  correo: { icono: "✉", etiqueta: "Correo" },
  telefono: { icono: "☎", etiqueta: "Teléfono" },
  servicio: { icono: "♡", etiqueta: "Servicio" },
  psicologo: { icono: ICONO_PERSONA, etiqueta: "Psicólogo(a)" },
  modalidad: { icono: "●", etiqueta: "Modalidad" },
  fecha: { icono: ICONO_CALENDARIO, etiqueta: "Fecha" },
  hora: { icono: "◷", etiqueta: "Hora" },
  acepto: { icono: "☑", etiqueta: "Consentimiento" },
};

/* Resumen en vivo: se completa a medida que se llena el formulario. */
export default function ResumenCita({ form }) {
  const filas = resumir(form);
  const completos = filas.filter((fila) => fila.completo).length;
  const porcentaje = Math.round((completos / TOTAL_PASOS) * 100);
  const faltan = TOTAL_PASOS - completos;
  const listo = faltan === 0;

  return (
    <div className="lateral">
      <section className="tarjeta resumen" aria-labelledby="titulo-resumen">
        <div className="encabezado">
          <div className="icono">✎</div>
          <div>
            <h2 id="titulo-resumen">Resumen de tu cita</h2>
            <p>Se va completando mientras llenas el formulario.</p>
          </div>
        </div>

        <div className="progreso">
          <div className="progreso-superior">
            <span>{`${completos} de ${TOTAL_PASOS} pasos completados`}</span>
            <b>{porcentaje}%</b>
          </div>
          <div className="barra-progreso">
            <i style={{ width: `${porcentaje}%` }} />
          </div>
        </div>

        <ul className="lista-resumen" aria-live="polite">
          {filas.map(({ clave, texto, completo }) => {
            const { icono, etiqueta } = FILAS[clave];
            const clases = [
              completo && "listo",
              texto && !completo && "parcial",
              texto && "aparece",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              // Cambia la clave para repetir la animación.
              <li key={`${clave}-${texto}`} className={clases || undefined}>
                <i>{icono}</i>
                <div>
                  <small>{etiqueta}</small>
                  <strong>{texto || "Pendiente"}</strong>
                </div>
                <em>✓</em>
              </li>
            );
          })}
        </ul>

        <p className={`resumen-final${listo ? " completo" : ""}`}>
          {listo
            ? "✓ ¡Todo listo! Ya puedes agendar tu cita."
            : `Te faltan ${faltan} paso${faltan === 1 ? "" : "s"} para agendar.`}
        </p>
      </section>
    </div>
  );
}
