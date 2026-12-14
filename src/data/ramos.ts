/**
 * Catálogo del cotizador guiado (rubro: productor de seguros).
 * Lógica pura, compartida entre servidor y cliente.
 */

export interface Campo {
  id: string;
  label: string;
  tipo: 'text' | 'select';
  placeholder?: string;
  opciones?: string[];
}

export interface Ramo {
  id: string;
  label: string;
  hint: string;
  campos: Campo[];
}

const anios = Array.from({ length: 22 }, (_, i) => String(2026 - i));

export const RAMOS: Record<string, Ramo> = {
  auto: {
    id: 'auto',
    label: 'Auto',
    hint: 'Particular, familiar o de trabajo',
    campos: [
      { id: 'vehiculo', label: 'Marca y modelo', tipo: 'text', placeholder: 'Ej: Volkswagen Gol Trend' },
      { id: 'anio', label: 'Año', tipo: 'select', opciones: anios },
      { id: 'uso', label: 'Uso', tipo: 'select', opciones: ['Particular', 'Laboral / comercial', 'Aplicaciones de transporte'] },
      { id: 'cobertura', label: 'Cobertura que buscás', tipo: 'select', opciones: ['Responsabilidad civil', 'Terceros completo', 'Todo riesgo con franquicia', 'No sé, quiero que me asesoren'] },
    ],
  },
  moto: {
    id: 'moto',
    label: 'Moto',
    hint: 'Uso diario o de trabajo',
    campos: [
      { id: 'vehiculo', label: 'Marca y modelo', tipo: 'text', placeholder: 'Ej: Honda Wave 110' },
      { id: 'anio', label: 'Año', tipo: 'select', opciones: anios },
      { id: 'cilindrada', label: 'Cilindrada', tipo: 'select', opciones: ['Hasta 110 cc', '111 a 250 cc', '251 a 500 cc', 'Más de 500 cc'] },
      { id: 'cobertura', label: 'Cobertura que buscás', tipo: 'select', opciones: ['Responsabilidad civil', 'Terceros completo', 'Robo e incendio', 'No sé, quiero que me asesoren'] },
    ],
  },
  comercio: {
    id: 'comercio',
    label: 'Comercio',
    hint: 'Local, oficina, PyME',
    campos: [
      { id: 'actividad', label: 'Actividad del comercio', tipo: 'text', placeholder: 'Ej: Kiosco, ferretería, consultorio' },
      { id: 'superficie', label: 'Superficie aproximada', tipo: 'select', opciones: ['Hasta 50 m²', '50 a 150 m²', '150 a 500 m²', 'Más de 500 m²'] },
      { id: 'cobertura', label: 'Cobertura que buscás', tipo: 'select', opciones: ['Incendio y robo', 'Integral de comercio', 'Responsabilidad civil', 'No sé, quiero que me asesoren'] },
    ],
  },
  art: {
    id: 'art',
    label: 'ART',
    hint: 'Personal en relación de dependencia',
    campos: [
      { id: 'actividad', label: 'Actividad de la empresa', tipo: 'text', placeholder: 'Ej: Gastronomía, construcción, servicios' },
      { id: 'empleados', label: 'Cantidad de empleados', tipo: 'select', opciones: ['1 a 5', '6 a 20', '21 a 50', 'Más de 50'] },
      { id: 'actual', label: 'Situación actual', tipo: 'select', opciones: ['Ya tengo ART y quiero comparar', 'Aún no tengo ART', 'Tengo ART y vence pronto'] },
    ],
  },
  hogar: {
    id: 'hogar',
    label: 'Hogar y consorcio',
    hint: 'Casa, departamento o edificio',
    campos: [
      { id: 'tipo', label: 'Tipo de inmueble', tipo: 'select', opciones: ['Casa', 'Departamento', 'Consorcio / edificio'] },
      { id: 'ocupacion', label: 'Ocupación', tipo: 'select', opciones: ['Vivienda propia', 'Alquilada', 'Edificio con unidades'] },
      { id: 'cobertura', label: 'Cobertura que buscás', tipo: 'select', opciones: ['Incendio', 'Integral (incendio, robo, cristales)', 'Consorcio completo', 'No sé, quiero que me asesoren'] },
    ],
  },
};

export const POLIZA_ACTUAL = ['Tengo póliza y quiero comparar', 'Mi póliza vence pronto', 'Hoy no tengo seguro'];

export function mensajeCotizacion(
  nombreProductor: string,
  ramoId: string,
  datos: Record<string, string>,
  contacto: { nombre: string; localidad: string; poliza: string },
): string {
  const ramo = RAMOS[ramoId];
  return [
    `Hola, escribo desde la web de ${nombreProductor}. Quiero cotizar un seguro:`,
    '',
    `• Ramo: ${ramo.label}`,
    ...ramo.campos.map((c) => `• ${c.label}: ${datos[c.id] || '-'}`),
    `• Situación: ${contacto.poliza}`,
    '',
    `Soy ${contacto.nombre}${contacto.localidad ? ` (${contacto.localidad})` : ''}. ¿Me pasan opciones y valores? Gracias.`,
  ].join('\n');
}
