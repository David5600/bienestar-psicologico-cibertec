/* Equipo de psicólogos. Única fuente de datos para Inicio, Psicólogos y Reserva. */

export const AREAS = [
  "Orientación psicológica",
  "Manejo del estrés",
  "Orientación académica",
  "Relaciones interpersonales",
  "Escucha y acompañamiento",
  "Desarrollo personal",
];

export const PSICOLOGOS = [
  {
    id: "panchito",
    nombre: "Panchito Alex Sánchez Torres",
    rol: "Psicología clínica y orientación estudiantil",
    rolEnReserva: "Orientación psicológica y desarrollo personal",
    resumen:
      "Acompañamiento a estudiantes en situaciones personales y emocionales.",
    foto: "/imagenes/psicologo-1.png",
    descripcion:
      "Profesional orientado al acompañamiento de estudiantes en situaciones personales y emocionales durante su etapa académica.",
    areas: [
      "Orientación psicológica",
      "Manejo del estrés",
      "Desarrollo personal",
    ],
    estudios:
      "Licenciatura en Psicología. Diplomado en Intervención en Crisis y Orientación Psicológica.",
    universidad: "Universidad Nacional Mayor de San Marcos",
    experiencia:
      "Más de 8 años acompañando a estudiantes de institutos y universidades en situaciones personales y emocionales durante su etapa académica.",
    especialidades:
      "Orientación psicológica, manejo del estrés, desarrollo personal y acompañamiento emocional.",
    modalidad: "Presencial y virtual",
  },
  {
    id: "luciana",
    nombre: "Luciana Miranda Valdez Ugarte",
    rol: "Orientación académica y manejo del estrés",
    resumen: "Herramientas para afrontar el estrés y la vida académica.",
    foto: "/imagenes/psicologo-2.png",
    descripcion:
      "Profesional enfocada en brindar orientación y herramientas para afrontar situaciones relacionadas con el estrés y la vida académica.",
    areas: [
      "Orientación académica",
      "Manejo del estrés",
      "Escucha y acompañamiento",
    ],
    estudios:
      "Licenciatura en Psicología con especialización en Psicología Educativa.",
    universidad: "Pontificia Universidad Católica del Perú",
    experiencia:
      "6 años orientando a estudiantes en su adaptación académica, el manejo de la ansiedad ante evaluaciones y la organización del tiempo.",
    especialidades:
      "Orientación académica, manejo del estrés, técnicas de relajación y escucha activa.",
    modalidad: "Presencial y virtual",
  },
  {
    id: "pedro",
    nombre: "Pedro Pablo Ugarte Lima",
    rol: "Relaciones interpersonales y bienestar emocional",
    resumen: "Apoyo en relaciones personales y bienestar emocional.",
    foto: "/imagenes/psicologo-3.png",
    descripcion:
      "Profesional dedicado al acompañamiento de estudiantes en temas relacionados con el desarrollo personal, las relaciones y el bienestar emocional.",
    areas: [
      "Orientación psicológica",
      "Relaciones interpersonales",
      "Desarrollo personal",
    ],
    estudios:
      "Licenciatura en Psicología. Formación en terapia cognitivo-conductual y habilidades sociales.",
    universidad: "Universidad de Lima",
    experiencia:
      "7 años trabajando con jóvenes en comunicación, vínculos y resolución de conflictos con compañeros, familia y pareja.",
    especialidades:
      "Relaciones interpersonales, habilidades sociales, comunicación asertiva y desarrollo personal.",
    modalidad: "Presencial y virtual",
  },
  {
    id: "luz",
    nombre: "Luz Clara Hipólito Sánchez",
    rol: "Orientación psicológica y académica",
    resumen:
      "Orientación frente a dificultades personales, académicas y emocionales.",
    foto: "/imagenes/psicologo-4.png",
    descripcion:
      "Profesional enfocada en brindar orientación a estudiantes frente a dificultades personales, académicas y emocionales.",
    areas: [
      "Orientación psicológica",
      "Manejo del estrés",
      "Orientación académica",
    ],
    estudios: "Licenciatura en Psicología y Maestría en Psicología Educativa.",
    universidad: "Universidad Peruana Cayetano Heredia",
    experiencia:
      "9 años en servicios de bienestar estudiantil, atendiendo dificultades personales, académicas y emocionales.",
    especialidades:
      "Orientación psicológica, manejo del estrés, orientación académica y hábitos de estudio.",
    modalidad: "Presencial y virtual",
  },
  {
    id: "sebastian",
    nombre: "Sebastián Ludwin De La Torre",
    rol: "Escucha activa y desarrollo personal",
    resumen: "Acompañamiento en relaciones, emociones y desarrollo personal.",
    foto: "/imagenes/psicologo-5.png",
    descripcion:
      "Profesional dedicado al acompañamiento de estudiantes en temas relacionados con sus relaciones, emociones y desarrollo personal.",
    areas: [
      "Relaciones interpersonales",
      "Escucha y acompañamiento",
      "Desarrollo personal",
    ],
    estudios:
      "Licenciatura en Psicología. Diplomado en Acompañamiento Emocional y Psicología Positiva.",
    universidad: "Universidad Nacional Federico Villarreal",
    experiencia:
      "5 años acompañando a jóvenes en temas de relaciones, emociones y proyecto de vida.",
    especialidades:
      "Escucha y acompañamiento, relaciones interpersonales, desarrollo personal y autoestima.",
    modalidad: "Presencial y virtual",
  },
  {
    id: "daniela",
    nombre: "Daniela Alejandra Rojas Paredes",
    rol: "Adaptación universitaria y orientación académica",
    resumen:
      "Apoyo en la adaptación a la vida universitaria y la organización de tus estudios.",
    foto: "/imagenes/psicologo-6.png",
    descripcion:
      "Profesional comprometida con el acompañamiento de estudiantes en su adaptación a la vida universitaria, la organización de sus estudios y su crecimiento personal.",
    areas: [
      "Orientación académica",
      "Escucha y acompañamiento",
      "Desarrollo personal",
    ],
    estudios:
      "Licenciatura en Psicología con formación en orientación vocacional y educativa.",
    universidad: "Universidad San Ignacio de Loyola",
    experiencia:
      "4 años apoyando a estudiantes de los primeros ciclos en su adaptación, la organización de sus estudios y su motivación.",
    especialidades:
      "Orientación académica, adaptación universitaria, escucha y acompañamiento y desarrollo personal.",
    modalidad: "Presencial y virtual",
  },
];

export function psicologoPorId(id) {
  return PSICOLOGOS.find((p) => p.id === id);
}

/* Nombre de pila (para textos cortos como "Atienden: Luciana, Luz"). */
export function nombreCorto(psicologo) {
  return psicologo.nombre.split(" ")[0];
}

/* Psicólogos que atienden un servicio, en el orden del equipo. */
export function psicologosDeServicio(nombreServicio) {
  return PSICOLOGOS.filter((p) => p.areas.includes(nombreServicio));
}

/* Primer servicio (en orden de AREAS) que atiende un psicólogo. */
export function primerServicioDe(idPsicologo) {
  const psicologo = psicologoPorId(idPsicologo);
  return psicologo
    ? AREAS.find((area) => psicologo.areas.includes(area))
    : undefined;
}
