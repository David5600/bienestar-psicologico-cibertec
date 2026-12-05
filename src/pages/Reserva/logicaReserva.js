/* Lógica pura de la reserva: valores iniciales, horarios, validación y resumen. */

import { AREAS, primerServicioDe, psicologoPorId } from "../../data/psicologos";
import {
  aMinutos,
  esDomingo,
  fechaLarga,
  hoyISO,
  minutosActuales,
} from "../../utils/fechas";

export const HORARIOS = [
  "09:00 a. m.",
  "10:30 a. m.",
  "12:00 p. m.",
  "03:00 p. m.",
  "04:30 p. m.",
  "06:00 p. m.",
];

export const LIMITE_INFORMACION = 300;

export const ESTADO_INICIAL = {
  nombre: "",
  apellido: "",
  correo: "",
  telefono: "",
  servicio: "",
  psicologo: "", // id del psicólogo
  modalidad: "",
  fecha: "",
  hora: "",
  informacion: "",
  acepto: false,
};

/* Mismo criterio que <input type="email"> del navegador. */
const CORREO_VALIDO =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

/* Preselecciona servicio y/o psicólogo según ?servicio=...&psicologo=... */
export function estadoDesdeEnlace(parametros) {
  const servicioPedido = parametros.get("servicio");
  const psicologo = psicologoPorId(parametros.get("psicologo"));

  let servicio = AREAS.includes(servicioPedido) ? servicioPedido : null;

  if (psicologo && !(servicio && psicologo.areas.includes(servicio))) {
    servicio = primerServicioDe(psicologo.id) ?? null;
  }

  if (!servicio) return ESTADO_INICIAL;
  return {
    ...ESTADO_INICIAL,
    servicio,
    psicologo: psicologo ? psicologo.id : "",
  };
}

/* Horas disponibles para una fecha (hoy solo muestra las que aún no pasaron). */
export function horasPara(fecha) {
  if (!fecha || esDomingo(fecha)) {
    return { opciones: [], mensaje: "Primero selecciona una fecha" };
  }

  const esHoy = fecha === hoyISO();
  const ahora = minutosActuales();
  const opciones = HORARIOS.filter((hora) => !esHoy || aMinutos(hora) > ahora);

  if (!opciones.length)
    return { opciones, mensaje: "Se acabaron los horarios" };
  return { opciones, mensaje: "Selecciona una hora" };
}

/* Copia del objeto sin la propiedad indicada. */
export function sinCampo(objeto, campo) {
  const copia = { ...objeto };
  delete copia[campo];
  return copia;
}

/* Orden en que se revisan (y se enfocan) los campos con error. */
export const ORDEN_CAMPOS = [
  "nombre",
  "apellido",
  "correo",
  "telefono",
  "servicio",
  "psicologo",
  "modalidad",
  "fecha",
  "hora",
  "acepto",
];

/* Devuelve { campo: mensaje } solo con los campos inválidos. */
export function validar(form) {
  const hoy = hoyISO();
  const reglas = {
    nombre: [form.nombre.trim().length >= 2, "Ingresa un nombre válido."],
    apellido: [form.apellido.trim().length >= 2, "Ingresa un apellido válido."],
    correo: [
      CORREO_VALIDO.test(form.correo.trim()),
      "Ingresa un correo electrónico válido.",
    ],
    telefono: [
      /^\d{9}$/.test(form.telefono),
      "Ingresa un teléfono de 9 dígitos.",
    ],
    servicio: [!!form.servicio, "Selecciona un servicio psicológico."],
    psicologo: [!!form.psicologo, "Selecciona un profesional."],
    modalidad: [!!form.modalidad, "Selecciona la modalidad de la cita."],
    fecha: [
      !!form.fecha && form.fecha >= hoy && !esDomingo(form.fecha),
      "Selecciona una fecha válida (lunes a sábado).",
    ],
    hora: [!!form.hora, "Selecciona un horario."],
    acepto: [
      form.acepto,
      "Debes aceptar el uso de tus datos para gestionar la cita.",
    ],
  };

  return Object.fromEntries(
    ORDEN_CAMPOS.filter((campo) => !reglas[campo][0]).map((campo) => [
      campo,
      reglas[campo][1],
    ]),
  );
}

/* "999123456" -> "999 123 456" (se va formando mientras se escribe). */
function telefonoConEspacios(telefono) {
  return telefono.replace(/(\d{1,3})(\d{1,3})?(\d{1,3})?/, (_, a, b, c) =>
    [a, b, c].filter(Boolean).join(" "),
  );
}

export const TOTAL_PASOS = 9;

/* Datos que aparecen en el resumen de la reserva. */
export function resumir(form) {
  const nombre = form.nombre.trim();
  const apellido = form.apellido.trim();
  const correo = form.correo.trim();
  const psicologo = psicologoPorId(form.psicologo);

  return [
    {
      clave: "nombre",
      texto: `${nombre} ${apellido}`.trim(),
      completo: nombre.length >= 2 && apellido.length >= 2,
    },
    { clave: "correo", texto: correo, completo: CORREO_VALIDO.test(correo) },
    {
      clave: "telefono",
      texto: telefonoConEspacios(form.telefono),
      completo: /^\d{9}$/.test(form.telefono),
    },
    { clave: "servicio", texto: form.servicio, completo: !!form.servicio },
    {
      clave: "psicologo",
      texto: psicologo ? `Lic. ${psicologo.nombre}` : "",
      completo: !!psicologo,
    },
    { clave: "modalidad", texto: form.modalidad, completo: !!form.modalidad },
    {
      clave: "fecha",
      texto: form.fecha ? fechaLarga(form.fecha) : "",
      completo: !!form.fecha,
    },
    { clave: "hora", texto: form.hora, completo: !!form.hora },
    {
      clave: "acepto",
      texto: form.acepto ? "Aceptado" : "",
      completo: form.acepto,
    },
  ];
}
