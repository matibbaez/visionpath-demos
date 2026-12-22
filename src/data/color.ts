/**
 * Paleta derivada de un color de acento (hex) sobre un fondo claro.
 * - accent: el color tal cual lo pidió la planilla (botones, líneas, bordes).
 * - ink: color del texto sobre el acento, el de mayor contraste (blanco o casi negro).
 * - fg: versión del acento apta para texto sobre el fondo (>= 4.5:1). Se oscurece solo si hace falta.
 */

const hex = (c: string): [number, number, number] => {
  const h = c.replace('#', '');
  const f = h.length === 3 ? h.split('').map((x) => x + x).join('') : h;
  return [parseInt(f.slice(0, 2), 16), parseInt(f.slice(2, 4), 16), parseInt(f.slice(4, 6), 16)];
};
const toHex = (rgb: number[]) => '#' + rgb.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('');

const luminancia = ([r, g, b]: number[]) => {
  const l = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2];
};
export const contraste = (a: string, b: string) => {
  const la = luminancia(hex(a));
  const lb = luminancia(hex(b));
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
};

export interface PaletaAcento {
  accent: string;
  ink: string;
  fg: string;
}

export function paletaAcento(acento: string, fondo = '#ffffff'): PaletaAcento {
  const claro = '#ffffff';
  const oscuro = '#14171c';
  const ink = contraste(acento, claro) >= contraste(acento, oscuro) ? claro : oscuro;
  let fg = acento;
  let rgb = hex(acento);
  for (let i = 0; i < 40 && contraste(fg, fondo) < 4.5; i++) {
    rgb = rgb.map((v) => v * 0.94) as [number, number, number];
    fg = toHex(rgb);
  }
  return { accent: acento, ink, fg };
}
