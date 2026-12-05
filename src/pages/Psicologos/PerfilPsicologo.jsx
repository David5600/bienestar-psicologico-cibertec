import { Link } from "react-router";
import FotoPersona from "../../components/ui/FotoPersona";
import { RUTAS } from "../../data/contacto";

/* Contenido de la ventana con el perfil completo de un psicólogo. */
export default function PerfilPsicologo({ psicologo }) {
  return (
    <div className="perfil">
      <div className="perfil-foto">
        <FotoPersona psicologo={psicologo} />
      </div>

      <div className="perfil-info">
        <h2 id="perfil-nombre">Lic. {psicologo.nombre}</h2>
        <p className="especialidad">{psicologo.rol}</p>

        <div className="perfil-areas">
          {psicologo.areas.map((area) => (
            <span key={area}>{area}</span>
          ))}
        </div>

        <h3>🎓 Estudios</h3>
        <p>{psicologo.estudios}</p>

        <h3>🏫 Universidad</h3>
        <p>{psicologo.universidad}</p>

        <h3>💼 Experiencia</h3>
        <p>{psicologo.experiencia}</p>

        <h3>🧠 Especialidades</h3>
        <p>{psicologo.especialidades}</p>

        <h3>📍 Modalidad de atención</h3>
        <p>{psicologo.modalidad} · Sede Cibertec Lima Centro</p>

        <Link
          className="boton-principal"
          to={`${RUTAS.reserva}?psicologo=${psicologo.id}`}
        >
          Agendar cita con este profesional
        </Link>
      </div>
    </div>
  );
}
