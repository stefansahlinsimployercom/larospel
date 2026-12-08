// Historia: 📏 Tidslinje med årtal – klicka på en riktig tidslinje där du tror att händelsen hör hemma.
// Poäng efter hur nära du hamnar, räknat i procent av tidslinjens längd (så det fungerar för både antiken och 1900-talet).
// Laddas efter histapprox.js. Använder EV_MODES, evKey, evPair, selectEvents, shuffle, fmtYear, evInfoHtml, infoBtn, Store, esc, stopTimer.
const AXIS_ROUND = 8;
(() => {   // lägg läget före den gamla tidslinjen (som blir expertläge)
  if (typeof EV_MODES !== 'object') return;
  const all = Object.entries(EV_MODES); Object.keys(EV_MODES).forEach(k => delete EV_MODES[k]);
  all.forEach(([k, v]) => {
    if (k === 'tidslinje') { EV_MODES.axel = '📏 Tidslinje med årtal'; EV_MODES[k] = '↕️ Tidslinje – ordna (expert)'; } else EV_MODES[k] = v;
  });
  if (!EV_MODES.axel) EV_MODES.axel = '📏 Tidslinje med årtal';
})();

// Nivåer: andel av tidslinjens längd
const AXIS_LV = [
  { max: 0.02, p: 10, c: 'ap0', t: '🎯 Mitt i prick!' }, { max: 0.05, p: 7, c: 'ap1', t: '🟢 Nära' },
  { max: 0.10, p: 4, c: 'ap2', t: '🟡 Ganska nära' }, { max: 0.20, p: 1, c: 'ap3', t: '🟠 Rätt trakt' }, { max: Infinity, p: 0, c: 'ap4', t: '🔴 Långt bort' },
];

function axisTicks(lo, hi) {
  const span = hi - lo, steps = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000];
  const step = steps.find(s => span / s <= 8) || 2000, ticks = [];
  for (let y = Math.ceil(lo / step) * step; y <= hi; y += step) ticks.push(y);
  return ticks;
}

function playTimelineAxis(track, cat, onlyUnknown, onBack) {
  stopTimer();
  const { events, note } = selectEvents(track, cat, 'axel', onlyUnknown, 1);
  const items = shuffle(events).slice(0, AXIS_ROUND);
  const ys = cat.events.map(e => e.y), lo0 = Math.min(...ys), hi0 = Math.max(...ys), pad = Math.max(5, Math.round((hi0 - lo0) * 0.06));
  const lo = lo0 - pad, hi = hi0 + pad, span = hi - lo;
  const pos = y => ((y - lo) / span) * 100;
  const title = `${cat.icon} ${cat.name}: Tidslinje med årtal`;
  const res = [];
  let i = 0;
  app.innerHTML = `<button class="back">← Tillbaka</button><h2>${title}${note} <small class="lvl" id="axsc"></small></h2>
    <p class="small">Klicka (eller tryck) på tidslinjen där du tror att händelsen hör hemma. Poängen beror på hur långt ifrån du hamnar – i förhållande till hela tidslinjen.</p>
    <div class="dots" id="dots"></div><div id="axstage"></div>`;
  app.querySelector('.back').onclick = onBack;
  const stage = app.querySelector('#axstage');
  const dots = () => app.querySelector('#dots').innerHTML = items.map((_, k) => `<span class="fdot ${k < res.length ? res[k].lv.c : k === i ? 'cur' : ''}"></span>`).join('');
  const pts = () => res.reduce((s, r) => s + r.lv.p, 0);
  const axisHtml = () => `<div class="axis" id="axis" role="img" aria-label="Tidslinje">
    <div class="axisline"></div>${axisTicks(lo, hi).map(t => `<span class="axtick" style="left:${pos(t)}%"><i></i><b>${esc(fmtYear(t))}</b></span>`).join('')}
    <div class="axmarks" id="axmarks"></div></div>`;
  function show() {
    dots();
    const ev = items[i];
    stage.innerHTML = `<div class="geo-ask"><strong>${esc(ev.e)}</strong></div>${axisHtml()}<div id="axfeed"></div>`;
    const axis = stage.querySelector('#axis');
    axis.onclick = e => {
      if (res.length > i) return;   // redan besvarad
      const r = axis.getBoundingClientRect(), g = Math.round(lo + ((e.clientX - r.left) / r.width) * span);
      const frac = Math.abs(g - ev.y) / span, lv = AXIS_LV.find(l => frac <= l.max), d = Math.abs(g - ev.y);
      res.push({ ev, g, d, lv });
      const m = stage.querySelector('#axmarks');
      m.innerHTML = `<span class="axguess" style="left:${pos(Math.min(hi, Math.max(lo, g)))}%" title="Din gissning">▼</span><span class="axright ${lv.c}" style="left:${pos(ev.y)}%" title="Rätt år">●</span>`;
      app.querySelector('#axsc').textContent = `${pts()} p`;
      stage.querySelector('#axfeed').innerHTML = `<div class="rnote ${lv.c}"><strong>${lv.t} +${lv.p} p</strong> – rätt år: <strong>${esc(fmtYear(ev.y))}</strong>, du valde ca ${esc(fmtYear(g))} (${d} år ${g < ev.y ? 'för tidigt' : g > ev.y ? 'för sent' : ''}).
        ${infoBtn(ev.e, evInfoHtml(ev))}<br><button class="btn" id="axnext">${i + 1 < items.length ? 'Nästa →' : 'Se resultatet →'}</button></div>`;
      if (typeof juice === 'function') juice(lv.p >= 7, stage.querySelector('.geo-ask'), 0);
      const nb = stage.querySelector('#axnext'); nb.focus();
      nb.onclick = () => { i++; i < items.length ? show() : finish(); };
    };
  }
  function finish() {
    dots();
    const total = pts(), max = 10 * items.length, share = total / max, grade = share >= 0.8 ? 'ap0' : share >= 0.6 ? 'ap1' : share >= 0.4 ? 'ap2' : share >= 0.2 ? 'ap3' : 'ap4';
    // Mitt i prick (inom 2 % av tidslinjen) räknas som att du kan händelsen
    const hits = res.filter(r => r.lv.p === 10);
    Store.updateWords(evPair(track, 'axel'), res.map(r => ({ key: evKey(cat, r.ev), ok: r.lv.p === 10 })));
    Store.addAttempt({ quiz: `${track.id}/${cat.id}/axel`, title, at: new Date().toISOString(), score: total, total: max, secs: 0,
      missed: res.filter(r => r.lv.p < 10).map(r => ({ q: r.ev.e, a: fmtYear(r.ev.y) })) });
    stage.innerHTML = `<div class="result ${grade}"><strong>${total} av ${max} poäng</strong> · ${hits.length} mitt i prick</div>
      <ul class="aplist">${res.map(r => `<li><span class="apdot ${r.lv.c}"></span> ${esc(r.ev.e)} – ${esc(fmtYear(r.ev.y))} <span class="small">(du: ca ${esc(fmtYear(r.g))})</span></li>`).join('')}</ul>
      <p><button class="btn" id="axagain">Spela igen</button></p>`;
    stage.querySelector('#axagain').onclick = () => playTimelineAxis(track, cat, onlyUnknown, onBack);
  }
  show();
}
