// 🎯 Årtal ungefär – ett mildare läge för alla händelsespår (Historia, Kultur på tidslinjen …).
// Skriv ett årtal per händelse: poäng och färg efter hur nära du är (exakt 10 + 2 i bonus, nära 7, ganska nära 4, i rätt trakt 1).
// Slutresultat: total poäng, genomsnittligt avstånd och en färg. Bara EXAKTA svar räknas som "kan" (sparas som fritext);
// ungefärliga svar sänker inte heller det man redan kan. Laddas efter history-pile.js.
const APPROX_ROUND = 10;
(() => {   // lägg läget direkt efter "Årtal från högen"
  if (typeof EV_MODES !== 'object') return;
  const all = Object.entries(EV_MODES); Object.keys(EV_MODES).forEach(k => delete EV_MODES[k]);
  all.forEach(([k, v]) => { EV_MODES[k] = v; if (k === 'hog') EV_MODES.ungefar = '🎯 Årtal ungefär'; });
  if (!EV_MODES.ungefar) EV_MODES.ungefar = '🎯 Årtal ungefär';
})();
// Toleransen växer ju längre tillbaka i tiden: [nära, ganska nära, rätt trakt] i år
const approxTol = y => { const b = y < 0 ? 50 : y < 1000 ? 25 : y < 1500 ? 15 : y < 1800 ? 8 : 4; return [b, 2 * b, 5 * b]; };
const APPROX_LV = [
  { p: 12, c: 'ap0', t: '⭐ 🎯 Exakt! (+2 bonus)' }, { p: 7, c: 'ap1', t: '🟢 Nära' }, { p: 4, c: 'ap2', t: '🟡 Ganska nära' }, { p: 1, c: 'ap3', t: '🟠 Rätt trakt' }, { p: 0, c: 'ap4', t: '🔴 Långt bort' },
];
function approxLevel(guess, y) {
  const d = Math.abs(guess - y), [a, b, c] = approxTol(y);
  return APPROX_LV[d === 0 ? 0 : d <= a ? 1 : d <= b ? 2 : d <= c ? 3 : 4];
}

function playYearsApprox(track, cat, onlyUnknown, onBack) {
  stopTimer();
  const { events, note } = selectEvents(track, cat, 'fritext', onlyUnknown, 1);
  const items = shuffle(events).slice(0, APPROX_ROUND);
  const title = `${cat.icon} ${cat.name}: Årtal ungefär`;
  const res = [];
  let i = 0;
  app.innerHTML = `<button class="back">← Tillbaka</button><h2>${title}${note} <small class="lvl" id="apsc"></small></h2>
    <p class="small">Gissa årtalet – du får poäng efter hur nära du är. Toleransen är större för gamla händelser.
    Bara <strong>exakt rätt</strong> räknas som att du kan händelsen. Före Kristus: skriv <em>-753</em> eller <em>753 f.Kr.</em></p>
    <div class="dots" id="dots"></div><div id="apstage"></div>`;
  app.querySelector('.back').onclick = onBack;
  const stage = app.querySelector('#apstage');
  const dots = () => app.querySelector('#dots').innerHTML = items.map((_, k) => `<span class="fdot ${k < res.length ? res[k].lv.c : k === i ? 'cur' : ''}"></span>`).join('');
  const pts = () => res.reduce((s, r) => s + r.lv.p, 0);
  function show() {
    dots();
    const ev = items[i];
    stage.innerHTML = `<div class="geo-ask"><strong>${esc(ev.e)}</strong></div>
      <p><input id="apin" placeholder="år" autocomplete="off" inputmode="numeric" style="width:9em"> <button class="btn" id="apok">Svara</button></p><div id="apfeed"></div>`;
    const inp = stage.querySelector('#apin'); inp.focus();
    const go = () => {
      const g = parseYear(inp.value);
      if (g == null || isNaN(g)) { inp.classList.add('wrong'); setTimeout(() => inp.classList.remove('wrong'), 400); return; }
      const lv = approxLevel(g, ev.y), d = Math.abs(g - ev.y);
      res.push({ ev, g, d, lv });
      inp.disabled = true;
      app.querySelector('#apsc').textContent = `${pts()} p`;
      stage.querySelector('#apfeed').innerHTML = `<div class="rnote ${lv.c}"><strong>${lv.t} +${lv.p} p</strong> – rätt år: <strong>${fmtYear(ev.y)}</strong>${d ? `, du sa ${fmtYear(g)} (${d} år ${g < ev.y ? 'för tidigt' : 'för sent'})` : ''}
        ${infoBtn(ev.e, evInfoHtml(ev))}<br><button class="btn" id="apnext">${i + 1 < items.length ? 'Nästa →' : 'Se resultatet →'}</button></div>`;
      if (typeof juice === 'function') juice(lv.p >= 7, stage.querySelector('.geo-ask'), 0);
      const nb = stage.querySelector('#apnext'); nb.focus();
      nb.onclick = () => { i++; i < items.length ? show() : finish(); };
    };
    stage.querySelector('#apok').onclick = go;
    inp.onkeydown = e => { if (e.key === 'Enter') go(); };
  }
  function finish() {
    dots();
    const total = pts(), max = 12 * items.length, avg = Math.round(res.reduce((s, r) => s + r.d, 0) / res.length), exact = res.filter(r => r.d === 0);
    const share = Math.min(1, total / (10 * items.length)), grade = share >= 0.8 ? 'ap0' : share >= 0.6 ? 'ap1' : share >= 0.4 ? 'ap2' : share >= 0.2 ? 'ap3' : 'ap4';
    // Bara exakta svar sparas (som rätt) – ungefärliga påverkar inte det du redan kan
    if (exact.length) Store.updateWords(evPair(track, 'fritext'), exact.map(r => ({ key: evKey(cat, r.ev), ok: true })));
    Store.addAttempt({ quiz: `${track.id}/${cat.id}/ungefar`, title, at: new Date().toISOString(), score: total, total: max, secs: 0,
      missed: res.filter(r => r.d).map(r => ({ q: r.ev.e, a: fmtYear(r.ev.y) })) });
    stage.innerHTML = `<div class="result ${grade}"><strong>${total} av ${max} poäng</strong> · i snitt ${avg} år fel · ${exact.length ? '⭐'.repeat(Math.min(exact.length, 10)) + ' ' : ''}${exact.length} exakt rätt
      ${exact.length ? `<br>📚 De exakta räknas nu som att du kan dem.` : ''}</div>
      <ul class="aplist">${res.map(r => `<li><span class="apdot ${r.lv.c}"></span> ${esc(r.ev.e)} – ${fmtYear(r.ev.y)} ${r.d ? `<span class="small">(du: ${fmtYear(r.g)}, ${r.d} år)</span>` : '⭐🎯'}</li>`).join('')}</ul>
      <p><button class="btn" id="apagain">Spela igen</button></p>`;
    stage.querySelector('#apagain').onclick = () => playYearsApprox(track, cat, onlyUnknown, onBack);
  }
  show();
}
