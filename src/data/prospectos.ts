/**
 * Configuración centralizada de prospectos.
 * Agregar un cliente = agregar un objeto acá. La ruta /demo/[slug] se genera sola.
 *
 * ⚠️ Campos marcados `pendiente: true` son datos NO verificados (horarios, reseñas
 * ilustrativas, WhatsApp). Completarlos con la ficha real de Google Maps antes de
 * enviar la demo; al verificarlos, quitar el flag y desaparece la etiqueta "a confirmar".
 */

export type Tema = 'editorial' | 'obsidian';
export type Tipo = 'estudio' | 'seguros';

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
}

export interface Prospecto {
  slug: string;
  nombre: string;
  tipo: Tipo;
  rubro: string;
  zona: string;
  tema: Tema;
  rating: number;
  resenas: number;
  /** Número internacional sin +, ej. 5491122334455. Vacío = abre WhatsApp sin destinatario */
  whatsapp: string;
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
}

const HORARIO_ESTUDIO = [
  { dia: 'Lunes a viernes', horas: '9:00 – 18:00' },
  { dia: 'Sábados y domingos', horas: 'Cerrado' },
];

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
    whatsapp: '',
    eyebrow: 'Estudio jurídico · Tribunales, CABA',
    titular: ['Su caso, defendido por quienes ', 'litigan', ' todos los días en Tribunales.'],
    bajada:
      'Accidentes de tránsito, ART y enfermedades profesionales, despidos e indemnizaciones, sucesiones y familia. Un estudio con 474 reseñas y una calificación perfecta en Google.',
    direccion: 'Zona Tribunales, Ciudad Autónoma de Buenos Aires',
    direccionPendiente: true,
    horarios: HORARIO_ESTUDIO,
    horariosPendiente: true,
    mapaQuery: 'Tribunales, Ciudad Autónoma de Buenos Aires',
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
        resumen: 'Acompañamiento desde la denuncia hasta el cobro de la reparación que te corresponde.',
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
    whatsapp: '',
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
        resumen: 'Si la ART rechazó, demoró o minimizó tu caso, se revisa y se reclama lo que corresponde.',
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
        resumen: 'Reparación económica cuando un tercero te causó un daño y es responsable de repararlo.',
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
    whatsapp: '',
    eyebrow: 'Productor de seguros · Avellaneda',
    titular: ['Seguros claros, ', 'cobertura real', ' y un asesor que te atiende en Avellaneda.'],
    bajada:
      'Automotor y motos, ART y accidentes personales, hogar y consorcios, comercios y PyMEs. Comparamos compañías por vos, con 107 reseñas de 5 estrellas en Google.',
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
        resumen: 'La cobertura justa para tu vehículo, comparada entre varias compañías.',
        incluye: ['Responsabilidad civil y terceros completo', 'Todo riesgo con franquicia', 'Auxilio mecánico y cristales', 'Asistencia en el siniestro'],
        tiempo: 'Cotización en el día · Emisión en 24 a 48 h hábiles',
        ref: 'auto',
      },
      {
        titulo: 'ART y Accidentes Personales',
        resumen: 'Protección para tu equipo y para vos: cumplimiento legal y tranquilidad ante imprevistos.',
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
        resumen: 'Un seguro armado a la medida de tu actividad: local, mercadería y responsabilidad civil.',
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
];

export const getProspecto = (slug: string) => prospectos.find((p) => p.slug === slug);

export const waBase = (p: Prospecto) => `https://wa.me/${p.whatsapp}`;
export const waLink = (p: Prospecto, texto: string) => `${waBase(p)}?text=${encodeURIComponent(texto)}`;
export const mapsPerfil = (p: Prospecto) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.nombre + ' ' + p.zona)}`;
export const mapsEmbed = (p: Prospecto) =>
  `https://www.google.com/maps?q=${encodeURIComponent(p.mapaQuery)}&z=15&output=embed`;
