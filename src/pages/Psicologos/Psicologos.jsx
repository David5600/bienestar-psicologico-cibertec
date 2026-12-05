import { useState } from "react";
import { Link } from "react-router";
import Pagina from "../../components/layout/Pagina";
import Banner from "../../components/ui/Banner";
import { Burbujas, Ondas, Orbita } from "../../components/ui/Decoracion";
import FotoPersona from "../../components/ui/FotoPersona";
import Revelar from "../../components/ui/Revelar";
import Ventana from "../../components/ui/Ventana";
import { RUTAS } from "../../data/contacto";
import { AREAS, PSICOLOGOS } from "../../data/psicologos";
import PerfilPsicologo from "./PerfilPsicologo";
import "./psicologos.css";

const TODOS = "Todos";
const DIRECCIONES = ["izquierda", "abajo", "derecha"];

export default function Psicologos() {
  const [areaActiva, setAreaActiva] = useState(TODOS);
  const [perfil, setPerfil] = useState(null);

  const visibles = PSICOLOGOS.filter(
    (psicologo) => areaActiva === TODOS || psicologo.areas.includes(areaActiva),
  );

  return (
    <Pagina
      nombre="psicologos"
      titulo="Psicólogos"
      descripcion="Conoce a los psicólogos de Bienestar Psicológico de Cibertec Lima Centro."
    >
      <Banner
        titulo="Nuestros psicólogos"
        texto="Tu bienestar es importante. Conoce a nuestros profesionales y encuentra un espacio de orientación, escucha y acompañamiento durante tu etapa de formación en Cibertec."
        acciones={
          <>
            <Link className="boton-principal" to="#equipo">
              Conocer al equipo
            </Link>
            <Link className="boton-secundario" to={RUTAS.reserva}>
              Agendar una cita
            </Link>
          </>
        }
      >
        <div className="ilustracion" aria-hidden="true">
          <Ondas />
          <Orbita />

          <div className="orbe">
            <span className="orbe-inhala">Inhala</span>
            <span className="orbe-exhala">Exhala</span>
          </div>

          <Burbujas
            textos={["Te escuchamos", "Sin juicios", "Aquí te acompañamos"]}
          />
        </div>
      </Banner>

      <main className="seccion-equipo" id="equipo">
        <h2 className="titulo-equipo">Nuestro equipo de profesionales</h2>
        <p className="subtitulo-equipo">
          Elige un área de atención para ver quién puede acompañarte.
        </p>

        <div
          className="filtros"
          role="group"
          aria-label="Filtrar por área de atención"
        >
          {[TODOS, ...AREAS].map((area) => (
            <button
              key={area}
              type="button"
              className="filtro"
              aria-pressed={area === areaActiva}
              onClick={() => setAreaActiva(area)}
            >
              {area}
            </button>
          ))}
        </div>

        <div className="lista-psicologos" aria-live="polite">
          {visibles.map((psicologo, posicion) => (
            <Revelar
              como="article"
              key={`${areaActiva}-${psicologo.id}`}
              className="psicologo-tarjeta"
              direccion={DIRECCIONES[posicion % 3]}
              retraso={(posicion % 3) * 0.12}
            >
              <div className="foto-marco">
                <FotoPersona psicologo={psicologo} loading="lazy" />
              </div>
              <h3>Lic. {psicologo.nombre}</h3>
              <p className="descripcion">{psicologo.descripcion}</p>
              <p className="areas-titulo">Áreas de atención:</p>
              <ul className="areas">
                {psicologo.areas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
              <button
                type="button"
                className="boton-perfil"
                onClick={() => setPerfil(psicologo)}
              >
                Ver perfil
              </button>
            </Revelar>
          ))}
        </div>
      </main>

      {perfil && (
        <Ventana
          idTitulo="perfil-nombre"
          bloquearScroll
          onCerrar={() => setPerfil(null)}
        >
          <PerfilPsicologo psicologo={perfil} />
        </Ventana>
      )}
    </Pagina>
  );
}
