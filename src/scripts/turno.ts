import type { CampoS, TextosPedido } from '../data/servicios';
import { esc, progreso, chipCls, btnPrimary, btnGhost, inputCls, pasar, accionContacto } from './ui';

interface Servicio { id: string; label: string; hint: string; campos: CampoS[] }
interface Config {
  nombre: string; waBase: string; tieneWa: boolean; tel: string; telTxt: string;
  servicios: Servicio[]; pedido: string; textos: TextosPedido; pregunta: string;
}

const MOMENTOS = ['Por la mañana', 'Por la tarde', 'Cualquier horario'];

const root = document.getElementById('turno');
if (root) {
  const cfg: Config = JSON.parse(root.dataset.config!);
  const tx = cfg.textos;
  const pasos = [cfg.pedido === 'consulta' ? 'Tema' : 'Servicio', 'Datos', 'Contacto'];
  const state = { paso: 0, servicio: '', datos: {} as Record<string, string>, nombre: '', localidad: '', momento: '', pre: false };
  const actual = () => cfg.servicios.find((s) => s.id === state.servicio)!;

  const campo = (id: string, label: string, control: string) =>
    `<div><label for="${id}" class="mb-1.5 block text-[13px] font-medium text-muted">${esc(label)}</label>${control}</div>`;
  const select = (id: string, ops: string[], val: string) =>
    `<select id="${id}" class="${inputCls}"><option value="">Elija una opción</option>${ops.map((o) => `<option ${o === val ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`;

  function mensaje(): string {
    const s = actual();
    return [
      `Hola, escribo desde la web de ${cfg.nombre}. ${tx.intro}:`,
      '',
      `• ${tx.tabla}: ${s.label}`,
      ...s.campos.map((c) => `• ${c.label}: ${state.datos[c.id] || '-'}`),
      `• Mejor momento: ${state.momento}`,
      '',
      `Soy ${state.nombre}${state.localidad ? ` (${state.localidad})` : ''}. ${tx.cierre}`,
    ].join('\n');
  }

  function render() {
    if (state.paso === 0) {
      root!.innerHTML = `${progreso(pasos, 0)}<div class="rise">
        <h3 class="display mb-5 text-3xl sm:text-4xl">${esc(cfg.pregunta)}</h3>
        <div role="radiogroup" class="grid gap-3 sm:grid-cols-2">${cfg.servicios
          .map((s) => `<button type="button" role="radio" aria-checked="${state.servicio === s.id}" data-servicio="${esc(s.id)}" class="${chipCls(state.servicio === s.id)}">
            <span class="block text-[15px] font-semibold">${esc(s.label)}</span>
            <span class="mt-0.5 block text-[13px] text-muted">${esc(s.hint)}</span></button>`)
          .join('')}</div></div>`;
      root!.querySelectorAll<HTMLButtonElement>('[data-servicio]').forEach((b) =>
        b.addEventListener('click', () => {
          if (state.servicio !== b.dataset.servicio) state.datos = {};
          state.servicio = b.dataset.servicio!;
          setTimeout(() => pasar(root!, () => { state.paso = 1; render(); }), 90);
        }),
      );
    } else if (state.paso === 1) {
      const s = actual();
      root!.innerHTML = `${progreso(pasos, 1)}<form class="rise" novalidate>
        ${state.pre ? `<p class="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-l-2 border-accent bg-soft py-2 pl-3 pr-3 text-[14px]"><span><span class="text-muted">${esc(tx.tabla)} elegido:</span> <strong>${esc(s.label)}</strong></span><button type="button" data-cambiar class="font-semibold text-accent hover:underline">Cambiar</button></p>` : ''}
        <h3 class="display mb-5 text-3xl sm:text-4xl">Cuéntenos lo básico</h3>
        <div class="grid gap-4 sm:grid-cols-2">${s.campos
          .map((c) => campo('f-' + c.id, c.label,
            c.tipo === 'select' ? select('f-' + c.id, c.opciones!, state.datos[c.id] ?? '')
              : `<input id="f-${c.id}" type="text" class="${inputCls}" placeholder="${esc(c.placeholder ?? '')}" value="${esc(state.datos[c.id] ?? '')}" autocomplete="off" />`))
          .join('')}</div>
        <div class="mt-6 flex items-center gap-4">
          <button type="submit" class="${btnPrimary}" disabled>Continuar</button>
          <button type="button" data-atras class="text-sm font-semibold text-muted hover:text-ink">← Volver</button>
        </div></form>`;
      const form = root!.querySelector('form')!;
      const btn = form.querySelector<HTMLButtonElement>('[type=submit]')!;
      const els = s.campos.map((c) => form.querySelector<HTMLInputElement | HTMLSelectElement>('#f-' + c.id)!);
      const check = () => {
        s.campos.forEach((c, i) => (state.datos[c.id] = els[i].value.trim()));
        btn.disabled = !els.every((e) => e.value.trim());
      };
      els.forEach((e) => e.addEventListener('input', check));
      check();
      form.addEventListener('submit', (ev) => { ev.preventDefault(); check(); if (!btn.disabled) pasar(root!, () => { state.paso = 2; render(); }); });
      form.querySelector('[data-atras]')!.addEventListener('click', () => pasar(root!, () => { state.paso = 0; render(); }));
      form.querySelector('[data-cambiar]')?.addEventListener('click', () => { state.paso = 0; state.pre = false; render(); });
    } else if (state.paso === 2) {
      root!.innerHTML = `${progreso(pasos, 2)}<form class="rise" novalidate>
        <h3 class="display mb-5 text-3xl sm:text-4xl">¿A nombre de quién armamos el pedido?</h3>
        <div class="grid gap-4 sm:grid-cols-2">
          ${campo('f-nombre', 'Nombre', `<input id="f-nombre" class="${inputCls}" value="${esc(state.nombre)}" placeholder="Su nombre" autocomplete="given-name" />`)}
          ${campo('f-localidad', 'Localidad (opcional)', `<input id="f-localidad" class="${inputCls}" value="${esc(state.localidad)}" placeholder="Ej: Lanús" autocomplete="address-level2" />`)}
          <div class="sm:col-span-2">${campo('f-momento', 'Mejor momento para que le respondan', select('f-momento', MOMENTOS, state.momento))}</div>
        </div>
        <div class="mt-6 flex items-center gap-4">
          <button type="submit" class="${btnPrimary}" disabled>${esc(tx.enviar)}</button>
          <button type="button" data-atras class="text-sm font-semibold text-muted hover:text-ink">← Volver</button>
        </div></form>`;
      const form = root!.querySelector('form')!;
      const btn = form.querySelector<HTMLButtonElement>('[type=submit]')!;
      const n = form.querySelector<HTMLInputElement>('#f-nombre')!;
      const l = form.querySelector<HTMLInputElement>('#f-localidad')!;
      const m = form.querySelector<HTMLSelectElement>('#f-momento')!;
      const check = () => { state.nombre = n.value.trim(); state.localidad = l.value.trim(); state.momento = m.value; btn.disabled = !(state.nombre && state.momento); };
      [n, l, m].forEach((e) => e.addEventListener('input', check));
      check();
      form.addEventListener('submit', (ev) => { ev.preventDefault(); check(); if (!btn.disabled) pasar(root!, () => { state.paso = 3; render(); }); });
      form.querySelector('[data-atras]')!.addEventListener('click', () => pasar(root!, () => { state.paso = 1; render(); }));
    } else {
      const s = actual();
      const msg = mensaje();
      root!.innerHTML = `<div class="rise">
        <div class="mb-5 inline-flex items-center gap-2 rounded-ctl border border-accent px-3 py-1 text-[12px] font-semibold normal-case text-accent">✓ ${esc(tx.contexto)}</div>
        <h3 class="display text-3xl sm:text-4xl">Listo, ${esc(state.nombre)}. ${esc(tx.listo)}</h3>
        <p class="mt-3 max-w-xl text-muted">${esc(tx.listoNota)}</p>
        <div class="mt-8 grid gap-6">
          <dl class="rounded-ctl border border-line bg-soft p-5 text-[14px]">
            <div class="flex justify-between gap-4 border-b border-line py-2"><dt class="text-muted">${esc(tx.tabla)}</dt><dd class="text-right font-semibold">${esc(s.label)}</dd></div>
            ${s.campos.map((c) => `<div class="flex justify-between gap-4 border-b border-line py-2"><dt class="text-muted">${esc(c.label)}</dt><dd class="text-right font-semibold">${esc(state.datos[c.id])}</dd></div>`).join('')}
            <div class="flex justify-between gap-4 py-2"><dt class="text-muted">Mejor momento</dt><dd class="text-right font-semibold">${esc(state.momento)}</dd></div>
          </dl>
          <div class="rounded-ctl border border-line bg-surface p-5">
            <p class="mb-3 text-[13px] font-medium text-muted">Mensaje listo para enviar</p>
            <pre class="whitespace-pre-wrap rounded-ctl bg-soft p-4 font-[inherit] text-[13px] leading-relaxed">${esc(msg)}</pre>
            <div class="mt-4 flex flex-wrap gap-3">
              ${accionContacto(cfg, msg, btnPrimary)}
              <button type="button" data-reiniciar class="${btnGhost}">${esc(tx.otro)}</button>
            </div>
          </div>
        </div>
        <p class="mt-6 text-[12px] text-muted">${esc(tx.demoNota)}</p></div>`;
      root!.querySelector('[data-reiniciar]')!.addEventListener('click', () => {
        Object.assign(state, { paso: 0, servicio: '', datos: {}, nombre: '', localidad: '', momento: '', pre: false });
        render();
      });
    }
  }

  window.addEventListener('vp:seleccionar', (e) => {
    const id = (e as CustomEvent<string>).detail;
    if (cfg.servicios.some((s) => s.id === id)) { state.servicio = id; state.datos = {}; state.paso = 1; state.pre = true; render(); }
  });

  render();
}
