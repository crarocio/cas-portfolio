/* ═══════════════════════════════════════════════════════════════════
   ✦  DATOS DE TU PORTFOLIO CAS  ✦
   ───────────────────────────────────────────────────────────────────
   ESTE ES EL ÚNICO ARCHIVO QUE TIENES QUE EDITAR.
   Cambia los textos entre comillas "..." y la web se actualiza sola.

   Reglas rápidas:
   · Cada texto va entre comillas "así". Si dentro necesitas comillas,
     usa las tipográficas “así” o ‘así’.
   · No borres las comas del final de cada línea.
   · Áreas:  "C" = Creatividad · "A" = Actividad · "S" = Servicio
   · Resultados de aprendizaje (ra): números del 1 al 7.
   · Fotos / vídeos / audios: pon la ruta de tu archivo, por ejemplo
     "fotos/ceramica1.jpg" (crea una carpeta "fotos" al lado de index.html)
     o un enlace https://... Si lo dejas vacío "" se ve un hueco bonito.
   · Vídeos de YouTube: pega el enlace normal de YouTube y ya.
   · Fechas en formato "AAAA-MM-DD", por ejemplo "2025-10-03".
   ═══════════════════════════════════════════════════════════════════ */

window.DATOS = {

  /* ───────────── 1. SOBRE MÍ ───────────── */
  perfil: {
    nombre: "Tu Nombre",
    apellido: "Apellido",
    firma: "tu nombre aquí",          // aparece en letra caligráfica
    curso: "IB Diploma · Promoción 2027",
    colegio: "Nombre de tu colegio",
    ciudad: "Tu ciudad",
    foto: "",                          // p. ej. "fotos/yo.jpg"
    saludo: "¡hola!",
    intro: "Soy una persona curiosa a la que le encanta aprender haciendo. Este espacio es mi diario de CAS: aquí guardo lo que creo, lo que me mueve y lo que hago por los demás durante los dos años del Diploma. Spoiler: no todo sale perfecto, y eso también cuenta.",
    // Tus intereses: aparecen como objetos que se pueden arrastrar
    intereses: ["fotografía analógica", "cerámica", "correr al amanecer", "música indie", "cocinar", "voluntariado", "diseño gráfico", "leer en el bus"],
    fortalezas: [
      { titulo: "Creatividad", texto: "Encuentro soluciones poco obvias y disfruto convirtiendo ideas en cosas que se pueden tocar." },
      { titulo: "Empatía", texto: "Escucho de verdad. Se me da bien que la gente se sienta cómoda trabajando conmigo." },
      { titulo: "Constancia", texto: "Cuando algo me importa, vuelvo a ello aunque al principio no salga bien." },
    ],
    mejoras: [
      { titulo: "Planificación", texto: "Tiendo a dejar las cosas para el final. Quiero aprender a organizar mi tiempo por etapas." },
      { titulo: "Hablar en público", texto: "Me pongo nerviosa delante de mucha gente. Quiero ganar seguridad poco a poco." },
      { titulo: "Pedir ayuda", texto: "Intento hacerlo todo sola. Quiero aprender a delegar y a colaborar más." },
    ],
    // Objetivos iniciales para los dos años (se pueden marcar como cumplidos en la web)
    objetivos: [
      "Probar al menos una actividad creativa que nunca haya hecho",
      "Completar una carrera de 10 km",
      "Comprometerme con un voluntariado durante todo un curso",
      "Liderar una parte del Proyecto CAS",
      "Hablar en público al menos una vez",
      "Reflexionar con regularidad (no solo al final)",
    ],
    contacto: { email: "tu.correo@ejemplo.com", instagram: "@tuusuario" },
  },

  /* ───────────── 2. QUÉ ES CAS PARA MÍ ───────────── */
  casParaMi: "Para mí, CAS es la parte del Diploma que no cabe en un examen: es salir del aula, equivocarme, probar cosas nuevas y descubrir quién soy cuando nadie me pone nota. Es aprender a crear, a moverme y a cuidar de los demás.",
  letras: {
    C: "Crear sin miedo a que quede imperfecto. Pensar con las manos.",
    A: "Moverme, cuidar mi cuerpo y mi mente, y superar mis propios límites.",
    S: "Dar mi tiempo a mi comunidad y entender lo que de verdad necesita.",
  },

  /* ───────────── 3. LOS 7 RESULTADOS DE APRENDIZAJE ─────────────
     (Normalmente no hace falta tocarlos.) */
  resultados: [
    { n: 1, corto: "Fortalezas y crecimiento", texto: "Identificar en sí mismo fortalezas propias y desarrollar áreas de crecimiento." },
    { n: 2, corto: "Desafíos y habilidades", texto: "Demostrar que se han afrontado desafíos y que se han desarrollado nuevas habilidades en el proceso." },
    { n: 3, corto: "Iniciativa y planificación", texto: "Demostrar cómo iniciar y planificar una experiencia de CAS." },
    { n: 4, corto: "Compromiso y perseverancia", texto: "Mostrar compromiso y perseverancia en las experiencias de CAS." },
    { n: 5, corto: "Colaboración", texto: "Demostrar las habilidades y reconocer los beneficios de trabajar en colaboración." },
    { n: 6, corto: "Importancia global", texto: "Demostrar compromiso con cuestiones de importancia global." },
    { n: 7, corto: "Ética", texto: "Reconocer y considerar el aspecto ético de las elecciones y acciones." },
  ],

  /* ───────────── 4. EXPERIENCIAS ─────────────
     Copia un bloque { ... }, pégalo debajo y cámbialo para añadir otra.
     · etapas: opcional (sobre todo en experiencias largas). Bórralo si no lo usas.
     · reflexiones: tipo "texto", "audio" o "video".
     · evidencias: tipo "foto", "video", "enlace", "certificado", "cartel", "boceto" o "diario". */
  experiencias: [
    {
      titulo: "Taller de cerámica",
      areas: ["C"],
      inicio: "2025-10-01", fin: "2026-03-15", horas: 30,
      lugar: "Estudio de cerámica del barrio",
      resumen: "Aprender a tornear desde cero y crear una pequeña colección de tazas.",
      descripcion: "Cada martes por la tarde fui a un taller de cerámica. Empecé sin saber centrar el barro y terminé creando una serie de seis tazas esmaltadas que regalé a mi familia. Hubo muchas piezas rotas por el camino.",
      objetivos: ["Aprender las técnicas básicas del torno", "Terminar una colección de al menos 5 piezas", "Aceptar el error como parte del proceso"],
      ra: [1, 2, 4],
      etapas: {
        investigacion: "Busqué talleres cerca de casa, comparé horarios y vi tutoriales para entender qué implicaba el torno.",
        preparacion: "Me apunté al curso trimestral, compré un delantal y un cuaderno para apuntar los esmaltes que probaba.",
        accion: "Asistí 20 sesiones. Las primeras 5 no conseguí ni una pieza entera. A partir de la 8 empezó a salir.",
        reflexion: "Escribí después de cada sesión. Me di cuenta de que mi frustración bajaba cuando me centraba en el proceso y no en el resultado.",
        demostracion: "Expuse las tazas en la feria de CAS del colegio y expliqué el proceso a alumnos de cursos inferiores.",
      },
      reflexiones: [
        { tipo: "texto", fecha: "2025-10-21", titulo: "Día 3: el barro me odia", texto: "Hoy se me ha desmoronado todo otra vez. Me ha dado mucha rabia, pero la profe me ha dicho que todo el mundo pasa por esto. Me cuesta mucho no ser buena en algo a la primera." },
        { tipo: "audio", fecha: "2025-12-02", titulo: "Nota de voz tras la primera taza", src: "", duracion: "1:24" },
        { tipo: "texto", fecha: "2026-03-10", titulo: "Lo que me llevo", texto: "He aprendido que la paciencia se entrena. Y que una taza torcida también sirve para beber café." },
      ],
      evidencias: [
        { tipo: "foto", titulo: "Primera taza (torcida)", src: "" },
        { tipo: "foto", titulo: "Colección terminada", src: "" },
        { tipo: "boceto", titulo: "Diseños de esmalte", src: "" },
        { tipo: "diario", titulo: "Cuaderno de esmaltes", src: "" },
        { tipo: "video", titulo: "Timelapse en el torno", src: "" },
      ],
    },
    {
      titulo: "Preparación de una 10 km",
      areas: ["A"],
      inicio: "2025-09-15", fin: "2026-04-20", horas: 45,
      lugar: "Parque de la ciudad",
      resumen: "Pasar de no poder correr 2 km seguidos a terminar mi primera carrera de 10 km.",
      descripcion: "Seguí un plan de entrenamiento de tres días por semana durante siete meses. Me uní a un grupo de corredores los domingos y terminé la carrera popular de mi ciudad.",
      objetivos: ["Correr 10 km sin parar", "Mantener la constancia aunque llueva", "Aprender a escuchar a mi cuerpo"],
      ra: [2, 4],
      reflexiones: [
        { tipo: "texto", fecha: "2025-11-05", titulo: "Semana 7", texto: "Hoy no quería salir. He salido igual. Los primeros 10 minutos han sido horribles; los últimos, de lo mejor de la semana." },
        { tipo: "video", fecha: "2026-04-20", titulo: "Vídeo-reflexión después de la meta", src: "" },
      ],
      evidencias: [
        { tipo: "foto", titulo: "Cruzando la meta", src: "" },
        { tipo: "certificado", titulo: "Diploma de finisher", src: "" },
        { tipo: "enlace", titulo: "Mi registro de entrenamientos", url: "https://ejemplo.com" },
      ],
    },
    {
      titulo: "Voluntariado en el banco de alimentos",
      areas: ["S"],
      inicio: "2025-11-01", fin: "2026-06-30", horas: 40,
      lugar: "Banco de alimentos local",
      resumen: "Clasificar y repartir alimentos dos sábados al mes.",
      descripcion: "Colaboré en la clasificación de donaciones y en el reparto a familias. Con el tiempo me encargué de organizar a los voluntarios nuevos de mi edad.",
      objetivos: ["Comprometerme durante todo el curso", "Entender cómo funciona la ayuda alimentaria", "Tratar a las personas con dignidad y respeto"],
      ra: [5, 6, 7],
      reflexiones: [
        { tipo: "texto", fecha: "2026-01-18", titulo: "Detrás de cada caja", texto: "Hoy he pensado mucho en lo fácil que es dar por hecho tener la nevera llena. He aprendido a no hacer preguntas incómodas y a sonreír sin lástima." },
      ],
      evidencias: [
        { tipo: "foto", titulo: "Almacén (sin caras, por privacidad)", src: "" },
        { tipo: "cartel", titulo: "Cartel de la recogida escolar", src: "" },
        { tipo: "certificado", titulo: "Certificado de horas", src: "" },
      ],
    },
    {
      titulo: "Mural colaborativo en el barrio",
      areas: ["C", "S"],
      inicio: "2026-02-01", fin: "2026-05-10", horas: 25,
      lugar: "Centro cívico",
      resumen: "Diseñar y pintar un mural con niños y niñas del centro cívico.",
      descripcion: "Junto a dos compañeras propusimos al centro cívico pintar una pared gris. Organizamos talleres de dibujo con los niños y convertimos sus ideas en el diseño final.",
      objetivos: ["Diseñar un mural a partir de las ideas de los niños", "Coordinar a un equipo de voluntarios", "Pedir permisos y materiales por mi cuenta"],
      ra: [3, 5, 6],
      reflexiones: [
        { tipo: "texto", fecha: "2026-03-02", titulo: "Ceder el pincel", texto: "Me costó aceptar que el mural no iba a quedar “como yo lo tenía en la cabeza”. Al final quedó mejor: quedó como el barrio." },
        { tipo: "audio", fecha: "2026-05-10", titulo: "Audio del día de la inauguración", src: "", duracion: "2:10" },
      ],
      evidencias: [
        { tipo: "boceto", titulo: "Boceto inicial", src: "" },
        { tipo: "foto", titulo: "Mural terminado", src: "" },
        { tipo: "cartel", titulo: "Invitación a la inauguración", src: "" },
        { tipo: "enlace", titulo: "Noticia en la web del centro", url: "https://ejemplo.com" },
      ],
    },
    {
      titulo: "Equipo de vóley del colegio",
      areas: ["A"],
      inicio: "2025-09-20", fin: "2026-06-01", horas: 60,
      lugar: "Polideportivo del colegio",
      resumen: "Entrenar dos días por semana y competir en la liga escolar.",
      descripcion: "Me uní al equipo sin experiencia previa. Aprendí a recibir y a comunicarme en pista, y jugamos la liga escolar entera.",
      objetivos: ["Mejorar la recepción", "Ser una compañera en la que se pueda confiar", "No faltar a los entrenamientos"],
      ra: [4, 5],
      reflexiones: [
        { tipo: "texto", fecha: "2026-02-14", titulo: "Perder juntas", texto: "Perdimos 3-0. Lo bonito fue el viaje de vuelta: nadie culpó a nadie." },
      ],
      evidencias: [
        { tipo: "foto", titulo: "Foto de equipo", src: "" },
        { tipo: "video", titulo: "Mejores jugadas", src: "" },
      ],
    },
    {
      titulo: "Clases de apoyo de lectura",
      areas: ["S"],
      inicio: "2026-09-10", fin: "2026-12-15", horas: 20,
      lugar: "Biblioteca municipal",
      resumen: "Acompañar a niños de primaria a descubrir el gusto por leer.",
      descripcion: "Cada jueves leo cuentos con un grupo de cuatro niños. Preparo juegos y pequeñas actividades para que leer no se sienta como deberes.",
      objetivos: ["Adaptar mi forma de explicar a cada niño", "Ser constante cada semana", "Crear materiales propios"],
      ra: [1, 7],
      reflexiones: [
        { tipo: "texto", fecha: "2026-10-30", titulo: "La pregunta de Leo", texto: "Me preguntó por qué los libros no tienen dibujos cuando eres mayor. No supe qué contestar. Me lo sigo preguntando." },
      ],
      evidencias: [
        { tipo: "diario", titulo: "Mis notas de cada sesión", src: "" },
        { tipo: "boceto", titulo: "Juego de cartas de vocabulario", src: "" },
      ],
    },
  ],

  /* ───────────── 5. PROYECTO CAS ─────────────
     estado de cada etapa: "hecho", "en curso" o "pendiente" */
  proyecto: {
    titulo: "Huerto urbano escolar",
    areas: ["S", "C", "A"],
    inicio: "2026-01-15", fin: "2027-02-28", horas: 70,
    lugar: "Patio trasero del colegio",
    equipo: ["Tú", "Compañera 1", "Compañero 2", "Compañera 3"],
    resumen: "Transformar un rincón abandonado del patio en un huerto que cuiden y disfruten todos los cursos.",
    descripcion: "Un proyecto colaborativo para convertir un espacio sin uso en un huerto escolar sostenible. Investigamos la necesidad, pedimos permisos, conseguimos materiales donados y organizamos turnos con alumnos de primaria para cuidarlo.",
    objetivos: ["Crear un huerto funcional antes de primavera", "Implicar a al menos 3 cursos distintos", "Dejar un sistema de cuidado que siga cuando nos graduemos"],
    ra: [3, 5, 6, 7],
    etapas: {
      investigacion: { estado: "hecho", texto: "Hicimos una encuesta a 120 alumnos y hablamos con dirección y con el conserje. Descubrimos que muchos alumnos nunca habían plantado nada." },
      preparacion: { estado: "hecho", texto: "Diseñamos el plano del huerto, elaboramos un presupuesto y pedimos donaciones a un vivero cercano. Repartimos roles en el equipo." },
      accion: { estado: "en curso", texto: "Construimos los bancales, plantamos las primeras verduras y empezamos los turnos de riego con alumnos de primaria." },
      reflexion: { estado: "pendiente", texto: "Reflexionaremos en grupo y de forma individual sobre lo que ha funcionado, lo que no y cómo nos ha cambiado." },
      demostracion: { estado: "pendiente", texto: "Presentaremos el proyecto en la feria de CAS y dejaremos una guía para que otros alumnos lo continúen." },
    },
    reflexiones: [
      { tipo: "texto", fecha: "2026-03-01", titulo: "Liderar sin mandar", texto: "Me tocó coordinar los turnos. Descubrí que liderar no es decidir todo, sino escuchar y repartir bien." },
      { tipo: "audio", fecha: "2026-06-12", titulo: "Reflexión de equipo", src: "", duracion: "3:05" },
      { tipo: "video", fecha: "2026-10-05", titulo: "Vídeo-diario: primera cosecha", src: "" },
    ],
    evidencias: [
      { tipo: "boceto", titulo: "Plano del huerto", src: "" },
      { tipo: "foto", titulo: "Antes", src: "" },
      { tipo: "foto", titulo: "Después", src: "" },
      { tipo: "cartel", titulo: "Cartel para buscar voluntarios", src: "" },
      { tipo: "diario", titulo: "Acta de reuniones", src: "" },
      { tipo: "enlace", titulo: "Encuesta inicial", url: "https://ejemplo.com" },
    ],
  },

  /* ───────────── 6. ENTREVISTAS CON TU COORDINADOR/A ─────────────
     estado: "hecha" o "pendiente" */
  entrevistas: [
    {
      titulo: "Entrevista inicial",
      momento: "inicio del programa",
      fecha: "2025-09-25", estado: "hecha",
      coordinador: "Nombre del coordinador/a",
      resumen: "Hablamos de mis intereses, de mis fortalezas y de lo que quería mejorar. Revisamos mis ideas de experiencias y acordamos empezar por cerámica, running y el banco de alimentos.",
      puntos: ["Mis objetivos iniciales tienen sentido, pero debo concretarlos", "Me recomendó reflexionar justo después de cada actividad", "Empezar a pensar ideas para el Proyecto CAS"],
      siguientes: ["Crear este portfolio", "Escribir la primera reflexión antes de octubre"],
    },
    {
      titulo: "Entrevista de seguimiento",
      momento: "final del primer año",
      fecha: "2026-06-10", estado: "hecha",
      coordinador: "Nombre del coordinador/a",
      resumen: "Revisamos mi progreso. Tengo un buen equilibrio entre las tres áreas, pero me faltaba evidenciar algunos resultados de aprendizaje. Hablamos del Proyecto CAS del huerto.",
      puntos: ["Buen equilibrio C / A / S", "Reflexiones más profundas y menos descriptivas", "Documentar mejor las etapas del proyecto"],
      siguientes: ["Completar la etapa de acción del huerto", "Buscar una experiencia relacionada con la ética (RA 7)"],
    },
    {
      titulo: "Entrevista final",
      momento: "final del programa",
      fecha: "2027-02-20", estado: "pendiente",
      coordinador: "Nombre del coordinador/a",
      resumen: "",
      puntos: [],
      siguientes: [],
    },
  ],
};
