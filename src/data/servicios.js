/* Servicios de bienestar. Única fuente de datos para Inicio, Servicios y Reserva. */

const imagenes = (carpeta, archivos) =>
  archivos.map((archivo) => `/imagenes/servicios/${carpeta}/${archivo}`);

/*
  nombre: se usa en títulos, filtros y reservas.
  inicio: texto breve para la página principal.
*/
export const SERVICIOS = [
  {
    id: "orientacion-psicologica",
    nombre: "Orientación psicológica",
    inicio: {
      titulo: "Orientación personal",
      texto:
        "Orientación profesional para comprender tu situación y encontrar estrategias.",
    },
    descripcion:
      "Espacio de orientación profesional dirigido a estudiantes que atraviesan situaciones personales, emocionales o académicas que pueden estar afectando su bienestar. El servicio busca ayudar al estudiante a comprender su situación y desarrollar estrategias adecuadas para afrontarla.",
    beneficios: [
      "Identificar situaciones que afectan el bienestar emocional.",
      "Recibir orientación profesional frente a dificultades.",
      "Desarrollar estrategias para afrontar diferentes situaciones.",
      "Favorecer el bienestar y equilibrio emocional.",
    ],
    imagenes: imagenes("orientacion-psicologica", ["1.jpg", "2.jpg", "3.jpg"]),
  },
  {
    id: "orientacion-academica",
    nombre: "Orientación académica",
    inicio: {
      titulo: "Orientación académica",
      texto:
        "Estrategias para organizarte, adaptarte y cumplir tus objetivos educativos.",
    },
    descripcion:
      "Servicio dirigido a estudiantes que presentan dificultades relacionadas con sus estudios, organización, adaptación a la vida académica o cumplimiento de sus objetivos educativos.",
    beneficios: [
      "Identificar dificultades que afectan el rendimiento académico.",
      "Desarrollar estrategias para afrontar las exigencias de los estudios.",
      "Favorecer una mejor adaptación a la vida académica.",
    ],
    imagenes: imagenes("orientacion-academica", [
      "1.jpg",
      "2.jpg",
      "3.jpg",
      "4.jpg",
    ]),
  },
  {
    id: "manejo-del-estres",
    nombre: "Manejo del estrés",
    inicio: {
      titulo: "Manejo del estrés",
      texto:
        "Aprende a reconocer lo que te genera estrés y a afrontarlo de forma saludable.",
    },
    descripcion:
      "Espacio de orientación para estudiantes que experimentan estrés debido a las exigencias académicas, situaciones personales u otras circunstancias. Se brindan herramientas para reconocer los factores que generan estrés y afrontarlos de manera saludable.",
    beneficios: [
      "Identificar situaciones que generan estrés.",
      "Aprender estrategias para manejar el estrés.",
      "Mejorar la organización frente a las responsabilidades.",
      "Favorecer el bienestar emocional durante la etapa académica.",
    ],
    imagenes: imagenes("manejo-del-estres", [
      "1.jpg",
      "2.png",
      "3.jpg",
      "4.png",
    ]),
  },
  {
    id: "relaciones-interpersonales",
    nombre: "Relaciones interpersonales",
    inicio: {
      titulo: "Relaciones interpersonales",
      texto:
        "Herramientas para mejorar la comunicación y manejar los conflictos.",
    },
    descripcion:
      "Servicio orientado a brindar herramientas para mejorar la comunicación y manejar situaciones que surgen en las relaciones familiares, de amistad, de pareja y sociales.",
    beneficios: [
      "Mejorar las habilidades de comunicación.",
      "Aprender a manejar conflictos interpersonales.",
      "Fortalecer las relaciones con otras personas.",
      "Desarrollar formas adecuadas de expresar emociones y opiniones.",
    ],
    imagenes: imagenes("relaciones-interpersonales", [
      "1.jpg",
      "2.jpg",
      "3.jpg",
      "4.jpg",
    ]),
  },
  {
    id: "desarrollo-personal",
    nombre: "Desarrollo personal",
    inicio: {
      titulo: "Motivación y metas",
      texto:
        "Fortalece tu confianza, tu motivación y tus habilidades personales.",
    },
    descripcion:
      "Espacio de acompañamiento orientado a fortalecer el autoconocimiento, la confianza, la motivación y las habilidades personales de los estudiantes, contribuyendo a su crecimiento integral.",
    beneficios: [
      "Fortalecer el autoconocimiento.",
      "Reconocer fortalezas y aspectos por mejorar.",
      "Incrementar la confianza en las propias capacidades.",
      "Favorecer la motivación y el crecimiento personal.",
    ],
    imagenes: imagenes("desarrollo-personal", ["1.jpg", "2.jpg", "3.jpg"]),
  },
  {
    id: "escucha-y-acompanamiento",
    nombre: "Escucha y acompañamiento",
    inicio: {
      titulo: "Bienestar emocional",
      texto:
        "Un espacio seguro para expresar lo que sientes y recibir acompañamiento.",
    },
    descripcion:
      "Espacio de atención donde el estudiante puede expresar sus preocupaciones, emociones e inquietudes en un ambiente de respeto y confianza. Su finalidad es brindar un espacio de escucha y acompañamiento durante diferentes situaciones de la vida estudiantil.",
    beneficios: [
      "Contar con un espacio seguro para expresar preocupaciones.",
      "Sentirse escuchado y acompañado.",
      "Expresar emociones e inquietudes con mayor libertad.",
      "Recibir orientación inicial frente a situaciones que generan preocupación.",
    ],
    imagenes: imagenes("escucha-y-acompanamiento", [
      "1.jpg",
      "2.jpg",
      "3.jpg",
      "4.png",
    ]),
  },
];

/* Orden en que Inicio presenta las tarjetas de servicios. */
const ORDEN_INICIO = [
  "escucha-y-acompanamiento",
  "orientacion-academica",
  "relaciones-interpersonales",
  "manejo-del-estres",
  "desarrollo-personal",
  "orientacion-psicologica",
];

export const SERVICIOS_INICIO = ORDEN_INICIO.map((id) =>
  SERVICIOS.find((servicio) => servicio.id === id),
);

export function servicioPorNombre(nombre) {
  return SERVICIOS.find((servicio) => servicio.nombre === nombre);
}
