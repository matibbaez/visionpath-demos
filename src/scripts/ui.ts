export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const waUrl = (base: string, texto: string) => `${base}?text=${encodeURIComponent(texto)}`;

interface Contacto { waBase: string; tieneWa: boolean; tel: string; telTxt: string }
/** Acción principal de contacto: WhatsApp con el resumen, o llamada si el cliente no tiene WhatsApp confirmado */
export function accionContacto(cfg: Contacto, msg: string, cls: string): string {
  if (cfg.tieneWa || !cfg.tel) return `<a href="${waUrl(cfg.waBase, msg)}" target="_blank" rel="noopener" class="${cls}">Enviar por WhatsApp</a>`;
  return `<a href="${esc(cfg.tel)}" class="${cls}">Llamar al ${esc(cfg.telTxt)}</a>`;
}

export function progreso(pasos: string[], actual: number): string {
  return `<ol class="mb-8 flex items-center gap-3 text-[12px] font-medium" aria-label="Progreso">${pasos
    .map((p, i) => {
      const estado = i < actual ? 'done' : i === actual ? 'now' : 'next';
      const dot =
        estado === 'done'
          ? 'bg-accent text-accent-ink border-accent'
          : estado === 'now'
            ? 'border-accent text-accent'
            : 'border-line text-muted';
      const txt = estado === 'next' ? 'text-muted' : 'text-ink';
      return `<li class="flex items-center gap-2 ${i < pasos.length - 1 ? 'flex-1' : ''}" ${estado === 'now' ? 'aria-current="step"' : ''}>
        <span class="grid size-6 shrink-0 place-items-center rounded-ctl border text-[11px] ${dot}">${estado === 'done' ? '✓' : i + 1}</span>
        <span class="${txt} hidden sm:inline">${esc(p)}</span>
        ${i < pasos.length - 1 ? '<span class="h-px flex-1 bg-line"></span>' : ''}
      </li>`;
    })
    .join('')}</ol>`;
}

export const chipCls = (sel: boolean) =>
  `group w-full rounded-ctl border px-4 py-3.5 text-left ${
    sel ? 'border-accent bg-soft ring-1 ring-accent' : 'border-line bg-surface hover:border-accent'
  }`;

export const btnPrimary =
  'press inline-flex items-center justify-center gap-2 rounded-ctl bg-accent px-6 py-3.5 text-[15px] font-semibold text-accent-ink transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40';
export const btnGhost =
  'press inline-flex items-center justify-center gap-2 rounded-ctl border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition hover:border-accent';
export const inputCls =
  'w-full rounded-ctl border border-line bg-surface px-4 py-3 text-[15px] text-ink placeholder:text-muted/70 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent';

/** Cambio de paso: la vista actual sale en 140 ms y entra la siguiente. Sin movimiento si el usuario lo pidió. */
export function pasar(root: HTMLElement, fn: () => void) {
  const actual = root.querySelector<HTMLElement>('.rise');
  if (!actual || matchMedia('(prefers-reduced-motion: reduce)').matches) return fn();
  actual.classList.add('salida');
  setTimeout(fn, 140);
}
