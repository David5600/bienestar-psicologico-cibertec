/* Datos de contacto y ubicación de la sede (usados en pie de página, Inicio y Reserva). */

export const CONTACTO = {
  telefono: "999 123 456",
  telefonoHref: "tel:+51987654321",
  correo: "bienestar.psicologico.peru@cibertec.edu.pe",
  correoHref: "mailto:bienestar.psicologico.peru@cibertec.edu.pe",
  whatsapp:
    "https://wa.me/51987654321?text=Hola%20Cibertec%2C%20quiero%20consultar%20por%20una%20cita%20con%20Bienestar%20Psicol%C3%B3gico.",
  horario: "Lun - Sáb: 9:00 a 19:00",
  mapaIncrustado:
    "https://www.google.com/maps?q=Cibertec+Lima+Centro,+Lima,+Peru&output=embed",
  mapaRuta:
    "https://www.google.com/maps/dir/?api=1&destination=Cibertec+Lima+Centro,+Lima,+Peru",
};

export const RUTAS = {
  inicio: "/",
  servicios: "/servicios",
  psicologos: "/psicologos",
  reserva: "/reserva",
};

/* Enlaces de la navegación principal (cabecera y pie de página). */
export const MENU = [
  { clave: "inicio", texto: "Inicio", ruta: RUTAS.inicio },
  { clave: "servicios", texto: "Servicios", ruta: RUTAS.servicios },
  { clave: "psicologos", texto: "Psicólogos", ruta: RUTAS.psicologos },
  { clave: "reserva", texto: "Reserva", ruta: RUTAS.reserva },
];
