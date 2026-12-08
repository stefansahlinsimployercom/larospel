// Högre eller lägre? – en sak visas med sitt värde, nästa är dold: är den högre eller lägre?
// Den nya saken blir nästa jämförelse, så det blir en kedja. 10 jämförelser per runda; bästa svit sparas.
// Använder Store, KNOWN_AT, esc, card, shuffle, stopTimer.

const HL_ROUND = 10;
const hlNum = (v, unit) => (unit === '' ? (v < 0 ? `${-v} f.Kr.` : String(v)) : `${Number(v).toLocaleString('sv-SE')} ${unit}`);
// Kategorin "Vad hände senare?" byggs av historiens händelser
function hlItems(cat) {
  if (!cat.fromHistory) return cat.items;
  const h = TRACKS.find(t => t.id === 'historia'); if (!h) return [];
  const seen = new Set();
  return (h._base || h.categories).flatMap(c => c.events).filter(e => !seen.has(e.y) && seen.add(e.y)).map(e => ({ n: e.e, v: e.y, e: '📜' }));
}
const hlPk = (track, cat) => `${track.id}/${cat.id}`;

function showHLTrack(track) {
  stopTimer();
  app.innerHTML = `
    <button class="back">← Alla ämnen</button>
    <h2>${track.icon} ${track.name}</h2>
    <p class="legend">Du ser en sak och dess värde. Är nästa sak högre eller lägre? Den nya blir sedan nästa att jämföra med – hur lång svit klarar du?</p>
    <p class="small"><label><input type="checkbox" id="hlmag" ${Store.getSetting('hl-mag') ? 'checked' : ''}> 📏 Uppskatta storleksordningen i stället (hur många gånger större?) – när "högre eller lägre" är för enkelt</label></p>
    <div class="quizzes"></div>`;
  app.querySelector('.back').onclick = showHome;
  app.querySelector('#hlmag').onchange = e => Store.setSetting('hl-mag', e.target.checked);
  const best = Store.getSetting('hl-best') || {};
  track.categories.forEach(cat => {
    const n = hlItems(cat).length; if (n < 2) return;
    app.querySelector('.quizzes').appendChild(card(`<strong>${cat.icon} ${cat.name}</strong>
      <small>${n} saker${best[cat.id] ? ` · 🔥 bästa svit: ${best[cat.id]}` : ''}</small>`, () => (Store.getSetting('hl-mag') && !cat.fromHistory && typeof playHLMagnitude === 'function' ? playHLMagnitude : playHL)(track, cat, () => showHLTrack(track))));
  });
}

function playHL(track, cat, onBack) {
  stopTimer();
  const pool = shuffle([...hlItems(cat)]);
  // Kedja utan upprepningar i följd; blanda om när poolen tar slut
  const seq = [];
  while (seq.length < HL_ROUND + 1) { const p = shuffle([...pool]); if (seq.length && p[0] === seq[seq.length - 1]) p.push(p.shift()); seq.push(...p); }
  let i = 0, score = 0, streak = 0, bestRun = 0;
  const results = [];
  app.innerHTML = `
    <button class="back">← ${track.name}</button>
    <h2>${cat.icon} ${cat.name} <small class="lvl" id="hlscore">0/${HL_ROUND}</small></h2>
    <div class="dots" id="dots"></div>
    <div id="hlstage"></div>`;
  app.querySelector('.back').onclick = onBack;
  const dots = () => app.querySelector('#dots').innerHTML = Array.from({ length: HL_ROUND }, (_, k) =>
    `<span class="fdot ${k < results.length ? (results[k] ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('');
  const box = (it, shown) => `<div class="hlcard"><div class="hlemo">${it.e || '❔'}</div><div class="hlname">${esc(it.n)}</div>
    <div class="hlval">${shown ? hlNum(it.v, cat.unit) : '?'}</div></div>`;

  function show() {
    const a = seq[i], b = seq[i + 1];
    dots();
    const st = app.querySelector('#hlstage');
    st.innerHTML = `<div class="hlrow">${box(a, true)}<div class="hlvs">vs</div>${box(b, false)}</div>
      <p class="center">${cat.fromHistory ? `Hände <strong>”${esc(b.n)}”</strong>` : `Är <strong>${esc(b.n)}</strong>`} ${cat.more.toLowerCase()} eller ${cat.less.toLowerCase()}?</p>
      <div class="hlbtns"><button class="btn" data-g="1">⬆️ ${cat.more}</button><button class="btn" data-g="-1">⬇️ ${cat.less}</button></div>
      <div id="hlmsg"></div>`;
    const answer = g => {
      const ok = Math.sign(b.v - a.v) === g;
      results.push(ok); if (ok) { score++; streak++; bestRun = Math.max(bestRun, streak); } else streak = 0;
      if (typeof juice === 'function') juice(ok, st.querySelector('.hlrow'), streak);
      app.querySelector('#hlscore').textContent = `${score}/${HL_ROUND}`;
      st.querySelector('.hlrow').innerHTML = `${box(a, true)}<div class="hlvs">vs</div>${box(b, true)}`;
      st.querySelectorAll('[data-g]').forEach(x => x.disabled = true);
      const diff = Math.max(a.v, b.v) / Math.max(1, Math.min(Math.abs(a.v), Math.abs(b.v)));
      st.querySelector('#hlmsg').innerHTML = `<div class="rnote ${ok ? 'ok' : 'bad'}"><strong>${ok ? '✅ Rätt!' : '❌ Fel!'}</strong>
        ${esc(b.n)}: <strong>${hlNum(b.v, cat.unit)}</strong> mot ${esc(a.n)}: ${hlNum(a.v, cat.unit)}${cat.unit && a.v > 0 && b.v > 0 && diff >= 2 ? ` – skillnaden är ungefär ${Math.round(diff * 10) / 10} gånger` : ''}.
        ${b.note ? `<br><span class="small">${esc(b.note)}</span>` : ''}${typeof kgHtml === 'function' ? kgHtml(`hl:${cat.id}:${b.n}`) : ''}${streak >= 3 ? `<br>🔥 ${streak} i rad!` : ''}
        <br><button class="btn" id="hlnext">${i + 1 < HL_ROUND ? 'Nästa →' : 'Se resultatet →'}</button></div>`;
      const nb = st.querySelector('#hlnext'); nb.focus();
      nb.onclick = () => { i++; i < HL_ROUND ? show() : finish(); };
    };
    st.querySelectorAll('[data-g]').forEach(x => x.onclick = () => answer(+x.dataset.g));
  }
  function finish() {
    dots();
    const best = Store.getSetting('hl-best') || {}, rec = bestRun > (best[cat.id] || 0);
    if (rec) { best[cat.id] = bestRun; Store.setSetting('hl-best', best); }
    Store.updateWords(hlPk(track, cat), seq.slice(1, HL_ROUND + 1).map((it, k) => ({ key: it.n, ok: results[k] })));
    Store.addAttempt({ quiz: hlPk(track, cat), title: `${cat.icon} ${cat.name}`, at: new Date().toISOString(), score, total: HL_ROUND, secs: 0, missed: [] });
    app.querySelector('#hlstage').innerHTML = `<div class="result"><strong>${score === HL_ROUND ? '🎉 Alla rätt!' : 'Klart!'}</strong>
      ${score} av ${HL_ROUND} rätt · längsta svit: ${bestRun}${rec ? ' – 🏆 nytt personligt rekord!' : ''}
      <br><button class="btn" id="again">Kör igen</button></div>`;
    app.querySelector('#again').onclick = () => playHL(track, cat, onBack);
  }
  show();
}
