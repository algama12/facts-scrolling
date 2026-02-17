export type Category = 'dev' | 'mindset' | 'running' | 'cycling';

export interface Fact {
  id: number;
  category: Category;
  title: string;
  content: string;
  source?: string;
}

export const categoryConfig: Record<Category, { label: string; icon: string; gradient: string }> = {
  dev: {
    label: 'Dev',
    icon: '💻',
    gradient: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
  },
  mindset: {
    label: 'Mindset',
    icon: '🧠',
    gradient: 'linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)',
  },
  running: {
    label: 'Running',
    icon: '🏃',
    gradient: 'linear-gradient(135deg, #1b4332, #2d6a4f, #40916c)',
  },
  cycling: {
    label: 'Cycling',
    icon: '🚴',
    gradient: 'linear-gradient(135deg, #7f2039, #b5305e, #d4507a)',
  },
};

export const facts: Fact[] = [
  // === DEV ===
  {
    id: 1,
    category: 'dev',
    title: 'Git bisect',
    content:
      '"git bisect" usa búsqueda binaria para encontrar el commit que introdujo un bug. Puede revisar miles de commits en ~10 pasos. Úsalo con "git bisect start", marca "good" y "bad", y deja que Git haga la magia.',
  },
  {
    id: 2,
    category: 'dev',
    title: 'El principio YAGNI',
    content:
      '"You Aren\'t Gonna Need It" — No escribas código para funcionalidades que crees que necesitarás en el futuro. El 80% de las features anticipadas nunca se usan. Escribe solo lo que necesitas AHORA.',
  },
  {
    id: 3,
    category: 'dev',
    title: 'TypeScript Trick',
    content:
      'Usa "satisfies" en TypeScript para validar tipos sin perder la inferencia. Por ejemplo: const config = { port: 3000 } satisfies Config — valida el tipo pero mantiene el tipo literal.',
  },
  {
    id: 4,
    category: 'dev',
    title: 'La regla del Boy Scout',
    content:
      '"Deja el código más limpio de como lo encontraste." Cada vez que toques un archivo, haz una pequeña mejora: renombra una variable confusa, extrae una función, añade un tipo. Con el tiempo, la calidad mejora exponencialmente.',
  },
  {
    id: 5,
    category: 'dev',
    title: 'console.table()',
    content:
      '¿Sigues usando console.log para arrays y objetos? Prueba console.table() — muestra los datos en una tabla formateada en la consola. Ideal para debugging de arrays de objetos.',
  },
  {
    id: 6,
    category: 'dev',
    title: 'El coste del context switching',
    content:
      'Los estudios muestran que después de una interrupción, un programador tarda una media de 23 minutos en volver al mismo nivel de concentración. Protege tus bloques de deep work.',
  },
  {
    id: 7,
    category: 'dev',
    title: 'Rubber Duck Debugging',
    content:
      'Explica tu código línea a línea a un pato de goma (o cualquier objeto). El acto de verbalizar el problema te obliga a pensar diferente y frecuentemente revela el bug. Técnica real usada en la industria.',
  },
  {
    id: 8,
    category: 'dev',
    title: 'CSS :has() selector',
    content:
      'El "parent selector" que CSS nunca tuvo. Con :has() puedes seleccionar un padre basándote en sus hijos: div:has(> img) selecciona cualquier div que contenga directamente una imagen. Ya soportado en todos los navegadores modernos.',
  },
  {
    id: 9,
    category: 'dev',
    title: 'Ley de Hofstadter',
    content:
      '"Siempre lleva más tiempo del que esperas, incluso cuando tienes en cuenta la Ley de Hofstadter." Aplica esto a tus estimaciones de desarrollo: multiplica tu estimación por 2 o 3.',
  },
  {
    id: 10,
    category: 'dev',
    title: 'Array.at() en JavaScript',
    content:
      '¿Cansado de arr[arr.length - 1] para el último elemento? Usa arr.at(-1). El método .at() acepta índices negativos. arr.at(-2) te da el penúltimo. Limpio y legible.',
  },

  // === MINDSET ===
  {
    id: 11,
    category: 'mindset',
    title: 'La regla de los 2 minutos',
    content:
      'Si una tarea toma menos de 2 minutos, hazla inmediatamente. No la apuntes, no la pospongas. Este simple hábito de David Allen elimina la acumulación de pequeñas tareas que generan estrés.',
  },
  {
    id: 12,
    category: 'mindset',
    title: 'Mentalidad de crecimiento',
    content:
      '"El talento no es fijo." — Carol Dweck descubrió que las personas que creen que pueden mejorar sus habilidades (growth mindset) consistentemente superan a quienes creen que el talento es innato.',
  },
  {
    id: 13,
    category: 'mindset',
    title: 'La técnica Pomodoro',
    content:
      '25 minutos de enfoque total + 5 minutos de descanso. Cada 4 pomodoros, un descanso largo de 15-30 min. Simple pero efectivo: tu cerebro funciona mejor en sprints con pausas que en maratones sin descanso.',
  },
  {
    id: 14,
    category: 'mindset',
    title: 'Efecto compuesto',
    content:
      'Mejorar un 1% cada día = ser 37 veces mejor en un año. Empeorar un 1% cada día = llegar casi a cero. Los pequeños hábitos diarios no se suman, se multiplican. — Atomic Habits, James Clear.',
  },
  {
    id: 15,
    category: 'mindset',
    title: 'Parálisis por análisis',
    content:
      'Tomar una decisión imperfecta y ajustar es casi siempre mejor que esperar a la decisión perfecta. El coste de no decidir suele ser mayor que el coste de equivocarse. Acción > perfección.',
  },
  {
    id: 16,
    category: 'mindset',
    title: 'Deep Work',
    content:
      'Cal Newport demostró que 4 horas de trabajo profundo sin distracciones producen más que 8 horas de trabajo superficial interrumpido. Pon el móvil en otro cuarto. Cierra Slack. Enfócate.',
  },
  {
    id: 17,
    category: 'mindset',
    title: 'La regla 5-4-3-2-1',
    content:
      'Cuando no quieras empezar algo, cuenta 5-4-3-2-1 y actúa. Mel Robbins descubrió que si no actúas en 5 segundos, tu cerebro mata la intención. El countdown interrumpe el patrón de procrastinación.',
  },
  {
    id: 18,
    category: 'mindset',
    title: 'Journaling de 5 minutos',
    content:
      'Escribe cada mañana: 3 cosas por las que estás agradecido, 3 cosas que harían genial el día, y 1 afirmación. Por la noche: 3 cosas increíbles que pasaron y 1 cosa que mejorar. Cambia tu perspectiva.',
  },
  {
    id: 19,
    category: 'mindset',
    title: 'Ley de Parkinson',
    content:
      '"El trabajo se expande hasta llenar el tiempo disponible." Si te das una semana para una tarea de 2 horas, tardarás una semana. Pon deadlines agresivos (pero realistas) y verás cómo tu productividad se dispara.',
  },
  {
    id: 20,
    category: 'mindset',
    title: 'El poder del "todavía"',
    content:
      'Cambia "No sé hacer esto" por "No sé hacer esto TODAVÍA". Una sola palabra transforma una limitación en un camino de aprendizaje. Tu cerebro responde diferente a cada frase.',
  },

  // === RUNNING ===
  {
    id: 21,
    category: 'running',
    title: 'La regla del 80/20',
    content:
      'El 80% de tu kilometraje semanal debe ser a ritmo fácil (puedes mantener una conversación). Solo el 20% a alta intensidad. Los corredores de élite siguen esta regla. Correr siempre fuerte = lesiones + estancamiento.',
  },
  {
    id: 22,
    category: 'running',
    title: 'Cadencia óptima',
    content:
      'La cadencia ideal ronda los 180 pasos/minuto. Una cadencia más alta reduce el impacto en articulaciones un 20% y mejora la eficiencia. No hace falta cambiarla de golpe: incrementa 5% cada semana.',
  },
  {
    id: 23,
    category: 'running',
    title: 'Regla del 10%',
    content:
      'Nunca aumentes tu volumen semanal más de un 10% respecto a la semana anterior. Es la regla de oro para prevenir lesiones. Tu sistema cardiovascular se adapta rápido, pero tendones y huesos necesitan más tiempo.',
  },
  {
    id: 24,
    category: 'running',
    title: 'Respiración rítmica',
    content:
      'Prueba la respiración 3:2 — inhala durante 3 pasos, exhala durante 2. Este patrón impar hace que alternes el pie de impacto en cada exhalación, distribuyendo mejor el estrés entre ambos lados del cuerpo.',
  },
  {
    id: 25,
    category: 'running',
    title: 'El muro del maratón',
    content:
      'El "muro" del km 30 ocurre porque tu cuerpo agota el glucógeno muscular. Tu cuerpo almacena ~2000 kcal en glucógeno pero un maratón quema ~2600. Solución: entrenamiento de larga distancia + nutrición durante la carrera.',
  },
  {
    id: 26,
    category: 'running',
    title: 'Supercompensación',
    content:
      'No mejoras DURANTE el entrenamiento, sino DESPUÉS. El descanso es cuando tu cuerpo se adapta y se hace más fuerte. Sin descanso adecuado, acumulas fatiga sin mejora. Planifica días de descanso como parte del entrenamiento.',
  },
  {
    id: 27,
    category: 'running',
    title: 'Fortalecimiento de core',
    content:
      '15 minutos de core 3 veces por semana reduce lesiones de running un 50%. Plancha, puente de glúteos, y clamshell son los tres ejercicios más efectivos. Tu core estabiliza la pelvis durante la carrera.',
  },
  {
    id: 28,
    category: 'running',
    title: 'Hidratación inteligente',
    content:
      'No esperes a tener sed para beber. Cuando sientes sed, ya tienes un 2% de deshidratación y tu rendimiento ha caído un 10-20%. En carreras largas: 150-250ml cada 15-20 minutos.',
  },
  {
    id: 29,
    category: 'running',
    title: 'Eliud Kipchoge',
    content:
      'Kipchoge rompió la barrera de las 2 horas en maratón (1:59:40). Su filosofía: "No es la pierna, no es el brazo, no es el corazón — es la mente." Entrena tu mente como entrenas tu cuerpo.',
  },
  {
    id: 30,
    category: 'running',
    title: 'Negative split',
    content:
      'Correr la segunda mitad más rápida que la primera es la estrategia de carrera más eficiente. Empieza conservador, calienta el motor, y acelera cuando tu cuerpo esté listo. Los récords mundiales se corren así.',
  },

  // === CYCLING ===
  {
    id: 31,
    category: 'cycling',
    title: 'Cadencia en ciclismo',
    content:
      'Una cadencia de 85-95 rpm es más eficiente que pedalear "a lo bruto" con desarrollos duros. Alta cadencia = menos estrés muscular, más trabajo cardiovascular. Chris Froome revolucionó el Tour con alta cadencia.',
  },
  {
    id: 32,
    category: 'cycling',
    title: 'FTP: tu número mágico',
    content:
      'El Functional Threshold Power (FTP) es la potencia máxima que puedes mantener 1 hora. Es la base de todo entrenamiento por zonas. Haz un test de 20 min y multiplica por 0.95. Entrena con datos, mejora con datos.',
  },
  {
    id: 33,
    category: 'cycling',
    title: 'Drafting: la ciencia',
    content:
      'Ir a rueda de otro ciclista ahorra entre un 30-40% de energía. A 40 km/h, el 90% de tu esfuerzo va contra la resistencia del aire. En pelotón puedes ahorrar hasta un 40%. Por eso las escapadas rara vez sobreviven.',
  },
  {
    id: 34,
    category: 'cycling',
    title: 'Bike fitting',
    content:
      'Un bike fitting profesional puede mejorar tu potencia un 5-10% y prevenir lesiones. La diferencia de 5mm en la altura del sillín puede significar dolor de rodilla o pedaleo perfecto. Es la mejor inversión en ciclismo.',
  },
  {
    id: 35,
    category: 'cycling',
    title: 'Nutrición en ruta',
    content:
      'La regla: 60-90g de carbohidratos por hora en rutas de más de 90 minutos. Tu cuerpo no puede absorber más. Combina glucosa + fructosa para maximizar absorción. Come ANTES de tener hambre.',
  },
  {
    id: 36,
    category: 'cycling',
    title: 'La regla de las 3 capas',
    content:
      'En invierno viste con 3 capas: base (transpira), media (aísla), exterior (protege del viento/lluvia). Mejor tener frío los primeros 10 minutos que sobrecalentarte los siguientes 50. Si sales cómodo, llevas demasiado.',
  },
  {
    id: 37,
    category: 'cycling',
    title: 'Pedaleo redondo',
    content:
      'No solo empujes hacia abajo. Piensa en "raspar barro de la suela" al final del pedalazo y en "levantar la rodilla" al subir. Un pedaleo completo usa más grupos musculares y es más eficiente.',
  },
  {
    id: 38,
    category: 'cycling',
    title: 'Presión de neumáticos',
    content:
      'Más presión ≠ más rápido. La ciencia moderna demuestra que neumáticos más anchos a menor presión ruedan más rápido sobre asfalto real (no liso). En carretera: 28mm a 5-6 bar es más rápido que 23mm a 8 bar.',
  },
  {
    id: 39,
    category: 'cycling',
    title: 'Entrenar en zona 2',
    content:
      'La zona 2 (55-75% FTP) construye tu base aeróbica y tu capacidad de quemar grasa. Los pros pasan el 80% de su tiempo aquí. Es "fácil" pero el efecto acumulado es brutal. Paciencia, la base se construye en meses.',
  },
  {
    id: 40,
    category: 'cycling',
    title: 'Tadej Pogačar',
    content:
      'Pogačar ganó su primer Tour de France en 2020 con 21 años, remontando en la última contrarreloj. Su VO2max estimado: ~90 ml/kg/min. Entrena en altitud y combina explosividad con resistencia. La nueva era del ciclismo.',
  },
];
