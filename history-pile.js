// Historia: 🧩 Årtal från högen – mellanläget mellan fritext (expert) och tidslinje.
// Upp till 8 händelser; årtalen ligger i en hög (rätt årtal + några lockbeten som inte ligger för nära).
// Dra ett årtal till en händelse – eller tryck på årtalet och sedan på händelsen (mobil). Kontrollera när alla har ett årtal.
// Laddas efter history.js. Använder EV_MODES, evKey, evPair, selectEvents, shuffle, fmtYear, evInfoHtml, infoBtn, Store, esc, fmt, stopTimer.
const PILE_ROUND = 8;
(() => {
  // Lägg läget mellan fritext och tidslinje (ordningen styr knapparna)
  const rest = Object.entries(EV_MODES).filter(([k]) => k !== 'fritext');
  Object.keys(EV_MODES).forEach(k => delete EV_MODES[k]);
  EV_MODES.fritext = '✍️ Årtal (fritext – expert)';
  EV_MODES.hog = '🧩 Årtal från högen';
  rest.forEach(([k, v]) => { EV_MODES[k] = v; });
})();

function playYearPile(track, cat, onlyUnknown, onBack) {
  stopTimer();
  const { events, note } = selectEvents(track, cat, 'hog', onlyUnknown, 4);
  const items = shuffle(events).slice(0, PILE_ROUND);
  const title = `${cat.icon} ${cat.name}: Årtal från högen`;
  // Lockbeten: årtal inom händelsernas spann men minst 10 % av spannet (minst 8 år) från alla rätta årtal
  const ys = items.map(e => e.y), lo = Math.min(...ys), hi = Math.max(...ys), span = Math.max(40, hi - lo), gap = Math.max(8, Math.round(span * 0.1));
  const decoys = [];
  for (let t = 0; t < 200 && decoys.length < Math.min(3, Math.ceil(items.length / 3)); t++) {
    const raw = lo - span * 0.15 + Math.random() * span * 1.3, step = span > 400 ? 50 : span > 120 ? 10 : 5, y = Math.round(raw / step) * step;
    if (y !== 0 && y <= new Date().getFullYear() && [...ys, ...decoys].every(v => Math.abs(v - y) >= gap)) decoys.push(y);
  }
  const chips = shuffle([...ys.map((y, i) => ({ y, id: 'c' + i })), ...decoys.map((y, i) => ({ y, id: 'd' + i, decoy: true }))]);
  const placed = new Array(items.length).fill(null);   // händelse-index → chip-id
  let picked = null, secs = 0;

  app.innerHTML = `
    <button class="back">← Tillbaka</button>
    <h2>${title}${note}</h2>
    <p>Dra rätt årtal till varje händelse – eller tryck på ett årtal och sedan på händelsen. Du behöver inte kunna exakt år: ha ett hum om ungefär när, och jämför med de andra.
      ${decoys.length ? `<br><span class="small">${decoys.length} av årtalen i högen hör inte till någon händelse.</span>` : ''}</p>
    <div class="bar"><span class="stat" id="clock">0:00</span><button class="btn" id="check">Kontrollera</button></div>
    <div id="result"></div>
    <div id="pilegame"><div class="pile" id="pile"></div>
    <div class="pilerows">${items.map((ev, i) => `<div class="pilerow" data-i="${i}"><span class="q">${esc(ev.e)}</span><span class="slot" data-i="${i}">släpp årtal här</span></div>`).join('')}</div></div>`;
  app.querySelector('.back').onclick = onBack;
  const root = app.querySelector('#pilegame');
  const pile = app.querySelector('#pile');
  timerId = setInterval(() => { secs++; const c = app.querySelector('#clock'); if (c) c.textContent = fmt(secs); else stopTimer(); }, 1000);

  const chipHtml = c => `<span class="ychip ${picked === c.id ? 'picked' : ''}" draggable="true" data-c="${c.id}">${esc(fmtYear(c.y))}</span>`;
  function render() {
    pile.innerHTML = chips.filter(c => !placed.includes(c.id)).map(chipHtml).join('') || '<span class="small">Högen är tom – tryck Kontrollera.</span>';
    app.querySelectorAll('.slot').forEach(s => {
      const id = placed[+s.dataset.i], c = chips.find(x => x.id === id);
      s.innerHTML = c ? chipHtml(c) : 'släpp årtal här';
      s.classList.toggle('filled', !!c);
    });
  }
  const put = (cid, i) => {
    const prev = placed.indexOf(cid); if (prev >= 0) placed[prev] = null;   // flytta från annan händelse
    placed[i] = cid; picked = null; render();
  };
  // Klick: välj ett årtal, tryck sedan på en händelse. Klick på ett placerat årtal lägger tillbaka det i högen.
  root.addEventListener('click', e => {
    if (dragged || !root.querySelector('#pile')) return;
    const chip = e.target.closest('.ychip'), row = e.target.closest('.pilerow');
    if (chip && chip.closest('#pile')) { picked = picked === chip.dataset.c ? null : chip.dataset.c; render(); return; }
    if (row && picked) { put(picked, +row.dataset.i); return; }
    if (chip && row) { placed[+row.dataset.i] = null; render(); }
  });
  root.addEventListener('dragstart', e => { const c = e.target.closest?.('.ychip'); if (c) e.dataTransfer.setData('text/plain', c.dataset.c); });
  root.addEventListener('dragover', e => { if (e.target.closest?.('.pilerow, #pile')) e.preventDefault(); });
  root.addEventListener('drop', e => {
    const cid = e.dataTransfer.getData('text/plain'); if (!cid || !chips.some(c => c.id === cid)) return;
    e.preventDefault();
    const row = e.target.closest('.pilerow');
    if (row) put(cid, +row.dataset.i);
    else if (e.target.closest('#pile')) { const k = placed.indexOf(cid); if (k >= 0) placed[k] = null; render(); }
  });

  // Beröring och penna: HTML5-dra-och-släpp fungerar inte på pekskärmar, så dra med pekaren i stället (musen använder vanliga drag)
  let drag = null, dragged = false;
  root.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse') return;
    const chip = e.target.closest('.ychip'); if (!chip) return;
    drag = { cid: chip.dataset.c, x: e.clientX, y: e.clientY, ghost: null, el: chip };
  });
  document.addEventListener('pointermove', pileMove);
  document.addEventListener('pointerup', pileUp);
  document.addEventListener('pointercancel', pileUp);
  function pileMove(e) {
    if (!drag) return;
    if (!drag.ghost && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8) {
      drag.ghost = drag.el.cloneNode(true); drag.ghost.classList.add('ychip-ghost'); document.body.appendChild(drag.ghost);
    }
    if (drag.ghost) { e.preventDefault(); drag.ghost.style.left = e.clientX + 'px'; drag.ghost.style.top = e.clientY + 'px'; }
  }
  function pileUp(e) {
    if (!drag) return;
    const d = drag; drag = null;
    if (!d.ghost) return;
    d.ghost.remove(); dragged = true; setTimeout(() => { dragged = false; }, 50);
    const t = document.elementFromPoint(e.clientX, e.clientY), row = t && t.closest('.pilerow');
    if (!root.isConnected) { cleanup(); return; }
    if (row) put(d.cid, +row.dataset.i);
    else if (t && t.closest('#pile')) { const k = placed.indexOf(d.cid); if (k >= 0) placed[k] = null; render(); }
  }
  const cleanup = () => { document.removeEventListener('pointermove', pileMove); document.removeEventListener('pointerup', pileUp); document.removeEventListener('pointercancel', pileUp); };
  new MutationObserver((_, o) => { if (!root.isConnected) { cleanup(); o.disconnect(); } }).observe(app, { childList: true });

  app.querySelector('#check').onclick = () => {
    if (placed.some(x => !x) && !confirm('Alla händelser har inte fått ett årtal. Kontrollera ändå?')) return;
    stopTimer();
    // Rätt = årtalet stämmer (två händelser med samma år kan byta plats)
    const ok = items.map((ev, i) => { const c = chips.find(x => x.id === placed[i]); return !!c && c.y === ev.y; });
    app.querySelectorAll('.pilerow').forEach((r, i) => {
      r.classList.add(ok[i] ? 'found' : 'missed');
      r.querySelector('.slot').innerHTML = `${ok[i] ? '✅' : '❌'} ${esc(fmtYear(items[i].y))}`;
      r.insertAdjacentHTML('beforeend', infoBtn(items[i].e, evInfoHtml(items[i])));
    });
    pile.remove();
    const score = ok.filter(Boolean).length;
    const fresh = Store.updateWords(evPair(track, 'hog'), items.map((ev, i) => ({ key: evKey(cat, ev), ok: ok[i] })));
    Store.addAttempt({ quiz: `${track.id}/${cat.id}/hog`, title, at: new Date().toISOString(), score, total: items.length, secs,
      missed: items.filter((_, i) => !ok[i]).map(ev => ({ q: ev.e, a: fmtYear(ev.y) })) });
    app.querySelector('#result').innerHTML = `<div class="result"><strong>${score === items.length ? '🎉 Alla rätt!' : 'Klart!'}</strong> ${score} av ${items.length} rätt på ${fmt(secs)}.
      ${fresh ? `<br>📚 ${fresh === 1 ? '1 ny händelse' : fresh + ' nya händelser'} som du nu kan!` : ''}
      <br><button class="btn" id="pagain">Spela igen</button> ${score >= items.length - 1 ? '<span class="small">Redo för expertläget? Prova ✍️ Årtal (fritext).</span>' : ''}</div>`;
    app.querySelector('#pagain').onclick = () => playYearPile(track, cat, onlyUnknown, onBack);
    const b = app.querySelector('#check'); b.textContent = 'Spela igen'; b.onclick = () => playYearPile(track, cat, onlyUnknown, onBack);
  };
  render();
}
