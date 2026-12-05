// ⏸ Paus i alla spel + lugn bakgrund bakom frågorna.
//  • Paus: alla spelklockor går via setInterval (timerId i respektive motor). Vi lindar setInterval så att
//    återanropen hoppas över medan spelet är pausat. Knappen ⏸ syns bara när en spelklocka går.
//    Pausrutan täcker spelet (man ska inte kunna tänka i lugn och ro under pausen) och blockerar tangenterna.
//    Byter man flik pausas spelet automatiskt.
//  • Lugn bakgrund: på spelsidor (allt som inte är startsidan eller en ämnessida) tonas bakgrundsscenen ner,
//    så att frågan syns tydligt. Startsidan och ämnessidorna sätter scenen via setScene – allt annat räknas som spel.
// Laddas sist (efter themes.js, som ersätter setScene).
(() => {
  const T = (sv, en) => { try { return localStorage.getItem('larospel-ui-lang') === 'en' ? en : sv; } catch { return sv; } };
  const app = document.getElementById('app');
  const active = new Set();
  let paused = false;
  const baseSet = window.setInterval.bind(window), baseClear = window.clearInterval.bind(window);
  window.setInterval = (fn, ms, ...a) => {
    if (typeof fn !== 'function') return baseSet(fn, ms, ...a);
    const game = (ms || 0) <= 1000;
    const id = baseSet(() => { if (!(paused && game)) fn(...a); }, ms);
    if (game) { active.add(id); queueMicrotask(sync); }
    return id;
  };
  window.clearInterval = id => { baseClear(id); if (active.delete(id)) { if (!active.size) setPaused(false); queueMicrotask(sync); } };

  const btn = Object.assign(document.createElement('button'), { id: 'pausebtn', className: 'pausebtn', hidden: true });
  const ov = Object.assign(document.createElement('div'), { id: 'pauseov', className: 'pauseov', hidden: true });
  ov.setAttribute('role', 'dialog');
  document.body.append(btn, ov);
  // Lägg knappen bredvid spelets Start/Stopp-knapp (som på Sporcle), annars flytande
  function place() {
    const a = app.querySelector('#start') || app.querySelector('.bar .btn') || app.querySelector('#stop');
    const h = app.querySelector('h2');
    if (a) { if (btn.previousElementSibling !== a) a.after(btn); btn.classList.add('inline'); }
    else if (h) { if (btn.parentNode !== h) h.append(btn); btn.classList.add('inline'); }   // spel utan startknapp: bredvid rubriken
    else { if (btn.parentNode !== document.body) document.body.append(btn); btn.classList.remove('inline'); }
  }
  function sync() {
    place();
    btn.hidden = !active.size || !document.body.classList.contains('playing');
    btn.textContent = paused ? T('▶ Fortsätt', '▶ Resume') : T('⏸ Paus', '⏸ Pause');
    btn.title = T('Pausa spelet – klockan stannar', 'Pause the game – the clock stops');
  }
  function setPaused(v) {
    paused = v && active.size > 0;
    ov.hidden = !paused;
    if (paused) {
      ov.innerHTML = `<div class="pausecard"><div class="pausebig">⏸</div><strong>${T('Pausat', 'Paused')}</strong>
        <p class="small">${T('Klockan står still. Frågan är dold så länge spelet är pausat.', 'The clock is stopped. The question is hidden while the game is paused.')}</p>
        <button class="btn" id="pausego">${T('▶ Fortsätt spela', '▶ Keep playing')}</button></div>`;
      ov.querySelector('#pausego').onclick = () => setPaused(false);
      ov.querySelector('#pausego').focus();
    }
    sync();
  }
  window.gamePaused = () => paused;
  btn.onclick = () => setPaused(!paused);
  // Tangenter: blockera spelet under pausen (utom Enter/mellanslag på knappen), Esc fortsätter
  document.addEventListener('keydown', e => {
    if (!paused) return;
    if (e.key === 'Escape') { setPaused(false); e.preventDefault(); }
    else if (e.target !== ov.querySelector('#pausego')) { e.stopImmediatePropagation(); e.preventDefault(); }
  }, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden && active.size && !paused) setPaused(true); });

  // ---- Lugn bakgrund på spelsidor ----
  let listPage = app.firstElementChild;
  const calm = () => { document.body.classList.toggle('playing', !!app.firstElementChild && app.firstElementChild !== listPage); sync(); };
  const wrapScene = () => {
    const base = window.setScene;
    if (typeof base !== 'function' || base._calm) return;
    const w = function (...a) { const r = base.apply(this, a); queueMicrotask(() => { listPage = app.firstElementChild; calm(); }); return r; };
    w._calm = true; window.setScene = w;
  };
  wrapScene();
  new MutationObserver(() => { calm(); if (!active.size && paused) setPaused(false); }).observe(app, { childList: true });
  calm();
})();
