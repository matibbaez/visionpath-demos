import { CASOS, CUANDO, DOCUMENTACION, evaluar, mensajeWhatsApp } from '../data/casos';
import { esc, waUrl, progreso, chipCls, btnPrimary, btnGhost, pasar } from './ui';

interface Config { nombre: string; waBase: string; casos: string[] }

const root = document.getElementById('evaluador');
if (root) {
  const cfg: Config = JSON.parse(root.dataset.config!);
  const pasos = ['Tipo de caso', 'Cuándo ocurrió', 'Documentación'];
  const state = { paso: 0, caso: '', cuando: '', doc: '', pre: false };

  const opcion = (id: string, titulo: string, sub: string | null, sel: boolean) =>
    `<button type="button" role="radio" aria-checked="${sel}" data-id="${id}" class="${chipCls(sel)}">
      <span class="block text-[15px] font-semibold">${esc(titulo)}</span>
      ${sub ? `<span class="mt-0.5 block text-[13px] text-muted">${esc(sub)}</span>` : ''}
    </button>`;

  function paso() {
    const grid = (items: string, cols = 'sm:grid-cols-2') => `<div role="radiogroup" class="grid gap-3 ${cols}">${items}</div>`;
    if (state.paso === 0)
      return { q: '¿Qué tipo de caso es?', body: grid(cfg.casos.map((id) => opcion(id, CASOS[id].label, CASOS[id].hint, state.caso === id)).join('')) };
    if (state.paso === 1)
      return { q: '¿Cuándo ocurrió?', body: grid(CUANDO.map((c) => opcion(c.id, c.label, null, state.cuando === c.id)).join('')) };
    return { q: '¿Tiene denuncia o documentación?', body: grid(DOCUMENTACION.map((d) => opcion(d.id, d.label, null, state.doc === d.id)).join(''), 'sm:grid-cols-1') };
  }

  function resultado() {
    const caso = CASOS[state.caso];
    const r = evaluar(state.caso, state.cuando, state.doc);
    const msg = mensajeWhatsApp(cfg.nombre, state.caso, state.cuando, state.doc);
    const tono = { alta: 'Prioridad alta', media: 'Prioridad media', baja: 'Buen margen' }[r.urgencia];
    const dots = { alta: 3, media: 2, baja: 1 }[r.urgencia];
    return `<div class="rise">
      <div class="mb-6 flex flex-wrap items-center gap-3">
        <span class="inline-flex items-center gap-2 rounded-ctl border border-accent px-3 py-1 text-[12px] font-semibold normal-case text-accent">
          <span class="flex gap-0.5">${[1, 2, 3].map((i) => `<i class="block size-1.5 rounded-ctl ${i <= dots ? 'bg-accent' : 'bg-line'}"></i>`).join('')}</span>${tono}
        </span>
        <span class="text-sm text-muted">${esc(caso.label)}</span>
      </div>
      <h3 class="display text-3xl sm:text-4xl">${esc(r.titulo)}</h3>
      <p class="mt-3 max-w-xl text-muted">${esc(r.detalle)}</p>
      <p class="mt-2 max-w-xl text-[13px] text-muted">${esc(r.plazo)}</p>
      ${r.prioridad.map((p) => `<p class="mt-3 max-w-xl border-l border-accent pl-3 text-[14px]">${esc(p)}</p>`).join('')}

      <div class="mt-8 grid gap-6">
        <div class="rounded-ctl border border-line bg-soft p-5">
          <p class="mb-3 text-[13px] font-medium text-muted">Documentación para preparar</p>
          <ul class="space-y-2.5">
            ${caso.docs.map((d, i) => `<li><label class="flex cursor-pointer items-start gap-3 text-[14px] leading-snug">
              <input type="checkbox" data-doc="${i}" class="peer mt-0.5 size-4 shrink-0 accent-[var(--accent)]" />
              <span class="transition peer-checked:text-muted peer-checked:line-through">${esc(d)}</span></label></li>`).join('')}
          </ul>
          <p class="mt-4 text-[12px] text-muted" data-progreso></p>
        </div>
        <div class="rounded-ctl border border-line bg-surface p-5">
          <p class="mb-3 text-[13px] font-medium text-muted">Resumen listo para enviar</p>
          <pre class="whitespace-pre-wrap rounded-ctl bg-soft p-4 font-[inherit] text-[13px] leading-relaxed">${esc(msg)}</pre>
          <div class="mt-4 flex flex-wrap gap-3">
            <a href="${waUrl(cfg.waBase, msg)}" target="_blank" rel="noopener" class="${btnPrimary}">Enviar por WhatsApp</a>
            <button type="button" data-copiar class="${btnGhost}">Copiar resumen</button>
          </div>
        </div>
      </div>
      <div class="mt-8 flex items-center justify-between gap-4 border-t border-line pt-5">
        <p class="text-[12px] text-muted">Orientación preliminar. No constituye asesoramiento legal ni garantiza un resultado.</p>
        <button type="button" data-reiniciar class="text-sm font-semibold text-accent hover:underline">Evaluar otro caso</button>
      </div>
    </div>`;
  }

  function render() {
    if (state.paso > 2) {
      root!.innerHTML = resultado();
      bindResultado();
      return;
    }
    const p = paso();
    root!.innerHTML = `${progreso(pasos, state.paso)}
      <div class="rise" key="${state.paso}">
        ${state.paso === 1 && state.pre ? `<p class="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-l-2 border-accent bg-soft py-2 pl-3 pr-3 text-[14px]"><span><span class="text-muted">Caso elegido:</span> <strong>${esc(CASOS[state.caso].label)}</strong></span><button type="button" data-cambiar class="font-semibold text-accent hover:underline">Cambiar</button></p>` : ''}
        <h3 class="display mb-5 text-3xl sm:text-4xl">${p.q}</h3>
        ${p.body}
        ${state.paso > 0 ? `<button type="button" data-atras class="mt-6 text-sm font-semibold text-muted hover:text-ink">← Volver</button>` : ''}
      </div>`;
    root!.querySelectorAll<HTMLButtonElement>('[data-id]').forEach((b) =>
      b.addEventListener('click', () => {
        const id = b.dataset.id!;
        if (state.paso === 0) state.caso = id;
        if (state.paso === 1) state.cuando = id;
        if (state.paso === 2) state.doc = id;
        root!.querySelectorAll<HTMLButtonElement>('[data-id]').forEach((o) => {
          const on = o === b;
          o.setAttribute('aria-checked', String(on));
          o.className = chipCls(on);
        });
        setTimeout(() => pasar(root!, () => { state.paso++; render(); }), 90);
      }),
    );
    root!.querySelector('[data-atras]')?.addEventListener('click', () => pasar(root!, () => { state.paso--; render(); }));
    root!.querySelector('[data-cambiar]')?.addEventListener('click', () => { state.paso = 0; state.pre = false; render(); });
  }

  function bindResultado() {
    const boxes = [...root!.querySelectorAll<HTMLInputElement>('[data-doc]')];
    const prog = root!.querySelector<HTMLElement>('[data-progreso]')!;
    const upd = () => { prog.textContent = `${boxes.filter((b) => b.checked).length} de ${boxes.length} listos`; };
    boxes.forEach((b) => b.addEventListener('change', upd));
    upd();
    const msg = mensajeWhatsApp(cfg.nombre, state.caso, state.cuando, state.doc);
    const copiar = root!.querySelector<HTMLButtonElement>('[data-copiar]')!;
    copiar.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(msg); copiar.textContent = '¡Copiado!'; } catch { copiar.textContent = 'No se pudo copiar'; }
      setTimeout(() => (copiar.textContent = 'Copiar resumen'), 1800);
    });
    root!.querySelector('[data-reiniciar]')?.addEventListener('click', () => {
      Object.assign(state, { paso: 0, caso: '', cuando: '', doc: '', pre: false });
      render();
    });
  }

  // Preselección desde el Bento
  window.addEventListener('vp:seleccionar', (e) => {
    const id = (e as CustomEvent<string>).detail;
    if (cfg.casos.includes(id)) {
      Object.assign(state, { paso: 1, caso: id, cuando: '', doc: '', pre: true });
      render();
    }
  });

  render();
}
