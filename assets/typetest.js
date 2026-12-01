/* Type-size comparison, for Atul only. Invisible to visitors: it switches on only when the address has ?type=now
   (or A, B, C), and stays on in that browser until you press × on the switcher. Delete this file once a size is chosen.
   now = as it is · A = same look, stops growing past a laptop · B = smaller overall, capped · C = one fixed size, capped */
(() => {
  const MODES = {
    now: 'as it is today',
    A: 'same look, stops growing past a laptop',
    B: 'smaller overall (about 15% down), capped',
    C: 'one fixed size everywhere, capped',
  };
  if (/[?&](edit|review)\b/.test(location.search)) return;
  let mode = null;
  try { mode = localStorage.getItem('typecmp'); } catch (e) {}
  const q = new URLSearchParams(location.search).get('type'); if (q && MODES[q]) mode = q;
  if (!mode || !MODES[mode]) return;
  const css = document.createElement('style'); document.head.appendChild(css);
  const CAP = 1080;   // widest the page composition gets (its width on a ~1440px laptop)
  const RULES = {
    now: '',
    A: `:root { --size: clamp(14px, 1.367vw, 19.7px) !important; --gutter: clamp(20px, 3.2vw, 46px) !important; }
        .cv:not(.flow) { max-width: ${CAP}px; }`,
    B: `:root { --size: clamp(14px, 1.16vw, 16.5px) !important; --gutter: clamp(20px, 3.2vw, 46px) !important; }
        .cv:not(.flow) { max-width: ${CAP}px; }
        html body .cv:not(.flow) { --tk: .85; } html body.has-side .cv:not(.flow) { --tk: calc(.85 / (1 - .22)); }
        .cv:not(.flow) .txt { font-size: max(calc(12.5px * var(--sz)), calc(var(--u) * 13.67 * var(--tk, 1) * var(--sz))); }`,
    C: `:root { --size: 16px !important; --gutter: clamp(20px, 3.2vw, 46px) !important; }
        .cv:not(.flow) { max-width: ${CAP}px; }
        .cv:not(.flow) .txt { font-size: calc(15px * var(--sz)) !important; }`,
  };
  function apply() {
    css.textContent = RULES[mode];
    // the composition is re-measured after a change in width
    document.querySelectorAll('.cv').forEach(cv => { if (window.Canvas && cv._opts) Canvas.layout(cv); });
    bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.m === mode)));
    note.textContent = MODES[mode];
    try { localStorage.setItem('typecmp', mode); } catch (e) {}
  }
  const bar = document.createElement('div'); bar.className = 'tc-bar';
  for (const m of Object.keys(MODES)) {
    const b = document.createElement('button'); b.type = 'button'; b.dataset.m = m; b.textContent = m;
    b.addEventListener('click', e => { e.stopPropagation(); mode = m; apply(); });
    bar.appendChild(b);
  }
  const note = document.createElement('span'); note.className = 'tc-note'; bar.appendChild(note);
  const x = document.createElement('button'); x.type = 'button'; x.textContent = '×'; x.title = 'Turn the comparison off';
  x.addEventListener('click', e => { e.stopPropagation(); try { localStorage.removeItem('typecmp'); } catch (er) {} css.textContent = ''; bar.remove();
    document.querySelectorAll('.cv').forEach(cv => { if (window.Canvas && cv._opts) Canvas.layout(cv); }); });
  bar.appendChild(x);
  const st = document.createElement('style');
  st.textContent = `.tc-bar { position: fixed; left: 50%; bottom: max(12px, env(safe-area-inset-bottom, 0px)); transform: translateX(-50%); z-index: 999;
      display: flex; align-items: center; gap: 4px; padding: 4px; border-radius: 999px; background: #111; color: #fff;
      font: 500 13px/1 Inter, system-ui, sans-serif; letter-spacing: 0; box-shadow: 0 4px 18px rgba(0,0,0,.25); max-width: calc(100vw - 24px); }
    .tc-bar button { font: inherit; color: inherit; background: none; border: 0; padding: 9px 12px; border-radius: 999px; cursor: pointer; }
    .tc-bar button[aria-pressed="true"] { background: #fff; color: #111; }
    .tc-note { padding: 0 10px 0 6px; opacity: .7; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    @media (max-width: 520px) { .tc-note { display: none; } }`;
  document.head.appendChild(st);
  const add = () => { document.body.appendChild(bar); apply(); };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', add) : add();
  addEventListener('load', apply);
})();
