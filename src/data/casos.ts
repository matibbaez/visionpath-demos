/**
 * Catálogo del pre-evaluador de viabilidad (rubro: estudio jurídico).
 * Lógica pura: se usa tanto en el servidor (Astro) como en el cliente.
 * Contenido orientativo: no reemplaza el análisis de un abogado.
 */

export interface CasoDef {
  id: string;
  label: string;
  hint: string;
  /** ¿Corre un plazo de prescripción en contra del cliente? */
  prescribe: boolean;
  plazo: string;
  docs: string[];
}

export const CASOS: Record<string, CasoDef> = {
  transito: {
    id: 'transito',
    label: 'Accidente de tránsito',
    hint: 'Choque, atropello, accidente en moto o bici',
    prescribe: true,
    plazo: 'El reclamo civil por daños suele prescribir a los 2 años del hecho.',
    docs: [
      'DNI y datos de contacto',
      'Denuncia policial o actuaciones penales (número de causa)',
      'Datos del otro conductor, patente y aseguradora',
      'Póliza y cédula del vehículo propio',
      'Historia clínica, certificados médicos y estudios',
      'Fotos de la escena, daños y lesiones; datos de testigos',
      'Comprobantes de gastos (farmacia, traslados, reparaciones)',
    ],
  },
  art: {
    id: 'art',
    label: 'Accidente laboral / ART',
    hint: 'Accidente en el trabajo o in itinere, rechazo de la ART',
    prescribe: true,
    plazo: 'El reclamo por prestaciones suele tener un plazo de 2 años desde que se conoce la incapacidad.',
    docs: [
      'DNI y últimos recibos de sueldo',
      'Denuncia del siniestro ante la ART (o constancia de intento)',
      'Certificado médico inicial y alta médica',
      'Dictamen o resolución de la Comisión Médica, si existe',
      'Estudios y tratamientos realizados',
      'Datos del empleador (razón social, CUIT) y de la ART',
    ],
  },
  enfermedad: {
    id: 'enfermedad',
    label: 'Enfermedad profesional',
    hint: 'Dolencia vinculada a tus tareas o al ambiente laboral',
    prescribe: true,
    plazo: 'El plazo se cuenta desde que la enfermedad se determina o se toma conocimiento de la incapacidad: conviene no esperar.',
    docs: [
      'DNI y recibos de sueldo',
      'Historial de tareas y puestos ocupados',
      'Exámenes preocupacionales y periódicos',
      'Estudios y diagnósticos médicos',
      'Rechazo o respuesta de la ART, si la hubo',
    ],
  },
  despido: {
    id: 'despido',
    label: 'Despido o indemnización',
    hint: 'Despido sin causa, con causa, o trabajo no registrado',
    prescribe: true,
    plazo: 'Los reclamos laborales por despido suelen prescribir a los 2 años desde la ruptura del vínculo.',
    docs: [
      'DNI y fecha de ingreso y de egreso',
      'Telegramas o cartas documento enviados y recibidos',
      'Recibos de sueldo (o constancia de pagos en negro)',
      'Constancia de alta en ARCA y liquidación final',
      'Mensajes, mails o audios con el empleador',
      'Datos de compañeros que puedan declarar',
    ],
  },
  danos: {
    id: 'danos',
    label: 'Daños y perjuicios',
    hint: 'Daño por mala praxis, contratos, consumo u otros hechos',
    prescribe: true,
    plazo: 'La responsabilidad civil suele prescribir a los 2 años; según el caso puede variar.',
    docs: [
      'DNI y datos de contacto',
      'Documentación que acredite el hecho y quién lo causó',
      'Presupuestos, facturas o peritajes del daño',
      'Fotos, videos, chats o mails relacionados',
      'Historia clínica o informes técnicos, si corresponde',
    ],
  },
  sucesiones: {
    id: 'sucesiones',
    label: 'Sucesión o familia',
    hint: 'Herencias, divorcios, alimentos, régimen de comunicación',
    prescribe: false,
    plazo: 'No corre un plazo en tu contra de la misma forma, pero ordenar la documentación temprano evita demoras.',
    docs: [
      'DNI de todas las partes involucradas',
      'Partidas de nacimiento, matrimonio y defunción',
      'Títulos de propiedad, certificados de dominio y datos de cuentas',
      'Convenios o acuerdos previos, si existen',
      'Comprobantes de ingresos y gastos (alimentos)',
    ],
  },
};

export const CUANDO = [
  { id: 'reciente', label: 'Hace menos de 6 meses', nivel: 0 },
  { id: 'medio', label: 'Entre 6 meses y 1 año', nivel: 1 },
  { id: 'largo', label: 'Entre 1 y 2 años', nivel: 2 },
  { id: 'vencido', label: 'Hace más de 2 años', nivel: 3 },
] as const;

export const DOCUMENTACION = [
  { id: 'completa', label: 'Sí, tengo denuncia y documentación', nivel: 0 },
  { id: 'parcial', label: 'Tengo algo, pero incompleto', nivel: 1 },
  { id: 'ninguna', label: 'Todavía no tengo nada', nivel: 2 },
] as const;

export interface Resultado {
  urgencia: 'alta' | 'media' | 'baja';
  titulo: string;
  detalle: string;
  plazo: string;
  prioridad: string[];
}

export function evaluar(casoId: string, cuandoId: string, docId: string): Resultado {
  const caso = CASOS[casoId];
  const cuando = CUANDO.find((c) => c.id === cuandoId)!;
  const doc = DOCUMENTACION.find((d) => d.id === docId)!;

  let urgencia: Resultado['urgencia'] = 'baja';
  let titulo = 'Tenés buen margen para armar el caso';
  let detalle = 'Es el mejor momento para reunir pruebas con calma y definir la estrategia.';

  if (caso.prescribe) {
    if (cuando.nivel === 3) {
      urgencia = 'alta';
      titulo = 'Hay que revisar los plazos cuanto antes';
      detalle = 'Pasó el período habitual de prescripción, pero hay excepciones e interrupciones posibles. Un análisis puntual puede cambiar el panorama.';
    } else if (cuando.nivel === 2) {
      urgencia = 'alta';
      titulo = 'Conviene actuar en las próximas semanas';
      detalle = 'Estás cerca del límite habitual. Cada semana cuenta para no perder el derecho a reclamar.';
    } else if (cuando.nivel === 1) {
      urgencia = 'media';
      titulo = 'Buen momento para avanzar';
      detalle = 'Hay margen, pero conviene iniciar el trámite y asegurar la prueba antes de que se diluya.';
    }
  }

  const prioridad: string[] = [];
  if (doc.nivel === 0) prioridad.push('Ya tenés la base documental: el estudio puede arrancar con la revisión de fondo.');
  if (doc.nivel === 1) prioridad.push('Completá lo que falte; si no podés conseguir algo, el estudio sabe cómo pedirlo formalmente.');
  if (doc.nivel === 2) prioridad.push('Empezás de cero y está bien: el primer paso es conseguir la denuncia y la documentación médica o laboral.');
  if (urgencia === 'alta' && doc.nivel > 0) prioridad.push('Por el plazo, no esperes a tener todo: consultá primero y reuní la documentación en paralelo.');

  return { urgencia, titulo, detalle, plazo: caso.plazo, prioridad };
}

export function mensajeWhatsApp(nombreEstudio: string, casoId: string, cuandoId: string, docId: string): string {
  const caso = CASOS[casoId];
  const cuando = CUANDO.find((c) => c.id === cuandoId)!;
  const doc = DOCUMENTACION.find((d) => d.id === docId)!;
  const r = evaluar(casoId, cuandoId, docId);
  return [
    `Hola, escribo desde la web de ${nombreEstudio}. Quiero consultar por mi caso:`,
    '',
    `• Tipo de caso: ${caso.label}`,
    `• Cuándo ocurrió: ${cuando.label}`,
    `• Documentación: ${doc.label}`,
    `• Evaluación orientativa: ${r.titulo}`,
    '',
    '¿Pueden indicarme cómo seguimos? Gracias.',
  ].join('\n');
}
