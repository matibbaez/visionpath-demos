import { RAMOS, POLIZA_ACTUAL, mensajeCotizacion } from '../data/ramos';
import { esc, waUrl, progreso, chipCls, btnPrimary, btnGhost, inputCls, pasar } from './ui';

interface Config { nombre: string; waBase: string; ramos: string[]; respuesta: string }

const root = document.getElementById('cotizador');
if (root) {
  const cfg: Config = JSON.parse(root.dataset.config!);
  const pasos = ['Ramo', 'Datos', 'Contacto'];
  const state = { paso: 0, ramo: '', datos: {} as Record<string, string>, nombre: '', localidad: '', poliza: '', pre: false };

  const campo = (id: string, label: string, control: string) =>
    `<div><label for="${id}" class="mb-1.5 block text-[13px] font-medium text-muted">${esc(label)}</label>${control}</div>`;
  const select = (id: string, ops: string[], val: string) =>
    `<select id="${id}" class="${inputCls}"><option value="">Elija una opción</option>${ops.map((o) => `<option ${o === val ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`;

  function render() {
    if (state.paso === 0) {
      root!.innerHTML = `${progreso(pasos, 0)}<div class="rise">
        <h3 class="display mb-5 text-3xl sm:text-4xl">¿Qué desea asegurar?</h3>
        <div role="radiogroup" class="grid gap-3 sm:grid-cols-2">${cfg.ramos
          .map((id) => `<button type="button" role="radio" aria-checked="${state.ramo === id}" data-ramo="${id}" class="${chipCls(state.ramo === id)}">
            <span class="block text-[15px] font-semibold">${esc(RAMOS[id].label)}</span>
            <span class="mt-0.5 block text-[13px] text-muted">${esc(RAMOS[id].hint)}</span></button>`)
          .join('')}</div></div>`;
      root!.querySelectorAll<HTMLButtonElement>('[data-ramo]').forEach((b) =>
        b.addEventListener('click', () => {
          if (state.ramo !== b.dataset.ramo) state.datos = {};
          state.ramo = b.dataset.ramo!;
          setTimeout(() => pasar(root!, () => { state.paso = 1; render(); }), 90);
        }),
      );
    } else if (state.paso === 1) {
      const r = RAMOS[state.ramo];
      root!.innerHTML = `${progreso(pasos, 1)}<form class="rise" novalidate>
        ${state.pre ? `<p class="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-l-2 border-accent bg-soft py-2 pl-3 pr-3 text-[14px]"><span><span class="text-muted">Ramo elegido:</span> <strong>${esc(r.label)}</strong></span><button type="button" data-cambiar class="font-semibold text-accent hover:underline">Cambiar</button></p>` : ''}
        <h3 class="display mb-5 text-3xl sm:text-4xl">Cuéntenos sobre su ${esc(r.label.toLowerCase())}</h3>
        <div class="grid gap-4 sm:grid-cols-2">${r.campos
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
      const els = r.campos.map((c) => form.querySelector<HTMLInputElement | HTMLSelectElement>('#f-' + c.id)!);
      const check = () => {
        r.campos.forEach((c, i) => (state.datos[c.id] = els[i].value.trim()));
        btn.disabled = !els.every((e) => e.value.trim());
      };
      els.forEach((e) => e.addEventListener('input', check));
      check();
      form.addEventListener('submit', (ev) => { ev.preventDefault(); check(); if (!btn.disabled) pasar(root!, () => { state.paso = 2; render(); }); });
      form.querySelector('[data-atras]')!.addEventListener('click', () => pasar(root!, () => { state.paso = 0; render(); }));
      form.querySelector('[data-cambiar]')?.addEventListener('click', () => { state.paso = 0; state.pre = false; render(); });
    } else if (state.paso === 2) {
      root!.innerHTML = `${progreso(pasos, 2)}<form class="rise" novalidate>
        <h3 class="display mb-5 text-3xl sm:text-4xl">¿A quién le armamos la propuesta?</h3>
        <div class="grid gap-4 sm:grid-cols-2">
          ${campo('f-nombre', 'Nombre', `<input id="f-nombre" class="${inputCls}" value="${esc(state.nombre)}" placeholder="Su nombre" autocomplete="given-name" />`)}
          ${campo('f-localidad', 'Localidad (opcional)', `<input id="f-localidad" class="${inputCls}" value="${esc(state.localidad)}" placeholder="Ej: Avellaneda" autocomplete="address-level2" />`)}
          <div class="sm:col-span-2">${campo('f-poliza', 'Situación actual', select('f-poliza', POLIZA_ACTUAL, state.poliza))}</div>
        </div>
        <div class="mt-6 flex items-center gap-4">
          <button type="submit" class="${btnPrimary}" disabled>Armar mi cotización</button>
          <button type="button" data-atras class="text-sm font-semibold text-muted hover:text-ink">← Volver</button>
        </div></form>`;
      const form = root!.querySelector('form')!;
      const btn = form.querySelector<HTMLButtonElement>('[type=submit]')!;
      const n = form.querySelector<HTMLInputElement>('#f-nombre')!;
      const l = form.querySelector<HTMLInputElement>('#f-localidad')!;
      const p = form.querySelector<HTMLSelectElement>('#f-poliza')!;
      const check = () => { state.nombre = n.value.trim(); state.localidad = l.value.trim(); state.poliza = p.value; btn.disabled = !(state.nombre && state.poliza); };
      [n, l, p].forEach((e) => e.addEventListener('input', check));
      check();
      form.addEventListener('submit', (ev) => { ev.preventDefault(); check(); if (!btn.disabled) pasar(root!, () => { state.paso = 3; render(); }); });
      form.querySelector('[data-atras]')!.addEventListener('click', () => pasar(root!, () => { state.paso = 1; render(); }));
    } else {
      const r = RAMOS[state.ramo];
      const msg = mensajeCotizacion(cfg.nombre, state.ramo, state.datos, { nombre: state.nombre, localidad: state.localidad, poliza: state.poliza });
      root!.innerHTML = `<div class="rise">
        <div class="mb-5 inline-flex items-center gap-2 rounded-ctl border border-accent px-3 py-1 text-[12px] font-semibold normal-case text-accent">✓ Solicitud lista</div>
        <h3 class="display text-3xl sm:text-4xl">Listo, ${esc(state.nombre)}. Tenemos todo para cotizar.</h3>
        <p class="mt-3 max-w-xl text-muted">Con estos datos comparamos compañías y le respondemos ${esc(cfg.respuesta)}. Sin compromiso.</p>
        <div class="mt-8 grid gap-6">
          <dl class="rounded-ctl border border-line bg-soft p-5 text-[14px]">
            <div class="flex justify-between gap-4 border-b border-line py-2"><dt class="text-muted">Ramo</dt><dd class="font-semibold">${esc(r.label)}</dd></div>
            ${r.campos.map((c) => `<div class="flex justify-between gap-4 border-b border-line py-2"><dt class="text-muted">${esc(c.label)}</dt><dd class="text-right font-semibold">${esc(state.datos[c.id])}</dd></div>`).join('')}
            <div class="flex justify-between gap-4 py-2"><dt class="text-muted">Situación</dt><dd class="text-right font-semibold">${esc(state.poliza)}</dd></div>
          </dl>
          <div class="rounded-ctl border border-line bg-surface p-5">
            <p class="mb-3 text-[13px] font-medium text-muted">Mensaje listo para enviar</p>
            <pre class="whitespace-pre-wrap rounded-ctl bg-soft p-4 font-[inherit] text-[13px] leading-relaxed">${esc(msg)}</pre>
            <div class="mt-4 flex flex-wrap gap-3">
              <a href="${waUrl(cfg.waBase, msg)}" target="_blank" rel="noopener" class="${btnPrimary}">Enviar por WhatsApp</a>
              <button type="button" data-reiniciar class="${btnGhost}">Cotizar otro seguro</button>
            </div>
          </div>
        </div>
        <p class="mt-6 text-[12px] text-muted">Demo: en la versión final la solicitud también se registra en el CRM del productor para no perder ningún lead.</p></div>`;
      root!.querySelector('[data-reiniciar]')!.addEventListener('click', () => {
        Object.assign(state, { paso: 0, ramo: '', datos: {}, nombre: '', localidad: '', poliza: '', pre: false });
        render();
      });
    }
  }

  window.addEventListener('vp:seleccionar', (e) => {
    const id = (e as CustomEvent<string>).detail;
    if (cfg.ramos.includes(id)) { state.ramo = id; state.datos = {}; state.paso = 1; state.pre = true; render(); }
  });

  render();
}
