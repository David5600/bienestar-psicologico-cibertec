import { Link, NavLink } from "react-router";
import { MENU, RUTAS } from "../../data/contacto";

export default function Cabecera() {
  return (
    <header className="barra">
      <div className="marca">
        <Link
          className="logotipo"
          to={RUTAS.inicio}
          aria-label="Cibertec Lima Centro - Bienestar Psicológico"
        >
          <img
            className="logotipo-imagen"
            src="/imagenes/logo-principal.png"
            alt="Logo de Cibertec Lima Centro"
            width="42"
            height="42"
          />
          <span>
            <strong>CIBERTEC</strong>
            <small>LIMA CENTRO</small>
          </span>
        </Link>
        <span className="nombre-servicio">
          Bienestar
          <br />
          Psicológico
        </span>
      </div>

      <nav className="menu" aria-label="Navegación principal">
        {MENU.map((enlace) => (
          <NavLink
            key={enlace.clave}
            to={enlace.ruta}
            end={enlace.ruta === RUTAS.inicio}
            className={({ isActive }) => (isActive ? "activo" : undefined)}
          >
            {enlace.texto}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
