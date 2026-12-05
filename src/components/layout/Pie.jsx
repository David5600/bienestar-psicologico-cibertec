import { Link } from "react-router";
import { CONTACTO, MENU } from "../../data/contacto";

export default function Pie() {
  return (
    <footer className="pie-de-pagina" id="pie">
      <div className="pie-logo">
        <img
          className="pie-logo-imagen"
          src="/imagenes/logo-principal.png"
          alt=""
          width="34"
          height="34"
        />
        <strong>CIBERTEC</strong>
        <span>Lima Centro · Bienestar Psicológico</span>
        <small>Tu bienestar es importante</small>
      </div>

      <div>
        <h3>Enlaces rápidos</h3>
        {MENU.map((enlace) => (
          <Link key={enlace.clave} to={enlace.ruta}>
            {enlace.texto}
          </Link>
        ))}
      </div>

      <div>
        <h3>Contáctanos</h3>
        <a href={CONTACTO.whatsapp} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
        <a href={CONTACTO.correoHref}>Correo electrónico</a>
        <a href={CONTACTO.telefonoHref}>{CONTACTO.telefono}</a>
      </div>

      <div className="pie-derechos">
        <p>© 2026 Cibertec. Todos los derechos reservados.</p>
        <p>
          <a href="#">Términos y Condiciones</a> |{" "}
          <a href="#">Política de privacidad</a>
        </p>
        <span>Proyecto académico · Datos de demostración</span>
      </div>
    </footer>
  );
}
