// Högre eller lägre? – 📏 Storleksordning: när "högre eller lägre" är för uppenbart. Du ser två saker (utan värden)
// och uppskattar hur många gånger större den ena är än den andra. Laddas efter higherlower.js.
// Använder hlItems, hlNum, Store, esc, shuffle, stopTimer, juice.
const HLM_ROUND = 8;
const HLM_BANDS = [
  { max: 1.5, t: 'ungefär lika stora (under 1,5 gånger)' },
  { max: 5, t: '1,5–5 gånger' },
  { max: 20, t: '5–20 gånger' },
  { max: 100, t: '20–100 gånger' },
  { max: Infinity, t: 'över 100 gånger' },
];
const hlmBand = r => HLM_BANDS.findIndex(b => r <= b.max);

function playHLMagnitude(track, cat, onBack) {
  stopTimer();
  const pool = hlItems(cat).filter(x => x.v > 0);
  // Slumpa fram par och ta fram några av varje storleksklass, så att rundan blir varierad
  const pairs = [];
  for (let t = 0; t < 400 && pairs.length < HLM_ROUND * 3; t++) {
    const a = pool[Math.floor(Math.random() * pool.length)], b = pool[Math.floor(Math.random() * pool.length)];
    if (a === b || pairs.some(p => (p.a === a && p.b === b) || (p.a === b && p.b === a))) continue;
    pairs.push({ a, b, r: Math.max(a.v, b.v) / Math.min(a.v, b.v) });
  }
  const byBand = HLM_BANDS.map((_, k) => shuffle(pairs.filter(p => hlmBand(p.r) === k)));
  const items = [];
  for (let k = 0; items.length < HLM_ROUND && byBand.some(l => l.length); k++) { const l = byBand[k % HLM_BANDS.length]; if (l.length) items.push(l.pop()); }
  const round = shuffle(items);
  if (round.length < 3) { app.innerHTML = `<button class="back">← ${track.name}</button><p>Det finns för få saker i den här kategorin för det här läget.</p>`; app.querySelector('.back').onclick = onBack; return; }
  const res = [];
  let i = 0;
  app.innerHTML = `<button class="back">← ${track.name}</button><h2>${cat.icon} ${cat.name}: Storleksordning <small class="lvl" id="hlmsc">0/${round.length}</small></h2>
    <p class="small">Hur många gånger större är den ena än den andra? Du behöver inte kunna siffrorna – tänk i storleksordningar (10 gånger, 100 gånger …).</p>
    <div class="dots" id="dots"></div><div id="hlmstage"></div>`;
  app.querySelector('.back').onclick = onBack;
  const stage = app.querySelector('#hlmstage');
  const dots = () => app.querySelector('#dots').innerHTML = round.map((_, k) => `<span class="fdot ${k < res.length ? (res[k].ok ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('');
  const card = it => `<div class="hlcard"><div class="hlemo">${it.e || '❔'}</div><div class="hlname">${esc(it.n)}</div></div>`;
  function show() {
    dots();
    const p = round[i];
    p.big = p.a.v >= p.b.v ? p.a : p.b; p.small = p.big === p.a ? p.b : p.a;
    stage.innerHTML = `<div class="hlrow">${card(p.a)}<div class="hlvs">och</div>${card(p.b)}</div>
      <p class="center">Hur många gånger större är <strong>${esc(p.big.n)}</strong> än <strong>${esc(p.small.n)}</strong>? <span class="small">(${esc(cat.unit)})</span></p>
      <div class="vopts">${HLM_BANDS.map((b, k) => `<button class="vopt" data-k="${k}">${b.t}</button>`).join('')}</div><div id="hlmmsg"></div>`;
    stage.querySelectorAll('[data-k]').forEach(btn => btn.onclick = () => {
      const k = +btn.dataset.k, right = hlmBand(p.r), ok = k === right, near = Math.abs(k - right) === 1;
      res.push({ ok, p });
      stage.querySelectorAll('[data-k]').forEach(x => { x.disabled = true; if (+x.dataset.k === right) x.classList.add('ok'); else if (x === btn) x.classList.add('bad'); });
      app.querySelector('#hlmsc').textContent = `${res.filter(r => r.ok).length}/${round.length}`;
      if (typeof juice === 'function') juice(ok, stage.querySelector('.hlrow'), 0);
      stage.querySelector('#hlmmsg').innerHTML = `<div class="rnote ${ok ? 'ok' : near ? 'ap2' : 'bad'}"><strong>${ok ? '✅ Rätt storleksordning!' : near ? '🟡 Nära – en klass ifrån' : '❌ Det var en bit ifrån'}</strong>
        ${esc(p.big.n)}: <strong>${hlNum(p.big.v, cat.unit)}</strong> · ${esc(p.small.n)}: <strong>${hlNum(p.small.v, cat.unit)}</strong> – ungefär ${p.r >= 10 ? Math.round(p.r) : Math.round(p.r * 10) / 10} gånger.
        ${p.big.note ? `<br><span class="small">${esc(p.big.note)}</span>` : ''}<br><button class="btn" id="hlmnext">${i + 1 < round.length ? 'Nästa →' : 'Se resultatet →'}</button></div>`;
      const nb = stage.querySelector('#hlmnext'); nb.focus();
      nb.onclick = () => { i++; i < round.length ? show() : finish(); };
    });
  }
  function finish() {
    dots();
    const score = res.filter(r => r.ok).length;
    Store.addAttempt({ quiz: `${track.id}/${cat.id}/storlek`, title: `${cat.icon} ${cat.name}: Storleksordning`, at: new Date().toISOString(), score, total: round.length, secs: 0, missed: [] });
    stage.innerHTML = `<div class="result"><strong>${score === round.length ? '🎉 Alla rätt!' : 'Klart!'}</strong> ${score} av ${round.length} rätt storleksordning.
      <br><button class="btn" id="hlmagain">Kör igen</button></div>`;
    stage.querySelector('#hlmagain').onclick = () => playHLMagnitude(track, cat, onBack);
  }
  show();
}
