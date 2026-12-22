/**
 * Catálogo de rubros de servicio (veterinaria, odontología, estética, taller, etc.).
 * Cada rubro define: copy de la herramienta de pedido, servicios con sus campos, recorridos y preguntas frecuentes.
 * Lógica y textos puros, compartidos entre servidor y cliente. Los textos son orientativos:
 * se ajustan con la información real del cliente (ver aviso en el pie de cada demo).
 */

export interface CampoS {
  id: string;
  label: string;
  tipo: 'text' | 'select';
  placeholder?: string;
  opciones?: string[];
}

export interface ServicioDef {
  label: string;
  hint: string;
  resumen: string;
  incluye: string[];
  /** Cómo se coordina (reemplaza a "tiempos habituales" en este tipo de rubro) */
  coordina: string;
  campos: CampoS[];
  recorrido: { caso: string; tramite: string; duracion: string };
}

export type Pedido = 'turno' | 'presupuesto' | 'consulta';

export interface Faq {
  p: string;
  r: string;
}

export interface RubroServicio {
  id: string;
  pedido: Pedido;
  /** Frase para el titular: [antes, destacado, después] */
  titular: (zona: string) => [string, string, string];
  bajada: (lista: string) => string;
  asideTitulo: string;
  asideAria: string;
  servicios: Record<string, ServicioDef>;
  defecto: string[];
  faq: Faq[];
}

/* ───────────── Copy de la herramienta, según el tipo de pedido ───────────── */
export interface TextosPedido {
  cta: string;
  accionServicio: string;
  navTool: string;
  label: string;
  titulo: string;
  nota: string;
  salida: string;
  fichaClave: string;
  fichaValor: string;
  atencion: string;
  coordina: string;
  intro: string;
  cierre: string;
  enviar: string;
  otro: string;
  listo: string;
  listoNota: string;
  demoNota: string;
  contexto: string;
  tabla: string;
}

export const TEXTOS_PEDIDO: Record<Pedido, TextosPedido> = {
  turno: {
    cta: 'Pedir turno',
    accionServicio: 'Pedir turno para esto',
    navTool: 'Pedir turno',
    label: 'Pedido de turno',
    titulo: 'Pida su turno en tres pasos',
    nota: 'Una forma rápida de pedir turno, sin llamadas ni formularios largos.',
    salida: 'Al final ve su pedido completo y lo envía por WhatsApp con un toque, sin volver a escribir nada.',
    fichaClave: 'Pedido de turno',
    fichaValor: 'En tres pasos, por WhatsApp',
    atencion: 'Turnos por WhatsApp',
    coordina: 'su turno',
    intro: 'Quiero pedir un turno',
    cierre: '¿Me confirman disponibilidad? Gracias.',
    enviar: 'Armar mi pedido de turno',
    otro: 'Pedir otro turno',
    listo: 'Tenemos todo para coordinar su turno.',
    listoNota: 'Con estos datos coordinamos día y horario con usted. Sin compromiso.',
    demoNota: 'Demo: en la versión final el pedido también queda registrado en una agenda para no perder ningún turno.',
    contexto: 'Solicitud lista',
    tabla: 'Servicio',
  },
  presupuesto: {
    cta: 'Pedir presupuesto',
    accionServicio: 'Pedir presupuesto para esto',
    navTool: 'Pedir presupuesto',
    label: 'Pedido de presupuesto',
    titulo: 'Pida su presupuesto en tres pasos',
    nota: 'Una forma rápida de pedir precio y turno, sin llamadas ni formularios largos.',
    salida: 'Al final ve su pedido completo y lo envía por WhatsApp con un toque, sin volver a escribir nada.',
    fichaClave: 'Pedido de presupuesto',
    fichaValor: 'En tres pasos, por WhatsApp',
    atencion: 'Pedidos por WhatsApp',
    coordina: 'su presupuesto',
    intro: 'Quiero pedir un presupuesto',
    cierre: '¿Me pasan precio y disponibilidad? Gracias.',
    enviar: 'Armar mi pedido de presupuesto',
    otro: 'Pedir otro presupuesto',
    listo: 'Tenemos todo para presupuestar.',
    listoNota: 'Con estos datos preparan el presupuesto y coordinan con usted. Sin compromiso.',
    demoNota: 'Demo: en la versión final el pedido también queda registrado para hacer seguimiento y no perder ningún presupuesto.',
    contexto: 'Solicitud lista',
    tabla: 'Servicio',
  },
  consulta: {
    cta: 'Pedir una consulta',
    accionServicio: 'Consultar por esto',
    navTool: 'Consultar',
    label: 'Consulta inicial',
    titulo: 'Cuéntenos qué necesita en tres pasos',
    nota: 'Una forma ordenada de empezar la consulta, antes de escribirle al estudio.',
    salida: 'Al final ve su consulta completa y la envía por WhatsApp con un toque, sin volver a escribir nada.',
    fichaClave: 'Primera consulta',
    fichaValor: 'En tres pasos, por WhatsApp',
    atencion: 'Consultas por WhatsApp',
    coordina: 'una consulta',
    intro: 'Quiero hacer una consulta',
    cierre: '¿Cómo seguimos? Gracias.',
    enviar: 'Armar mi consulta',
    otro: 'Hacer otra consulta',
    listo: 'Tenemos todo para empezar.',
    listoNota: 'Con estos datos pueden orientarlo mejor desde el primer mensaje. Sin compromiso.',
    demoNota: 'Demo: en la versión final la consulta también queda registrada para hacer seguimiento y no perder ningún contacto.',
    contexto: 'Consulta lista',
    tabla: 'Tema',
  },
};

/* ───────────── Helpers de campos ───────────── */
const txt = (id: string, label: string, placeholder: string): CampoS => ({ id, label, tipo: 'text', placeholder });
const sel = (id: string, label: string, opciones: string[]): CampoS => ({ id, label, tipo: 'select', opciones });

const MASCOTA = sel('mascota', 'Mascota', ['Perro', 'Gato', 'Otro animal']);
const URGENCIA = (op: string[]) => sel('urgencia', 'Cuándo le gustaría', op);
const CUANDO = URGENCIA(['Lo antes posible', 'En los próximos días', 'Sin apuro']);

/* ───────────── Veterinaria ───────────── */
const VETERINARIA: RubroServicio = {
  id: 'veterinaria',
  pedido: 'turno',
  titular: (z) => ['Atención veterinaria ', 'cercana', z ? ` para su mascota en ${z}.` : ' para su mascota.'],
  bajada: (l) => `Turnos y consultas para ${l}. Pida el suyo por WhatsApp y cuéntenos de su mascota.`,
  asideTitulo: 'Servicios',
  asideAria: 'Datos de la veterinaria',
  defecto: ['consulta', 'vacunacion', 'cirugia'],
  servicios: {
    consulta: {
      label: 'Consulta clínica',
      hint: 'Control, síntomas o seguimiento',
      resumen: 'Revisión de su mascota para detectar a tiempo y tratar lo que haga falta.',
      incluye: ['Control general y de peso', 'Consulta por síntomas o malestar', 'Seguimiento de tratamientos', 'Indicaciones claras para el hogar'],
      coordina: 'Turno a coordinar por WhatsApp · Consulte por casos que no pueden esperar',
      campos: [MASCOTA, txt('motivo', 'Motivo de la consulta', 'Ej: control, vómitos, cojera')],
      recorrido: { caso: 'Control de un cachorro', tramite: 'Revisión general y plan de vacunas', duracion: 'Una consulta' },
    },
    vacunacion: {
      label: 'Vacunación y desparasitación',
      hint: 'Plan de vacunas al día',
      resumen: 'Plan de vacunas y antiparasitarios según la edad y el estilo de vida de su mascota.',
      incluye: ['Vacunas de cachorros y refuerzos anuales', 'Desparasitación interna y externa', 'Libreta sanitaria', 'Recordatorio de próximos refuerzos'],
      coordina: 'Turno a coordinar por WhatsApp',
      campos: [MASCOTA, sel('edad', 'Edad aproximada', ['Menos de 1 año', '1 a 7 años', 'Más de 7 años'])],
      recorrido: { caso: 'Refuerzo anual de un perro adulto', tramite: 'Aplicación y libreta al día', duracion: 'Una consulta' },
    },
    cirugia: {
      label: 'Castraciones y cirugías',
      hint: 'Con estudios previos y control',
      resumen: 'Cirugías programadas con evaluación previa y seguimiento después de la intervención.',
      incluye: ['Castración de perros y gatos', 'Evaluación y estudios previos', 'Cuidados y alta con indicaciones', 'Control de puntos'],
      coordina: 'Evaluación previa y fecha a coordinar por WhatsApp',
      campos: [MASCOTA, sel('cirugia', 'Qué necesita', ['Castración', 'Otra cirugía', 'Quiero que me asesoren'])],
      recorrido: { caso: 'Castración programada de una gata', tramite: 'Evaluación, cirugía y control', duracion: 'Fecha a coordinar' },
    },
    peluqueria: {
      label: 'Peluquería y baño',
      hint: 'Baño, corte y cuidado del pelaje',
      resumen: 'Baño y corte según el tamaño y el pelaje, con cuidado de uñas y oídos.',
      incluye: ['Baño y secado', 'Corte según raza y pelaje', 'Corte de uñas y limpieza de oídos', 'Cepillado y deslanado'],
      coordina: 'Turno a coordinar por WhatsApp',
      campos: [sel('mascota', 'Mascota', ['Perro chico', 'Perro mediano', 'Perro grande', 'Gato']), sel('servicio', 'Qué necesita', ['Baño', 'Corte', 'Baño y corte'])],
      recorrido: { caso: 'Baño y corte de un perro mediano', tramite: 'Turno, baño, corte y entrega', duracion: 'Medio día' },
    },
    petshop: {
      label: 'Pet shop',
      hint: 'Alimento, accesorios y farmacia',
      resumen: 'Todo lo del día a día de su mascota en un solo lugar, con asesoramiento al elegir.',
      incluye: ['Alimento balanceado', 'Accesorios, camas y juguetes', 'Antiparasitarios y productos veterinarios', 'Consulta de disponibilidad por WhatsApp'],
      coordina: 'Consulta de productos por WhatsApp',
      campos: [MASCOTA, txt('producto', 'Qué está buscando', 'Ej: alimento para cachorro')],
      recorrido: { caso: 'Alimento y accesorios para un cachorro', tramite: 'Consulta, reserva y retiro', duracion: 'En el día' },
    },
    ecografias: {
      label: 'Ecografías',
      hint: 'Estudio por imágenes con turno',
      resumen: 'Estudio por imágenes que complementa la consulta clínica y ayuda a definir el tratamiento.',
      incluye: ['Ecografía abdominal', 'Control de gestación', 'Informe para el veterinario tratante', 'Turno previo'],
      coordina: 'Turno previo a coordinar por WhatsApp',
      campos: [MASCOTA, txt('motivo', 'Motivo del estudio', 'Ej: control, indicación del veterinario')],
      recorrido: { caso: 'Ecografía de control', tramite: 'Turno, estudio e informe', duracion: 'Una visita' },
    },
  },
  faq: [
    { p: '¿Cómo pido un turno?', r: 'Elija el servicio en esta página, cuéntenos de su mascota y le armamos el mensaje listo para enviar por WhatsApp. Coordinamos día y horario con usted.' },
    { p: '¿Qué conviene llevar a la primera consulta?', r: 'La libreta sanitaria o cualquier estudio anterior, y una lista de lo que notó: desde cuándo, qué come, cómo está de ánimo. Ayuda mucho al veterinario.' },
    { p: '¿Atienden perros y gatos?', r: 'Consulte por WhatsApp por el tipo de animal. Si es una especie poco común, avisamos antes de que viaje.' },
    { p: '¿Puedo consultar por un caso que no puede esperar?', r: 'Escriba o llame y cuéntenos lo que pasa. Le indicamos cómo seguir y, si hace falta, a dónde acudir.' },
  ],
};

/* ───────────── Odontología ───────────── */
const ODONTOLOGIA: RubroServicio = {
  id: 'odontologia',
  pedido: 'turno',
  titular: (z) => ['Odontología ', 'con turno', z ? ` y trato cercano en ${z}.` : ' y trato cercano.'],
  bajada: (l) => `Turnos para ${l}. Pida el suyo por WhatsApp y cuéntenos qué necesita.`,
  asideTitulo: 'Tratamientos',
  asideAria: 'Datos del consultorio',
  defecto: ['consulta', 'arreglos', 'estetica'],
  servicios: {
    consulta: {
      label: 'Consulta y limpieza',
      hint: 'Control y prevención',
      resumen: 'Revisión completa para detectar problemas a tiempo y mantener la boca sana.',
      incluye: ['Examen clínico y plan de tratamiento', 'Limpieza dental', 'Control de encías', 'Consejos de higiene'],
      coordina: 'Turno a coordinar por WhatsApp',
      campos: [sel('motivo', 'Motivo', ['Control de rutina', 'Dolor o molestia', 'Limpieza', 'Primera consulta']), sel('obra', 'Cobertura', ['Particular', 'Obra social o prepaga', 'Quiero consultar'])],
      recorrido: { caso: 'Control y limpieza', tramite: 'Revisión, limpieza y plan de tratamiento', duracion: 'Una consulta' },
    },
    arreglos: {
      label: 'Arreglos y caries',
      hint: 'Restauraciones y tratamiento del dolor',
      resumen: 'Tratamiento de caries y restauraciones para recuperar la pieza dental.',
      incluye: ['Diagnóstico y radiografías', 'Restauraciones', 'Tratamiento de piezas con dolor', 'Controles posteriores'],
      coordina: 'Turno a coordinar por WhatsApp',
      campos: [sel('motivo', 'Qué siente', ['Dolor', 'Pieza rota o fisurada', 'Caries a revisar', 'Otro']), CUANDO],
      recorrido: { caso: 'Arreglo de una caries', tramite: 'Diagnóstico y restauración', duracion: 'Una o dos consultas' },
    },
    ortodoncia: {
      label: 'Ortodoncia',
      hint: 'Alineación y mordida',
      resumen: 'Evaluación y tratamiento para alinear los dientes y corregir la mordida.',
      incluye: ['Evaluación inicial', 'Plan de tratamiento', 'Controles periódicos', 'Retención al terminar'],
      coordina: 'Evaluación inicial a coordinar por WhatsApp',
      campos: [sel('edad', 'Para quién', ['Adulto', 'Adolescente', 'Niño']), sel('motivo', 'Qué busca', ['Alinear dientes', 'Corregir mordida', 'Quiero que me asesoren'])],
      recorrido: { caso: 'Evaluación de ortodoncia', tramite: 'Estudio inicial y plan de tratamiento', duracion: 'Una consulta de evaluación' },
    },
    estetica: {
      label: 'Estética dental',
      hint: 'Blanqueamiento y mejoras visibles',
      resumen: 'Tratamientos para mejorar el color y la forma de los dientes, con evaluación previa.',
      incluye: ['Blanqueamiento', 'Restauraciones estéticas', 'Evaluación de la sonrisa', 'Cuidados posteriores'],
      coordina: 'Evaluación previa a coordinar por WhatsApp',
      campos: [sel('motivo', 'Qué le gustaría mejorar', ['Color', 'Forma o tamaño', 'Espacios', 'Quiero que me asesoren']), CUANDO],
      recorrido: { caso: 'Blanqueamiento dental', tramite: 'Evaluación y sesión en consultorio', duracion: 'Una o dos consultas' },
    },
    cirugia: {
      label: 'Cirugías y extracciones',
      hint: 'Con evaluación y control',
      resumen: 'Extracciones y cirugías orales con evaluación previa y seguimiento posterior.',
      incluye: ['Extracciones simples y complejas', 'Radiografías previas', 'Indicaciones posoperatorias', 'Control después de la cirugía'],
      coordina: 'Evaluación previa a coordinar por WhatsApp',
      campos: [sel('motivo', 'Qué necesita', ['Extracción', 'Muela de juicio', 'Otra cirugía', 'Quiero que me asesoren']), CUANDO],
      recorrido: { caso: 'Extracción de una muela de juicio', tramite: 'Evaluación, cirugía y control', duracion: 'Dos consultas' },
    },
    infantil: {
      label: 'Odontología para chicos',
      hint: 'Atención de niños',
      resumen: 'Atención pensada para los más chicos, con prevención y un trato tranquilo.',
      incluye: ['Primera visita y control', 'Prevención y fluor', 'Tratamiento de caries en dientes de leche', 'Orientación a los padres'],
      coordina: 'Turno a coordinar por WhatsApp',
      campos: [sel('edad', 'Edad del niño o niña', ['Menos de 3 años', '3 a 6 años', '7 a 12 años', 'Más de 12 años']), txt('motivo', 'Motivo', 'Ej: control, dolor, golpe')],
      recorrido: { caso: 'Primer control de un niño', tramite: 'Revisión y consejos de higiene', duracion: 'Una consulta' },
    },
  },
  faq: [
    { p: '¿Cómo pido un turno?', r: 'Elija el tratamiento en esta página, cuéntenos lo básico y le armamos el mensaje listo para enviar por WhatsApp. Coordinamos día y horario con usted.' },
    { p: '¿Trabajan con obras sociales o prepagas?', r: 'Escriba por WhatsApp con el nombre de su cobertura y le confirmamos si la atienden y qué trámites hacen falta.' },
    { p: '¿Cuánto cuesta la primera consulta?', r: 'Los valores los confirma el consultorio por WhatsApp según el tratamiento. Pregunte antes de venir.' },
    { p: '¿Qué hago si tengo dolor?', r: 'Cuéntenos qué siente y desde cuándo. Le indicamos cómo seguir y buscamos el primer turno posible.' },
  ],
};

/* ───────────── Kinesiología ───────────── */
const KINESIOLOGIA: RubroServicio = {
  id: 'kinesiologia',
  pedido: 'turno',
  titular: (z) => ['Rehabilitación ', 'con un plan a su medida', z ? ` en ${z}.` : '.'],
  bajada: (l) => `Turnos para ${l}. Pida el suyo por WhatsApp y cuéntenos qué le pasa.`,
  asideTitulo: 'Tratamientos',
  asideAria: 'Datos del centro de kinesiología',
  defecto: ['traumato', 'columna', 'deportiva'],
  servicios: {
    traumato: {
      label: 'Rehabilitación traumatológica',
      hint: 'Fracturas, esguinces y posoperatorios',
      resumen: 'Recuperación del movimiento después de una lesión, una fractura o una cirugía.',
      incluye: ['Evaluación inicial y objetivos', 'Rehabilitación posoperatoria', 'Ejercicios terapéuticos', 'Seguimiento de la evolución'],
      coordina: 'Evaluación inicial a coordinar por WhatsApp · Traiga la orden médica si la tiene',
      campos: [sel('zona', 'Zona afectada', ['Rodilla', 'Hombro', 'Tobillo o pie', 'Cadera', 'Mano o muñeca', 'Otra']), sel('orden', 'Orden médica', ['La tengo', 'La estoy tramitando', 'No tengo'])],
      recorrido: { caso: 'Recuperación después de un esguince', tramite: 'Evaluación y plan de sesiones', duracion: 'Varias semanas' },
    },
    columna: {
      label: 'Columna y dolor de espalda',
      hint: 'Contracturas, lumbalgia y cervicales',
      resumen: 'Tratamiento del dolor de espalda y cuello, con ejercicios para sostener la mejoría.',
      incluye: ['Evaluación postural', 'Técnicas manuales', 'Ejercicios para hacer en casa', 'Seguimiento de la evolución'],
      coordina: 'Evaluación inicial a coordinar por WhatsApp',
      campos: [sel('zona', 'Dónde le duele', ['Zona lumbar', 'Cervical', 'Dorsal', 'No sé']), sel('tiempo', 'Hace cuánto', ['Pocos días', 'Algunas semanas', 'Más de un mes'])],
      recorrido: { caso: 'Dolor lumbar persistente', tramite: 'Evaluación y plan de sesiones', duracion: 'Varias sesiones' },
    },
    deportiva: {
      label: 'Kinesiología deportiva',
      hint: 'Lesiones y vuelta a entrenar',
      resumen: 'Rehabilitación pensada para volver a entrenar y competir con menos riesgo de recaída.',
      incluye: ['Evaluación de la lesión', 'Readaptación al deporte', 'Fortalecimiento', 'Prevención de recaídas'],
      coordina: 'Evaluación inicial a coordinar por WhatsApp',
      campos: [txt('deporte', 'Deporte que practica', 'Ej: fútbol, running'), txt('lesion', 'Qué le pasó', 'Ej: desgarro, dolor de rodilla')],
      recorrido: { caso: 'Vuelta al fútbol después de una lesión', tramite: 'Evaluación y readaptación', duracion: 'Varias semanas' },
    },
    pelvico: {
      label: 'Piso pélvico',
      hint: 'Rehabilitación especializada',
      resumen: 'Rehabilitación del piso pélvico con atención cuidada y privada.',
      incluye: ['Evaluación inicial', 'Ejercicios guiados', 'Plan de sesiones', 'Seguimiento'],
      coordina: 'Evaluación inicial a coordinar por WhatsApp',
      campos: [sel('motivo', 'Motivo de consulta', ['Embarazo o posparto', 'Incontinencia', 'Dolor pélvico', 'Quiero que me asesoren']), CUANDO],
      recorrido: { caso: 'Rehabilitación posparto', tramite: 'Evaluación y plan de sesiones', duracion: 'Varias semanas' },
    },
    adultos: {
      label: 'Adultos mayores',
      hint: 'Movilidad y equilibrio',
      resumen: 'Ejercicios y tratamiento para mantener la movilidad, el equilibrio y la autonomía.',
      incluye: ['Evaluación funcional', 'Trabajo de equilibrio y fuerza', 'Prevención de caídas', 'Orientación a la familia'],
      coordina: 'Evaluación inicial a coordinar por WhatsApp',
      campos: [sel('motivo', 'Qué busca', ['Mejorar el equilibrio', 'Recuperar movilidad', 'Después de una caída', 'Quiero que me asesoren']), CUANDO],
      recorrido: { caso: 'Mejorar el equilibrio al caminar', tramite: 'Evaluación y ejercicios guiados', duracion: 'Varias semanas' },
    },
  },
  faq: [
    { p: '¿Cómo pido un turno?', r: 'Elija el tratamiento en esta página, cuéntenos lo básico y le armamos el mensaje listo para enviar por WhatsApp. Coordinamos día y horario con usted.' },
    { p: '¿Necesito orden médica?', r: 'Depende de su cobertura. Escriba por WhatsApp con el nombre de su obra social o prepaga y le indicamos qué documentación hace falta.' },
    { p: '¿Cuántas sesiones necesito?', r: 'Depende de cada caso. En la evaluación inicial se define el plan y se ajusta según cómo evolucione.' },
    { p: '¿Qué llevo a la primera sesión?', r: 'Ropa cómoda, la orden médica si la tiene y los estudios o informes que haya hecho.' },
  ],
};

/* ───────────── Estética ───────────── */
const ESTETICA: RubroServicio = {
  id: 'estetica',
  pedido: 'turno',
  titular: (z) => ['Cuidado y estética ', 'con turno', z ? ` en ${z}.` : '.'],
  bajada: (l) => `Turnos para ${l}. Reserve el suyo por WhatsApp y cuéntenos qué le gustaría.`,
  asideTitulo: 'Tratamientos',
  asideAria: 'Datos del centro de estética',
  defecto: ['facial', 'corporal', 'depilacion'],
  servicios: {
    facial: {
      label: 'Tratamientos faciales',
      hint: 'Limpieza, hidratación y cuidado',
      resumen: 'Cuidado de la piel del rostro con un tratamiento elegido según su tipo de piel.',
      incluye: ['Diagnóstico de piel', 'Limpieza profunda', 'Hidratación y nutrición', 'Recomendaciones para el hogar'],
      coordina: 'Turno a coordinar por WhatsApp',
      campos: [sel('piel', 'Tipo de piel', ['Seca', 'Grasa', 'Mixta', 'Sensible', 'No sé']), sel('objetivo', 'Qué busca', ['Limpieza', 'Hidratación', 'Manchas o marcas', 'Quiero que me asesoren'])],
      recorrido: { caso: 'Limpieza facial profunda', tramite: 'Diagnóstico y sesión en cabina', duracion: 'Una sesión' },
    },
    corporal: {
      label: 'Tratamientos corporales',
      hint: 'Modelado, tonificación y cuidado',
      resumen: 'Tratamientos para el cuerpo, con un plan de sesiones adaptado a lo que busca.',
      incluye: ['Evaluación inicial', 'Plan de sesiones', 'Seguimiento de resultados', 'Recomendaciones de hábitos'],
      coordina: 'Evaluación a coordinar por WhatsApp',
      campos: [sel('zona', 'Zona', ['Abdomen', 'Piernas', 'Brazos', 'Glúteos', 'Cuerpo completo']), sel('objetivo', 'Qué busca', ['Tonificar', 'Reducir medidas', 'Celulitis', 'Quiero que me asesoren'])],
      recorrido: { caso: 'Plan corporal de varias sesiones', tramite: 'Evaluación y sesiones programadas', duracion: 'Varias semanas' },
    },
    depilacion: {
      label: 'Depilación',
      hint: 'Definitiva o tradicional',
      resumen: 'Depilación por zonas, con evaluación previa para elegir el método adecuado.',
      incluye: ['Evaluación de piel y vello', 'Depilación por zona', 'Plan de sesiones', 'Cuidados posteriores'],
      coordina: 'Turno a coordinar por WhatsApp',
      campos: [txt('zonas', 'Zonas', 'Ej: piernas, axilas'), sel('metodo', 'Método', ['Láser', 'Cera', 'Quiero que me asesoren'])],
      recorrido: { caso: 'Depilación de varias zonas', tramite: 'Evaluación y sesiones', duracion: 'Varias sesiones' },
    },
    masajes: {
      label: 'Masajes y spa',
      hint: 'Relajación y descontracturantes',
      resumen: 'Masajes para relajarse o aliviar contracturas, con tiempo y presión a su gusto.',
      incluye: ['Masaje relajante', 'Masaje descontracturante', 'Sesiones con aromas', 'Duración a elegir'],
      coordina: 'Turno a coordinar por WhatsApp',
      campos: [sel('tipo', 'Tipo de masaje', ['Relajante', 'Descontracturante', 'Quiero que me asesoren']), sel('duracion', 'Duración', ['30 minutos', '45 minutos', '60 minutos'])],
      recorrido: { caso: 'Masaje descontracturante', tramite: 'Turno y sesión', duracion: 'Una sesión' },
    },
    aparatologia: {
      label: 'HIFU y aparatología',
      hint: 'Equipos para rostro y cuerpo',
      resumen: 'Tratamientos con aparatología para rostro y cuerpo, con evaluación previa de cada caso.',
      incluye: ['Evaluación personalizada', 'Elección del equipo según el objetivo', 'Plan de sesiones', 'Cuidados antes y después'],
      coordina: 'Evaluación a coordinar por WhatsApp',
      campos: [sel('zona', 'Zona', ['Rostro', 'Cuerpo', 'Ambas']), sel('objetivo', 'Qué busca', ['Reafirmar', 'Rejuvenecer', 'Modelar', 'Quiero que me asesoren'])],
      recorrido: { caso: 'Plan de aparatología', tramite: 'Evaluación y sesiones programadas', duracion: 'Varias sesiones' },
    },
    prp: {
      label: 'PRP facial y capilar',
      hint: 'Plasma rico en plaquetas',
      resumen: 'Tratamiento con plasma obtenido de su propia sangre, con evaluación previa.',
      incluye: ['Consulta de evaluación', 'Aplicación en cabina', 'Plan de sesiones', 'Cuidados posteriores'],
      coordina: 'Evaluación a coordinar por WhatsApp',
      campos: [sel('zona', 'Zona', ['Rostro', 'Cuero cabelludo', 'Ambas']), CUANDO],
      recorrido: { caso: 'Plan de PRP facial', tramite: 'Evaluación y sesiones', duracion: 'Varias sesiones' },
    },
    laser: {
      label: 'Láser',
      hint: 'Tratamientos con láser',
      resumen: 'Tratamientos con láser elegidos tras una evaluación de su piel y de lo que busca.',
      incluye: ['Evaluación previa', 'Sesiones por zona', 'Cuidados posteriores', 'Seguimiento'],
      coordina: 'Evaluación a coordinar por WhatsApp',
      campos: [txt('zona', 'Zona', 'Ej: rostro, piernas'), sel('objetivo', 'Qué busca', ['Depilación', 'Manchas o marcas', 'Quiero que me asesoren'])],
      recorrido: { caso: 'Sesión de láser por zona', tramite: 'Evaluación y sesión', duracion: 'Varias sesiones' },
    },
  },
  faq: [
    { p: '¿Cómo reservo un turno?', r: 'Elija el tratamiento en esta página, cuéntenos lo básico y le armamos el mensaje listo para enviar por WhatsApp. Coordinamos día y horario con usted.' },
    { p: '¿Cuántas sesiones necesito?', r: 'Depende del tratamiento y de cada persona. En la primera consulta se define el plan y se ajusta según cómo evolucione.' },
    { p: '¿Hay algo que deba tener en cuenta antes de ir?', r: 'Si toma medicación, está embarazada o tiene alguna condición de la piel, avísenos al pedir el turno para elegir el tratamiento adecuado.' },
    { p: '¿Cuánto cuesta?', r: 'Los valores los confirman por WhatsApp según el tratamiento y la cantidad de sesiones. Consulte antes de reservar.' },
  ],
};

/* ───────────── Estudio contable ───────────── */
const CONTABLE: RubroServicio = {
  id: 'contable',
  pedido: 'consulta',
  titular: (z) => ['Un estudio contable que ', 'ordena sus números', z ? ` en ${z}.` : '.'],
  bajada: (l) => `Asesoramiento en ${l}. Cuéntenos su situación por WhatsApp y le respondemos con claridad.`,
  asideTitulo: 'Servicios',
  asideAria: 'Datos del estudio contable',
  defecto: ['monotributo', 'impuestos', 'altas'],
  servicios: {
    monotributo: {
      label: 'Monotributo y autónomos',
      hint: 'Altas, categorías y recategorizaciones',
      resumen: 'Gestión del monotributo y de autónomos para que esté al día sin sorpresas.',
      incluye: ['Alta y elección de categoría', 'Recategorizaciones', 'Control de vencimientos', 'Baja o cambio de régimen'],
      coordina: 'Consulta inicial por WhatsApp',
      campos: [sel('situacion', 'Su situación', ['Quiero inscribirme', 'Ya soy monotributista', 'Quiero cambiar de régimen', 'No sé qué me conviene']), txt('actividad', 'Actividad', 'Ej: comercio, servicios, oficios')],
      recorrido: { caso: 'Alta de monotributo', tramite: 'Elección de categoría e inscripción', duracion: 'Pocos días' },
    },
    impuestos: {
      label: 'Impuestos (IVA, Ingresos Brutos, Ganancias)',
      hint: 'Liquidación y presentación mensual',
      resumen: 'Liquidación y presentación de impuestos nacionales y provinciales, en tiempo y forma.',
      incluye: ['Liquidación de IVA', 'Ingresos Brutos', 'Impuesto a las Ganancias', 'Control de vencimientos'],
      coordina: 'Consulta inicial por WhatsApp',
      campos: [sel('tipo', 'Qué necesita', ['Liquidación mensual', 'Ponerme al día', 'Cambiar de contador', 'No sé qué impuestos tengo']), txt('actividad', 'Actividad', 'Ej: comercio, servicios, profesión')],
      recorrido: { caso: 'Liquidación mensual de impuestos', tramite: 'Carga de comprobantes y presentación', duracion: 'Cada mes' },
    },
    sueldos: {
      label: 'Sueldos y cargas sociales',
      hint: 'Recibos y presentaciones',
      resumen: 'Liquidación de sueldos y cargas sociales para quienes tienen personal.',
      incluye: ['Recibos de sueldo', 'Cargas sociales', 'Altas y bajas de empleados', 'Liquidación final'],
      coordina: 'Consulta inicial por WhatsApp',
      campos: [sel('empleados', 'Cantidad de empleados', ['1 a 3', '4 a 10', 'Más de 10']), sel('necesidad', 'Qué necesita', ['Liquidar sueldos', 'Dar de alta a un empleado', 'Regularizar situación'])],
      recorrido: { caso: 'Alta de un empleado', tramite: 'Registración y primera liquidación', duracion: 'Pocos días' },
    },
    balances: {
      label: 'Balances y certificaciones',
      hint: 'Para bancos, trámites y sociedades',
      resumen: 'Balances y certificaciones contables para presentar ante bancos o en trámites.',
      incluye: ['Balance anual', 'Certificación de ingresos', 'Manifestación de bienes', 'Informes para bancos'],
      coordina: 'Consulta inicial por WhatsApp',
      campos: [sel('tipo', 'Qué necesita', ['Balance', 'Certificación de ingresos', 'Manifestación de bienes', 'Otro']), CUANDO],
      recorrido: { caso: 'Certificación de ingresos', tramite: 'Revisión y emisión del informe', duracion: 'Pocos días' },
    },
    altas: {
      label: 'Altas, bajas y trámites ante ARCA',
      hint: 'Inscripciones y regularizaciones',
      resumen: 'Inscripciones, bajas y trámites ante ARCA, con la documentación en orden desde el principio.',
      incluye: ['Alta de actividad', 'Cambios de domicilio o de actividad', 'Bajas', 'Regularización de deudas'],
      coordina: 'Consulta inicial por WhatsApp',
      campos: [sel('tramite', 'Trámite', ['Alta', 'Baja', 'Cambio de datos', 'Regularizar deuda', 'No sé cuál necesito']), CUANDO],
      recorrido: { caso: 'Inscripción de una actividad', tramite: 'Documentación y alta', duracion: 'Pocos días' },
    },
  },
  faq: [
    { p: '¿Cómo hago la primera consulta?', r: 'Elija el tema en esta página, cuéntenos lo básico y le armamos el mensaje listo para enviar por WhatsApp. Le respondemos para ordenar su situación.' },
    { p: '¿Qué documentación me van a pedir?', r: 'Depende de la situación. Lo habitual es DNI, CUIT, clave fiscal y los comprobantes del período. Le avisamos qué traer al responder su consulta.' },
    { p: '¿Atienden a monotributistas y a pymes?', r: 'Consulte por WhatsApp con su caso y le confirmamos cómo se trabajaría.' },
    { p: '¿Pueden ponerme al día si tengo atrasos?', r: 'Cuéntenos qué períodos tiene pendientes. Revisamos el panorama y le proponemos cómo regularizarlo.' },
  ],
};

/* ───────────── Arquitectura ───────────── */
const ARQUITECTURA: RubroServicio = {
  id: 'arquitectura',
  pedido: 'consulta',
  titular: (z) => ['Proyectos y obras ', 'de la idea a la entrega', z ? ` en ${z}.` : '.'],
  bajada: (l) => `Consultas por ${l}. Cuéntenos qué quiere construir o reformar y lo conversamos.`,
  asideTitulo: 'Servicios',
  asideAria: 'Datos del estudio',
  defecto: ['proyecto', 'planos', 'reformas'],
  servicios: {
    proyecto: {
      label: 'Proyecto y dirección de obra',
      hint: 'Del diseño a la ejecución',
      resumen: 'Diseño del proyecto y seguimiento de la obra para que se construya como se pensó.',
      incluye: ['Relevamiento del terreno o inmueble', 'Anteproyecto y proyecto', 'Documentación para obra', 'Dirección y visitas de obra'],
      coordina: 'Consulta inicial por WhatsApp',
      campos: [sel('tipo', 'Qué quiere hacer', ['Casa nueva', 'Ampliación', 'Local o comercio', 'Otro']), sel('estado', 'Dónde está hoy', ['Solo una idea', 'Tengo un terreno', 'Tengo planos', 'Ya empecé'])],
      recorrido: { caso: 'Proyecto de una vivienda', tramite: 'Relevamiento, anteproyecto y documentación', duracion: 'Varias semanas' },
    },
    planos: {
      label: 'Planos municipales y regularización',
      hint: 'Habilitaciones y final de obra',
      resumen: 'Confección y presentación de planos para tener la propiedad en regla.',
      incluye: ['Relevamiento y planos', 'Presentación ante el municipio', 'Regularización de obras sin declarar', 'Final de obra'],
      coordina: 'Consulta inicial por WhatsApp',
      campos: [sel('tramite', 'Trámite', ['Plano de obra nueva', 'Regularizar lo construido', 'Final de obra', 'No sé cuál necesito']), txt('partido', 'Partido o localidad', 'Ej: Lomas de Zamora')],
      recorrido: { caso: 'Regularización de una ampliación', tramite: 'Relevamiento y presentación del plano', duracion: 'Varias semanas' },
    },
    reformas: {
      label: 'Reformas y ampliaciones',
      hint: 'Cocinas, baños y más metros',
      resumen: 'Reformas y ampliaciones planificadas, con presupuesto y etapas claras.',
      incluye: ['Visita y relevamiento', 'Propuesta y presupuesto', 'Coordinación de gremios', 'Seguimiento de la obra'],
      coordina: 'Visita y presupuesto a coordinar por WhatsApp',
      campos: [sel('tipo', 'Qué quiere reformar', ['Cocina', 'Baño', 'Ampliación', 'Reforma integral', 'Otro']), CUANDO],
      recorrido: { caso: 'Reforma de cocina y baño', tramite: 'Visita, propuesta y obra', duracion: 'Varias semanas' },
    },
    llave: {
      label: 'Obra llave en mano',
      hint: 'Un solo responsable de punta a punta',
      resumen: 'Proyecto y obra a cargo de un mismo equipo, con un solo interlocutor.',
      incluye: ['Proyecto y presupuesto', 'Ejecución de la obra', 'Control de plazos', 'Entrega'],
      coordina: 'Consulta inicial por WhatsApp',
      campos: [sel('tipo', 'Tipo de obra', ['Vivienda', 'Local comercial', 'Ampliación', 'Otro']), sel('estado', 'Dónde está hoy', ['Solo una idea', 'Tengo un terreno', 'Tengo planos'])],
      recorrido: { caso: 'Construcción de una vivienda', tramite: 'Proyecto, presupuesto y obra', duracion: 'Varios meses' },
    },
    renders: {
      label: 'Renders 3D',
      hint: 'Vea su obra antes de construir',
      resumen: 'Imágenes en 3D para ver cómo quedará el proyecto antes de empezar.',
      incluye: ['Modelado 3D del proyecto', 'Imágenes interiores y exteriores', 'Ajustes de materiales y colores', 'Archivos para presentar'],
      coordina: 'Consulta inicial por WhatsApp',
      campos: [sel('tipo', 'Qué quiere ver', ['Fachada', 'Interior', 'Local', 'Otro']), sel('estado', 'Material disponible', ['Tengo planos', 'Solo una idea', 'Tengo fotos del lugar'])],
      recorrido: { caso: 'Render de una fachada', tramite: 'Modelado y ajustes', duracion: 'Pocos días' },
    },
  },
  faq: [
    { p: '¿Cómo empiezo?', r: 'Elija el tema en esta página, cuéntenos lo básico y le armamos el mensaje listo para enviar por WhatsApp. Coordinamos una primera charla.' },
    { p: '¿Hace falta tener planos para consultar?', r: 'No. Si tiene planos o fotos del lugar, mejor. Si es solo una idea, también podemos empezar por ahí.' },
    { p: '¿Hacen la obra o solo el proyecto?', r: 'Consulte por WhatsApp qué alcance necesita: solo proyecto, dirección de obra o la obra completa.' },
    { p: '¿Cómo es el presupuesto?', r: 'Se prepara después de ver el lugar y conversar qué quiere hacer. Le explican qué incluye cada etapa.' },
  ],
};

/* ───────────── Taller mecánico ───────────── */
const AUTO = txt('vehiculo', 'Marca, modelo y año', 'Ej: Ford Focus 2015');
const TALLER: RubroServicio = {
  id: 'taller',
  pedido: 'presupuesto',
  titular: (z) => ['Presupuesto claro ', 'para su auto', z ? ` en ${z}.` : '.'],
  bajada: (l) => `Presupuestos para ${l}. Cuéntenos qué le pasa a su auto y se lo pedimos por WhatsApp.`,
  asideTitulo: 'Servicios',
  asideAria: 'Datos del taller',
  defecto: ['mecanica', 'frenos', 'service'],
  servicios: {
    mecanica: {
      label: 'Mecánica general',
      hint: 'Motor, embrague y más',
      resumen: 'Diagnóstico y reparación mecánica, con el presupuesto explicado antes de empezar.',
      incluye: ['Diagnóstico del problema', 'Reparación de motor y embrague', 'Cambio de correas y repuestos', 'Presupuesto antes de trabajar'],
      coordina: 'Presupuesto a coordinar por WhatsApp',
      campos: [AUTO, txt('falla', 'Qué le pasa', 'Ej: ruido, pierde fuerza, no arranca')],
      recorrido: { caso: 'Ruido en el motor', tramite: 'Diagnóstico y presupuesto', duracion: 'A coordinar' },
    },
    frenos: {
      label: 'Frenos y suspensión',
      hint: 'Seguridad al manejar',
      resumen: 'Revisión y reparación de frenos y suspensión, lo que más hace a la seguridad.',
      incluye: ['Cambio de pastillas y discos', 'Amortiguadores y trenes delanteros', 'Alineación y balanceo', 'Revisión completa'],
      coordina: 'Presupuesto a coordinar por WhatsApp',
      campos: [AUTO, sel('sintoma', 'Qué nota', ['Ruido al frenar', 'El auto tira hacia un lado', 'Vibraciones', 'Quiero una revisión'])],
      recorrido: { caso: 'Cambio de pastillas de freno', tramite: 'Revisión, presupuesto y reparación', duracion: 'En el día' },
    },
    service: {
      label: 'Service y mantenimiento',
      hint: 'Aceite, filtros y revisión',
      resumen: 'Service según el kilometraje del auto, con detalle de lo que se cambia.',
      incluye: ['Cambio de aceite y filtros', 'Revisión de niveles', 'Control de batería y luces', 'Detalle de lo realizado'],
      coordina: 'Turno a coordinar por WhatsApp',
      campos: [AUTO, txt('km', 'Kilometraje aproximado', 'Ej: 85000')],
      recorrido: { caso: 'Service de los 10.000 km', tramite: 'Turno, service y detalle', duracion: 'En el día' },
    },
    diagnostico: {
      label: 'Diagnóstico e inyección electrónica',
      hint: 'Luces en el tablero y fallas de motor',
      resumen: 'Diagnóstico con scanner e inyección electrónica para encontrar fallas que no se ven.',
      incluye: ['Lectura de fallas con scanner', 'Revisión de inyectores y sensores', 'Puesta a punto', 'Informe de lo encontrado'],
      coordina: 'Presupuesto a coordinar por WhatsApp',
      campos: [AUTO, sel('sintoma', 'Qué nota', ['Luz en el tablero', 'Falla al acelerar', 'Consume de más', 'Quiero una revisión'])],
      recorrido: { caso: 'Luz de motor encendida', tramite: 'Diagnóstico con scanner y presupuesto', duracion: 'A coordinar' },
    },
    cajas: {
      label: 'Cajas automáticas',
      hint: 'Diagnóstico y reparación',
      resumen: 'Diagnóstico y reparación de cajas automáticas, con presupuesto antes de intervenir.',
      incluye: ['Diagnóstico de la caja', 'Cambio de aceite y filtro', 'Reparación', 'Prueba en ruta'],
      coordina: 'Presupuesto a coordinar por WhatsApp',
      campos: [AUTO, sel('sintoma', 'Qué nota', ['Golpes al cambiar', 'No pasa los cambios', 'Pierde aceite', 'Quiero una revisión'])],
      recorrido: { caso: 'Golpes al cambiar de marcha', tramite: 'Diagnóstico y presupuesto', duracion: 'A coordinar' },
    },
    aire: {
      label: 'Aire acondicionado del auto',
      hint: 'Carga, revisión y reparación',
      resumen: 'Revisión del aire acondicionado del auto para que enfríe como corresponde.',
      incluye: ['Revisión del sistema', 'Carga de gas', 'Detección de pérdidas', 'Cambio de filtro de habitáculo'],
      coordina: 'Turno a coordinar por WhatsApp',
      campos: [AUTO, sel('sintoma', 'Qué nota', ['No enfría', 'Enfría poco', 'Hace ruido', 'Quiero una revisión'])],
      recorrido: { caso: 'El aire no enfría', tramite: 'Revisión y presupuesto', duracion: 'En el día' },
    },
  },
  faq: [
    { p: '¿Cómo pido un presupuesto?', r: 'Elija el servicio en esta página, cuéntenos qué auto tiene y qué le pasa, y le armamos el mensaje listo para enviar por WhatsApp.' },
    { p: '¿Me dan el presupuesto antes de trabajar?', r: 'Esa es la idea: se revisa el auto, se le explica qué hace falta y recién después se decide. Consulte las condiciones por WhatsApp.' },
    { p: '¿Qué datos del auto necesito?', r: 'Marca, modelo, año y, si lo sabe, el kilometraje. Con eso se orienta mejor el presupuesto.' },
    { p: '¿Hace falta turno?', r: 'Escriba por WhatsApp y coordinamos día y horario según el trabajo.' },
  ],
};

/* ───────────── Aire acondicionado ───────────── */
const AIRE: RubroServicio = {
  id: 'aire',
  pedido: 'presupuesto',
  titular: (z) => ['Su aire acondicionado, ', 'funcionando bien', z ? ` en ${z}.` : '.'],
  bajada: (l) => `Presupuestos para ${l}. Cuéntenos qué equipo tiene y le armamos el pedido por WhatsApp.`,
  asideTitulo: 'Servicios',
  asideAria: 'Datos del servicio técnico',
  defecto: ['instalacion', 'service', 'reparacion'],
  servicios: {
    instalacion: {
      label: 'Instalación',
      hint: 'Splits nuevos',
      resumen: 'Instalación de equipos split con una visita previa para definir el lugar y los materiales.',
      incluye: ['Visita y relevamiento', 'Instalación de la unidad interior y exterior', 'Cañerías y desagüe', 'Puesta en marcha'],
      coordina: 'Presupuesto a coordinar por WhatsApp',
      campos: [sel('equipo', 'Equipo', ['Split frío/calor', 'Split solo frío', 'Ventana', 'Otro']), sel('capacidad', 'Capacidad (frigorías)', ['Hasta 2250', '3000', '4500 o más', 'No sé'])],
      recorrido: { caso: 'Instalación de un split', tramite: 'Visita, presupuesto e instalación', duracion: 'Una jornada' },
    },
    service: {
      label: 'Service y limpieza',
      hint: 'Mantenimiento antes de la temporada',
      resumen: 'Limpieza y revisión del equipo para que rinda mejor y dure más.',
      incluye: ['Limpieza de filtros y unidades', 'Revisión del desagüe', 'Control de gas y presiones', 'Prueba de funcionamiento'],
      coordina: 'Visita a coordinar por WhatsApp',
      campos: [sel('equipo', 'Equipo', ['Split frío/calor', 'Split solo frío', 'Ventana', 'Otro']), sel('cantidad', 'Cantidad de equipos', ['1', '2', '3 o más'])],
      recorrido: { caso: 'Service de un split', tramite: 'Visita, limpieza y revisión', duracion: 'Una visita' },
    },
    reparacion: {
      label: 'Reparación y diagnóstico',
      hint: 'Fallas, pérdidas y carga de gas',
      resumen: 'Diagnóstico de fallas y reparación del equipo, con presupuesto antes de intervenir.',
      incluye: ['Diagnóstico de la falla', 'Detección de pérdidas', 'Carga de gas', 'Reparación de placa o motor'],
      coordina: 'Visita a coordinar por WhatsApp',
      campos: [sel('equipo', 'Equipo', ['Split frío/calor', 'Split solo frío', 'Ventana', 'Otro']), sel('sintoma', 'Qué le pasa', ['No enfría', 'Pierde agua', 'Hace ruido', 'No enciende', 'Otro'])],
      recorrido: { caso: 'El equipo no enfría', tramite: 'Visita, diagnóstico y reparación', duracion: 'Una o dos visitas' },
    },
  },
  faq: [
    { p: '¿Cómo pido un presupuesto?', r: 'Elija el servicio en esta página, cuéntenos qué equipo tiene y qué le pasa, y le armamos el mensaje listo para enviar por WhatsApp.' },
    { p: '¿Qué datos conviene darles?', r: 'Marca, tipo de equipo (split, ventana), capacidad si la sabe y una foto de la etiqueta. Ayuda a presupuestar más rápido.' },
    { p: '¿Cuándo conviene hacer el service?', r: 'Antes de la temporada de calor, para detectar fallas a tiempo y que el equipo rinda mejor.' },
    { p: '¿Hacen visita para presupuestar?', r: 'Consulte por WhatsApp: según el trabajo, coordinan una visita o presupuestan con fotos.' },
  ],
};

/* ───────────── Servicio técnico de celulares y PC ───────────── */
const MODELO = txt('equipo', 'Marca y modelo', 'Ej: Samsung A32');
const CELULARES: RubroServicio = {
  id: 'celulares',
  pedido: 'turno',
  titular: (z) => ['Reparación de equipos ', 'con turno', z ? ` en ${z}.` : '.'],
  bajada: (l) => `Turnos para ${l}. Cuéntenos qué le pasa al equipo y pida el suyo por WhatsApp.`,
  asideTitulo: 'Reparaciones',
  asideAria: 'Datos del servicio técnico',
  defecto: ['pantalla', 'bateria', 'software'],
  servicios: {
    pantalla: {
      label: 'Cambio de pantalla',
      hint: 'Pantalla rota o sin imagen',
      resumen: 'Cambio de pantalla con presupuesto previo y prueba antes de la entrega.',
      incluye: ['Diagnóstico sin vueltas', 'Cambio de display o vidrio', 'Prueba de funcionamiento', 'Entrega con detalle'],
      coordina: 'Turno a coordinar por WhatsApp',
      campos: [MODELO, sel('falla', 'Qué le pasa', ['Vidrio roto', 'Sin imagen', 'Manchas o líneas', 'Táctil no responde'])],
      recorrido: { caso: 'Pantalla rota', tramite: 'Diagnóstico y cambio de pantalla', duracion: 'En el día' },
    },
    bateria: {
      label: 'Batería y carga',
      hint: 'No carga o dura poco',
      resumen: 'Revisión y cambio de batería o del puerto de carga cuando el equipo no rinde.',
      incluye: ['Prueba de batería y puerto', 'Cambio de batería', 'Limpieza del puerto de carga', 'Prueba de carga'],
      coordina: 'Turno a coordinar por WhatsApp',
      campos: [MODELO, sel('falla', 'Qué le pasa', ['No carga', 'Dura poco', 'Se apaga solo', 'Se calienta'])],
      recorrido: { caso: 'El celular no carga', tramite: 'Diagnóstico y reparación', duracion: 'En el día' },
    },
    software: {
      label: 'Software y diagnóstico',
      hint: 'Lento, trabado o con fallas',
      resumen: 'Revisión del equipo para encontrar si el problema es de software o de hardware.',
      incluye: ['Diagnóstico completo', 'Actualización y restauración', 'Respaldo previo si hace falta', 'Informe de lo encontrado'],
      coordina: 'Turno a coordinar por WhatsApp',
      campos: [MODELO, txt('falla', 'Qué le pasa', 'Ej: está lento, se reinicia')],
      recorrido: { caso: 'Celular lento o que se traba', tramite: 'Diagnóstico y reparación', duracion: 'A coordinar' },
    },
    pc: {
      label: 'Servicio técnico de PC',
      hint: 'Notebooks y computadoras',
      resumen: 'Revisión y mantenimiento de notebooks y computadoras de escritorio.',
      incluye: ['Diagnóstico de fallas', 'Limpieza y mantenimiento', 'Ampliación de memoria o disco', 'Instalación de programas'],
      coordina: 'Turno a coordinar por WhatsApp',
      campos: [sel('equipo', 'Equipo', ['Notebook', 'PC de escritorio', 'All in one']), txt('falla', 'Qué le pasa', 'Ej: no enciende, está lenta')],
      recorrido: { caso: 'Notebook lenta', tramite: 'Diagnóstico y mantenimiento', duracion: 'A coordinar' },
    },
    agua: {
      label: 'Equipos mojados o golpeados',
      hint: 'Revisión urgente',
      resumen: 'Revisión de equipos que se mojaron o recibieron un golpe fuerte, cuanto antes mejor.',
      incluye: ['Revisión de daños internos', 'Limpieza de placa', 'Presupuesto', 'Recuperación de datos si es posible'],
      coordina: 'Turno a coordinar por WhatsApp',
      campos: [MODELO, sel('falla', 'Qué le pasó', ['Se mojó', 'Se cayó', 'No enciende', 'Otro'])],
      recorrido: { caso: 'Celular que se mojó', tramite: 'Revisión y presupuesto', duracion: 'A coordinar' },
    },
  },
  faq: [
    { p: '¿Cómo pido un turno?', r: 'Elija la reparación en esta página, cuéntenos qué equipo tiene y qué le pasa, y le armamos el mensaje listo para enviar por WhatsApp.' },
    { p: '¿Cuánto tarda la reparación?', r: 'Depende de la falla y del repuesto. Se lo informan al revisar el equipo, antes de empezar.' },
    { p: '¿Pierdo mis datos al repararlo?', r: 'En la mayoría de las reparaciones no, pero conviene hacer un respaldo antes. Consúltelo al pedir el turno.' },
    { p: '¿Tienen garantía?', r: 'Consulte por WhatsApp las condiciones de garantía de cada reparación.' },
  ],
};

/* ───────────── Psicología ───────────── */
const MODALIDAD = sel('modalidad', 'Modalidad', ['Presencial', 'Online', 'Me da igual']);
const PSICOLOGIA: RubroServicio = {
  id: 'psicologia',
  pedido: 'turno',
  titular: (z) => ['Un espacio de terapia ', 'para usted', z ? ` en ${z}.` : '.'],
  bajada: (l) => `Turnos para ${l}. Pida el suyo por WhatsApp, con total reserva, y coordinan el primer encuentro.`,
  asideTitulo: 'Consultas',
  asideAria: 'Datos del consultorio',
  defecto: ['adultos', 'ansiedad', 'pareja'],
  servicios: {
    adultos: {
      label: 'Terapia individual para adultos',
      hint: 'Un espacio propio para trabajar lo que le preocupa',
      resumen: 'Sesiones individuales para entender lo que le pasa y trabajar con herramientas concretas, a su ritmo.',
      incluye: ['Primera entrevista de orientación', 'Definición de objetivos del tratamiento', 'Sesiones periódicas', 'Seguimiento de la evolución'],
      coordina: 'Primera entrevista a coordinar por WhatsApp',
      campos: [MODALIDAD, sel('motivo', 'Motivo de consulta', ['Malestar general', 'Un momento de cambio', 'Duelo o pérdida', 'Prefiero contarlo en la entrevista'])],
      recorrido: { caso: 'Primera consulta de terapia individual', tramite: 'Entrevista inicial y plan de trabajo', duracion: 'Una entrevista inicial' },
    },
    ansiedad: {
      label: 'Ansiedad, estrés y ánimo',
      hint: 'Preocupación, miedos, bajo ánimo',
      resumen: 'Abordaje de la ansiedad, el estrés y el bajo estado de ánimo con técnicas prácticas para el día a día.',
      incluye: ['Evaluación de lo que está pasando', 'Técnicas para manejar la ansiedad', 'Trabajo sobre pensamientos y hábitos', 'Seguimiento semanal'],
      coordina: 'Primera entrevista a coordinar por WhatsApp',
      campos: [MODALIDAD, sel('motivo', 'Qué siente', ['Ansiedad o nervios', 'Estrés laboral', 'Bajo ánimo', 'Miedos o fobias', 'Otro'])],
      recorrido: { caso: 'Consulta por ansiedad', tramite: 'Entrevista inicial y plan de trabajo', duracion: 'Una entrevista inicial' },
    },
    adolescentes: {
      label: 'Adolescentes y jóvenes',
      hint: 'Acompañamiento para esta etapa',
      resumen: 'Espacio de escucha para adolescentes y jóvenes, con orientación a la familia cuando hace falta.',
      incluye: ['Entrevista con el joven', 'Orientación a madres y padres', 'Sesiones individuales', 'Coordinación con la escuela si corresponde'],
      coordina: 'Primera entrevista a coordinar por WhatsApp',
      campos: [MODALIDAD, sel('edad', 'Edad aproximada', ['12 a 15', '16 a 18', '19 a 25'])],
      recorrido: { caso: 'Consulta por un adolescente', tramite: 'Entrevista inicial y orientación a la familia', duracion: 'Una entrevista inicial' },
    },
    pareja: {
      label: 'Terapia de pareja',
      hint: 'Comunicación y acuerdos',
      resumen: 'Sesiones conjuntas para mejorar la comunicación, ordenar conflictos y tomar decisiones en pareja.',
      incluye: ['Entrevista conjunta', 'Definición de objetivos en común', 'Trabajo sobre comunicación', 'Sesiones periódicas'],
      coordina: 'Primera entrevista a coordinar por WhatsApp',
      campos: [MODALIDAD, sel('motivo', 'Qué buscan', ['Mejorar la comunicación', 'Resolver un conflicto', 'Tomar una decisión', 'Prefiero contarlo en la entrevista'])],
      recorrido: { caso: 'Consulta de pareja', tramite: 'Entrevista conjunta y objetivos', duracion: 'Una entrevista inicial' },
    },
    online: {
      label: 'Terapia online',
      hint: 'Desde su casa, por videollamada',
      resumen: 'Sesiones por videollamada con la misma dedicación que en el consultorio.',
      incluye: ['Entrevista inicial por videollamada', 'Sesiones periódicas', 'Horarios flexibles', 'Atención desde cualquier lugar'],
      coordina: 'Primera entrevista a coordinar por WhatsApp',
      campos: [sel('motivo', 'Motivo de consulta', ['Ansiedad o estrés', 'Bajo ánimo', 'Un momento de cambio', 'Otro']), sel('horario', 'Mejor horario', ['Mañana', 'Tarde', 'Noche'])],
      recorrido: { caso: 'Consulta online', tramite: 'Entrevista por videollamada', duracion: 'Una entrevista inicial' },
    },
  },
  faq: [
    { p: '¿Cómo pido el primer turno?', r: 'Elija el tipo de consulta en esta página, indique la modalidad y envíe el pedido por WhatsApp. Le responden para coordinar día y horario.' },
    { p: '¿Atienden online?', r: 'Consulte por WhatsApp las modalidades disponibles. Muchos consultorios atienden por videollamada además de forma presencial.' },
    { p: '¿Cuánto dura cada sesión y cada cuánto se hacen?', r: 'Suelen ser sesiones semanales de unos 45 a 50 minutos, pero se ajusta a cada caso. Se define en la primera entrevista.' },
    { p: '¿Trabajan con obra social o prepaga?', r: 'Consulte por WhatsApp las coberturas y los honorarios vigentes antes de reservar el turno.' },
  ],
};

/* ───────────── Nutrición ───────────── */
const NUTRICION: RubroServicio = {
  id: 'nutricion',
  pedido: 'turno',
  titular: (z) => ['Una alimentación ', 'a su medida', z ? ` con atención en ${z}.` : '.'],
  bajada: (l) => `Turnos para ${l}. Pida el suyo por WhatsApp y cuéntenos su objetivo.`,
  asideTitulo: 'Consultas',
  asideAria: 'Datos del consultorio',
  defecto: ['consulta', 'descenso', 'patologias'],
  servicios: {
    consulta: {
      label: 'Primera consulta y plan alimentario',
      hint: 'Evaluación y plan a su medida',
      resumen: 'Evaluación completa de sus hábitos y objetivos, con un plan de alimentación realista para su vida diaria.',
      incluye: ['Historia clínica y hábitos', 'Evaluación antropométrica', 'Plan de alimentación personalizado', 'Pautas para empezar'],
      coordina: 'Turno a coordinar por WhatsApp',
      campos: [sel('objetivo', 'Objetivo', ['Ordenar mi alimentación', 'Bajar de peso', 'Ganar masa muscular', 'Mejorar un análisis']), sel('modalidad', 'Modalidad', ['Presencial', 'Online', 'Me da igual'])],
      recorrido: { caso: 'Primera consulta nutricional', tramite: 'Evaluación y plan de alimentación', duracion: 'Una consulta' },
    },
    descenso: {
      label: 'Descenso de peso',
      hint: 'Cambios sostenibles, sin dietas extremas',
      resumen: 'Acompañamiento para bajar de peso con cambios graduales que se puedan sostener en el tiempo.',
      incluye: ['Plan de alimentación gradual', 'Controles periódicos', 'Ajustes según su evolución', 'Estrategias para comidas fuera de casa'],
      coordina: 'Turno a coordinar por WhatsApp',
      campos: [sel('motivo', 'Qué busca', ['Bajar de peso', 'Recuperarme tras un período difícil', 'Quiero que me asesoren']), sel('modalidad', 'Modalidad', ['Presencial', 'Online', 'Me da igual'])],
      recorrido: { caso: 'Descenso de peso', tramite: 'Plan alimentario y controles', duracion: 'Controles cada 2 a 4 semanas' },
    },
    deportiva: {
      label: 'Nutrición deportiva',
      hint: 'Rendimiento y composición corporal',
      resumen: 'Planes pensados para su entrenamiento, ya sea para rendimiento, masa muscular o recuperación.',
      incluye: ['Evaluación de su actividad física', 'Plan según objetivo y entrenamiento', 'Pautas de hidratación y suplementos', 'Seguimiento de composición corporal'],
      coordina: 'Turno a coordinar por WhatsApp',
      campos: [sel('deporte', 'Actividad', ['Gimnasio', 'Running', 'Deporte de equipo', 'Otra']), sel('objetivo', 'Objetivo', ['Ganar masa muscular', 'Mejorar rendimiento', 'Bajar grasa', 'Otro'])],
      recorrido: { caso: 'Plan para entrenar mejor', tramite: 'Evaluación y plan deportivo', duracion: 'Una consulta' },
    },
    patologias: {
      label: 'Patologías y salud',
      hint: 'Diabetes, colesterol, presión, intolerancias',
      resumen: 'Alimentación adaptada a condiciones de salud, en conjunto con las indicaciones de su médico.',
      incluye: ['Revisión de estudios y análisis', 'Plan adaptado a su condición', 'Pautas para el día a día', 'Controles de seguimiento'],
      coordina: 'Turno a coordinar por WhatsApp',
      campos: [sel('condicion', 'Condición', ['Diabetes o insulinorresistencia', 'Colesterol o triglicéridos', 'Hipertensión', 'Intolerancias o celiaquía', 'Otra']), sel('modalidad', 'Modalidad', ['Presencial', 'Online', 'Me da igual'])],
      recorrido: { caso: 'Alimentación para una condición de salud', tramite: 'Revisión de estudios y plan adaptado', duracion: 'Una consulta' },
    },
    infantil: {
      label: 'Nutrición infantil y adolescente',
      hint: 'Crecimiento y hábitos en familia',
      resumen: 'Orientación para que chicos y adolescentes se alimenten bien, con pautas que involucran a toda la familia.',
      incluye: ['Evaluación de crecimiento', 'Plan adecuado a la edad', 'Pautas para la familia', 'Controles de seguimiento'],
      coordina: 'Turno a coordinar por WhatsApp',
      campos: [sel('edad', 'Edad', ['Hasta 5 años', '6 a 12 años', 'Adolescente']), txt('motivo', 'Motivo de consulta', 'Ej: selectividad con las comidas')],
      recorrido: { caso: 'Consulta por un niño o adolescente', tramite: 'Evaluación y pautas para la familia', duracion: 'Una consulta' },
    },
  },
  faq: [
    { p: '¿Cómo pido un turno?', r: 'Elija el tipo de consulta en esta página, cuéntenos su objetivo y envíe el pedido por WhatsApp. Le responden para coordinar día y horario.' },
    { p: '¿Qué conviene llevar a la primera consulta?', r: 'Estudios o análisis recientes si los tiene, la medicación que toma y una idea de lo que come en un día típico.' },
    { p: '¿Atienden online?', r: 'Consulte por WhatsApp las modalidades disponibles. Muchas consultas de seguimiento se pueden hacer por videollamada.' },
    { p: '¿Cada cuánto son los controles?', r: 'Suelen ser cada 2 a 4 semanas al comienzo, y se espacian a medida que avanza el tratamiento. Se define en la primera consulta.' },
  ],
};

export const RUBROS: Record<string, RubroServicio> = {
  psicologia: PSICOLOGIA,
  nutricion: NUTRICION,
  veterinaria: VETERINARIA,
  odontologia: ODONTOLOGIA,
  kinesiologia: KINESIOLOGIA,
  estetica: ESTETICA,
  contable: CONTABLE,
  arquitectura: ARQUITECTURA,
  taller: TALLER,
  aire: AIRE,
  celulares: CELULARES,
};

/* ───────────── Preguntas frecuentes de los rubros ya existentes (solo la tanda nueva) ───────────── */
export const FAQ_ESTUDIO: Faq[] = [
  { p: '¿Cómo hago la primera consulta?', r: 'Use el pre-evaluador de esta página: elige el tipo de caso, indica la fecha y la documentación que tiene, y envía el resumen al estudio por WhatsApp.' },
  { p: '¿Qué documentación conviene llevar?', r: 'Lo que tenga a mano: DNI, recibos de sueldo, denuncias, certificados médicos, telegramas o contratos. El estudio le indica qué falta.' },
  { p: '¿La primera orientación tiene costo?', r: 'La orientación online de esta página no tiene costo. Los honorarios de cada caso los informa el estudio por WhatsApp o en la entrevista.' },
  { p: '¿Cuánto puede tardar mi caso?', r: 'Depende del tipo de trámite y del juzgado. Los tiempos que ve en esta página son orientativos; el estudio le da una estimación cuando conoce los detalles.' },
];

export const FAQ_SEGUROS: Faq[] = [
  { p: '¿Cómo pido una cotización?', r: 'Elija el ramo en esta página, complete pocos datos y envíe el pedido por WhatsApp. Se comparan compañías y le responden con opciones.' },
  { p: '¿Qué datos necesito para cotizar?', r: 'Depende del ramo: para un auto, marca, modelo y año; para un comercio, la actividad y la superficie. Con pocos datos alcanza para empezar.' },
  { p: '¿Puedo cambiar de compañía si ya tengo seguro?', r: 'Sí. Cuéntele su situación al productor y le explican cómo hacerlo sin quedar sin cobertura.' },
  { p: '¿Me acompañan si tengo un siniestro?', r: 'Consulte con el productor cómo se gestionan las denuncias y el seguimiento de cada caso.' },
];
