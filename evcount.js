// 🔢 Antal händelser per runda (och zoomsteg för tidslinjen med årtal) – spelaren väljer själv hur långt ett pass ska vara.
// Gäller lägena Årtal (fritext), Tidslinje (ordna) och Tidslinje med årtal. Valet sparas per läge.
// Laddas efter history.js och timelineaxis.js. Använder selectEvents, showEventsTrack, shuffle, Store, EV_MODES, app, esc.
(() => {
  if (typeof selectEvents !== 'function' || typeof showEventsTrack !== 'function') return;
  const MODES = ['fritext', 'tidslinje', 'axel'];
  const DEF = { tidslinje: 10, axel: 8 };        // standard när inget är valt; övriga läget: alla
  const PRESETS = [5, 10, 20];
  const key = m => 'ev-count-' + m;
  // 0 = alla
  window.evCountFor = m => { const v = Store.getSetting(key(m)); if (v === 'all') return 0; const n = parseInt(v, 10); return n >= 2 ? n : (DEF[m] || 0); };

  const base = selectEvents;
  window.selectEvents = function (track, cat, mode) {
    const r = base.apply(this, arguments), n = MODES.includes(mode) ? evCountFor(mode) : 0;
    if (n && r.events.length > n) { const tot = r.events.length; r.events = shuffle(r.events).slice(0, n); r.note = (r.note || '') + ` (${n} av ${tot})`; }
    return r;
  };

  const origShow = showEventsTrack;
  window.showEventsTrack = function (track) {
    const r = origShow.apply(this, arguments);
    try { addBar(track); } catch (e) { console.warn('evcount', e); }
    return r;
  };

  function addBar(track) {
    const bar = app.querySelector('.langbar'); if (!bar || app.querySelector('#evcount')) return;
    const box = document.createElement('div'); box.id = 'evcount'; box.className = 'evcount';
    bar.insertAdjacentElement('afterend', box);
    const modeKey = track.id + '-mode';
    const draw = () => {
      const mode = Store.getSetting(modeKey) || 'fritext';
      box.hidden = !MODES.includes(mode); if (box.hidden) return;
      const n = evCountFor(mode), custom = n && !PRESETS.includes(n);
      let h = `<span class="evlab">Antal händelser per runda:</span>` + PRESETS.map(p => `<button class="htchip ${n === p ? 'on' : ''}" data-n="${p}">${p}</button>`).join('')
        + `<button class="htchip ${n === 0 ? 'on' : ''}" data-n="all">Alla</button>`
        + `<label class="evlab">eget: <input type="number" id="evown" min="2" max="500" placeholder="antal" value="${custom ? n : ''}" aria-label="Eget antal händelser"></label>`;
      if (mode === 'axel') {
        const z = axisZoomSteps();
        h += `<span class="evlab" style="margin-left:10px">🔍 Zoomsteg:</span>` + [1, 2, 3].map(k => `<button class="htchip ${z === k ? 'on' : ''}" data-z="${k}" title="${k === 1 ? 'En gissning, ingen zoom' : 'Efter varje klick zoomas tidslinjen in så att du kan finjustera (strängare poäng)'}">${k}</button>`).join('');
      }
      box.innerHTML = h;
      box.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { Store.setSetting(key(mode), b.dataset.n === 'all' ? 'all' : +b.dataset.n); draw(); });
      box.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { Store.setSetting('ev-zoom', +b.dataset.z); draw(); });
      const own = box.querySelector('#evown');
      own.onchange = () => { const v = parseInt(own.value, 10); if (v >= 2) Store.setSetting(key(mode), Math.min(500, v)); draw(); };
    };
    app.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => setTimeout(draw, 0)));
    draw();
  }
})();
