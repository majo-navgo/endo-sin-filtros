import aboutBotanicalImg from '../assets/images/about_endo_botanical_1796307549811.jpg';
import blogJournalImg from '../assets/images/blog_diagnosis_journey_1796307549773.jpg';
import blogNutritionImg from '../assets/images/blog_nutrition_calm_1796307550135.jpg';
import communitySisterhoodImg from '../assets/images/community_sisterhood_1796307550323.jpg';
import heroWarmthImg from '../assets/images/hero_endo_warmth_1796307549404.jpg';

export type PageId =
  | 'inicio'
  | 'sobre-endo'
  | 'historias'
  | 'blog'
  | 'preparar-consulta';

export const PAGE_PATHS: Record<PageId, string> = {
  inicio: '/',
  'sobre-endo': '/que-es-la-endo',
  historias: '/historias',
  blog: '/blog',
  'preparar-consulta': '/preparar-consulta',
};

export const PAGE_TITLES: Record<PageId, string> = {
  inicio: 'Endo sin filtro — Una chica con endo, miles de historias compartidas',
  'sobre-endo': 'Qué es la Endo — Endo sin filtro',
  historias: 'Historias compartidas — Endo sin filtro',
  blog: 'Blog Editorial — Endo sin filtro',
  'preparar-consulta': 'Preparar próxima consulta — Endo sin filtro',
};

export interface StoryItem {
  id: string;
  author: string;
  age: number;
  city: string;
  yearsToDiagnosis: string;
  category: 'Diagnóstico tardío' | 'Cirugía y recuperación' | 'Vida diaria' | 'Salud mental';
  title: string;
  excerpt: string;
  body: string[];
  empathyCount: number;
  dateLabel: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  subtitle: string;
  category: 'Ciencia y Diagnóstico' | 'Nutrición e Inflamación' | 'Bienestar Emocional' | 'Derechos y Trabajo';
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  image?: string;
  imageAlt?: string;
  keyTakeaways: string[];
  paragraphs: { heading?: string; text: string }[];
}

export interface SymptomCategory {
  id: string;
  title: string;
  description: string;
  symptoms: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const IMAGES = {
  heroWarmth: heroWarmthImg,
  aboutBotanical: aboutBotanicalImg,
  blogJournal: blogJournalImg,
  blogNutrition: blogNutritionImg,
  communitySisterhood: communitySisterhoodImg,
} as const;

export const INITIAL_STORIES: StoryItem[] = [
  {
    id: 'lucia-madrid',
    author: 'Lucía M.',
    age: 29,
    city: 'Madrid',
    yearsToDiagnosis: '9 años hasta el diagnóstico',
    category: 'Diagnóstico tardío',
    title: 'Durante nueve años me dijeron que simplemente tenía el umbral del dolor bajo',
    excerpt:
      'Empecé a desmayarme en el instituto cada mes. No fue hasta que llegué a una unidad especializada con mis síntomas anotados día a día que alguien me escuchó sin dudar.',
    body: [
      'Mi primera regla a los trece años vino acompañada de vómitos y un dolor lumbar que me dejaba inmóvil en el suelo del baño. En urgencias me repetían la misma frase: "es normal, ya se te pasará cuando tengas hijos".',
      'Pasé por seis consultas distintas mientras faltaba a exámenes, cancelaba viajes y normalizaba tomar antiinflamatorios cada cuatro horas como si fueran caramelos. Lo más duro no era solo el dolor físico, sino empezar a dudar de mi propia cordura.',
      'A los 27 años decidí llevar a consulta un registro exacto de tres ciclos: qué días me dolía al ir al baño, cuándo aparecía la distensión abdominal y cómo me afectaba la fatiga. Una ecografía transvaginal específica confirmó endometriosis profunda. Ponerle nombre me devolvió la paz: no estaba exagerando.'
    ],
    empathyCount: 142,
    dateLabel: 'Noviembre 2026',
  },
  {
    id: 'valeria-cdmx',
    author: 'Valeria R.',
    age: 34,
    city: 'Ciudad de México',
    yearsToDiagnosis: '7 años hasta el diagnóstico',
    category: 'Vida diaria',
    title: 'Aprender a trabajar con mi energía sin sentir culpa los días de brote',
    excerpt:
      'El "endo belly" me obligaba a llevar dos tallas de pantalón en el bolso. Rediseñar mi rutina laboral y dejar de esconder la enfermedad cambió mi relación con mi cuerpo.',
    body: [
      'Durante mucho tiempo viví obsesionada con ocultar lo que pasaba dentro de mí. Si tenía una reunión importante y mi abdomen se inflamaba en cuestión de veinte minutos, me ponía chaquetas anchas y fingía que todo estaba perfecto.',
      'Descubrir que la endometriosis es una enfermedad inflamatoria sistémica me ayudó a dejar de pelear contra mi cuerpo. Empecé fisioterapia de suelo pélvico, ajusté mis comidas en fase lútea y hablé con honestidad con mi equipo de trabajo.',
      'Hoy sigo teniendo días difíciles, pero ya no me castigo cuando necesito parar con mi bolsa de agua caliente. Cuidarme dejó de ser un secreto.'
    ],
    empathyCount: 98,
    dateLabel: 'Octubre 2026',
  },
  {
    id: 'camila-bogota',
    author: 'Camila T.',
    age: 31,
    city: 'Bogotá',
    yearsToDiagnosis: '6 años hasta el diagnóstico',
    category: 'Cirugía y recuperación',
    title: 'Lo que nadie te cuenta sobre la semana después de la laparoscopia',
    excerpt:
      'Tenía muchísimo miedo de entrar a quirófano, pero encontrar un cirujano experto en escisión marcó la diferencia. Aquí comparto lo que realmente me ayudó a sanar.',
    body: [
      'Cuando me hablaron de laparoscopia por primera vez pensé que saldría caminando al día siguiente como si nada. La realidad es que la recuperación requiere paciencia, almohadas extra y mucha red de apoyo.',
      'El dolor en los hombros por el gas de la cirugía fue lo que más me sorprendió, y caminar cinco minutos por el pasillo cada par de horas fue mi salvación. También fue clave preparar comidas suaves antes de entrar al hospital.',
      'Seis meses después de la cirugía de escisión y acompañada de rehabilitación pélvica, volví a correr por el parque sin miedo a que una punzada me dejara doblada en mitad del camino.'
    ],
    empathyCount: 117,
    dateLabel: 'Octubre 2026',
  },
  {
    id: 'paula-buenosaires',
    author: 'Paula G.',
    age: 26,
    city: 'Buenos Aires',
    yearsToDiagnosis: '5 años hasta el diagnóstico',
    category: 'Salud mental',
    title: 'Hacer las paces con la incertidumbre y encontrar tribu en amarillo',
    excerpt:
      'Cuando te dan un diagnóstico crónico a los veinticinco años sientes que el futuro se vuelve borroso. Hablar sin filtro con otras chicas me sacó de la soledad.',
    body: [
      'Después del diagnóstico pasé por un duelo silencioso. Me daba rabia ver a mis amigas planear escapadas sin tener que mirar el calendario menstrual o calcular cuántas pastillas quedaban en la cartera.',
      'Empecé terapia psicológica enfocada en dolor crónico y me uní a un grupo de apoyo local. Escuchar por primera vez a alguien decir "a mí también me pasa exactamente eso" fue un alivio indescriptible.',
      'La endometriosis no define quién soy, pero hablar de ella sin filtros sí me ha dado herramientas para exigir atención médica digna y cuidar mi mente.'
    ],
    empathyCount: 86,
    dateLabel: 'Septiembre 2026',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'como-preparar-consulta-ginecologica-sin-invalidacion',
    title: 'Cómo llegar preparada a tu consulta médica cuando sientes que no te escuchan',
    subtitle:
      'El tiempo en consulta suele ser breve. Llevar tus síntomas organizados por frecuencia e impacto clínico transforma por completo la conversación médica.',
    category: 'Ciencia y Diagnóstico',
    author: 'Dra. Sofía Herrera & Equipo Endo sin filtro',
    authorRole: 'Ginecología Integrativa',
    date: '18 Noviembre 2026',
    readTime: '6 min de lectura',
    image: IMAGES.blogJournal,
    imageAlt: 'Mujer escribiendo sus síntomas y preguntas en un diario de tela junto a una ventana iluminada',
    keyTakeaways: [
      'Describe el dolor por su impacto funcional (días que impide trabajar, dormir o caminar), no solo con adjetivos.',
      'Separa los síntomas cíclicos de los síntomas diarios o digestivos/urinarios.',
      'Pregunta explícitamente por pruebas de imagen realizadas por especialistas en endometriosis.',
    ],
    paragraphs: [
      {
        text: 'Muchas pacientes llegan a consulta tras meses de espera con una mezcla de esperanza y agotamiento. En quince minutos es fácil olvidar detalles clave o minimizar un dolor que el día de la visita quizá está en pausa.',
      },
      {
        heading: 'Del relato emocional al dato clínico sin perder tu voz',
        text: 'Los equipos médicos toman decisiones basadas en patrones. Cuando en lugar de decir "me duele mucho la regla" llevas anotado "dolor EVA 8/10 que no cede con ibuprofeno, acompañado de dolor al evacuar los días 1 a 3 del ciclo y 4 días de incapacidad laboral al mes", facilitas enormemente el diagnóstico diferencial.',
      },
      {
        heading: 'Qué llevar impreso o guardado en el móvil',
        text: 'Una hoja resumen de una sola página con tu medicación actual, tratamientos previos (y por qué los dejaste), mapa de síntomas fuera del útero y tres preguntas prioritarias evita que salgas de la consulta sintiendo que se quedó lo más importante en el tintero.',
      },
      {
        heading: 'Señales de que mereces una segunda opinión',
        text: 'Si te dicen que el dolor incapacitante es normal, si descartan endometriosis únicamente con una ecografía abdominal convencional o si te proponen una única salida sin explicar alternativas ni efectos secundarios, buscar un equipo especializado es un derecho.',
      },
    ],
  },
  {
    slug: 'alimentacion-antiinflamatoria-y-endo-belly',
    title: 'Endo belly y alimentación antiinflamatoria: qué dice la evidencia sin dietas extremas',
    subtitle:
      'La distensión abdominal severa es uno de los síntomas más incomprendidos. Exploramos estrategias amables para desinflamar sin caer en restricciones dañinas.',
    category: 'Nutrición e Inflamación',
    author: 'Clara Mendoza',
    authorRole: 'Nutricionista especializada en salud hormonal',
    date: '09 Noviembre 2026',
    readTime: '7 min de lectura',
    image: IMAGES.blogNutrition,
    imageAlt: 'Taza artesanal con infusión dorada de cúrcuma y manzanilla acompañada de jengibre fresco sobre lino cálido',
    keyTakeaways: [
      'El "endo belly" combina inflamación pélvica, sensibilidad visceral y alteración de la motilidad intestinal.',
      'No existe una dieta única curativa: prioriza sumar antiinflamatorios reales (omega-3, cúrcuma, fibra suave) antes que prohibir listas infinitas.',
      'Las infusiones tibias de jengibre y manzanilla ayudan a relajar el espasmo del músculo liso.',
    ],
    paragraphs: [
      {
        text: 'Despertar con el abdomen plano y terminar el mediodía sintiendo una presión abdominal equivalente a un embarazo de cinco meses es una experiencia cotidiana para miles de personas con endometriosis.',
      },
      {
        heading: 'Por qué se inflama el intestino en la endometriosis',
        text: 'Las prostaglandinas inflamatorias liberadas en la pelvis no respetan fronteras anatómicas: irritan las terminaciones nerviosas del colon y alteran el tránsito intestinal. Además, la coexistencia con sobrecrecimiento bacteriano (SIBO) o sensibilidad visceral es muy frecuente.',
      },
      {
        heading: 'Enfoque de adición consciente en lugar de castigo',
        text: 'Restringir demasiados alimentos de golpe genera estrés, y el cortisol también alimenta la inflamación. Suele dar mejores resultados incorporar grasas ricas en omega-3 (pescado azul, nueces, lino molido), vegetales cocinados suaves en los días previos a la regla e hidratación tibia.',
      },
    ],
  },
  {
    slug: 'suelo-pelvico-y-dolor-cronico-como-desactivar-espasmo',
    title: 'Suelo pélvico hiperactivo: por qué el dolor persiste incluso después de frenar la regla',
    subtitle:
      'Cuando la pelvis se defiende del dolor mes tras mes, la musculatura aprende a contraerse de forma crónica. La fisioterapia especializada abre una vía real de alivio.',
    category: 'Ciencia y Diagnóstico',
    author: 'Marta Salgado',
    authorRole: 'Fisioterapeuta de suelo pélvico',
    date: '28 Octubre 2026',
    readTime: '5 min de lectura',
    image: IMAGES.aboutBotanical,
    imageAlt: 'Flores amarillas de manzanilla y craspedia en florero cerámico sobre piedra travertino',
    keyTakeaways: [
      'El dolor prolongado genera un reflejo de protección que tensiona el suelo pélvico (hipertonía).',
      'Hacer ejercicios de Kegel sin valoración puede empeorar el dolor pélvico en personas con endometriosis.',
      'La terapia manual, respiración diafragmática y calor local ayudan a reeducar el sistema nervioso.',
    ],
    paragraphs: [
      {
        text: 'Muchas mujeres llegan sorprendidas cuando, tras iniciar un tratamiento hormonal que detiene el sangrado, siguen sintiendo pinchazos pélvicos, dolor lumbar o molestias en las relaciones sexuales.',
      },
      {
        heading: 'La memoria muscular del dolor',
        text: 'Ante cualquier amenaza dolorosa repetida, el cuerpo cierra filas contrayendo los músculos profundos de la pelvis. Con los años, esa contracción sostenida comprime nervios y vasos sanguíneos, creando un circuito de dolor miofascial independiente de las lesiones activas.',
      },
      {
        heading: 'Soltar antes que fortalecer',
        text: 'A diferencia del posparto típico, en la endometriosis casi siempre necesitamos aprender a relajar y dar elasticidad al tejido. Trabajar con una fisioterapeuta especializada en dolor pélvico crónico permite recuperar movilidad y confianza corporal.',
      },
    ],
  },
  {
    slug: 'fatiga-cronica-y-niebla-mental-cuidar-la-mente',
    title: 'Fatiga invisible y salud mental: cómo acompañar el agotamiento que no se quita durmiendo',
    subtitle:
      'El cansancio extremo de la endometriosis tiene base biológica inflamatoria. Validar ese límite es el primer paso para proteger tu bienestar emocional.',
    category: 'Bienestar Emocional',
    author: 'Elena Quiroga',
    authorRole: 'Psicóloga sanitaria en dolor crónico',
    date: '14 Octubre 2026',
    readTime: '5 min de lectura',
    keyTakeaways: [
      'La fatiga en endometriosis está vinculada a citocinas inflamatorias y microdespertares nocturnos por dolor.',
      'Planificar la semana en "presupuesto de energía" reduce la frustración y los picos de agotamiento.',
      'Pedir acompañamiento psicológico no significa que el dolor sea mental, sino proteger tu vida del desgaste crónico.',
    ],
    paragraphs: [
      {
        text: 'Una de las frases que más duele escuchar cuando vives con endometriosis es "pero si dormiste nueve horas, ¿cómo sigues cansada?". La fatiga crónica inflamatoria no responde al descanso convencional de la misma manera que el cansancio tras un día largo.',
      },
      {
        heading: 'Gestionar la energía como un recurso valioso',
        text: 'En lugar de exigirte el mismo rendimiento los treinta días del mes, observar en qué fases del ciclo tu energía sube o cae te permite mover reuniones exigentes, priorizar tareas y decir no a tiempo sin culpabilidad.',
      },
    ],
  },
  {
    slug: 'derechos-laborales-y-conversaciones-en-el-trabajo',
    title: 'Hablar de endometriosis en el entorno laboral: adaptaciones prácticas y límites claros',
    subtitle:
      'Desde teletrabajo en días de brote hasta cómo solicitar informes médicos claros para bajas o adaptaciones de puesto sin exponer más intimidad de la que deseas.',
    category: 'Derechos y Trabajo',
    author: 'Equipo Endo sin filtro',
    authorRole: 'Guía práctica comunitaria',
    date: '02 Octubre 2026',
    readTime: '4 min de lectura',
    keyTakeaways: [
      'No estás obligada a compartir tu historial ginecológico completo con tu empresa para pedir adaptaciones médicas.',
      'Un informe médico centrado en "episodios de dolor pélvico agudo incapacitante" protege tu privacidad y respalda flexibilidad horaria.',
      'Cada vez más legislaciones reconocen permisos por menstruación incapacitante o condiciones crónicas pélvicas.',
    ],
    paragraphs: [
      {
        text: 'Conciliar los brotes impredecibles con una jornada laboral rígida añade una capa enorme de ansiedad. Preparar un plan de comunicación claro con Recursos Humanos o tu responsable directo te da margen de maniobra antes de que llegue la crisis.',
      },
      {
        heading: 'Qué pedir concretamente',
        text: 'En muchas ocasiones, dos días de trabajo remoto al mes durante el inicio del ciclo o flexibilidad para asistir a citas médicas y fisioterapia multiplican el bienestar laboral sin afectar los resultados del equipo.',
      },
    ],
  },
];

export const SYMPTOM_CATEGORIES: SymptomCategory[] = [
  {
    id: 'pelvic-pain',
    title: 'Dolor pélvico y menstrual',
    description: 'Localización, momento del ciclo e irradiación del dolor.',
    symptoms: [
      'Dismenorrea severa (dolor intenso en la regla)',
      'Dolor pélvico crónico fuera de la menstruación',
      'Dolor agudo durante la ovulación',
      'Dolor lumbar o irradiado hacia las piernas / ciática',
      'Dispareunia (dolor durante o después de las relaciones)',
      'Sensación de tirantez o punzadas en ovarios',
    ],
  },
  {
    id: 'digestive',
    title: 'Síntomas digestivos ("Endo belly")',
    description: 'Alteraciones gastrointestinales asociadas al ciclo o continuas.',
    symptoms: [
      'Distensión abdominal severa ("endo belly")',
      'Dolor agudo al evacuar (especialmente en la regla)',
      'Diarrea cíclica durante la menstruación',
      'Estreñimiento persistente o alternancia',
      'Náuseas, gases dolorosos o pérdida de apetito',
      'Sangrado rectal cíclico',
    ],
  },
  {
    id: 'urinary',
    title: 'Síntomas urinarios',
    description: 'Molestias en vejiga o vías urinarias.',
    symptoms: [
      'Dolor o presión en la vejiga al orinar',
      'Frecuencia urinaria aumentada durante el ciclo',
      'Sensación de vaciado incompleto',
      'Infecciones urinarias recurrentes sin bacteria confirmada',
    ],
  },
  {
    id: 'energy-neuro',
    title: 'Energía, descanso y sistema nervioso',
    description: 'Cómo afecta la inflamación a tu descanso y claridad mental.',
    symptoms: [
      'Fatiga crónica o agotamiento extremo',
      'Niebla mental / dificultad para concentrarse',
      'Insomnio o despertares nocturnos por dolor',
      'Migrañas o dolores de cabeza hormonales',
      'Mareos o sensación de debilidad en días de regla',
    ],
  },
  {
    id: 'bleeding-impact',
    title: 'Sangrado, fertilidad e impacto diario',
    description: 'Señales de sangrado y repercusión en tu vida cotidiana.',
    symptoms: [
      'Sangrado menstrual abundante o con coágulos grandes',
      'Manchado intermenstrual (spotting)',
      'Anemia o ferritina baja confirmada',
      'Días de ausencia laboral, académica o cancelación social',
      'Dudas o preocupación sobre reserva ovárica / fertilidad',
    ],
  },
];

export const SUGGESTED_DOCTOR_QUESTIONS: string[] = [
  '¿Qué estudio de imagen especializado (ecografía transvaginal con protocolo de endometriosis o resonancia magnética pélvica) recomienda para mapear mi caso?',
  '¿Cuál es el objetivo principal del tratamiento que me propone: aliviar síntomas, frenar inflamación o preservar fertilidad?',
  '¿Qué efectos secundarios debemos vigilar en los primeros 3 meses y qué alternativa habría si no tolero este tratamiento?',
  '¿Considera conveniente derivarme de forma paralela a fisioterapia de suelo pélvico, nutrición antiinflamatoria o unidad del dolor?',
  '¿En qué situaciones específicas recomendaría valorar cirugía laparoscópica de escisión frente a manejo médico?',
  '¿Necesito realizar análisis de reserva ovárica (AMH) o seguimiento de ferritina/vitamina D?',
];

export const PAIN_CHARACTERISTICS: string[] = [
  'Cólico o retorcijón intenso',
  'Punzante / tipo cuchillada',
  'Ardor o quemazón pélvica',
  'Presión o pesadez constante',
  'Irradiado a lumbares o piernas',
  'Dolor que me despierta de noche',
];

export const BLEEDING_FLOW_OPTIONS: string[] = [
  'Ligero',
  'Moderado',
  'Abundante (cambio < 2h)',
  'Con coágulos frecuentes',
  'Irregular / manchado continuo',
  'Sin sangrado por tratamiento',
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: '¿Cómo funciona la herramienta para preparar mi próxima consulta?',
    answer:
      'Entras a la pestaña "Preparar consulta", seleccionas todos los síntomas que sientes, marcas tu escala de dolor, tipo de molestia, ciclo, notas personales y preguntas para tu médico. Puedes guardar varias fichas, descargarlas en archivo o imprimirlas en PDF limpio para llevarlas directamente a la cita.',
  },
  {
    question: '¿Mis síntomas, notas y fichas guardadas son privados?',
    answer:
      'Sí. Toda tu información se guarda únicamente en tu propio navegador (almacenamiento local del dispositivo). No enviamos tus datos médicos a servidores externos ni requerimos registro.',
  },
  {
    question: '¿Por qué está todo dividido en páginas separadas y no en una sola pantalla?',
    answer:
      'Porque vivir con dolor o niebla mental ya es bastante abrumador. Separamos la guía médica ("Qué es la Endo"), los testimonios ("Historias"), los artículos ("Blog") y la ficha médica ("Preparar consulta") en páginas dedicadas para que encuentres justo lo que necesitas sin ruido.',
  },
  {
    question: '¿La información de Endo sin filtro sustituye una valoración médica?',
    answer:
      'No. Somos una comunidad de acompañamiento y una guía práctica para ayudarte a comunicar tus síntomas con claridad ante ginecólogos o especialistas en endometriosis, pero el diagnóstico y el plan clínico siempre corresponden a tu equipo médico.',
  },
];
