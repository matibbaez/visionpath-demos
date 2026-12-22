/**
 * Configuración centralizada de prospectos.
 * Agregar un cliente = agregar un objeto acá. La ruta /demo/[slug] se genera sola.
 *
 * ⚠️ Campos marcados `pendiente: true` son datos NO verificados (horarios, reseñas
 * ilustrativas, WhatsApp). Completarlos con la ficha real de Google Maps antes de
 * enviar la demo; al verificarlos, quitar el flag y desaparece la etiqueta "a confirmar".
 */

export type Tema = 'editorial' | 'obsidian';
export type Tipo = 'estudio' | 'seguros' | 'servicio';
import { RUBROS, TEXTOS_PEDIDO, FAQ_ESTUDIO, FAQ_SEGUROS, type Faq, type Pedido } from './servicios';
export type { Faq };

export interface Area {
  titulo: string;
  resumen: string;
  incluye: string[];
  tiempo: string;
  /** id en CASOS (estudio) o RAMOS (seguros): preselecciona la herramienta */
  ref: string;
}

export interface Resena {
  autor: string;
  texto: string;
  /** true = texto de ejemplo, reemplazar por reseña real de Google */
  ilustrativa?: boolean;
}

export interface Recorrido {
  rubro: string;
  caso: string;
  tramite: string;
  duracion: string;
  /** id del servicio (rubros de servicio): preselecciona la herramienta */
  ref?: string;
}

export interface Prospecto {
  slug: string;
  nombre: string;
  tipo: Tipo;
  rubro: string;
  zona: string;
  tema: Tema;
  /** null = todavía no relevada en Google Maps (la UI muestra "a confirmar") */
  rating: number | null;
  /** 0 = todavía no relevadas */
  resenas: number;
  /** Número internacional sin +, ej. 5491122334455. Vacío = abre WhatsApp sin destinatario */
  whatsapp: string;
  /** Teléfono tal como figura en la planilla; habilita el botón "Llamar" cuando no hay WhatsApp */
  telefono?: string;
  eyebrow: string;
  titular: [string, string, string]; // [antes, destacado (cursiva), después]
  bajada: string;
  direccion: string;
  direccionPendiente?: boolean;
  horarios: { dia: string; horas: string }[];
  horariosPendiente?: boolean;
  mapaQuery: string;
  areas: Area[];
  /** ids de CASOS (estudio) o RAMOS (seguros) que aparecen en la herramienta */
  herramienta: string[];
  respuesta?: string;
  /** Dato real a completar por el cliente; si está vacío no se muestra en la ficha del hero */
  matricula?: string;
  /** Recorridos típicos (orientativos), NO resultados de clientes */
  recorridos: Recorrido[];
  resenasDestacadas: Resena[];
  /** Color de acento propio (hex). Si falta, se usa el de la identidad */
  acento?: string;
  /** Preguntas frecuentes. Si hay, aparece la sección */
  faq?: Faq[];
  /** Rubro de servicio (clave de RUBROS) y tipo de pedido; solo para tipo 'servicio' */
  rubroId?: string;
  pedido?: Pedido;
}

const HORARIO_ESTUDIO = [
  { dia: 'Lunes a viernes', horas: '9:00 – 18:00' },
  { dia: 'Sábados y domingos', horas: 'Cerrado' },
];

/* ───────────── Generador para prospectos nuevos ─────────────
 * Los 3 primeros (portillo-kus, herrera, roma-seguros) están escritos a mano abajo.
 * Los demás se arman con estos catálogos a partir de datos mínimos de la planilla.
 * Textos de áreas, recorridos y reseñas son genéricos/ilustrativos: ajustarlos por cliente.
 */
type AreaBase = Omit<Area, 'ref'>;

const AREAS_ESTUDIO: Record<string, AreaBase> = {
  transito: {
    titulo: 'Accidentes de Tránsito',
    resumen: 'Reclamo integral contra responsables y aseguradoras: daño físico, psicológico y material.',
    incluye: ['Análisis de la causa penal y de la póliza', 'Reclamo de incapacidad, gastos y daño moral', 'Negociación con la aseguradora o juicio', 'Citación en garantía'],
    tiempo: 'Acuerdo: 3 a 8 meses · Juicio: 2 a 4 años',
  },
  art: {
    titulo: 'Accidentes de Trabajo y ART',
    resumen: 'Acompañamiento desde la denuncia hasta el cobro de la reparación que le corresponde.',
    incluye: ['Denuncia y seguimiento del siniestro', 'Trámite ante Comisión Médica', 'Impugnación de rechazos y bajas de incapacidad', 'Reclamo judicial complementario'],
    tiempo: 'Comisión Médica: 2 a 6 meses · Vía judicial: 1 a 3 años',
  },
  enfermedad: {
    titulo: 'Enfermedades Profesionales',
    resumen: 'Reclamo cuando una dolencia tiene origen en el trabajo y la ART no la reconoce o la minimiza.',
    incluye: ['Relevamiento de la historia laboral', 'Peritajes médicos', 'Trámite ante Comisión Médica', 'Reclamo judicial por incapacidad'],
    tiempo: 'Comisión Médica: 2 a 6 meses · Vía judicial: 1 a 3 años',
  },
  despido: {
    titulo: 'Derecho Laboral y Despidos',
    resumen: 'Cálculo exacto de lo que se debe y reclamo con intimaciones y multas.',
    incluye: ['Intercambio telegráfico', 'Liquidación de indemnización y multas', 'Conciliación obligatoria (SECLO)', 'Trabajo no registrado'],
    tiempo: 'Conciliación: 30 a 60 días · Juicio: 2 a 3 años',
  },
  danos: {
    titulo: 'Daños y Perjuicios',
    resumen: 'Reparación económica cuando un tercero le causó un daño y es responsable de repararlo.',
    incluye: ['Responsabilidad civil', 'Daños en consumo y contratos', 'Valuación del daño con peritos', 'Mediación previa'],
    tiempo: 'Mediación: 1 a 3 meses · Juicio: 2 a 4 años',
  },
  sucesiones: {
    titulo: 'Sucesiones y Familia',
    resumen: 'Trámites que ordenan lo importante, con tiempos claros y un trato cuidado.',
    incluye: ['Declaratoria de herederos y partición', 'Divorcios y convenios', 'Alimentos y régimen de comunicación', 'Acuerdos extrajudiciales'],
    tiempo: 'Sucesión simple: 6 a 12 meses · Divorcio de común acuerdo: 2 a 4 meses',
  },
};

const AREAS_SEGUROS: Record<string, AreaBase> = {
  auto: {
    titulo: 'Seguros Automotor',
    resumen: 'La cobertura justa para su vehículo, comparada entre varias compañías.',
    incluye: ['Responsabilidad civil y terceros completo', 'Todo riesgo con franquicia', 'Auxilio mecánico y cristales', 'Asistencia en el siniestro'],
    tiempo: 'Cotización en el día · Emisión en 24 a 48 h hábiles',
  },
  moto: {
    titulo: 'Seguros de Moto',
    resumen: 'Cobertura para su moto según cilindrada y uso, con las compañías que mejor la cubren.',
    incluye: ['Responsabilidad civil', 'Terceros completo', 'Robo e incendio', 'Asistencia en el siniestro'],
    tiempo: 'Cotización en el día · Emisión en 24 a 48 h hábiles',
  },
  art: {
    titulo: 'ART y Accidentes Personales',
    resumen: 'Protección para su equipo y para usted: cumplimiento legal y tranquilidad ante imprevistos.',
    incluye: ['Alta y cambio de ART', 'Accidentes personales individuales', 'Cobertura para equipos de trabajo', 'Gestión de denuncias'],
    tiempo: 'Cotización en 24 h · Alta en 48 a 72 h hábiles',
  },
  hogar: {
    titulo: 'Hogar y Consorcios',
    resumen: 'Cobertura para casas, departamentos y edificios, con asistencia ante emergencias.',
    incluye: ['Incendio, robo y cristales', 'Responsabilidad civil', 'Consorcio completo', 'Asistencia de cerrajería y plomería'],
    tiempo: 'Cotización en el día · Emisión en 24 a 48 h hábiles',
  },
  comercio: {
    titulo: 'Comercios y PyMEs',
    resumen: 'Un seguro armado a la medida de su actividad: local, mercadería y responsabilidad civil.',
    incluye: ['Incendio y robo', 'Seguro integral de comercio', 'Responsabilidad civil comercial', 'Cobertura de mercadería'],
    tiempo: 'Cotización en 24 a 48 h · Emisión en 48 h hábiles',
  },
};

const RECORRIDOS_BASE: Record<string, Recorrido> = {
  transito: { rubro: 'Tránsito', caso: 'Choque con lesiones', tramite: 'Acuerdo con la aseguradora', duracion: '3 a 8 meses' },
  art: { rubro: 'ART', caso: 'Accidente in itinere', tramite: 'Trámite en Comisión Médica', duracion: '2 a 6 meses' },
  enfermedad: { rubro: 'ART', caso: 'Enfermedad profesional', tramite: 'Reclamo ante Comisión Médica', duracion: '2 a 6 meses' },
  despido: { rubro: 'Laboral', caso: 'Despido sin causa', tramite: 'Liquidación integral y conciliación (SECLO)', duracion: '30 a 60 días' },
  danos: { rubro: 'Daños', caso: 'Daño causado por un tercero', tramite: 'Mediación previa y reclamo', duracion: '1 a 3 meses' },
  sucesiones: { rubro: 'Sucesiones', caso: 'Sucesión simple', tramite: 'Declaratoria de herederos', duracion: '6 a 12 meses' },
  auto: { rubro: 'Automotor', caso: 'Auto particular', tramite: 'Cotización y póliza de terceros completo', duracion: '24 a 48 h hábiles' },
  moto: { rubro: 'Moto', caso: 'Moto de uso diario', tramite: 'Cotización y póliza de terceros completo', duracion: '24 a 48 h hábiles' },
  comercio: { rubro: 'Comercios', caso: 'Local nuevo', tramite: 'Seguro integral de comercio', duracion: '48 h hábiles' },
  hogar: { rubro: 'Hogar', caso: 'Departamento propio', tramite: 'Seguro integral de hogar', duracion: '24 a 48 h hábiles' },
};

const RESENAS_ESTUDIO: Resena[] = [
  { autor: 'Cliente de ejemplo', texto: 'Me explicaron cada paso del reclamo sin vueltas y siempre contestaron mis mensajes. Se nota la experiencia.', ilustrativa: true },
  { autor: 'Cliente de ejemplo', texto: 'Llegué sin ningún papel y me ayudaron a ordenar todo. Muy profesionales y cercanos.', ilustrativa: true },
  { autor: 'Cliente de ejemplo', texto: 'Atención rápida por WhatsApp y siempre con información concreta sobre mi expediente.', ilustrativa: true },
];
const RESENAS_SEGUROS: Resena[] = [
  { autor: 'Cliente de ejemplo', texto: 'Me ahorraron plata comparando compañías y me explicaron qué cubría cada una. Atención de primera.', ilustrativa: true },
  { autor: 'Cliente de ejemplo', texto: 'Tuve un siniestro y me acompañaron en todo el trámite. Eso es lo que hace la diferencia.', ilustrativa: true },
  { autor: 'Cliente de ejemplo', texto: 'Cotizaron en el día y sin papeleo de más. Súper recomendable.', ilustrativa: true },
];

interface Semilla {
  slug: string;
  nombre: string;
  tipo: Tipo;
  zona: string;
  direccion: string;
  whatsapp: string;
  telefono?: string;
  rating: number | null;
  resenas: number;
  tema: Tema;
  /** ids de CASOS / RAMOS. Si se omite, se usa un set genérico (ver DEFAULT_*) */
  refs?: string[];
  /** Texto del rubro tal como figura en la planilla (solo tipo 'servicio') */
  rubro?: string;
  /** Clave de RUBROS (solo tipo 'servicio') */
  rubroId?: string;
  /** Color de acento (hex) de la planilla */
  acento?: string;
  /** Agrega la sección de preguntas frecuentes (los de servicio siempre la llevan) */
  conFaq?: boolean;
}

const DEFAULT_REFS: Record<Exclude<Tipo, 'servicio'>, string[]> = {
  estudio: ['transito', 'art', 'despido', 'danos'],
  seguros: ['auto', 'hogar', 'comercio', 'art'],
};

/** Prospecto de un rubro de servicio (veterinaria, odontología, taller, etc.) */
function crearServicio(s: Semilla): Prospecto {
  const r = RUBROS[s.rubroId!];
  const refs = s.refs?.length ? s.refs : r.defecto;
  const areas: Area[] = refs.map((ref) => {
    const d = r.servicios[ref];
    return { titulo: d.label, resumen: d.resumen, incluye: d.incluye, tiempo: d.coordina, ref };
  });
  const lista = areas.map((a) => a.titulo.toLowerCase()).join(', ');
  const reputacion =
    s.rating !== null && s.resenas > 0 ? ` ${s.resenas} reseñas en Google con ${s.rating.toFixed(1)} de calificación.` : '';
  return {
    slug: s.slug,
    nombre: s.nombre,
    tipo: 'servicio',
    rubro: s.rubro!,
    zona: s.zona,
    tema: s.tema,
    rating: s.rating,
    resenas: s.resenas,
    whatsapp: s.whatsapp,
    telefono: s.telefono,
    eyebrow: s.zona ? `${s.rubro} · ${s.zona}` : s.rubro!,
    titular: r.titular(s.zona),
    bajada: `${r.bajada(lista)}${reputacion}`,
    direccion: s.direccion ? (s.zona ? `${s.direccion}, ${s.zona}` : s.direccion) : '',
    horarios: [],
    horariosPendiente: true,
    mapaQuery: s.direccion ? `${s.direccion}, ${s.zona}, Argentina` : `${s.nombre} ${s.zona}`.trim(),
    areas,
    herramienta: refs,
    recorridos: refs.slice(0, 3).map((ref) => ({ rubro: r.servicios[ref].label, ...r.servicios[ref].recorrido, ref })),
    resenasDestacadas: [],
    acento: s.acento,
    faq: r.faq,
    rubroId: s.rubroId,
    pedido: r.pedido,
  };
}

function crear(s: Semilla): Prospecto {
  if (s.tipo === 'servicio') return crearServicio(s);
  const estudio = s.tipo === 'estudio';
  const refs = s.refs?.length ? s.refs : DEFAULT_REFS[s.tipo];
  const catalogo = estudio ? AREAS_ESTUDIO : AREAS_SEGUROS;
  const areas: Area[] = refs.map((ref) => ({ ...catalogo[ref], ref }));
  const rubro = estudio ? 'Estudio jurídico' : 'Productor de seguros';
  const zona = s.zona;
  const lista = areas.map((a) => a.titulo.toLowerCase()).join(', ');
  const reputacion =
    s.rating !== null && s.resenas > 0 ? ` ${s.resenas} reseñas en Google con ${s.rating.toFixed(1)} de calificación.` : '';
  const titular: [string, string, string] = estudio
    ? zona
      ? ['Su caso, con abogados de ', zona, ' que le explican cada paso.']
      : ['Su caso, con ', 'abogados', ' que le explican cada paso.']
    : ['Seguros claros, ', 'cobertura real', zona ? ` y un asesor que lo atiende en ${zona}.` : ' y un asesor que lo acompaña.'];
  return {
    slug: s.slug,
    nombre: s.nombre,
    tipo: s.tipo,
    rubro,
    zona,
    tema: s.tema,
    rating: s.rating,
    resenas: s.resenas,
    whatsapp: s.whatsapp,
    telefono: s.telefono,
    eyebrow: zona ? `${rubro} · ${zona}` : rubro,
    titular,
    bajada: `${estudio ? 'Orientación en' : 'Cotizamos y comparamos:'} ${lista}.${reputacion}`,
    direccion: s.direccion ? (zona ? `${s.direccion}, ${zona}` : s.direccion) : '',
    horarios: estudio ? HORARIO_ESTUDIO : HORARIO_SEGUROS,
    horariosPendiente: true,
    mapaQuery: s.direccion ? `${s.direccion}, ${zona}, Argentina` : `${s.nombre} ${zona}`.trim(),
    areas,
    herramienta: refs,
    recorridos: refs.slice(0, 3).map((r) => RECORRIDOS_BASE[r]),
    resenasDestacadas: estudio ? RESENAS_ESTUDIO : RESENAS_SEGUROS,
    acento: s.acento,
    faq: s.conFaq ? (estudio ? FAQ_ESTUDIO : FAQ_SEGUROS) : undefined,
  };
}

const HORARIO_SEGUROS = [
  { dia: 'Lunes a viernes', horas: '9:00 – 17:00' },
  { dia: 'Sábados y domingos', horas: 'Cerrado' },
];

// Fuente: planillas de VisionPath – Prospectos (14/12/2026).
// El WhatsApp se armó con el teléfono de la planilla: confirmar que sea celular antes de enviar la demo.
const semillas: Semilla[] = [
  { slug: 'daiana-moreno', nombre: 'Estudio Jurídico Daiana Moreno & Asociados', tipo: 'estudio', zona: 'Quilmes', direccion: 'Av. Carlos Pellegrini 642', whatsapp: '5491128769633', rating: null /* no anotada en la planilla */, resenas: 443, tema: 'obsidian', refs: ['art', 'transito', 'despido'] },
  // OJO: el WhatsApp no coincide con el teléfono de la planilla (4590-9504). Verificar.
  { slug: 'berraondo-galarza', nombre: 'Estudio Jurídico Berraondo & Galarza', tipo: 'estudio', zona: 'CABA, Microcentro', direccion: 'Paraná 489', whatsapp: '5491168981241', rating: 5.0, resenas: 224, tema: 'editorial', refs: ['despido', 'art', 'enfermedad'] },
  // Sin especialidades en la planilla: áreas genéricas.
  { slug: 'bisso', nombre: 'Abogados Bisso', tipo: 'estudio', zona: 'Lanús', direccion: 'Basavilbaso 1914', whatsapp: '5491153799511', rating: 4.9, resenas: 181, tema: 'obsidian' },
  // Fundado en 1959, más de 20 profesionales (dato no mostrado en la demo).
  { slug: 'betti', nombre: 'Estudio Betti', tipo: 'estudio', zona: 'Quilmes', direccion: 'Alem 415', whatsapp: '5491141902106', rating: 4.6, resenas: 135, tema: 'editorial', refs: ['despido', 'art'] },
  // Especialidad tomada del nombre; comparte número con Abogadas de Familia Rey.
  { slug: 'laborales-del-sur', nombre: 'Abogados Laborales del Sur', tipo: 'estudio', zona: 'Lanús', direccion: 'E. Del Valle Iberlucea 2983', whatsapp: '5491121834954', rating: 4.9, resenas: 125, tema: 'obsidian', refs: ['despido', 'art'] },
  // Sin dirección ni ramos en la planilla; su web gruporobledo.ar estaba caída el 14/12.
  { slug: 'grupo-robledo', nombre: 'Grupo Robledo - Productor de Seguros', tipo: 'seguros', zona: 'Lomas de Zamora', direccion: '', whatsapp: '5491141815022', rating: 5.0, resenas: 19, tema: 'obsidian' },
  // En Maps figura como Federación Patronal Seguros Quilmes.
  { slug: 'schiavi', nombre: 'Seguros Schiavi', tipo: 'seguros', zona: 'Quilmes', direccion: 'Lavalle 230', whatsapp: '5491158065447', rating: 5.0, resenas: 53, tema: 'editorial' },
  { slug: 'manzolillo', nombre: 'Mandataria del Automotor y Productora de Seguros Paola Manzolillo', tipo: 'seguros', zona: 'Lomas de Zamora', direccion: 'Loria 576', whatsapp: '5491171681412', rating: 4.9, resenas: 243, tema: 'obsidian', refs: ['auto', 'moto'] },
  { slug: 'blanco-seguros', nombre: 'Gastón Blanco Productor Asesor de Seguros', tipo: 'seguros', zona: 'Quilmes', direccion: 'Lavalle 865', whatsapp: '5491140761006', rating: 5.0, resenas: 22, tema: 'editorial' },
  { slug: 'arrua-seguros', nombre: 'Productora de Seguros Verónica A. Arrúa', tipo: 'seguros', zona: 'Lomas de Zamora', direccion: 'Laprida 1691', whatsapp: '5491142830804', rating: 4.9, resenas: 11, tema: 'editorial' },
  // Sumado el 14/12: falta zona, dirección, calificación y reseñas.
  { slug: 'bas-abogadas', nombre: 'Bas Abogadas', tipo: 'estudio', zona: '', direccion: '', whatsapp: '5491131890646', rating: null, resenas: 0, tema: 'obsidian' },
  // Sumado el 14/12: nombre a confirmar, sin contacto ni datos todavía.
  // ── Activos por contactar (planilla maestra, 15/12/2026). Sin WhatsApp confirmado => whatsapp '' y la demo ofrece "Llamar". ──
  { slug: 'guevara-gimenez', nombre: 'Estudio Jurídico Guevara, Gimenez & Asoc.', tipo: 'estudio', zona: 'Lanús', direccion: 'Av. 9 de Julio 2041 esq. O\'Higgins', telefono: '11 3260-8102', whatsapp: '5491132608102', rating: 5, resenas: 8, tema: 'editorial', refs: ['despido', 'sucesiones'] },
  { slug: 'castillo-seguros', nombre: 'Castillo Federico - Productor Asesor de Seguros', tipo: 'seguros', zona: 'Avellaneda', direccion: 'Sarmiento 461', telefono: '11 7843-2030', whatsapp: '5491178432030', rating: 5, resenas: 4, tema: 'obsidian' },
  { slug: 'vidal-seguros', nombre: 'Sebastian Vidal Productor de Seguros', tipo: 'seguros', zona: 'Avellaneda', direccion: 'San Martín 2031', telefono: '11 5509-6285', whatsapp: '5491155096285', rating: 3.7, resenas: 3, tema: 'editorial' },
  { slug: 'mastromaure', nombre: 'Productora de Seguros Mastromaure', tipo: 'seguros', zona: 'Avellaneda', direccion: 'Gral. Pico 231', telefono: '11 5566-7012', whatsapp: '5491155667012', rating: 5, resenas: 7, tema: 'obsidian' },
  { slug: 'estudio-diz', nombre: 'Estudio Jurídico Diz', tipo: 'estudio', zona: 'Lanús', direccion: 'Joaquín V. González 2887', telefono: '11 5263-0851', whatsapp: '5491167494074', rating: 5, resenas: 154, tema: 'obsidian', refs: ['despido', 'art', 'sucesiones'] },
  { slug: 'ferraris', nombre: 'Estudio Jurídico Sebastián Ferraris & Asociados', tipo: 'estudio', zona: 'Lanús', direccion: 'Av. Hipólito Yrigoyen 4125 Of. 1', telefono: '11 6459-6254', whatsapp: '5491164596254', rating: 5, resenas: 76, tema: 'editorial', refs: ['despido', 'transito', 'sucesiones'] },
  { slug: 'totxo', nombre: 'Totxo & Asociados', tipo: 'estudio', zona: 'Lanús', direccion: 'Ministro Brin 2932', telefono: '11 3650-7446', whatsapp: '', rating: 5, resenas: 56, tema: 'obsidian', refs: ['art', 'enfermedad', 'transito', 'despido', 'sucesiones'] },
  { slug: 'grupo-avellaneda', nombre: 'Grupo Avellaneda - Productor Asesor de Seguros', tipo: 'seguros', zona: 'Avellaneda', direccion: 'Av. Manuel Belgrano 550 2° B', telefono: '11 6932-9243', whatsapp: '', rating: 5, resenas: 15, tema: 'editorial' },
  { slug: 'cupolo', nombre: 'Jorge Cupolo e Hijos', tipo: 'seguros', zona: 'Avellaneda', direccion: 'Brasil 651', telefono: '4208-8399', whatsapp: '5491163702435', rating: 4.9, resenas: 107, tema: 'obsidian' },
  { slug: 'fernandez-seguros', nombre: 'Fernández Seguros', tipo: 'seguros', zona: 'Avellaneda', direccion: '9 de Julio 64', telefono: '11 4222-3897', whatsapp: '5491152490908', rating: 4.9, resenas: 96, tema: 'editorial' },
  { slug: 'nv-abogados', nombre: 'NV Abogados', tipo: 'estudio', zona: 'Lanús', direccion: 'Av. Hipólito Yrigoyen 4368 1°A', telefono: '11 2201-1651', whatsapp: '5491122011651', rating: 4.8, resenas: 63, tema: 'editorial', refs: ['despido', 'transito', 'sucesiones'] },
  { slug: 'luis-paez', nombre: 'Estudio Jurídico Luis Paez & Asociados', tipo: 'estudio', zona: 'Lanús', direccion: 'Magallanes 3304', telefono: '11 3574-4328', whatsapp: '5491135744328', rating: 5, resenas: 17, tema: 'obsidian' },
  { slug: 'baldrich', nombre: 'Estudio Jurídico Integral Baldrich & Asociados', tipo: 'estudio', zona: 'Lanús', direccion: 'Dr. A. Melo 2654', telefono: '11 2190-5751', whatsapp: '5491121905751', rating: 5, resenas: 18, tema: 'editorial' },
  { slug: 'juarez', nombre: 'Estudio Jurídico Dra. Juárez', tipo: 'estudio', zona: 'Lanús', direccion: 'Olegario V. Andrade 159', telefono: '11 2861-7364', whatsapp: '5491128617364', rating: 5, resenas: 31, tema: 'obsidian', refs: ['despido', 'art', 'transito', 'sucesiones'] },
  { slug: 'bazzano', nombre: 'Juan Bazzano - Asesor de seguros', tipo: 'seguros', zona: 'Avellaneda', direccion: 'Iberá 154 Dto 6', telefono: '11 6254-5353', whatsapp: '5491162545353', rating: 5, resenas: 78, tema: 'obsidian' },
  { slug: 'parkes', nombre: 'Estudio Parkes', tipo: 'estudio', zona: 'Lomas de Zamora', direccion: 'Mariano Boedo 375', telefono: '0800-222-6048', whatsapp: '', rating: 4.8, resenas: 112, tema: 'editorial', refs: ['despido', 'danos'] },
  { slug: 'lenardon', nombre: 'Estudio Jurídico Adrián Lenardón', tipo: 'estudio', zona: 'Lomas de Zamora', direccion: 'Tte. Gral. Ricchieri 55', telefono: '11 4095-0088', whatsapp: '', rating: 4.9, resenas: 95, tema: 'obsidian', refs: ['despido', 'art', 'sucesiones', 'danos'] },
  { slug: 'nancy-gomez', nombre: 'Dra. Nancy B. Gómez', tipo: 'estudio', zona: 'Quilmes', direccion: 'Suipacha 177', telefono: '+54 9 11 5529-8580', whatsapp: '5491155298580', rating: 5, resenas: 77, tema: 'editorial', refs: ['sucesiones'] },
  { slug: 'tms-abogados', nombre: 'TMS Abogados', tipo: 'estudio', zona: 'Lomas de Zamora', direccion: 'Laprida 418', telefono: '11 4292-7959', whatsapp: '', rating: null, resenas: 0, tema: 'obsidian', refs: ['despido', 'art', 'sucesiones'] },
  { slug: 'bellofatto', nombre: 'Estudio Jurídico Dr. Bellofatto & Asoc.', tipo: 'estudio', zona: 'Lomas de Zamora', direccion: 'Laprida 732', telefono: '11 6157-5089', whatsapp: '5491161575089', rating: null, resenas: 0, tema: 'editorial', refs: ['despido', 'danos', 'transito'] },
  { slug: 'echevarria', nombre: 'Estudio Jurídico Dra. Hosanna Echevarría', tipo: 'estudio', zona: 'CABA, Tribunales', direccion: 'Lavalle 1768', telefono: '11 5601-1132', whatsapp: '5491156011132', rating: null, resenas: 0, tema: 'obsidian', refs: ['sucesiones', 'transito'] },
  { slug: 'kader', nombre: 'Dra. Valeria Kader | Abogada Laboral', tipo: 'estudio', zona: 'Lomas de Zamora', direccion: 'Laprida 432', telefono: '11 6299-9829', whatsapp: '5491162999829', rating: 5, resenas: 34, tema: 'editorial', refs: ['despido', 'transito', 'sucesiones'] },
  { slug: 'abogados-especialistas-art', nombre: 'Abogados especialistas ART', tipo: 'estudio', zona: 'Quilmes', direccion: 'Garibaldi 335', telefono: '11 4914-2580', whatsapp: '', rating: 5, resenas: 30, tema: 'obsidian', refs: ['despido', 'art'] },
  { slug: 'bms', nombre: 'Estudio Jurídico BMS', tipo: 'estudio', zona: 'Lomas de Zamora', direccion: 'Av. Hipólito Yrigoyen 8774', telefono: '11 6093-0878', whatsapp: '5491160930878', rating: 4.8, resenas: 30, tema: 'editorial', refs: ['transito', 'art', 'enfermedad'] },
  { slug: 'borsa', nombre: 'Estudio Borsa Abogados', tipo: 'estudio', zona: 'Quilmes', direccion: 'Alsina 95', telefono: '11 2334-6490', whatsapp: '5491123346490', rating: 5, resenas: 24, tema: 'obsidian', refs: ['transito', 'art', 'despido', 'sucesiones'] },
  { slug: 'sr-abogados', nombre: 'SR Abogados & Asociados', tipo: 'estudio', zona: 'Quilmes, Bernal Oeste', direccion: 'Av. Los Quilmes 1021', telefono: '11 3065-1440', whatsapp: '5491130651440', rating: null, resenas: 0, tema: 'editorial', refs: ['despido', 'art', 'enfermedad', 'transito', 'sucesiones'] },
  { slug: 'dario-sanchez', nombre: 'Dario Sánchez Abogado Estudio Jurídico', tipo: 'estudio', zona: 'Quilmes', direccion: 'Aristóbulo del Valle 769', telefono: '11 5460-2385', whatsapp: '5491154602385', rating: 5, resenas: 20, tema: 'obsidian', refs: ['sucesiones', 'transito', 'despido'] },
  { slug: 'upr-abogados', nombre: 'UPR Abogados - Accidentes de tránsito', tipo: 'estudio', zona: 'CABA, Microcentro', direccion: 'Sarmiento 747', telefono: '11 5400-4238', whatsapp: '5491154004238', rating: 5, resenas: 13, tema: 'editorial', refs: ['transito'] },
  { slug: 'cobo', nombre: 'Estudio Cobo & Asoc.', tipo: 'estudio', zona: 'Lomas de Zamora, Las Lomitas', direccion: 'Mariano Sánchez de Loria 341', telefono: '+54 9 11 3254-0405', whatsapp: '5491132540405', rating: 5, resenas: 11, tema: 'obsidian', refs: ['transito', 'art', 'enfermedad', 'sucesiones'] },
  { slug: 'moreau', nombre: 'Estudio Jurídico Moreau Abogados', tipo: 'estudio', zona: 'CABA, Tribunales', direccion: 'Tucumán 1650', telefono: '11 6102-5050', whatsapp: '5491161025050', rating: null, resenas: 0, tema: 'editorial', refs: ['transito', 'art', 'despido'] },
  { slug: 'acevedo-lago', nombre: 'Estudio Jurídico Acevedo-Lago y asoc.', tipo: 'estudio', zona: 'Avellaneda', direccion: 'Florentino Ameghino 833', telefono: '11 5142-7121', whatsapp: '5491151427121', rating: 5, resenas: 43, tema: 'obsidian' },
  { slug: 'cano-zacarias', nombre: 'Cano - Zacarías, Productores Asesores de Seguros', tipo: 'seguros', zona: 'Quilmes', direccion: 'Aimé Tschiffely 4300', telefono: '11 6455-3337', whatsapp: '5491164553337', rating: 4.8, resenas: 24, tema: 'editorial' },
  { slug: 'vodeb', nombre: 'Estudio Vodeb & Asoc. Abogados', tipo: 'estudio', zona: 'Avellaneda', direccion: 'Av. Bartolomé Mitre 351', telefono: '11 4201-0059', whatsapp: '', rating: 4.1, resenas: 21, tema: 'editorial', refs: ['despido', 'sucesiones', 'danos'] },
  { slug: 'lomas-seguros', nombre: 'Organización Lomas Seguros Generales', tipo: 'seguros', zona: 'Lomas de Zamora', direccion: 'Av. Colombres 1495', telefono: '11 5313-4904', whatsapp: '5491153134904', rating: 4.6, resenas: 20, tema: 'obsidian' },
  { slug: 'san-carlos', nombre: 'Organización San Carlos', tipo: 'seguros', zona: '', direccion: '', whatsapp: '', rating: null, resenas: 0, tema: 'editorial' },
  // ── Tanda 2 (27 prospectos). Sin dirección en la planilla; "salud" y "penal" no tienen área en el sistema (familia => sucesiones). ──
  { slug: 'cc-adrogue', nombre: 'C&C Estudio Jurídico Integral - Adrogué', tipo: 'estudio', zona: 'Adrogué', direccion: '', telefono: '11 3615-4578', whatsapp: '5491136154578', rating: 5, resenas: 79, tema: 'editorial', refs: ['transito', 'despido', 'art', 'sucesiones'] },
  { slug: 'sanchez-temperley', nombre: 'Estudio Jurídico Sánchez & Asoc', tipo: 'estudio', zona: 'Temperley', direccion: '', telefono: '11 6537-2962', whatsapp: '5491165372962', rating: 5, resenas: 36, tema: 'obsidian', refs: ['despido', 'art', 'transito', 'danos', 'sucesiones'] },
  { slug: 'correa-silvina', nombre: 'Estudio Juridico Dra. Correa Silvina', tipo: 'estudio', zona: 'Banfield', direccion: '', telefono: '11 6115-4576', whatsapp: '5491161154576', rating: 5, resenas: 32, tema: 'editorial', refs: ['transito'] },
  { slug: 'carnavale', nombre: 'Estudio Jurídico Carnavale', tipo: 'estudio', zona: 'Banfield', direccion: '', telefono: '11 6041-6349', whatsapp: '5491160416349', rating: 5, resenas: 31, tema: 'obsidian', refs: ['art', 'enfermedad'] },
  { slug: 'burgos-rodriguez', nombre: 'ESTUDIO JURÍDICO BURGOS RODRIGUEZ', tipo: 'estudio', zona: 'Monte Grande', direccion: '', telefono: '11 5914-7227', whatsapp: '5491159147227', rating: 5, resenas: 34, tema: 'editorial', refs: ['transito', 'despido', 'art', 'sucesiones'] },
  { slug: 'herrera-ramos', nombre: 'Estudio jurídico H&R abogados HERRERA-RAMOS', tipo: 'estudio', zona: 'Monte Grande', direccion: '', telefono: '11 3825-8382', whatsapp: '5491138258382', rating: 4.9, resenas: 39, tema: 'obsidian', refs: ['art', 'transito'] },
  { slug: 'cristian-lobo', nombre: 'Estudio Juridico Cristian Pablo Lobo Abogado', tipo: 'estudio', zona: 'Banfield', direccion: '', telefono: '11 5126-6649', whatsapp: '5491151266649', rating: 5, resenas: 21, tema: 'editorial', refs: ['despido', 'transito', 'sucesiones'] },
  { slug: 'sv-monte-grande', nombre: 'ESTUDIO JURIDICO SV', tipo: 'estudio', zona: 'Monte Grande', direccion: '', telefono: '11 5762-0390', whatsapp: '5491157620390', rating: 5, resenas: 16, tema: 'obsidian', refs: ['transito', 'despido'] },
  { slug: 'culela-godino-argnani', nombre: 'CULELA-GODINO-ARGNANI', tipo: 'estudio', zona: 'Monte Grande', direccion: '', telefono: '11 5336-5573', whatsapp: '5491153365573', rating: 4.7, resenas: 3, tema: 'editorial', refs: ['transito', 'art'] },
  { slug: 'sb-abogados', nombre: 'Estudio SB Abogados', tipo: 'estudio', zona: 'Monte Grande', direccion: '', telefono: '11 4367-9591', whatsapp: '', rating: 5, resenas: 2, tema: 'obsidian', refs: ['despido', 'danos'] },
  { slug: 'dra-gomez-monte-grande', nombre: 'Estudio Dra Gómez', tipo: 'estudio', zona: 'Monte Grande', direccion: '', telefono: '11 4281-7424', whatsapp: '', rating: 5, resenas: 2, tema: 'editorial', refs: ['despido', 'art'] },
  { slug: 'fontan-asoc', nombre: 'Estudio Juridico Fontan & Asoc.', tipo: 'estudio', zona: 'Banfield', direccion: '', telefono: '11 4248-6282', whatsapp: '', rating: 4.3, resenas: 6, tema: 'obsidian' },
  { slug: 'mendez-abogados', nombre: 'Mendez Hector Alberto. MENDEZ ABOGADOS', tipo: 'estudio', zona: 'Temperley', direccion: '', telefono: '11 4231-6081', whatsapp: '', rating: 5, resenas: 24, tema: 'editorial' },
  { slug: 'accidentes-monte-grande', nombre: 'Abogado - Accidentes de tránsito', tipo: 'estudio', zona: 'Monte Grande', direccion: '', telefono: '11 5905-4821', whatsapp: '5491159054821', rating: null, resenas: 0, tema: 'obsidian', refs: ['transito', 'art'] },
  { slug: 'massa-y-mosca', nombre: 'MASSA Y MOSCA Productor de Seguros', tipo: 'seguros', zona: 'Temperley', direccion: '', telefono: '11 2398-5127', whatsapp: '5491123985127', rating: 4.8, resenas: 44, tema: 'editorial' },
  { slug: 'garcia-marino', nombre: 'ORGANIZACION GARCIA MARIÑO SRL', tipo: 'seguros', zona: 'Monte Grande', direccion: '', telefono: '11 2081-7087', whatsapp: '5491120817087', rating: 4.4, resenas: 92, tema: 'obsidian' },
  { slug: 'viz-seguros', nombre: 'Viz Seguros', tipo: 'seguros', zona: 'Berazategui', direccion: '', telefono: '11 6542-8128', whatsapp: '5491165428128', rating: 5, resenas: 24, tema: 'editorial' },
  { slug: 'sf-seguros', nombre: 'SF- Seguros y Gestoria automotor', tipo: 'seguros', zona: 'Berazategui', direccion: '', telefono: '11 4405-1646', whatsapp: '', rating: 5, resenas: 18, tema: 'obsidian' },
  { slug: 'grupo-valorio', nombre: 'Grupo Valorio Productores de Seguros', tipo: 'seguros', zona: 'Adrogué', direccion: '', telefono: '11 3084-1525', whatsapp: '5491130841525', rating: 5, resenas: 13, tema: 'editorial' },
  { slug: 'sp-seguros', nombre: 'SP Seguros', tipo: 'seguros', zona: 'Berazategui', direccion: '', telefono: '11 6288-1498', whatsapp: '5491162881498', rating: 4.7, resenas: 12, tema: 'obsidian' },
  { slug: 'af-seguros', nombre: 'AF Seguros e inversiones', tipo: 'seguros', zona: 'Berazategui', direccion: '', telefono: '11 3256-9591', whatsapp: '5491132569591', rating: 5, resenas: 9, tema: 'editorial' },
  { slug: 'otero-seguros', nombre: 'Otero: Productores Asesores de Seguros', tipo: 'seguros', zona: 'Monte Grande', direccion: '', telefono: '11 4281-7673', whatsapp: '', rating: 4.4, resenas: 7, tema: 'obsidian' },
  { slug: 'seguros-rs', nombre: 'Productor Asesor de Seguros RS', tipo: 'seguros', zona: 'Berazategui', direccion: '', telefono: '11 3250-1559', whatsapp: '5491132501559', rating: 5, resenas: 1, tema: 'editorial' },
  { slug: 'celeste-cabral', nombre: 'Celeste Cabral Productora Asesora de Seguros', tipo: 'seguros', zona: 'Berazategui', direccion: '', telefono: '11 2294-1585', whatsapp: '5491122941585', rating: 4, resenas: 1, tema: 'obsidian' },
  { slug: 'asesores-seguros-temperley', nombre: 'Asesores de Seguros y Servicios', tipo: 'seguros', zona: 'Temperley', direccion: '', telefono: '11 5337-9458', whatsapp: '5491153379458', rating: 5, resenas: 1, tema: 'editorial' },
  { slug: 'gys-seguros', nombre: 'GyS Productores de Seguros', tipo: 'seguros', zona: 'Monte Grande', direccion: '', telefono: '11 5769-5400', whatsapp: '5491157695400', rating: null, resenas: 0, tema: 'obsidian' },
  { slug: 'seguros-monte-grande', nombre: 'seguros monte grande', tipo: 'seguros', zona: 'Monte Grande', direccion: '', telefono: '11 4367-9389', whatsapp: '', rating: null, resenas: 0, tema: 'editorial' },
  // ── Tanda 3 (27 prospectos). Sin dirección en la planilla; los estudios sin especialidades usan el set genérico. ──
  { slug: 'i-rs-abogados', nombre: 'I & RS Abogados', tipo: 'estudio', zona: 'Quilmes Centro', direccion: '', telefono: '11 3173-4756', whatsapp: '5491131734756', rating: 4.9, resenas: 67, tema: 'editorial' },
  { slug: 'contreras-cerrudo', nombre: 'Estudio Jurídico Contreras Cerrudo', tipo: 'estudio', zona: 'Ezeiza', direccion: '', telefono: '11 6885-7381', whatsapp: '5491168857381', rating: 4.9, resenas: 29, tema: 'obsidian', refs: ['transito'] },
  { slug: 'estudio-florencio-varela', nombre: 'Estudio Jurídico Florencio Varela', tipo: 'estudio', zona: 'Florencio Varela', direccion: '', telefono: '11 2061-8659', whatsapp: '5491120618659', rating: 4.8, resenas: 54, tema: 'editorial', refs: ['despido', 'art', 'transito', 'sucesiones'] },
  { slug: 'dra-pecone-ezpeleta', nombre: 'Dra. Ana María Pecone', tipo: 'estudio', zona: 'Ezpeleta Oeste', direccion: '', telefono: '11 4938-7070', whatsapp: '', rating: 4.9, resenas: 106, tema: 'obsidian', refs: ['despido', 'art', 'transito', 'sucesiones'] },
  { slug: 'rojas-hachuel', nombre: 'Estudio Juridico Rojas - Hachuel & Asoc.', tipo: 'estudio', zona: 'San Francisco Solano', direccion: '', telefono: '11 3821-3474', whatsapp: '5491138213474', rating: 5, resenas: 39, tema: 'editorial', refs: ['despido'] },
  { slug: 'estudio-mitre-ezpeleta', nombre: 'Estudio Jurídico Mitre', tipo: 'estudio', zona: 'Ezpeleta', direccion: '', telefono: '11 6605-5840', whatsapp: '5491166055840', rating: 5, resenas: 1, tema: 'obsidian', refs: ['art'] },
  { slug: 'estudio-candido', nombre: 'Estudio Jurídico Candido', tipo: 'estudio', zona: 'San Francisco Solano', direccion: '', telefono: '11 6425-2112', whatsapp: '5491164252112', rating: 4.7, resenas: 3, tema: 'editorial', refs: ['despido', 'transito'] },
  { slug: 'estudio-ferreira-solano', nombre: 'Estudio Jurídico Ferreira', tipo: 'estudio', zona: 'San Francisco Solano', direccion: '', telefono: '11 6485-9640', whatsapp: '5491164859640', rating: null, resenas: 0, tema: 'obsidian', refs: ['art', 'transito'] },
  { slug: 'peralta-asoc-bernal', nombre: 'Estudio Jurídico Integral Peralta & Asoc.', tipo: 'estudio', zona: 'Bernal', direccion: '', telefono: '11 3956-8692', whatsapp: '5491139568692', rating: 5, resenas: 47, tema: 'editorial' },
  { slug: 'estudio-cordoba-solano', nombre: 'ESTUDIO JURIDICO CÓRDOBA', tipo: 'estudio', zona: 'San Francisco Solano', direccion: '', telefono: '11 6134-3613', whatsapp: '5491161343613', rating: 4.9, resenas: 11, tema: 'obsidian' },
  { slug: 'fogwill-ezpeleta', nombre: 'Estudio Jurídico Fogwill Hermanos y Asoc.', tipo: 'estudio', zona: 'Ezpeleta', direccion: '', telefono: '11 6741-6245', whatsapp: '5491167416245', rating: 5, resenas: 1, tema: 'editorial' },
  { slug: 'dra-garcilazo-bernal', nombre: 'ESTUDIO JURÍDICO QUILMES DRA GARCILAZO', tipo: 'estudio', zona: 'Bernal', direccion: '', telefono: '11 5946-9130', whatsapp: '5491159469130', rating: 5, resenas: 307, tema: 'obsidian' },
  { slug: 'estudio-garate-varela', nombre: 'Estudio Jurídico Integral Gárate', tipo: 'estudio', zona: 'Florencio Varela', direccion: '', telefono: '11 5620-1827', whatsapp: '5491156201827', rating: 4.9, resenas: 62, tema: 'editorial', refs: ['sucesiones'] },
  { slug: 'cardoso-seguros', nombre: 'Cardoso Seguros', tipo: 'seguros', zona: 'Florencio Varela', direccion: '', telefono: '11 3034-1705', whatsapp: '5491130341705', rating: 4.9, resenas: 108, tema: 'obsidian' },
  { slug: 'grupo-di-corinto', nombre: 'SEGUROS GRUPO DI CORINTO', tipo: 'seguros', zona: 'Florencio Varela', direccion: '', telefono: '11 3886-3076', whatsapp: '5491138863076', rating: 4.4, resenas: 105, tema: 'editorial' },
  { slug: 'bas-seguros', nombre: 'Bas Seguros', tipo: 'seguros', zona: 'Florencio Varela', direccion: '', telefono: '11 5008-8394', whatsapp: '5491150088394', rating: 4, resenas: 44, tema: 'obsidian' },
  { slug: 'ezequiel-mumbru', nombre: 'Ezequiel Mumbrú Seguros', tipo: 'seguros', zona: 'Florencio Varela', direccion: '', telefono: '11 3841-4081', whatsapp: '5491138414081', rating: 5, resenas: 7, tema: 'editorial' },
  { slug: 'ivana-giallonardo', nombre: 'Ivana Giallonardo Productor De Seguros', tipo: 'seguros', zona: 'Florencio Varela', direccion: '', telefono: '11 6833-2729', whatsapp: '5491168332729', rating: 3, resenas: 4, tema: 'obsidian' },
  { slug: 'iara-martin-seguros', nombre: 'IARA MARTIN PRODUCTORA DE SEGUROS', tipo: 'seguros', zona: 'Ezeiza (Tristán Suárez)', direccion: '', telefono: '11 5634-1641', whatsapp: '5491156341641', rating: 4.9, resenas: 148, tema: 'editorial' },
  { slug: 'estudio-canning-seguros', nombre: 'Estudio Canning - Seguros', tipo: 'seguros', zona: 'Ezeiza (Canning)', direccion: '', telefono: '11 6994-2303', whatsapp: '5491169942303', rating: 4.7, resenas: 41, tema: 'obsidian' },
  { slug: 'ezeiza-seguros-ricarde', nombre: 'Ezeiza Seguros Ricarde', tipo: 'seguros', zona: 'Ezeiza (Canning)', direccion: '', telefono: '11 2309-0991', whatsapp: '5491123090991', rating: 4.1, resenas: 37, tema: 'editorial' },
  { slug: 'sciaroni-seguros', nombre: 'Sciaroni Seguros', tipo: 'seguros', zona: 'Ezeiza (Tristán Suárez)', direccion: '', telefono: '11 3824-5800', whatsapp: '5491138245800', rating: 4.7, resenas: 19, tema: 'obsidian' },
  { slug: 'mt-seguros-ezeiza', nombre: 'MT SEGUROS Ezeiza', tipo: 'seguros', zona: 'Ezeiza', direccion: '', telefono: '11 2328-1959', whatsapp: '5491123281959', rating: 5, resenas: 5, tema: 'editorial' },
  { slug: 'si-asesores-bernal', nombre: 'SI asesores de seguros', tipo: 'seguros', zona: 'Bernal', direccion: '', telefono: '11 6300-0707', whatsapp: '5491163000707', rating: 4.9, resenas: 42, tema: 'obsidian' },
  { slug: 'segusur-bernal', nombre: 'SEGUSUR Seguros', tipo: 'seguros', zona: 'Bernal', direccion: '', telefono: '11 6381-6824', whatsapp: '5491163816824', rating: 4.6, resenas: 21, tema: 'editorial' },
  { slug: 'np-seguros-gestoria', nombre: 'NP Seguros y Gestoria', tipo: 'seguros', zona: 'San Francisco Solano', direccion: '', telefono: '11 3727-3690', whatsapp: '5491137273690', rating: 5, resenas: 35, tema: 'obsidian' },
  { slug: 'seguros-rivadavia-solano', nombre: 'Seguros Rivadavia y Generales', tipo: 'seguros', zona: 'San Francisco Solano', direccion: '', telefono: '11 6914-7157', whatsapp: '5491169147157', rating: 4.4, resenas: 11, tema: 'editorial' },
  // ── Tanda 4 (39 prospectos, planilla del 21/12/2026). Sin dirección. El WhatsApp es el celular de la ficha de Maps; salvo ACP, AGL y Divorcio Express (link wa.me en su web), no está confirmado como WhatsApp. ──
  { slug: 'alfa-pet-shop', nombre: 'Veterinaria Alfa Pet Shop', tipo: 'servicio', rubro: 'Veterinaria y pet shop', rubroId: 'veterinaria', zona: 'Lanús', direccion: '', whatsapp: '5491157324881', rating: 4.9, resenas: 185, tema: 'editorial', acento: '#2A9D8F', refs: ['consulta', 'vacunacion', 'peluqueria', 'petshop'] },
  { slug: 'veterinaria-wilde', nombre: 'Veterinaria Wilde', tipo: 'servicio', rubro: 'Veterinaria', rubroId: 'veterinaria', zona: 'Wilde, Avellaneda', direccion: '', whatsapp: '5491164096888', rating: 4.8, resenas: 94, tema: 'editorial', acento: '#3BA776' },
  { slug: 'veterinaria-ohana', nombre: 'Veterinaria Ohana Wilde', tipo: 'servicio', rubro: 'Veterinaria', rubroId: 'veterinaria', zona: 'Wilde, Avellaneda', direccion: '', whatsapp: '5491123939692', rating: 4.6, resenas: 142, tema: 'editorial', acento: '#F4A261' },
  { slug: 'veterinaria-huesos', nombre: 'Veterinaria Huesos', tipo: 'servicio', rubro: 'Veterinaria', rubroId: 'veterinaria', zona: 'Quilmes', direccion: '', whatsapp: '5491158220491', rating: 4.8, resenas: 539, tema: 'editorial', acento: '#E76F51' },
  { slug: 'veterinaria-tweety', nombre: 'Veterinaria Tweety Ecografías', tipo: 'servicio', rubro: 'Veterinaria con ecografías', rubroId: 'veterinaria', zona: 'Quilmes', direccion: '', whatsapp: '5491122773059', rating: 4.6, resenas: 1026, tema: 'editorial', acento: '#E9B949', refs: ['ecografias', 'consulta', 'vacunacion'] },
  { slug: 'odontologia-vallejo', nombre: 'Consultorio Odontológico Dra. Bibiana Vallejo', tipo: 'servicio', rubro: 'Odontología', rubroId: 'odontologia', zona: 'Lomas de Zamora', direccion: '', whatsapp: '5491155151492', rating: 4.9, resenas: 38, tema: 'editorial', acento: '#3A86FF' },
  { slug: 'odontologia-piacentini', nombre: 'Odontología Integral Dra. Andrea Piacentini', tipo: 'servicio', rubro: 'Odontología y cirugía', rubroId: 'odontologia', zona: 'Lomas de Zamora', direccion: '', whatsapp: '5491134444100', rating: 4.9, resenas: 130, tema: 'editorial', acento: '#4CC9F0', refs: ['consulta', 'arreglos', 'cirugia'] },
  { slug: 'odontologia-angelucci', nombre: 'Dra. Angelucci Odontología', tipo: 'servicio', rubro: 'Odontología', rubroId: 'odontologia', zona: 'Lanús', direccion: '', whatsapp: '5491149276907', rating: 5, resenas: 24, tema: 'editorial', acento: '#2EC4B6', refs: ['consulta', 'infantil', 'arreglos'] },
  { slug: 'iberlucea-dental', nombre: 'Iberluceadental - Odontóloga Marcela Espósito', tipo: 'servicio', rubro: 'Odontología y ortodoncia', rubroId: 'odontologia', zona: 'Lanús', direccion: '', whatsapp: '5491135948348', rating: 4.9, resenas: 57, tema: 'editorial', acento: '#0096C7', refs: ['ortodoncia', 'estetica', 'consulta'] },
  { slug: 'odontologico-sarmiento', nombre: 'Consultorio Odontológico Sarmiento', tipo: 'servicio', rubro: 'Odontología', rubroId: 'odontologia', zona: 'Avellaneda', direccion: '', whatsapp: '5491128019782', rating: 5, resenas: 46, tema: 'editorial', acento: '#1D4ED8' },
  { slug: 'cekives', nombre: 'CEKIVES - Centro de Kinesiología y Rehabilitación', tipo: 'servicio', rubro: 'Kinesiología', rubroId: 'kinesiologia', zona: 'Quilmes Oeste', direccion: '', whatsapp: '5491157676865', rating: 4.9, resenas: 37, tema: 'editorial', acento: '#00A896', refs: ['traumato', 'columna', 'pelvico'] },
  { slug: 'fisiosalud-quilmes', nombre: 'FISIOSALUD', tipo: 'servicio', rubro: 'Kinesiología', rubroId: 'kinesiologia', zona: 'Quilmes', direccion: '', whatsapp: '5491124051881', rating: 4.7, resenas: 59, tema: 'editorial', acento: '#52B788' },
  { slug: 'grupo-kinesis-quilmes', nombre: 'Grupo Kinesis Quilmes', tipo: 'servicio', rubro: 'Kinesiología', rubroId: 'kinesiologia', zona: 'Quilmes', direccion: '', whatsapp: '5491125704268', rating: 4.6, resenas: 82, tema: 'editorial', acento: '#0077B6' },
  { slug: 'cousins-estetica', nombre: 'Cousins centro de estética', tipo: 'servicio', rubro: 'Estética', rubroId: 'estetica', zona: 'Lanús', direccion: '', whatsapp: '5491133178192', rating: 5, resenas: 65, tema: 'editorial', acento: '#C97C7C' },
  { slug: 'carpediem-estetica', nombre: 'Carpediem centro de estética', tipo: 'servicio', rubro: 'Estética', rubroId: 'estetica', zona: 'Lanús', direccion: '', whatsapp: '5491158300451', rating: 5, resenas: 39, tema: 'editorial', acento: '#B5838D', refs: ['aparatologia', 'prp', 'laser', 'masajes'] },
  { slug: 'harmonic-senses', nombre: 'Harmonic Senses', tipo: 'servicio', rubro: 'Estética y spa', rubroId: 'estetica', zona: 'Banfield', direccion: '', whatsapp: '5491120048759', rating: 4.6, resenas: 141, tema: 'editorial', acento: '#9D8189', refs: ['aparatologia', 'corporal', 'masajes'] },
  { slug: 'fp-estetica', nombre: 'FP Estética Integral', tipo: 'servicio', rubro: 'Estética', rubroId: 'estetica', zona: 'Banfield', direccion: '', whatsapp: '5491131414116', rating: 5, resenas: 24, tema: 'editorial', acento: '#E5989B' },
  { slug: 'ng-estetica', nombre: 'Estética integral unisex Noelia Gianzanti', tipo: 'servicio', rubro: 'Estética', rubroId: 'estetica', zona: 'Banfield', direccion: '', whatsapp: '5491154957660', rating: 5, resenas: 36, tema: 'editorial', acento: '#BC8A7E' },
  { slug: 'estudio-cf', nombre: 'Estudio Contable CF', tipo: 'servicio', rubro: 'Estudio contable', rubroId: 'contable', zona: 'CABA, Floresta', direccion: '', whatsapp: '5491138412150', rating: 4.9, resenas: 19, tema: 'editorial', acento: '#1B4965', refs: ['impuestos', 'sueldos', 'balances'] },
  { slug: 'estudio-acp', nombre: 'ACP Estudio Jurídico - Contable', tipo: 'servicio', rubro: 'Estudio contable y jurídico', rubroId: 'contable', zona: 'Avellaneda y CABA', direccion: '', whatsapp: '5491157607128', rating: 5, resenas: 166, tema: 'editorial', acento: '#2B2D42' },
  { slug: 'contable-pacheco-rodriguez', nombre: 'Estudio Contable Impositivo Pacheco Rodriguez', tipo: 'servicio', rubro: 'Estudio contable', rubroId: 'contable', zona: 'Quilmes Oeste', direccion: '', whatsapp: '5491157963503', rating: 5, resenas: 16, tema: 'editorial', acento: '#264653', refs: ['impuestos', 'monotributo'] },
  { slug: 'contable-gondar', nombre: 'Estudio Contable Gondar', tipo: 'servicio', rubro: 'Estudio contable', rubroId: 'contable', zona: 'Berazategui', direccion: '', whatsapp: '5491131461919', rating: 5, resenas: 27, tema: 'editorial', acento: '#3D5A80' },
  { slug: 'egm-asociados', nombre: 'EGM & Asociados', tipo: 'estudio', zona: 'Avellaneda', direccion: '', whatsapp: '5491141740919', rating: 5, resenas: 7, tema: 'editorial', acento: '#1F3A5F', refs: ['despido', 'sucesiones'], conFaq: true },
  { slug: 'estudio-raggi', nombre: 'Estudio Jurídico Dr. Pablo Federico Raggi', tipo: 'estudio', zona: 'Lanús', direccion: '', whatsapp: '5491159532761', rating: 4.8, resenas: 29, tema: 'editorial', acento: '#22333B', refs: ['despido', 'sucesiones'], conFaq: true },
  { slug: 'divorcio-express-tarulla', nombre: 'Divorcio Express - Estudio Jurídico Dra. Victoria Tarulla', tipo: 'estudio', zona: 'CABA, Villa Gral. Mitre', direccion: '', whatsapp: '5491130998533', rating: 4.8, resenas: 89, tema: 'editorial', acento: '#6D597A', refs: ['sucesiones'], conFaq: true },
  { slug: 'florencia-nunez-seguros', nombre: 'Florencia Nuñez Productora Asesora de Seguros', tipo: 'seguros', zona: 'CABA, Floresta', direccion: '', whatsapp: '5491178989999', rating: 5, resenas: 59, tema: 'editorial', acento: '#0B6E4F', conFaq: true },
  { slug: 'jtj-arquitectura', nombre: 'JTJ Arquitectura', tipo: 'servicio', rubro: 'Arquitectura y reformas', rubroId: 'arquitectura', zona: 'Lomas de Zamora', direccion: '', whatsapp: '5491121881041', rating: 5, resenas: 29, tema: 'editorial', acento: '#C8553D', refs: ['renders', 'llave', 'proyecto', 'reformas'] },
  { slug: 'agl-arquitecto', nombre: 'Estudio AGL arquitectos', tipo: 'servicio', rubro: 'Arquitectura y planos municipales', rubroId: 'arquitectura', zona: 'Lomas de Zamora', direccion: '', whatsapp: '5491135737899', rating: 5, resenas: 8, tema: 'editorial', acento: '#B08968', refs: ['planos', 'proyecto', 'reformas'] },
  { slug: 'myd-arquitectura', nombre: 'MyD Arquitectura', tipo: 'servicio', rubro: 'Arquitectura y reformas', rubroId: 'arquitectura', zona: 'Banfield', direccion: '', whatsapp: '5491165990833', rating: 4.9, resenas: 53, tema: 'editorial', acento: '#A68A64' },
  { slug: 'arquitectura-borda', nombre: 'Arquitectura Borda', tipo: 'servicio', rubro: 'Arquitectura y reformas', rubroId: 'arquitectura', zona: 'CABA, Floresta', direccion: '', whatsapp: '5491135798418', rating: 4.9, resenas: 11, tema: 'editorial', acento: '#7F5539' },
  { slug: 'taller-roberto', nombre: 'Taller Mecánico Roberto', tipo: 'servicio', rubro: 'Taller mecánico (cajas automáticas)', rubroId: 'taller', zona: 'Avellaneda', direccion: '', whatsapp: '5491136897631', rating: 4.9, resenas: 63, tema: 'editorial', acento: '#D62828', refs: ['cajas', 'service', 'diagnostico'] },
  { slug: 'are-service', nombre: 'A.R.E. Service', tipo: 'servicio', rubro: 'Taller (inyección y aire acondicionado)', rubroId: 'taller', zona: 'Avellaneda', direccion: '', whatsapp: '5491127174048', rating: 4.8, resenas: 122, tema: 'editorial', acento: '#F77F00', refs: ['diagnostico', 'aire', 'service'] },
  { slug: 'taller-jr', nombre: 'Taller mecánico JR', tipo: 'servicio', rubro: 'Taller mecánico', rubroId: 'taller', zona: 'Avellaneda', direccion: '', whatsapp: '5491163816380', rating: 4.8, resenas: 73, tema: 'editorial', acento: '#E63946' },
  { slug: 'workshop-avellaneda', nombre: 'Workshop Avellaneda', tipo: 'servicio', rubro: 'Taller (inyección electrónica)', rubroId: 'taller', zona: 'Avellaneda', direccion: '', whatsapp: '5491166210133', rating: 4.6, resenas: 28, tema: 'editorial', acento: '#FCA311', refs: ['diagnostico', 'service', 'mecanica'] },
  { slug: 'dht-aire-acondicionado', nombre: 'Servicios DHT Aire Acondicionado', tipo: 'servicio', rubro: 'Servicio técnico de aire acondicionado', rubroId: 'aire', zona: 'Lanús', direccion: '', whatsapp: '5491132066197', rating: 4.9, resenas: 144, tema: 'editorial', acento: '#0EA5E9' },
  { slug: 'aire-gfernandez', nombre: 'Aire acondicionado matriculado G. Fernández', tipo: 'servicio', rubro: 'Servicio técnico de aire acondicionado', rubroId: 'aire', zona: 'Lanús', direccion: '', whatsapp: '5491134393030', rating: 5, resenas: 67, tema: 'editorial', acento: '#38BDF8' },
  { slug: 'onetech-quilmes', nombre: 'OneTech', tipo: 'servicio', rubro: 'Servicio técnico de celulares', rubroId: 'celulares', zona: 'Quilmes', direccion: '', whatsapp: '5491159354067', rating: 4.8, resenas: 514, tema: 'editorial', acento: '#7209B7' },
  { slug: 'tecno-repair-quilmes', nombre: 'Tecno Repair', tipo: 'servicio', rubro: 'Servicio técnico (celulares y PC)', rubroId: 'celulares', zona: 'Quilmes Oeste', direccion: '', whatsapp: '5491139202669', rating: 4.9, resenas: 262, tema: 'editorial', acento: '#3A0CA3', refs: ['pantalla', 'bateria', 'software', 'pc'] },
  { slug: 'reparar-quilmes', nombre: 'Reparar Quilmes', tipo: 'servicio', rubro: 'Servicio técnico de celulares', rubroId: 'celulares', zona: 'Quilmes', direccion: '', whatsapp: '5491150500495', rating: 4.9, resenas: 65, tema: 'editorial', acento: '#4361EE' },
  // ── Tanda 5 (CSV prospectos-2026-12-22-caba-interior-listos): CABA e interior. WhatsApp tomado de la ficha de Maps, sin confirmar. ──
  { slug: 'estudio-fazio', nombre: 'ESTUDIO JURÍDICO FAZIO', tipo: 'estudio', zona: 'Belgrano, CABA', direccion: '', whatsapp: '5491164136064', rating: 4.9, resenas: 82, tema: 'editorial', acento: '#1F3A5F', refs: ['sucesiones', 'despido'], conFaq: true },
  { slug: 'estudio-bnd', nombre: 'Estudio BND - Abogados', tipo: 'estudio', zona: 'Caballito, CABA', direccion: '', whatsapp: '5491168473999', rating: 5.0, resenas: 39, tema: 'editorial', acento: '#2B2D42', conFaq: true },
  { slug: 'dinofrio-asociados', nombre: 'Estudio Jurídico Dinofrio & Asociados.-', tipo: 'estudio', zona: 'Villa Urquiza, CABA', direccion: '', whatsapp: '5491130981728', rating: 5.0, resenas: 57, tema: 'editorial', acento: '#22333B', conFaq: true },
  { slug: 'velkavrh-rotter', nombre: 'Estudio Jurídico Dra. Estefanía Velkavrh Rotter', tipo: 'estudio', zona: 'Villa Urquiza, CABA', direccion: '', whatsapp: '5491168321362', rating: 5.0, resenas: 15, tema: 'editorial', acento: '#6D597A', conFaq: true },
  { slug: 'estudio-leu', nombre: 'Estudio Jurídico Leú', tipo: 'estudio', zona: 'Caballito, CABA', direccion: '', whatsapp: '5491173612443', rating: 5.0, resenas: 17, tema: 'editorial', acento: '#3D5A80', refs: ['sucesiones'], conFaq: true },
  { slug: 'ballerio-seguros', nombre: 'Mariano Ballerio - Federacion Patronal Seguros', tipo: 'seguros', zona: 'Villa Devoto, CABA', direccion: '', whatsapp: '5491151810097', rating: 5.0, resenas: 251, tema: 'editorial', acento: '#0B6E4F', conFaq: true },
  { slug: 'mercier-odontologia', nombre: 'Mercier Odontología Integral, Villa Urquiza. Dr. Delponte y Equipo.', tipo: 'servicio', rubro: 'Odontología', rubroId: 'odontologia', zona: 'Villa Urquiza, CABA', direccion: '', whatsapp: '5491170290571', rating: 5.0, resenas: 55, tema: 'editorial', acento: '#3A86FF' },
  { slug: 'odontologia-bazerque', nombre: 'CONSULTORIO DR BAZERQUE Y EQUIPO', tipo: 'servicio', rubro: 'Odontología', rubroId: 'odontologia', zona: 'Villa Urquiza, CABA', direccion: '', whatsapp: '5491159338231', rating: 4.8, resenas: 104, tema: 'editorial', acento: '#0096C7' },
  { slug: 'me-encanta-mi-dentista', nombre: 'ME ENCANTA MI DENTISTA Odontología Villa Urquiza', tipo: 'servicio', rubro: 'Odontología', rubroId: 'odontologia', zona: 'Villa Urquiza, CABA', direccion: '', whatsapp: '5491160532880', rating: 4.9, resenas: 168, tema: 'editorial', acento: '#2EC4B6' },
  { slug: 'cikin-kinesiologia', nombre: 'CIKIN KINESIOLOGIA', tipo: 'servicio', rubro: 'Kinesiología', rubroId: 'kinesiologia', zona: 'Caballito, CABA', direccion: '', whatsapp: '5491170652441', rating: 5.0, resenas: 44, tema: 'editorial', acento: '#00A896' },
  { slug: 'cosmetologia-eg', nombre: 'Estética y cosmetología EG', tipo: 'servicio', rubro: 'Cosmiatría y estética facial', rubroId: 'estetica', zona: 'Belgrano, CABA', direccion: '', whatsapp: '5491130044307', rating: 5.0, resenas: 79, tema: 'editorial', acento: '#C97C7C', refs: ['facial', 'aparatologia', 'masajes'] },
  { slug: 'mela-deco', nombre: 'Mela Deco', tipo: 'servicio', rubro: 'Arquitectura y diseño de interiores', rubroId: 'arquitectura', zona: 'Colegiales, CABA', direccion: '', whatsapp: '5491134558242', rating: 4.9, resenas: 122, tema: 'editorial', acento: '#A68A64', refs: ['proyecto', 'reformas', 'renders'] },
  { slug: 'ailen-brito-nutricion', nombre: 'Ailen Brito Nutrición', tipo: 'servicio', rubro: 'Nutrición', rubroId: 'nutricion', zona: 'Belgrano / Núñez, CABA', direccion: '', whatsapp: '5491121841775', rating: 5.0, resenas: 39, tema: 'editorial', acento: '#52B788' },
  { slug: 'mr-pets-devoto', nombre: 'Mr Pets veterinaria', tipo: 'servicio', rubro: 'Veterinaria y pet shop', rubroId: 'veterinaria', zona: 'Villa Devoto, CABA', direccion: '', whatsapp: '5491160587167', rating: 4.5, resenas: 168, tema: 'editorial', acento: '#F4A261', refs: ['consulta', 'vacunacion', 'peluqueria', 'petshop'] },
  { slug: 'psicoc-palermo', nombre: 'Psicoc - Psicología Terapia TCC Cognitivo conductual', tipo: 'servicio', rubro: 'Psicología', rubroId: 'psicologia', zona: 'Palermo, CABA', direccion: '', whatsapp: '5491168717007', rating: 4.9, resenas: 186, tema: 'editorial', acento: '#7B6CF6', refs: ['ansiedad', 'adultos', 'online'] },
  { slug: 'psicologa-en-palermo', nombre: 'Psicóloga en Palermo', tipo: 'servicio', rubro: 'Psicología', rubroId: 'psicologia', zona: 'Palermo, CABA', direccion: '', whatsapp: '5491126261919', rating: 5.0, resenas: 8, tema: 'editorial', acento: '#9D8189' },
  { slug: 'centurion-abogados', nombre: 'Andrés Centurión & abogados', tipo: 'estudio', zona: 'La Plata, Buenos Aires', direccion: '', whatsapp: '5492215555717', rating: 4.9, resenas: 39, tema: 'editorial', acento: '#1B4965', refs: ['despido', 'art', 'enfermedad'], conFaq: true },
  { slug: 'naza-ortodoncia', nombre: 'Consultorio Odontologico Naza Ortodoncia', tipo: 'servicio', rubro: 'Odontología y ortodoncia', rubroId: 'odontologia', zona: 'La Plata, Buenos Aires', direccion: '', whatsapp: '5492216102171', rating: 5.0, resenas: 120, tema: 'editorial', acento: '#4CC9F0', refs: ['ortodoncia', 'estetica', 'consulta'] },
  { slug: 'odontex-la-plata', nombre: 'ODONTEX', tipo: 'servicio', rubro: 'Odontología', rubroId: 'odontologia', zona: 'La Plata, Buenos Aires', direccion: '', whatsapp: '5492216007243', rating: 4.8, resenas: 119, tema: 'editorial', acento: '#1D4ED8' },
  { slug: 'area-kinesica-60', nombre: 'Área Kinésica 60 - Rehabilitación kinesiológica.', tipo: 'servicio', rubro: 'Kinesiología', rubroId: 'kinesiologia', zona: 'La Plata, Buenos Aires', direccion: '', whatsapp: '5492216815003', rating: 5.0, resenas: 145, tema: 'editorial', acento: '#2A9D8F' },
  { slug: 'cirec-kinesiologia', nombre: 'Cirec Kinesiología y fisioterapia', tipo: 'servicio', rubro: 'Kinesiología', rubroId: 'kinesiologia', zona: 'La Plata, Buenos Aires', direccion: '', whatsapp: '5492215125134', rating: 4.7, resenas: 295, tema: 'editorial', acento: '#0077B6', refs: ['traumato', 'columna', 'adultos'] },
  { slug: 'estudio-dental-lp', nombre: 'ESTUDIO DENTAL', tipo: 'servicio', rubro: 'Odontología estética', rubroId: 'odontologia', zona: 'La Plata, Buenos Aires', direccion: '', whatsapp: '5492213641982', rating: 4.7, resenas: 59, tema: 'editorial', acento: '#3A86FF', refs: ['estetica', 'consulta', 'ortodoncia'] },
  { slug: 'creactiva-arquitectura', nombre: 'Creactiva Studio - Arq Silvana Paje', tipo: 'servicio', rubro: 'Arquitectura', rubroId: 'arquitectura', zona: 'Gonnet, La Plata', direccion: '', whatsapp: '5492215025899', rating: 5.0, resenas: 16, tema: 'editorial', acento: '#B08968', refs: ['proyecto', 'planos', 'reformas'] },
  { slug: 'fulco-asociados', nombre: 'FULCO & ASOCIADOS Estudio Jurídico', tipo: 'estudio', zona: 'Rosario, Santa Fe', direccion: '', whatsapp: '5493416637568', rating: 5.0, resenas: 178, tema: 'editorial', acento: '#2B2D42', conFaq: true },
  { slug: 'melina-cabrejas', nombre: 'Estudio Jurídico. Abogada Melina Cabrejas', tipo: 'estudio', zona: 'Rosario, Santa Fe', direccion: '', whatsapp: '5493415862689', rating: 5.0, resenas: 23, tema: 'editorial', acento: '#5F0F40', refs: ['despido', 'sucesiones'], conFaq: true },
  { slug: 'dental-pueyrredon', nombre: 'CONSULTORIO DENTAL PUEYRREDON - Implantes, carillas y periodoncia en rosario ODONTOLOGIA', tipo: 'servicio', rubro: 'Odontología', rubroId: 'odontologia', zona: 'Rosario, Santa Fe', direccion: '', whatsapp: '5493417220496', rating: 4.9, resenas: 44, tema: 'editorial', acento: '#00B4D8', refs: ['cirugia', 'estetica', 'consulta'] },
  { slug: 'marin-group-seguros', nombre: 'Marin Group - Productores Asesores de Seguros - Broker de Seguros', tipo: 'seguros', zona: 'Rosario, Santa Fe', direccion: '', whatsapp: '5493416828226', rating: 5.0, resenas: 148, tema: 'editorial', acento: '#0B6E4F', conFaq: true },
  { slug: 'toselli-odontologia', nombre: 'Consultorio Odontológico Integral Nueva Córdoba. Od. Juan Pablo Toselli', tipo: 'servicio', rubro: 'Odontología', rubroId: 'odontologia', zona: 'Nueva Córdoba, Córdoba', direccion: '', whatsapp: '5493515193786', rating: 5.0, resenas: 30, tema: 'editorial', acento: '#3A86FF' },
  { slug: 'rondodent-massouh', nombre: 'Consultorio odontológico Sebastián Massouh (Rondodent)', tipo: 'servicio', rubro: 'Odontología', rubroId: 'odontologia', zona: 'Nueva Córdoba, Córdoba', direccion: '', whatsapp: '5493516369888', rating: 4.8, resenas: 61, tema: 'editorial', acento: '#0096C7' },
  { slug: 'coke-cordoba', nombre: 'KINESIOLOGIA Y FISIOTERAPIA "COKE CORDOBA" Nueva Córdoba Lic.Mariana Chacon', tipo: 'servicio', rubro: 'Kinesiología', rubroId: 'kinesiologia', zona: 'Nueva Córdoba, Córdoba', direccion: '', whatsapp: '5493513633597', rating: 5.0, resenas: 92, tema: 'editorial', acento: '#00A896' },
  { slug: 'ds-kinesiologia', nombre: 'DS kinesiologia', tipo: 'servicio', rubro: 'Kinesiología deportiva', rubroId: 'kinesiologia', zona: 'Córdoba capital', direccion: '', whatsapp: '5493512143138', rating: 5.0, resenas: 360, tema: 'editorial', acento: '#0077B6', refs: ['deportiva', 'traumato', 'columna'] },
  { slug: 'skinvet-cordoba', nombre: 'Skinvet', tipo: 'servicio', rubro: 'Veterinaria (dermatología)', rubroId: 'veterinaria', zona: 'Cerro de las Rosas, Córdoba', direccion: '', whatsapp: '5493515028904', rating: 4.7, resenas: 164, tema: 'editorial', acento: '#E76F51', refs: ['consulta', 'vacunacion'] },
  { slug: 'summa-veterinaria', nombre: 'Summa Veterinaria', tipo: 'servicio', rubro: 'Veterinaria', rubroId: 'veterinaria', zona: 'Cerro de las Rosas, Córdoba', direccion: '', whatsapp: '5493517147374', rating: 4.7, resenas: 319, tema: 'editorial', acento: '#E9B949', refs: ['consulta', 'vacunacion', 'cirugia'] },
  { slug: 'steffan-rodrigo', nombre: 'Estudio Jurídico Dr. Steffan Rodrigo', tipo: 'estudio', zona: 'Mar del Plata, Buenos Aires', direccion: '', whatsapp: '5492236808808', rating: 5.0, resenas: 134, tema: 'editorial', acento: '#264653', conFaq: true },
  { slug: 'kinesiologos-mdp', nombre: 'Kinesiologos Mar del Plata', tipo: 'servicio', rubro: 'Kinesiología', rubroId: 'kinesiologia', zona: 'Mar del Plata, Buenos Aires', direccion: '', whatsapp: '5492236229774', rating: 5.0, resenas: 27, tema: 'editorial', acento: '#52B788' },
  { slug: 'dra-mayra-diaz', nombre: 'Medicina Estética - Dra Mayra L Diaz', tipo: 'servicio', rubro: 'Estética médica', rubroId: 'estetica', zona: 'Mar del Plata, Buenos Aires', direccion: '', whatsapp: '5492236603959', rating: 4.6, resenas: 24, tema: 'editorial', acento: '#B5838D', refs: ['facial', 'prp', 'laser'] },
  { slug: 'consciente-dra-herrera', nombre: 'Cosmiatria y Medicina Estética CONSCIENTE-Be&Dra Herrera Mar del plata', tipo: 'servicio', rubro: 'Estética médica / cosmiatría', rubroId: 'estetica', zona: 'Mar del Plata, Buenos Aires', direccion: '', whatsapp: '5492233002048', rating: 5.0, resenas: 58, tema: 'editorial', acento: '#BC8A7E', refs: ['facial', 'aparatologia', 'prp'] },
  { slug: 'noelia-gil-abogada', nombre: 'Estudio Juridico Abogada Noelia Gil', tipo: 'estudio', zona: 'Mendoza, Mendoza', direccion: '', whatsapp: '5492612792539', rating: 5.0, resenas: 55, tema: 'editorial', acento: '#1F3A5F', refs: ['despido', 'art'], conFaq: true },
  { slug: 'scollo-abogado', nombre: 'Estudio jurídico en Mendoza', tipo: 'estudio', zona: 'Mendoza, Mendoza', direccion: '', whatsapp: '5492615877779', rating: 5.0, resenas: 15, tema: 'editorial', acento: '#22333B', refs: ['danos', 'despido'], conFaq: true },
  { slug: 'cornago-kinesiologia', nombre: 'Kinesiología, Alejandra Cornago', tipo: 'servicio', rubro: 'Kinesiología', rubroId: 'kinesiologia', zona: 'Mendoza, Mendoza', direccion: '', whatsapp: '5492615634767', rating: 5.0, resenas: 106, tema: 'editorial', acento: '#2A9D8F' },
];
const nuevos: Prospecto[] = semillas.map(crear);

export const prospectos: Prospecto[] = [
  {
    slug: 'portillo-kus',
    nombre: 'Portillo Kus & Asociados',
    tipo: 'estudio',
    rubro: 'Estudio jurídico',
    zona: 'CABA, Tribunales',
    tema: 'editorial',
    rating: 5.0,
    resenas: 474,
    whatsapp: '5491127111987',
    eyebrow: 'Estudio jurídico · Tribunales, CABA',
    titular: ['Su caso, defendido por quienes ', 'litigan', ' todos los días en Tribunales.'],
    bajada:
      'Accidentes de tránsito, ART y enfermedades profesionales, despidos e indemnizaciones, sucesiones y familia. Un estudio con 474 reseñas y una calificación perfecta en Google.',
    direccion: 'Av. Pte. Roque Sáenz Peña 616',
    horarios: HORARIO_ESTUDIO,
    horariosPendiente: true,
    mapaQuery: 'Av. Pte. Roque Sáenz Peña 616, Ciudad Autónoma de Buenos Aires, Argentina',
    herramienta: ['transito', 'art', 'enfermedad', 'despido', 'sucesiones'],
    areas: [
      {
        titulo: 'Accidentes de Tránsito',
        resumen: 'Reclamo integral contra responsables y aseguradoras: daño físico, psicológico y material.',
        incluye: ['Análisis de la causa penal y de la póliza', 'Reclamo de incapacidad, gastos y daño moral', 'Negociación con la aseguradora o juicio', 'Citación en garantía'],
        tiempo: 'Acuerdo: 3 a 8 meses · Juicio: 2 a 4 años',
        ref: 'transito',
      },
      {
        titulo: 'ART y Enfermedades Profesionales',
        resumen: 'Acompañamiento desde la denuncia hasta el cobro de la reparación que le corresponde.',
        incluye: ['Denuncia y seguimiento del siniestro', 'Trámite ante Comisión Médica', 'Impugnación de rechazos y bajas de incapacidad', 'Reclamo judicial complementario'],
        tiempo: 'Comisión Médica: 2 a 6 meses · Vía judicial: 1 a 3 años',
        ref: 'art',
      },
      {
        titulo: 'Despidos e Indemnizaciones',
        resumen: 'Cálculo exacto de lo que se debe y reclamo con intimaciones y multas.',
        incluye: ['Intercambio telegráfico', 'Liquidación de indemnización y multas', 'Conciliación obligatoria (SECLO)', 'Trabajo no registrado'],
        tiempo: 'Conciliación: 30 a 60 días · Juicio: 2 a 3 años',
        ref: 'despido',
      },
      {
        titulo: 'Sucesiones y Familia',
        resumen: 'Trámites que ordenan lo importante, con tiempos claros y un trato cuidado.',
        incluye: ['Declaratoria de herederos y partición', 'Divorcios y convenios', 'Alimentos y régimen de comunicación', 'Acuerdos extrajudiciales'],
        tiempo: 'Sucesión simple: 6 a 12 meses · Divorcio de común acuerdo: 2 a 4 meses',
        ref: 'sucesiones',
      },
    ],
    recorridos: [
      { rubro: 'Tránsito', caso: 'Choque con lesiones', tramite: 'Acuerdo con la aseguradora', duracion: '3 a 8 meses' },
      { rubro: 'ART', caso: 'Accidente in itinere', tramite: 'Trámite en Comisión Médica', duracion: '2 a 6 meses' },
      { rubro: 'Laboral', caso: 'Despido sin causa', tramite: 'Liquidación integral y conciliación (SECLO)', duracion: '30 a 60 días' },
    ],
    resenasDestacadas: [
      { autor: 'Cliente de ejemplo', texto: 'Me explicaron cada paso del reclamo sin vueltas y siempre contestaron mis mensajes. Se nota la experiencia.', ilustrativa: true },
      { autor: 'Cliente de ejemplo', texto: 'Llegué sin ningún papel y me ayudaron a ordenar todo. Muy profesionales y cercanos.', ilustrativa: true },
      { autor: 'Cliente de ejemplo', texto: 'Resolvieron mi caso laboral con claridad y en los tiempos que habían anticipado.', ilustrativa: true },
    ],
  },

  {
    slug: 'herrera',
    nombre: 'Alejandro Herrera Estudio Jurídico',
    tipo: 'estudio',
    rubro: 'Estudio jurídico',
    zona: 'Lomas de Zamora',
    tema: 'obsidian',
    rating: 5.0,
    resenas: 246,
    whatsapp: '5491162385183',
    eyebrow: 'Estudio jurídico · Lomas de Zamora, Zona Sur',
    titular: ['Abogados en Lomas de Zamora para ', 'accidentes', ' y reclamos laborales en Zona Sur.'],
    bajada:
      'Accidentes de tránsito en Zona Sur, reclamos ante ART, derecho laboral y daños y perjuicios. Cercanía real con 246 reseñas de 5 estrellas en Google.',
    direccion: 'Lomas de Zamora, Provincia de Buenos Aires',
    direccionPendiente: true,
    horarios: HORARIO_ESTUDIO,
    horariosPendiente: true,
    mapaQuery: 'Lomas de Zamora, Buenos Aires, Argentina',
    herramienta: ['transito', 'art', 'despido', 'danos'],
    areas: [
      {
        titulo: 'Accidentes de Tránsito en Zona Sur',
        resumen: 'Reclamos por choques, atropellos y accidentes de moto en Lomas, Banfield, Temperley y alrededores.',
        incluye: ['Revisión de la denuncia y la póliza', 'Reclamo por lesiones y daño material', 'Gestión ante la aseguradora', 'Representación en juicio'],
        tiempo: 'Acuerdo: 3 a 8 meses · Juicio: 2 a 4 años',
        ref: 'transito',
      },
      {
        titulo: 'Reclamos ante ART',
        resumen: 'Si la ART rechazó, demoró o minimizó su caso, se revisa y se reclama lo que corresponde.',
        incluye: ['Denuncia del siniestro', 'Comisión Médica jurisdiccional', 'Impugnación de dictámenes', 'Reclamo por incapacidad'],
        tiempo: 'Comisión Médica: 2 a 6 meses · Vía judicial: 1 a 3 años',
        ref: 'art',
      },
      {
        titulo: 'Derecho Laboral',
        resumen: 'Despidos, trabajo en negro, diferencias salariales y liquidaciones mal calculadas.',
        incluye: ['Intimaciones y telegramas', 'Indemnización y multas', 'Registración deficiente', 'Conciliación laboral'],
        tiempo: 'Conciliación: 30 a 60 días · Juicio: 2 a 3 años',
        ref: 'despido',
      },
      {
        titulo: 'Daños y Perjuicios',
        resumen: 'Reparación económica cuando un tercero le causó un daño y es responsable de repararlo.',
        incluye: ['Mala praxis y responsabilidad civil', 'Daños en consumo y contratos', 'Valuación del daño con peritos', 'Mediación previa'],
        tiempo: 'Mediación: 1 a 3 meses · Juicio: 2 a 4 años',
        ref: 'danos',
      },
    ],
    recorridos: [
      { rubro: 'Tránsito', caso: 'Accidente de moto en Zona Sur', tramite: 'Reclamo a la aseguradora', duracion: '3 a 8 meses' },
      { rubro: 'ART', caso: 'Rechazo de la ART', tramite: 'Impugnación ante Comisión Médica', duracion: '2 a 6 meses' },
      { rubro: 'Laboral', caso: 'Despido sin causa', tramite: 'Liquidación integral y conciliación', duracion: '30 a 60 días' },
    ],
    resenasDestacadas: [
      { autor: 'Cliente de ejemplo', texto: 'Después del accidente no sabía por dónde empezar. Me guiaron con paciencia y resultados claros.', ilustrativa: true },
      { autor: 'Cliente de ejemplo', texto: 'Atención rápida por WhatsApp y siempre con información concreta sobre mi expediente.', ilustrativa: true },
      { autor: 'Cliente de ejemplo', texto: 'Conocen muy bien la zona y los juzgados. Lo recomiendo sin dudar.', ilustrativa: true },
    ],
  },

  {
    slug: 'roma-seguros',
    nombre: 'ROMA Asesores de Seguros',
    tipo: 'seguros',
    rubro: 'Productor de seguros',
    zona: 'Avellaneda',
    tema: 'editorial',
    rating: 5.0,
    resenas: 107,
    whatsapp: '5491150030995',
    eyebrow: 'Productor de seguros · Avellaneda',
    titular: ['Seguros claros, ', 'cobertura real', ' y un asesor que lo atiende en Avellaneda.'],
    bajada:
      'Automotor y motos, ART y accidentes personales, hogar y consorcios, comercios y PyMEs. Comparamos compañías por usted, con 107 reseñas de 5 estrellas en Google.',
    direccion: 'Ing. Marconi 762, Avellaneda, Provincia de Buenos Aires',
    horarios: [
      { dia: 'Lunes a viernes', horas: '9:00 – 17:00' },
      { dia: 'Sábados y domingos', horas: 'Cerrado' },
    ],
    horariosPendiente: true,
    mapaQuery: 'Ing. Marconi 762, Avellaneda, Buenos Aires, Argentina',
    herramienta: ['auto', 'moto', 'comercio', 'art', 'hogar'],
    respuesta: 'dentro del día hábil',
    areas: [
      {
        titulo: 'Seguros Automotor y Motos',
        resumen: 'La cobertura justa para su vehículo, comparada entre varias compañías.',
        incluye: ['Responsabilidad civil y terceros completo', 'Todo riesgo con franquicia', 'Auxilio mecánico y cristales', 'Asistencia en el siniestro'],
        tiempo: 'Cotización en el día · Emisión en 24 a 48 h hábiles',
        ref: 'auto',
      },
      {
        titulo: 'ART y Accidentes Personales',
        resumen: 'Protección para su equipo y para usted: cumplimiento legal y tranquilidad ante imprevistos.',
        incluye: ['Alta y cambio de ART', 'Accidentes personales individuales', 'Cobertura para equipos de trabajo', 'Gestión de denuncias'],
        tiempo: 'Cotización en 24 h · Alta en 48 a 72 h hábiles',
        ref: 'art',
      },
      {
        titulo: 'Hogar y Consorcios',
        resumen: 'Cobertura para casas, departamentos y edificios, con asistencia ante emergencias.',
        incluye: ['Incendio, robo y cristales', 'Responsabilidad civil', 'Consorcio completo', 'Asistencia de cerrajería y plomería'],
        tiempo: 'Cotización en el día · Emisión en 24 a 48 h hábiles',
        ref: 'hogar',
      },
      {
        titulo: 'Comercios y PyMEs',
        resumen: 'Un seguro armado a la medida de su actividad: local, mercadería y responsabilidad civil.',
        incluye: ['Incendio y robo', 'Seguro integral de comercio', 'Responsabilidad civil comercial', 'Cobertura de mercadería'],
        tiempo: 'Cotización en 24 a 48 h · Emisión en 48 h hábiles',
        ref: 'comercio',
      },
    ],
    recorridos: [
      { rubro: 'Automotor', caso: 'Auto particular', tramite: 'Cotización y póliza de terceros completo', duracion: '24 a 48 h hábiles' },
      { rubro: 'Comercios', caso: 'Local nuevo', tramite: 'Seguro integral de comercio', duracion: '48 h hábiles' },
      { rubro: 'ART', caso: 'Alta de personal', tramite: 'Cotización y alta de ART', duracion: '48 a 72 h hábiles' },
    ],
    resenasDestacadas: [
      { autor: 'Cliente de ejemplo', texto: 'Me ahorraron plata comparando compañías y me explicaron qué cubría cada una. Atención de primera.', ilustrativa: true },
      { autor: 'Cliente de ejemplo', texto: 'Tuve un siniestro y me acompañaron en todo el trámite. Eso es lo que hace la diferencia.', ilustrativa: true },
      { autor: 'Cliente de ejemplo', texto: 'Aseguré mi comercio en un día y sin papeleo de más. Súper recomendable.', ilustrativa: true },
    ],
  },

  ...nuevos,
];

export const getProspecto = (slug: string) => prospectos.find((p) => p.slug === slug);

export const waBase = (p: Prospecto) => `https://wa.me/${p.whatsapp}`;
export const waLink = (p: Prospecto, texto: string) => `${waBase(p)}?text=${encodeURIComponent(texto)}`;
export const mapsPerfil = (p: Prospecto) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.nombre} ${p.zona}`.trim())}`;
/** Hay reseñas relevadas (con o sin puntaje): si no, la UI oculta todo lo de Google */
export const tieneResenas = (p: Prospecto) => p.resenas > 0;
/** Con reseñas pero sin puntaje: se muestra solo la cantidad, sin estrellas */
export const tienePuntaje = (p: Prospecto) => p.rating !== null;
/** Mensaje prellenado de WhatsApp para los botones de contacto */
export const waConsulta = (p: Prospecto) =>
  p.tipo === 'estudio' ? `Hola, quiero hacer una consulta legal con ${p.nombre}.` : `Hola, quiero hacer una consulta a ${p.nombre}.`;
/** Con dirección real se muestra mapa; sin ella, solo contacto directo */
export const tieneDireccion = (p: Prospecto) => p.direccion.trim() !== '';
/** Estudios: editorial jurídica. Seguros: patrimonial, claro u oscuro según `tema`. */
export type Identidad = 'juridico' | 'patrimonial' | 'patrimonial-oscuro' | 'servicio';
export const identidad = (p: Prospecto): Identidad =>
  p.tipo === 'estudio' ? 'juridico' : p.tipo === 'servicio' ? 'servicio' : p.tema === 'obsidian' && !p.acento ? 'patrimonial-oscuro' : 'patrimonial';

/** Textos de interfaz según el tipo de prospecto. Estudio y seguros conservan sus textos de siempre. */
export interface Textos {
  cta: string;
  accionItem: string;
  navTool: string;
  navAreas: string;
  asideEtiqueta: string;
  asideAria: string;
  ficha: [string, string];
  zonaEtiqueta: string;
  herramienta: { label: string; titulo: string; nota: string; salida: string; pasos: { t: string; d: string }[] };
  areas: { label: string; titulo: string; tiempo: string };
  recorridos: { label: string; titulo: string; nota: string; duracion: string };
  atencion: string;
  coordina: string;
  tool: 'evaluador' | 'cotizador' | 'turno';
}

export function textos(p: Prospecto): Textos {
  if (p.tipo === 'estudio')
    return {
      cta: 'Evaluar mi caso', accionItem: 'Evaluar este caso', navTool: 'Evaluar mi caso', navAreas: 'Áreas de práctica',
      asideEtiqueta: 'Especialidades', asideAria: 'Datos del estudio', zonaEtiqueta: 'Jurisdicción',
      ficha: ['Primera orientación', 'Online, en tres pasos y sin costo'],
      herramienta: {
        label: 'Pre-evaluador de viabilidad', titulo: 'Sepa en tres pasos qué tiene que preparar',
        nota: 'Una orientación inicial, sin costo y sin compromiso, antes de escribirle al estudio.',
        salida: 'Al final recibe la lista de documentación para preparar y un resumen listo para enviar al estudio por WhatsApp.',
        pasos: [
          { t: 'Elija el tipo de caso', d: 'Accidente, ART, despido u otro motivo de consulta.' },
          { t: 'Indique cuándo ocurrió', d: 'Así vemos cuánto margen queda para reclamar.' },
          { t: 'Cuente qué documentación tiene', d: 'Denuncia, recibos, certificados: lo que tenga a mano.' },
        ],
      },
      areas: { label: 'Áreas de práctica', titulo: 'Qué resolvemos y cuánto suele tardar', tiempo: 'Tiempos habituales' },
      recorridos: { label: 'Recorridos habituales', titulo: 'Así suelen avanzar los casos más comunes', nota: 'Ejemplos de trámites típicos con su duración estimada. No son resultados de clientes.', duracion: 'Duración estimada' },
      atencion: 'Con cita previa', coordina: 'una cita', tool: 'evaluador',
    };
  if (p.tipo === 'seguros')
    return {
      cta: 'Cotizar mi seguro', accionItem: 'Cotizar este seguro', navTool: 'Cotizar', navAreas: 'Coberturas',
      asideEtiqueta: 'Coberturas', asideAria: 'Datos del productor', zonaEtiqueta: 'Zona de atención',
      ficha: ['Primera orientación', 'Cotización guiada en tres pasos'],
      herramienta: {
        label: 'Cotizador guiado', titulo: 'Su cotización en tres pasos',
        nota: 'Una forma rápida de pedir precio, sin llamadas ni formularios largos.',
        salida: 'Al final ve su solicitud completa y la envía por WhatsApp con un toque, sin volver a escribir nada.',
        pasos: [
          { t: 'Elija el ramo', d: 'Auto, moto, comercio, ART u hogar.' },
          { t: 'Cuéntenos qué desea asegurar', d: 'Pocos datos del vehículo, local o inmueble.' },
          { t: 'Deje su nombre', d: 'Con eso armamos el pedido y lo enviamos por WhatsApp.' },
        ],
      },
      areas: { label: 'Coberturas', titulo: 'Qué cubre cada seguro y en cuánto tiempo lo tiene', tiempo: 'Tiempos habituales' },
      recorridos: { label: 'Pedidos habituales', titulo: 'Así suelen avanzar los pedidos más comunes', nota: 'Ejemplos de trámites típicos con su duración estimada. No son resultados de clientes.', duracion: 'Duración estimada' },
      atencion: 'Con cita previa', coordina: 'una cita', tool: 'cotizador',
    };
  const r = RUBROS[p.rubroId!];
  const t = TEXTOS_PEDIDO[r.pedido];
  return {
    cta: t.cta, accionItem: t.accionServicio, navTool: t.navTool, navAreas: r.asideTitulo,
    asideEtiqueta: r.asideTitulo, asideAria: r.asideAria, zonaEtiqueta: 'Zona de atención',
    ficha: [t.fichaClave, t.fichaValor],
    herramienta: {
      label: t.label, titulo: t.titulo, nota: t.nota, salida: t.salida,
      pasos: [
        { t: 'Elija ' + (r.pedido === 'consulta' ? 'el tema' : 'el servicio'), d: r.pedido === 'consulta' ? 'Lo que necesita resolver.' : 'Lo que necesita, entre los servicios disponibles.' },
        { t: 'Cuéntenos lo básico', d: 'Un par de datos para atenderlo mejor.' },
        { t: 'Deje su nombre', d: 'Con eso armamos el pedido y lo enviamos por WhatsApp.' },
      ],
    },
    areas: { label: r.asideTitulo, titulo: 'Qué hacemos y cómo se coordina', tiempo: 'Cómo se coordina' },
    recorridos: { label: 'Pedidos habituales', titulo: 'Así suelen resolverse los pedidos más comunes', nota: 'Ejemplos de pedidos típicos con una duración orientativa. Se ajustan con los datos reales del negocio.', duracion: 'Duración estimada' },
    atencion: t.atencion, coordina: t.coordina, tool: 'turno',
  };
}
/** "Estudio jurídico en Quilmes" o solo el rubro si falta la zona */
export const rubroZona = (p: Prospecto) => (p.zona ? `${p.rubro} en ${p.zona}` : p.rubro);
export const mapsEmbed = (p: Prospecto) =>
  `https://www.google.com/maps?q=${encodeURIComponent(p.mapaQuery)}&z=15&output=embed`;

/** dígitos para tel: (formato nacional, sin 0 ni +54 salvo 0800) */
export const telHref = (p: Prospecto) => {
  const d = (p.telefono ?? '').replace(/\D/g, '').replace(/^549/, '');
  return d ? `tel:${d}` : '';
};
/** Contacto principal: WhatsApp si hay número confirmado; si no, llamada; si no hay nada, null. */
export const contacto = (p: Prospecto, texto: string) =>
  p.whatsapp
    ? { tipo: 'wa' as const, href: waLink(p, texto), corto: 'WhatsApp', largo: 'Escribir por WhatsApp', consulta: 'Consultar por WhatsApp' }
    : p.telefono
      ? { tipo: 'tel' as const, href: telHref(p), corto: 'Llamar', largo: `Llamar al ${p.telefono}`, consulta: `Llamar al ${p.telefono}` }
      : null;
