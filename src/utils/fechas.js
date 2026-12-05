/* Utilidades de fechas para la reserva de citas. */

const dosDigitos = (numero) => String(numero).padStart(2, "0");

/* Fecha de hoy en formato AAAA-MM-DD (el que usa <input type="date">). */
export function hoyISO() {
  const hoy = new Date();
  return `${hoy.getFullYear()}-${dosDigitos(hoy.getMonth() + 1)}-${dosDigitos(hoy.getDate())}`;
}

export function esDomingo(fechaISO) {
  return new Date(`${fechaISO}T00:00:00`).getDay() === 0;
}

/* "03:00 p. m." -> minutos desde las 00:00. */
export function aMinutos(texto) {
  const partes = texto.match(/(\d+):(\d+)\s*([ap])/i);
  const pm = partes[3].toLowerCase() === "p";
  return ((Number(partes[1]) % 12) + (pm ? 12 : 0)) * 60 + Number(partes[2]);
}

export function minutosActuales() {
  const ahora = new Date();
  return ahora.getHours() * 60 + ahora.getMinutes();
}

/* AAAA-MM-DD -> DD/MM/AAAA */
export function fechaCorta(fechaISO) {
  return fechaISO.split("-").reverse().join("/");
}

/* AAAA-MM-DD -> "viernes, 27 de noviembre de 2026" */
export function fechaLarga(fechaISO) {
  const [anio, mes, dia] = fechaISO.split("-").map(Number);
  return new Date(anio, mes - 1, dia).toLocaleDateString("es-PE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
