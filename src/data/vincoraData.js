// Datos estructurados de VinCora - Vínculos de Corazón (Iquitos, Loreto, Perú)

export const HF_SCENARIOS = [
  {
    category: 'Tiempo de Calidad y Vínculo',
    question:
      'Al llegar la noche, todos en casa están cansados después del estudio y el trabajo. ¿Cuál práctica fortalece más los vínculos de corazón?',
    options: [
      { text: 'Cenar juntos 20 minutos sin celulares conversando sobre el día.', isCorrect: true },
      { text: 'Que cada uno cene por separado viendo videos en su habitación.', isCorrect: false },
      { text: 'Hablar únicamente para revisar tareas pendientes o corregir errores.', isCorrect: false },
    ],
    feedback:
      '¡Excelente elección! Compartir la mesa sin pantallas crea un espacio seguro de conexión emocional donde hijas, hijos y adultos se sienten escuchados.',
  },
  {
    category: 'Gestión Emocional en la Infancia',
    question:
      'Un niño o niña se frustra y llora porque no le sale un dibujo o una tarea escolar. ¿Cómo acompañar su desarrollo saludable?',
    options: [
      {
        text: 'Validar su emoción ("Veo que estás frustrado, respiremos juntos") y animarle a intentarlo paso a paso.',
        isCorrect: true,
      },
      { text: 'Decirle "No llores por tonterías" y hacerle la tarea para terminar rápido.', isCorrect: false },
      { text: 'Regañarlo para que aprenda a no mostrar frustración.', isCorrect: false },
    ],
    feedback:
      '¡Muy bien! Validar la emoción sin resolverle todo desarrolla tolerancia a la frustración, confianza en sus capacidades y autonomía.',
  },
  {
    category: 'Autonomía y Participación',
    question: '¿Cómo fomentar la responsabilidad y autoestima en hijas e hijos desde pequeños?',
    options: [
      {
        text: 'Asignar pequeñas tareas acordes a su edad (ordenar útiles, regar plantas, poner la mesa) y agradecer su aporte.',
        isCorrect: true,
      },
      { text: 'Hacer todas las tareas por ellos hasta que sean adultos.', isCorrect: false },
      { text: 'Exigirles perfección inmediata sin enseñarles cómo hacerlo.', isCorrect: false },
    ],
    feedback:
      '¡Exacto! Sentirse útiles y capaces dentro del hogar fortalece su sentido de pertenencia y prepara hábitos saludables para toda la vida.',
  },
  {
    category: 'Descanso y Salud Digital',
    question:
      'En casa notan que el uso del celular antes de dormir afecta el sueño y el ánimo. ¿Qué acuerdo funciona mejor?',
    options: [
      {
        text: 'Acordar en familia o pareja una "hora de descanso digital" 45 minutos antes de dormir para leer o conversar.',
        isCorrect: true,
      },
      { text: 'Quitar los dispositivos con enojo sin explicar los beneficios del buen descanso.', isCorrect: false },
      { text: 'Dejar que cada quien use pantallas hasta la madrugada.', isCorrect: false },
    ],
    feedback:
      '¡Genial! Dormir bien es clave para la memoria, el crecimiento físico y el equilibrio emocional de toda la familia.',
  },
  {
    category: 'Adolescencia y Proyecto de Vida',
    question:
      'Un o una adolescente expresa interés por explorar una carrera, deporte o actividad artística nueva. ¿Qué actitud impulsa su desarrollo?',
    options: [
      { text: 'Escuchar con interés, ayudarle a investigar opciones en Iquitos y valorar su esfuerzo.', isCorrect: true },
      { text: 'Desanimarle diciendo que eso no sirve o que mejor no intente cosas nuevas.', isCorrect: false },
      { text: 'Imponerle exactamente lo que los adultos desean sin escuchar su vocación.', isCorrect: false },
    ],
    feedback:
      '¡Correcto! El respaldo familiar en la adolescencia es el mayor motor de motivación, autoestima y toma de decisiones responsables.',
  },
  {
    category: 'Resolución Pacífica de Desacuerdos',
    question: 'Cuando surge un malentendido en familia o en pareja, ¿cuál es el camino más saludable?',
    options: [
      {
        text: 'Tomar una pausa breve si hay enojo y luego dialogar usando el "Mensaje Yo" para buscar acuerdos.',
        isCorrect: true,
      },
      { text: 'Guardar rencor y dejar de hablarse durante varios días.', isCorrect: false },
      { text: 'Levantar la voz para imponer quién tiene la razón.', isCorrect: false },
    ],
    feedback:
      '¡Excelente! Enseñar con el ejemplo que los desacuerdos se resuelven con calma y respeto crea hogares emocionalmente seguros.',
  },
];

export const ASSERTIVE_TABS = {
  yo: {
    label: '1. Expresar desde el "Mensaje Yo"',
    title: 'Expresar desde el "Mensaje Yo" (Hablar sin culpar)',
    desc: 'Cuando hay cansancio o desacuerdos en casa, usar frases que empiezan con "Tú siempre..." genera discusiones. El "Mensaje Yo" expresa lo que sientes y propone una solución.',
    bad: '❌ En vez de decir: "¡Nadie ayuda en esta casa y siempre dejan todo tirado!"',
    good: '✅ Di con claridad: "Yo me siento cansada/o cuando la mesa queda sin recoger; necesito que organicemos turnos entre todos."',
    formula: 'Fórmula VinCora: "Yo siento [emoción] + cuando pasa [situación concreta] + y propongo [acuerdo]."',
  },
  limites: {
    label: '2. Límites Claros con Afecto',
    title: 'Establecer Límites Claros con Afecto',
    desc: 'Las niñas, niños y adolescentes crecen más seguros cuando conocen las reglas del hogar y saben que se aplican con calma, coherencia y cariño.',
    bad: '❌ En vez de amenazar con enojo: "¡Si no apagas esa pantalla ahora mismo, te vas a arrepentir!"',
    good: '✅ Di con serenidad: "Ya cumplimos la hora de juego; guardemos el dispositivo para descansar bien y estar con energía mañana."',
    formula: 'Recuerda: La firmeza amable enseña autorregulación sin necesidad de gritos.',
  },
  escucha: {
    label: '3. Escucha Activa sin Pantallas',
    title: 'Escucha Activa sin Pantallas',
    desc: 'Escuchar con atención plena —dejando el teléfono a un lado y mirando a los ojos— fortalece los vínculos de corazón y muestra que lo que se siente importa.',
    bad: '❌ En vez de responder mirando el celular: "Ajá, sí, qué bien..." sin prestar atención.',
    good: '✅ Di con interés genuino: "Cuéntame más sobre eso que pasó hoy; me importa saber cómo te sentiste."',
    formula: 'Regla de oro: Primero escuchar y comprender; luego orientar juntos.',
  },
};

export const TERMOMETRO_DATA = [
  {
    zone: 'turquesa',
    badge: 'Zona Turquesa • Clima Saludable',
    title: '1. Escucha sin interrumpir',
    why: 'Dedicar unos minutos al día a mirar a los ojos y escuchar lo que sienten hijas, hijos o pareja sin juzgar fortalece la seguridad emocional y la confianza.',
    action: 'Al final del día, hagan una ronda de 5 minutos preguntando: "¿Qué fue lo mejor de tu día y qué te hizo pensar o sentir distinto hoy?".',
  },
  {
    zone: 'turquesa',
    badge: 'Zona Turquesa • Clima Saludable',
    title: '2. Validar emociones',
    why: 'Aceptar que la tristeza, el miedo o el enojo son emociones humanas normales ayuda a gestionarlas de forma sana en lugar de reprimirlas.',
    action: 'Usa frases como "Entiendo que te sientas molesto/a por esto; cuando estés listo/a lo conversamos juntos".',
  },
  {
    zone: 'turquesa',
    badge: 'Zona Turquesa • Clima Saludable',
    title: '3. Comidas sin pantallas',
    why: 'Compartir al menos una comida al día sin teléfonos ni televisor mejora el diálogo, fortalece los vínculos de corazón y favorece la atención.',
    action: 'Designen un espacio para dejar los celulares durante el almuerzo o la cena.',
  },
  {
    zone: 'turquesa',
    badge: 'Zona Turquesa • Clima Saludable',
    title: '4. Reconocer esfuerzos',
    why: 'Valorar la constancia, la amabilidad y el esfuerzo —más allá de solo una nota o resultado— construye una autoestima sólida.',
    action: 'Destaca cada día una acción positiva concreta de cada integrante del hogar.',
  },
  {
    zone: 'turquesa',
    badge: 'Zona Turquesa • Clima Saludable',
    title: '5. Acuerdos y normas claras',
    why: 'Cuando las reglas de convivencia se construyen en familia o pareja y se explican con serenidad, todos comprenden sus responsabilidades sin conflictos.',
    action: 'Redacten juntos 4 acuerdos sencillos de convivencia y colóquenlos en un lugar visible.',
  },
  {
    zone: 'turquesa',
    badge: 'Zona Turquesa • Clima Saludable',
    title: '6. Juego y tiempo libre',
    why: 'El juego compartido, el deporte y el contacto con la naturaleza reducen el estrés, estimulan la creatividad y fortalecen la alegría.',
    action: 'Planifiquen una actividad recreativa sencilla cada fin de semana (juegos de mesa, paseo ribereño o deporte).',
  },
  {
    zone: 'coral',
    badge: 'Zona Coral • Pausa y Ajuste',
    title: '7. Prisa y falta de diálogo',
    why: 'Cuando las rutinas laborales y escolares absorben todo el día, la comunicación se reduce a órdenes rápidas, enfriando la cercanía afectiva.',
    action: 'Reserva 15 minutos libres de prisa antes de dormir para conversar con tranquilidad.',
  },
  {
    zone: 'coral',
    badge: 'Zona Coral • Pausa y Ajuste',
    title: '8. Exceso de pantallas',
    why: 'Pasar demasiadas horas frente a dispositivos reduce la actividad física, afecta la atención y disminuye los momentos cara a cara.',
    action: 'Establezcan horarios equilibrados de uso digital y reemplacen 30 minutos de pantalla por lectura o charla.',
  },
  {
    zone: 'coral',
    badge: 'Zona Coral • Pausa y Ajuste',
    title: '9. Sobrecarga de tareas',
    why: 'Si una sola persona asume toda la carga doméstica y de cuidado, aparece agotamiento físico y emocional que afecta la paciencia.',
    action: 'Utilicen el Simulador de Corresponsabilidad de VinCora para redistribuir las tareas de la semana.',
  },
  {
    zone: 'coral',
    badge: 'Zona Coral • Pausa y Ajuste',
    title: '10. Comparaciones entre hijos',
    why: 'Comparar calificaciones o conductas entre hermanos genera inseguridad y rivalidad en lugar de motivación saludable.',
    action: 'Reconoce el ritmo propio de cada hija o hijo y celebra sus avances individuales.',
  },
  {
    zone: 'coral',
    badge: 'Zona Coral • Pausa y Ajuste',
    title: '11. Silencios prolongados',
    why: 'Evitar hablar sobre los desacuerdos hace que las pequeñas molestias se acumulen y dificulten la confianza mutua.',
    action: 'Aborden los temas pendientes en un momento tranquilo usando el "Mensaje Yo".',
  },
  {
    zone: 'coral',
    badge: 'Zona Coral • Pausa y Ajuste',
    title: '12. Desorden de sueño',
    why: 'Dormir pocas horas o a deshoras impacta directamente en el estado de ánimo, la concentración y la salud física.',
    action: 'Mantengan una rutina relajante y horarios regulares de descanso.',
  },
  {
    zone: 'purpura',
    badge: 'Zona Púrpura • Red de Apoyo',
    title: '13. Discusiones frecuentes',
    why: 'Cuando los desacuerdos se vuelven repetitivos y generan tensión constante, contar con mediación o consejería ayuda a recuperar el diálogo.',
    action: 'Busquen orientación gratuita en la DEMUNA Maynas o llamando a la Línea 113 (Opción 5).',
  },
  {
    zone: 'purpura',
    badge: 'Zona Púrpura • Red de Apoyo',
    title: '14. Aislamiento adolescente',
    why: 'Si un adolescente se encierra por largo tiempo, deja actividades que disfrutaba o evita conversar, puede estar atravesando estrés emocional.',
    action: 'Acércate sin juzgar, ofrécele compañía y consulta con tutoría o un Consultorio Diferenciado.',
  },
  {
    zone: 'purpura',
    badge: 'Zona Púrpura • Red de Apoyo',
    title: '15. Agotamiento en el cuidado',
    why: 'Quienes cuidan o sostienen el hogar también necesitan descanso y apoyo; el desgaste emocional prolongado dificulta acompañar con paciencia.',
    action: 'Apóyate en tu red familiar y solicita consejería en los Centros de Salud Mental Comunitarios de Iquitos.',
  },
  {
    zone: 'purpura',
    badge: 'Zona Púrpura • Red de Apoyo',
    title: '16. Dificultad escolar sostenida',
    why: 'Cambios bruscos en el aprendizaje o la motivación escolar suelen reflejar necesidades emocionales, de atención o de hábitos de estudio.',
    action: 'Conversemos en equipo entre familia, docentes tutores y psicopedagogía.',
  },
  {
    zone: 'purpura',
    badge: 'Zona Púrpura • Red de Apoyo',
    title: '17. Ansiedad o tristeza persistente',
    why: 'Cuando el desánimo, la preocupación excesiva o el insomnio duran varias semanas, el acompañamiento profesional marca una gran diferencia.',
    action: 'Comunícate gratuitamente con la Línea 113 (Opción 5) para recibir orientación psicológica oportuna.',
  },
  {
    zone: 'purpura',
    badge: 'Zona Púrpura • Red de Apoyo',
    title: '18. Crisis o cambios en casa',
    why: 'Mudanzas, duelos, cambios laborales o reorganizaciones requieren espacios de escucha y soporte comunitario para adaptarse con armonía.',
    action: 'Apóyense en la red de servicios de Iquitos - Loreto disponibles en nuestro directorio.',
  },
];

export const MYTHS_DATA = [
  {
    id: 1,
    mythTitle: '"Los niños deben endurecerse y no llorar para ser fuertes"',
    realityLead: 'Validar las emociones construye resiliencia.',
    realityBody:
      'Cuando niñas y niños aprenden a nombrar lo que sienten con acompañamiento adulto, desarrollan mejor autorregulación, empatía y salud mental.',
    tag: 'Inteligencia emocional en casa',
    variant: 'purpura',
  },
  {
    id: 2,
    mythTitle: '"Educar con firmeza significa gritar o imponer sin explicar"',
    realityLead: 'La disciplina positiva une calidez y estructura.',
    realityBody:
      'Explicar el porqué de las normas con serenidad enseña responsabilidad interna y pensamiento crítico, mucho más que el miedo.',
    tag: 'Crianza respetuosa y firme',
    variant: 'celeste',
  },
  {
    id: 3,
    mythTitle: '"Si trabajamos mucho, basta con comprar regalos para compensar"',
    realityLead: 'La presencia atenta vale más que cualquier objeto.',
    realityBody:
      '20 minutos diarios de juego, lectura o conversación sin celulares fortalecen los vínculos de corazón y el rendimiento escolar.',
    tag: 'Presencia activa cada día',
    variant: 'coral',
  },
  {
    id: 4,
    mythTitle: '"Los talentos vienen definidos desde pequeños y no cambian"',
    realityLead: 'La curiosidad crece cuando se explora sin prejuicios.',
    realityBody:
      'Tanto hijas como hijos pueden destacar en ciencia, tecnología, deporte, arte o cuidado si cuentan con estímulo y confianza en casa.',
    tag: 'Potencial sin límites',
    variant: 'turquesa',
  },
];

export const SERVICES_CARDS = [
  {
    key: 'linea113',
    categories: ['salud', 'familia', 'digital'],
    badge: 'Salud Integral • 24/7',
    accent: 'turquesa',
    title: 'Línea 113 (Opción 5) – Apoyo Emocional',
    org: 'MINSA / GERESA Loreto',
    summary:
      'Consejería psicológica gratuita las 24 horas sobre manejo del estrés, crianza, salud adolescente y derivación a centros de salud en Iquitos.',
    footerTop: 'Marca gratis',
    footerMain: '113 (Op. 5)',
    phone: '113',
    phoneLabel: 'Línea 113 (Opción 5)',
    type: 'phone',
    ctaLabel: 'Ver detalles y canales en Iquitos',
  },
  {
    key: 'demuna',
    categories: ['ninez', 'familia'],
    badge: 'Niñez y Vínculos • Iquitos',
    accent: 'coral',
    title: 'DEMUNA Provincial de Maynas – Iquitos',
    org: 'Municipalidad Provincial de Maynas, Loreto',
    summary:
      'Promoción del buen trato, talleres de crianza positiva, conciliación familiar sobre tenencia o alimentos y defensa de derechos de niñas, niños y adolescentes.',
    footerTop: 'Atención Presencial',
    footerMain: 'Iquitos Centro / Maynas',
    type: 'modal',
    ctaLabel: 'Ver servicios',
  },
  {
    key: 'csmc',
    categories: ['salud', 'ninez', 'familia'],
    badge: 'Atención Especializada',
    accent: 'celeste',
    title: 'Centros de Salud Mental Comunitarios',
    org: 'Iquitos, Punchana, Belén y San Juan Bautista',
    summary:
      'Equipos interdisciplinarios (psicología, terapia de lenguaje, psiquiatría y trabajo social) para acompañar el desarrollo infantil, juvenil y familiar en Loreto.',
    footerTop: 'Red de Salud Loreto',
    footerMain: 'Atención con SIS o gratuita',
    type: 'modal',
    ctaLabel: 'Cómo acudir',
  },
  {
    key: 'adolescentes',
    categories: ['salud', 'ninez'],
    badge: 'Juventud Saludable',
    accent: 'turquesa',
    title: 'Consultorios Diferenciados para Adolescentes',
    org: 'Establecimientos de Salud de Iquitos - Loreto',
    summary:
      'Espacios amigables y confidenciales para adolescentes de 12 a 17 años con orientación en salud integral, nutrición, autoestima y proyecto de vida.',
    footerTop: 'Atención Juvenil',
    footerMain: 'Iquitos y distritos',
    type: 'modal',
    ctaLabel: 'Más info',
  },
  {
    key: 'linea100',
    categories: ['familia', 'digital'],
    badge: 'Consejería 24/7 • Gratis',
    accent: 'purpura',
    title: 'Línea 100 – Orientación y Convivencia',
    org: 'Cobertura en Iquitos y toda la región Loreto',
    summary:
      'Atención telefónica gratuita y confidencial con psicólogos y orientadores sociales para resolver dudas sobre convivencia familiar, crianza y buen trato.',
    footerTop: 'Marca gratis',
    footerMain: '100',
    phone: '100',
    phoneLabel: 'Línea 100',
    type: 'phone',
    ctaLabel: 'Ver detalles y derivación en Iquitos',
  },
  {
    key: 'chat100',
    categories: ['familia', 'digital', 'ninez'],
    badge: 'Chat en Línea',
    accent: 'celeste',
    title: 'Chat 100 – Consejería Digital',
    org: 'Para jóvenes, parejas, madres y padres en Loreto',
    summary:
      'Canal escrito confidencial atendido por especialistas para conversar sobre emociones, vínculos saludables y orientación familiar desde cualquier dispositivo.',
    footerTop: 'Plataforma Web',
    footerMain: 'chat100.warminan.gob.pe',
    type: 'modal',
    ctaLabel: 'Cómo usar',
  },
];

export const SERVICES_MODAL_DATA = {
  linea113: {
    badge: 'Salud Mental • 24/7 • Iquitos',
    accent: 'turquesa',
    title: 'Línea 113 (Opción 5) – Apoyo Emocional',
    howItWorks:
      'Marca gratis el 113 desde cualquier celular o teléfono fijo en Iquitos y elige la Opción 5 (Salud Mental y Psicología).',
    schedule: 'Atención las 24 horas, los 7 días de la semana.',
    alternativesText:
      'WhatsApp/Telegram al 955 557 000 o 952 842 623, o correo a infosalud@minsa.gob.pe.',
    altPhones: [
      { number: '955557000', display: '955 557 000', label: 'WhatsApp MINSA' },
      { number: '952842623', display: '952 842 623', label: 'WhatsApp MINSA' },
    ],
    email: 'infosalud@minsa.gob.pe',
    officialLabel: 'Línea 113 Salud - Gob.pe.',
    officialUrl: 'https://www.gob.pe/minsa',
    primaryPhone: '113',
  },
  demuna: {
    badge: 'Niñez y Adolescencia • Maynas, Iquitos',
    accent: 'coral',
    title: 'DEMUNA Provincial de Maynas – Iquitos',
    address:
      'Casa de la Amistad – Av. Mariscal Cáceres N.° 1720, Iquitos (también cuentan con atención en Calle 28 de Julio 1060).',
    phoneDisplay: '(065) 241-170',
    phoneDial: '065241170',
    schedule: 'Lunes a viernes de 8:00 a. m. a 5:00 p. m.',
    services:
      'Conciliación extrajudicial (pensión de alimentos, tenencia y régimen de visitas), asesoría legal, orientación psicológica, actas de compromiso e intervención ante riesgo de desprotección de niñas, niños y adolescentes en Maynas.',
    officialLabel: 'Municipalidad Provincial de Maynas - Gob.pe.',
    officialUrl: 'https://www.gob.pe/munimaynas',
  },
  csmc: {
    badge: 'GERESA Loreto • Iquitos Metropolitano',
    accent: 'celeste',
    title: 'Centros de Salud Mental Comunitarios (CSMC)',
    requirements:
      'Acudir con DNI. La atención es gratuita con SIS (si no cuentas con SIS, puedes afiliarte o recibir orientación en el mismo establecimiento). No necesitas referencia previa para una primera evaluación.',
    schedule: 'Lunes a sábado de 7:00 a. m. a 7:00 p. m.',
    branches: [
      {
        name: 'CSMC Iquitos',
        address: 'Calle Morona N.° 147 / Calle Samanez Ocampo N.° 647 – Tel. 901 375 971.',
        phones: [{ display: '901 375 971', dial: '901375971' }],
      },
      {
        name: 'CSMC Punchana',
        address: 'Calle Independencia N.° 1505 (con Pasaje Amazonas) – Tel. 959 972 757.',
        phones: [{ display: '959 972 757', dial: '959972757' }],
      },
      {
        name: 'CSMC Cardozo (Belén)',
        address: 'Calle 8 de Noviembre N.° 277 (a 200 m del colegio Sagrada Familia) – Tel. 935 809 100 / 910 159 886.',
        phones: [
          { display: '935 809 100', dial: '935809100' },
          { display: '910 159 886', dial: '910159886' },
        ],
      },
      {
        name: 'CSMC Uka Yaki Tsawa (San Juan Bautista)',
        address: 'Av. Abelardo Quiñones N.° 1273 (frente al colegio CNI) – Tel. 921 802 037.',
        phones: [{ display: '921 802 037', dial: '921802037' }],
      },
    ],
  },
  adolescentes: {
    badge: 'Juventud Saludable • 12 a 17 años',
    accent: 'turquesa',
    title: 'Consultorios Diferenciados para Adolescentes',
    offer:
      'Espacios privados y confidenciales para adolescentes de 12 a 17 años con atención en salud mental, nutrición, salud sexual y reproductiva, prevención de embarazo adolescente y proyecto de vida.',
    locations: [
      {
        name: 'La Casita del Adolescente – Hospital Regional de Loreto (Punchana)',
        detail: 'Ubicada al costado del consultorio de Ginecología (solicitar cita gratuita en Admisión).',
      },
      {
        name: 'Centros de Salud de la Red de Salud Maynas / GERESA Loreto',
        detail:
          'Disponibles en los principales centros de salud de Iquitos, Punchana, Belén y San Juan Bautista (ej. C.S. Moronacocha, C.S. Bellavista Nanay, C.S. San Juan, C.S. Cardozo).',
      },
      {
        name: 'EsSalud Iquitos',
        detail: 'Módulo de atención al adolescente en el Policlínico Iquitos (Av. del Ejército 1675) y CAP III Metropolitano.',
      },
    ],
  },
  linea100: {
    badge: 'Consejería 24/7 • Gratis en Loreto',
    accent: 'purpura',
    title: 'Línea 100 – Orientación y Convivencia',
    howItWorks: 'Marca gratis el 100 desde cualquier teléfono fijo o celular en Loreto.',
    provides:
      'Contención emocional, orientación psicológica y asesoría legal confidencial las 24 horas sobre violencia familiar, violencia contra la mujer, maltrato infantil o conflictos de convivencia.',
    referral:
      'En casos de riesgo o emergencia en Maynas, el equipo deriva directamente al Servicio de Atención Urgente (SAU) o a los Centros Emergencia Mujer (CEM) de Iquitos, Punchana, Belén y San Juan Bautista.',
    primaryPhone: '100',
  },
  chat100: {
    badge: 'Chat en Línea • MIMP',
    accent: 'celeste',
    title: 'Chat 100 – Consejería Digital',
    url: 'https://chat100.warminan.gob.pe',
    urlDisplay: 'chat100.warminan.gob.pe',
    steps: [
      'Entra desde tu celular o computadora a chat100.warminan.gob.pe.',
      'Completa un breve formulario inicial (puedes usar un seudónimo para mantener tu anonimato).',
      'Inicia la conversación en tiempo real con un especialista del Programa Nacional Warmi Ñan / Aurora (MIMP).',
    ],
    scheduleAndScope:
      'Gratuito, confidencial y disponible las 24 horas. Ideal para jóvenes, parejas o padres en Iquitos que prefieren escribir en lugar de llamar por teléfono.',
  },
};

export const QUIZ_DATA = [
  {
    question: '¿Qué práctica cotidiana fortalece más la confianza y comunicación en familia o pareja?',
    options: [
      'Revisar tareas únicamente cuando hay malas notas.',
      'Compartir al menos una comida o charla diaria sin pantallas escuchando con atención.',
      'Evitar hablar de emociones para no perder tiempo.',
    ],
    correct: 1,
    explanation:
      '¡Exacto! El diálogo cotidiano sin pantallas crea vínculos de corazón que acompañan el desarrollo saludable en todas las edades.',
  },
  {
    question: '¿Qué significa practicar la crianza positiva con firmeza amable?',
    options: [
      'Establecer normas claras explicando su propósito con serenidad y respeto.',
      'Dejar que niñas y niños hagan todo sin límites.',
      'Imponer reglas mediante gritos sin escuchar sus opiniones.',
    ],
    correct: 0,
    explanation:
      '¡Muy bien! Unir calidez afectiva con límites claros desarrolla responsabilidad, empatía y seguridad emocional.',
  },
  {
    question: '¿Por qué es importante el descanso adecuado y limitar pantallas antes de dormir?',
    options: [
      'Solo importa en los bebés.',
      'Porque el buen sueño favorece la memoria, el crecimiento físico y el equilibrio emocional.',
      'No tiene relación con el ánimo diario.',
    ],
    correct: 1,
    explanation:
      '¡Correcto! Dormir bien mejora la atención en la escuela, la paciencia en casa y la salud integral.',
  },
  {
    question: '¿Cuál es un ejemplo de comunicación asertiva ("Mensaje Yo") en el hogar?',
    options: [
      '"¡Tú nunca ordenas nada en esta casa!"',
      '"Me siento cansada/o cuando queda pendiente la cocina; organicemos los turnos de esta semana."',
      'Quedarse en silencio esperando que los demás adivinen qué ocurre.',
    ],
    correct: 1,
    explanation:
      '¡Excelente! Expresar cómo te sientes y proponer un acuerdo concreto facilita la cooperación.',
  },
  {
    question: '¿Qué servicio gratuito brinda orientación psicológica y emocional las 24 horas en Iquitos - Loreto?',
    options: [
      'La Línea 113 (Opción 5) del MINSA, junto con los Centros de Salud Mental Comunitarios y DEMUNA Maynas.',
      'No existen servicios gratuitos de orientación.',
      'Solo atienden una vez al mes.',
    ],
    correct: 0,
    explanation:
      '¡Genial! En Iquitos y toda la región Loreto cuentas con orientación gratuita las 24 horas en la Línea 113 (Opción 5) y atención local en DEMUNA y Centros de Salud.',
  },
];

export const RESOURCES_CONTENT = {
  asertividad: {
    title: 'VinCora - Guía Práctica de Diálogo',
    subtitle: 'Comunicación afectiva y acuerdos sin culpas',
    filename: 'VinCora_Guia_Dialogo.txt',
    content: `VINCORA - VÍNCULOS DE CORAZÓN • IQUITOS, LORETO, PERÚ
=========================================================
GUÍA DE DIÁLOGO Y COMUNICACIÓN AFECTIVA
=========================================================

1. TÉCNICA DEL "MENSAJE YO"
Expresa lo que sientes y necesitas sin culpar:
- "Yo siento [emoción] cuando ocurre [situación concreta] y propongo [acuerdo]."
Ejemplo: "Me siento cansada/o cuando queda pendiente la cocina; organicemos juntos los turnos de la semana."

2. LÍMITES CLAROS CON AFECTO
- Explica el propósito de las normas con serenidad y coherencia.
- Escucha las ideas de niñas, niños y adolescentes para construir acuerdos compartidos.

3. ESCUCHA ACTIVA SIN PANTALLAS
- Dediquen 15 a 20 minutos diarios a conversar mirando a los ojos, sin teléfonos ni televisor.
- Validen las emociones antes de dar consejos.

Orientación gratuita en Loreto - Perú: Línea 113 (Opción 5) / DEMUNA Maynas.`,
  },
  crianza: {
    badge: 'Para Familias y Parejas • Crianza Positiva',
    title: 'Guía de Crianza Positiva y Rutinas Saludables',
    desc: 'Actividades y hábitos diarios para fortalecer la autoestima, el descanso y la curiosidad en casa.',
    filename: 'VinCora_Guia_Crianza_Positiva.txt',
    accent: 'coral',
    content: `VINCORA - VÍNCULOS DE CORAZÓN • IQUITOS, LORETO, PERÚ
=========================================================
GUÍA DE CRIANZA POSITIVA Y DESARROLLO SALUDABLE
=========================================================

1. RUTINAS QUE BRINDAN SEGURIDAD
- Mantengan horarios regulares de alimentación nutritiva, estudio, juego y descanso.
- Apaguen pantallas 45 minutos antes de dormir para mejorar la calidad del sueño.

2. EDUCACIÓN EMOCIONAL EN CASA
- Ayuda a niñas y niños a poner nombre a lo que sienten (alegría, tristeza, frustración, calma).
- Practiquen juntos la respiración 4-4-4 en momentos de tensión.

3. AUTONOMÍA Y EXPLORACIÓN LIBRE
- Asigna responsabilidades acordes a su edad (ordenar útiles, cuidar plantas, poner la mesa).
- Impulsa su curiosidad en ciencia, arte, deporte y lectura sin prejuicios.`,
  },
  docentes: {
    badge: 'Para Docentes • Tutoría Escolar',
    title: 'Taller de Aula: Habilidades Socioemocionales y Vínculos',
    desc: 'Sesión educativa paso a paso (45 min) para fomentar empatía, escucha activa y metas personales.',
    filename: 'VinCora_Taller_Aula_Desarrollo_Saludable.txt',
    accent: 'turquesa',
    content: `VINCORA - VÍNCULOS DE CORAZÓN • IQUITOS, LORETO, PERÚ
=========================================================
TALLER DE AULA PARA DOCENTES Y TUTORES (45 MINUTOS)
TEMA: HABILIDADES SOCIOEMOCIONALES Y VÍNCULOS DE CORAZÓN
=========================================================

OBJETIVO:
Que las y los estudiantes identifiquen hábitos cotidianos que fortalecen su autoestima, comunicación y proyecto de vida.

DESARROLLO DE LA SESIÓN:
1. Inicio (10 min): Dinámica de respiración consciente y pregunta disparadora: "¿Qué hace que un hogar o aula se sienta un lugar seguro y alegre?".
2. Actividad Central (25 min): En equipos, analizan tarjetas de situaciones cotidianas (tiempo sin pantallas, escucha activa, manejo de frustración, metas personales) y proponen acuerdos prácticos.
3. Cierre y Compromiso (10 min): Cada estudiante escribe una acción positiva para compartir esta semana y conoce los espacios de orientación en Iquitos - Loreto (Tutoría escolar, DEMUNA Maynas y Línea 113 Opción 5).`,
  },
  pacto: {
    badge: 'Acuerdo del Hogar • VinCora',
    title: 'Pacto de Vínculos de Corazón y Corresponsabilidad',
    desc: 'Plantilla imprimible para organizar tareas compartidas, horas sin pantallas y tiempo recreativo.',
    filename: 'VinCora_Pacto_Vinculos_Corazon.txt',
    accent: 'celeste',
    content: `VINCORA - VÍNCULOS DE CORAZÓN • IQUITOS, LORETO, PERÚ
=========================================================
PACTO DE VÍNCULOS DE CORAZÓN Y CORRESPONSABILIDAD
=========================================================

Nos comprometemos a crecer juntos con alegría, respeto y equilibrio:

1. DISTRIBUCIÓN DE RUTINAS SEMANALES:
- Preparación de alimentos saludables y cocina: ______________________
- Orden y limpieza de sala, baños y áreas comunes: _________________
- Lavado y cuidado de ropa: _________________________________________
- Compras del mercado y gestiones: __________________________________
- Acompañamiento escolar y lectura compartida: ______________________

2. ACUERDOS DE TIEMPO DE CALIDAD Y DESCANSO:
- Compartiremos al menos una comida diaria sin celulares ni televisor.
- Respetaremos los horarios de sueño y descanso de cada integrante.
- Dedicaremos un espacio semanal al juego, deporte o recreación.

Firmas de compromiso:
___________________________      ___________________________`,
  },
};

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    category: 'Familias',
    title: 'Círculos de Diálogo en Maynas',
    place: 'Iquitos Centro',
    desc: 'Encuentros participativos donde madres, padres e hijos practican la escucha activa sin pantallas.',
    theme: 'purpura',
  },
  {
    id: 'gal-2',
    category: 'Escuelas',
    title: 'Pausa de Calma en el Aula',
    place: 'Punchana, Loreto',
    desc: 'Docentes y estudiantes comparten ejercicios de respiración 4-4-4 antes de iniciar la jornada escolar.',
    theme: 'turquesa',
  },
  {
    id: 'gal-3',
    category: 'Juventud',
    title: 'Proyecto de Vida Adolescente',
    place: 'San Juan Bautista',
    desc: 'Espacios seguros para que jóvenes exploren sus talentos artísticos, científicos y deportivos.',
    theme: 'celeste',
  },
  {
    id: 'gal-4',
    category: 'Comunidad',
    title: 'Juegos Tradicionales Amazónicos',
    place: 'Belén, Iquitos',
    desc: 'Jornadas dominicales de recreación libre para fortalecer la alegría y la convivencia vecinal.',
    theme: 'coral',
  },
  {
    id: 'gal-5',
    category: 'Parejas',
    title: 'Taller de Corresponsabilidad',
    place: 'Iquitos Metropolitano',
    desc: 'Dinámicas prácticas para repartir con justicia las tareas del cuidado y proteger el descanso.',
    theme: 'rosa',
  },
  {
    id: 'gal-6',
    category: 'Red Local',
    title: 'Feria de Bienestar y Salud',
    place: 'Plaza 28 de Julio, Iquitos',
    desc: 'Articulación informativa con DEMUNA Maynas, CSMC y la Línea 113 para acercar orientación gratuita.',
    theme: 'menta',
  },
];

export const TESTIMONIALS_DATA = [
  {
    id: 't1',
    name: 'Marisol Panduro',
    role: 'Madre de familia • Punchana, Iquitos',
    initials: 'MP',
    accent: 'coral',
    quote:
      'El Simulador de Equilibrio y el Pacto del Hogar nos ayudaron en casa a conversar sin discusiones sobre los turnos de limpieza y el tiempo con nuestros hijos.',
  },
  {
    id: 't2',
    name: 'Prof. Carlos Vela',
    role: 'Docente tutor • San Juan Bautista',
    initials: 'CV',
    accent: 'turquesa',
    quote:
      'Descargué el taller de habilidades socioemocionales para mis estudiantes de secundaria y usamos la Pausa de Calma antes de los exámenes. El ambiente del aula cambió por completo.',
  },
  {
    id: 't3',
    name: 'Lucía y Andrés Rengifo',
    role: 'Pareja participante • Iquitos Centro',
    initials: 'LA',
    accent: 'purpura',
    quote:
      'Aprender la técnica del "Mensaje Yo" nos dio herramientas claras para escucharnos con paciencia incluso en semanas de mucho trabajo. Sentimos más cercanía y calma.',
  },
];

