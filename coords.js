// Två små spelmotorer:
//  📍 Gissa koordinaterna (track.type 'latlon'): en stad visas – gissa latitud och longitud. Poäng efter avstånd i km.
//  🔘 Namnquiz (track.type 'namnquiz'): samma quiz som Sporcle-läget, men med fyra alternativ att klicka på.
// Använder Store, KNOWN_AT, esc, card, shuffle, stopTimer, juice, playQuiz.

// ---------- 📍 Gissa koordinaterna ----------
const LL_ROUND = 8;
const llRad = d => d * Math.PI / 180;
function llDist(a, b) {   // storcirkelavstånd i km (haversine)
  const dLat = llRad(b[0] - a[0]), dLon = llRad(b[1] - a[1]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(llRad(a[0])) * Math.cos(llRad(b[0])) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}
// "59,3", "59.3 N", "33.9 S", "-70", "18 Ö", "70 V" → tal (S och V blir negativa)
function llParse(s, lat) {
  const m = String(s).trim().replace(',', '.').match(/^(-?\d+(?:\.\d+)?)\s*°?\s*([NSEWÖVnsewöv])?$/);
  if (!m) return null;
  let v = parseFloat(m[1]); const L = (m[2] || '').toUpperCase();
  if (L === 'S' || L === 'W' || L === 'V') v = -Math.abs(v);
  if (lat && (L === 'E' || L === 'Ö')) return null;
  if (!lat && (L === 'N')) return null;
  return Math.abs(v) <= (lat ? 90 : 180) ? v : null;
}
const llFmt = (la, lo) => `${Math.abs(la).toFixed(1)}° ${la >= 0 ? 'N' : 'S'}, ${Math.abs(lo).toFixed(1)}° ${lo >= 0 ? 'Ö' : 'V'}`;
const LL_LV = [
  { max: 150, p: 10, c: 'ap0', t: '🎯 Mitt i prick!' }, { max: 400, p: 7, c: 'ap1', t: '🟢 Nära' }, { max: 1000, p: 4, c: 'ap2', t: '🟡 Ganska nära' },
  { max: 2500, p: 1, c: 'ap3', t: '🟠 Rätt del av världen' }, { max: Infinity, p: 0, c: 'ap4', t: '🔴 Långt bort' },
];

function showLatLon(track) {
  stopTimer();
  app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2>
    <p class="legend">${track.intro || 'En stad visas'} – gissa var den ligger som <strong>latitud</strong> (hur långt norr eller söder om ekvatorn) och <strong>longitud</strong> (hur långt öster eller väster om Greenwich).
      Du får poäng efter hur många kilometer fel du hamnar.</p>
    <div class="rnote"><strong>📏 Tumregler</strong><br>Latitud: 0° = ekvatorn, 90° N = nordpolen, 90° S = sydpolen. Stockholm ligger på ca 59° N, Kairo på 30° N, Sydney på 34° S.
      <br>Longitud: 0° = Greenwich (London), plus österut och minus västerut. Stockholm ca 18° Ö, New York ca 74° V.
      <br>Skriv till exempel <em>59,3</em> och <em>18,1</em> – eller <em>34 S</em> och <em>151 Ö</em>. Ett grad latitud är ca 111 km.</div>
    <p><button class="btn" id="llgo">▶ Starta (${LL_ROUND} ${track.units || 'städer'})</button> <span class="small">slumpas ur ${track.cities.length} ${track.units || 'städer'}</span></p>`;
  app.querySelector('.back').onclick = showHome;
  app.querySelector('#llgo').onclick = () => playLatLon(track);
}

function playLatLon(track) {
  stopTimer();
  const round = shuffle([...track.cities]).slice(0, LL_ROUND), res = [];
  let i = 0;
  app.innerHTML = `<button class="back">← ${track.name}</button><h2>${track.icon} ${track.ask || 'Var ligger staden?'} <small class="lvl" id="llsc">0 p</small></h2>
    <div class="dots" id="dots"></div><div id="llstage"></div>`;
  app.querySelector('.back').onclick = () => showLatLon(track);
  const stage = app.querySelector('#llstage');
  const pts = () => res.reduce((s, r) => s + r.lv.p, 0);
  const dots = () => app.querySelector('#dots').innerHTML = round.map((_, k) => `<span class="fdot ${k < res.length ? res[k].lv.c : k === i ? 'cur' : ''}"></span>`).join('');
  function show() {
    dots();
    const [name, country, lat, lon] = round[i];
    stage.innerHTML = `<div class="geo-ask"><strong>${esc(name)}</strong> <span class="small">(${esc(country)})</span></div>
      <form class="estform" id="llf"><input id="llat" inputmode="decimal" autocomplete="off" placeholder="Latitud, t.ex. 59,3 eller 34 S" size="22">
        <input id="llon" inputmode="decimal" autocomplete="off" placeholder="Longitud, t.ex. 18,1 eller 74 V" size="22"> <button class="btn" type="submit">Gissa</button></form><div id="llfeed"></div>`;
    const a = stage.querySelector('#llat'), b = stage.querySelector('#llon'); a.focus();
    stage.querySelector('#llf').onsubmit = e => {
      e.preventDefault();
      if (res.length > i) return;
      const gl = llParse(a.value, true), go = llParse(b.value, false);
      if (gl === null || go === null) { (gl === null ? a : b).classList.add('wrong'); setTimeout(() => { a.classList.remove('wrong'); b.classList.remove('wrong'); }, 400); return; }
      const d = Math.round(llDist([gl, go], [lat, lon])), lv = LL_LV.find(l => d <= l.max);
      res.push({ name, lat, lon, gl, go, d, lv });
      a.disabled = b.disabled = true;
      app.querySelector('#llsc').textContent = `${pts()} p`;
      stage.querySelector('#llfeed').innerHTML = `<div class="rnote ${lv.c}"><strong>${lv.t} +${lv.p} p</strong> – du hamnade ca <strong>${d.toLocaleString('sv-SE')} km</strong> ifrån.<br>
        Rätt: <strong>${esc(llFmt(lat, lon))}</strong> · du gissade ${esc(llFmt(gl, go))}.<br>
        <span class="small">Skillnad: ${Math.abs(gl - lat).toFixed(1)}° latitud (ca ${Math.round(Math.abs(gl - lat) * 111)} km) och ${Math.abs(go - lon).toFixed(1)}° longitud.</span><br>
        <button class="btn" id="llnext">${i + 1 < round.length ? 'Nästa →' : 'Se resultatet →'}</button></div>`;
      if (typeof juice === 'function') juice(lv.p >= 7, stage.querySelector('.geo-ask'), 0);
      const nb = stage.querySelector('#llnext'); nb.focus();
      nb.onclick = () => { i++; i < round.length ? show() : finish(); };
    };
  }
  function finish() {
    dots();
    const total = pts(), max = 10 * round.length, avg = Math.round(res.reduce((s, r) => s + r.d, 0) / res.length);
    Store.updateWords(`${track.id}/stader`, res.map(r => ({ key: r.name, ok: r.lv.p >= 7 })));
    Store.addAttempt({ quiz: `${track.id}/stader`, title: `${track.icon} ${track.name}`, at: new Date().toISOString(), score: total, total: max, secs: 0,
      missed: res.filter(r => r.lv.p < 7).map(r => ({ q: r.name, a: llFmt(r.lat, r.lon) })) });
    stage.innerHTML = `<div class="result"><strong>${total} av ${max} poäng</strong> · i snitt ${avg.toLocaleString('sv-SE')} km fel</div>
      <ul class="aplist">${res.map(r => `<li><span class="apdot ${r.lv.c}"></span> ${esc(r.name)} – ${esc(llFmt(r.lat, r.lon))} <span class="small">(${r.d.toLocaleString('sv-SE')} km fel)</span></li>`).join('')}</ul>
      <p><button class="btn" id="llagain">Spela igen</button></p>`;
    stage.querySelector('#llagain').onclick = () => playLatLon(track);
  }
  show();
}

// ---------- 🔘 Namnquiz: Sporcle eller fyra alternativ ----------
// Framsteg per fråga (nyckel = frågetexten) så att "Träna bara det jag inte kan" fungerar även här.
const nameKey = q => 'namn/' + q.id;
function nameTracked(q) {
  const nk = nameKey(q), m = Store.known(nk), items = q.items.map(it => ({ ...it, key: it.q }));
  let use = items, note = '';
  if (Store.getSetting('onlyUnknown') !== false) {
    const u = items.filter(it => (m[it.key] || 0) < KNOWN_AT);
    if (u.length && u.length < items.length) { use = u; note = `Bara de ${u.length} av ${items.length} du inte kan än. (Avmarkera "Träna bara det jag inte kan" för hela listan.)`; }
  }
  return { ...q, items: use, pairKey: nk, manualSave: true, prompt: note || q.prompt };
}
function showNameQuiz(track) {
  stopTimer();
  app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2><label class="check"><input type="checkbox" id="nqonly" ${Store.getSetting('onlyUnknown') !== false ? 'checked' : ''}> Träna bara det jag inte kan</label><div class="quizzes"></div>`;
  app.querySelector('.back').onclick = showHome;
  app.querySelector('#nqonly').onchange = e => Store.setSetting('onlyUnknown', e.target.checked);
  const box = app.querySelector('.quizzes'), back = () => showNameQuiz(track);
  track.quizzes.forEach(q => {
    box.appendChild(card(`<strong>✍️ ${esc(q.title)}</strong><small>Skriv svaren (Sporcle-läge) · ${q.items.length} svar</small>`, () => playQuiz(nameTracked(q), back)));
    box.appendChild(card(`<strong>🔘 ${esc(q.title)}</strong><small>Välj bland fyra alternativ</small>`, () => playNameChoice(track, q, back)));
  });
}

function playNameChoice(track, quiz, onBack) {
  stopTimer();
  const ROUND = Math.min(10, quiz.items.length), answerOf = it => [].concat(it.a)[0];
  const nm = Store.known(nameKey(quiz)), onlyU = Store.getSetting('onlyUnknown') !== false;
  const unkI = shuffle(quiz.items.filter(it => (nm[it.q] || 0) < KNOWN_AT)), knI = shuffle(quiz.items.filter(it => (nm[it.q] || 0) >= KNOWN_AT));
  const round = shuffle((onlyU ? unkI.concat(knI) : shuffle([...quiz.items])).slice(0, ROUND)), res = [];
  let i = 0;
  app.innerHTML = `<button class="back">← ${track.name}</button><h2>🔘 ${esc(quiz.title)} <small class="lvl" id="ncsc">0/${ROUND}</small></h2>
    <div class="dots" id="dots"></div><div id="ncstage"></div>`;
  app.querySelector('.back').onclick = onBack;
  const stage = app.querySelector('#ncstage');
  const dots = () => app.querySelector('#dots').innerHTML = round.map((_, k) => `<span class="fdot ${k < res.length ? (res[k] ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('');
  function show() {
    dots();
    const it = round[i], right = answerOf(it);
    const others = shuffle(quiz.items.filter(x => x !== it).map(answerOf).filter(a => a !== right)).slice(0, 3), opts = shuffle([right, ...others]);
    stage.innerHTML = `<div class="geo-ask"><strong>${esc(it.q)}</strong></div>
      <div class="vopts">${opts.map(o => `<button class="vopt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div><div id="ncmsg"></div>`;
    stage.querySelectorAll('.vopt').forEach(btn => btn.onclick = () => {
      const ok = btn.dataset.o === right; res.push(ok);
      stage.querySelectorAll('.vopt').forEach(x => { x.disabled = true; if (x.dataset.o === right) x.classList.add('ok'); else if (x === btn) x.classList.add('bad'); });
      app.querySelector('#ncsc').textContent = `${res.filter(Boolean).length}/${ROUND}`;
      if (typeof juice === 'function') juice(ok, stage.querySelector('.geo-ask'), 0);
      stage.querySelector('#ncmsg').innerHTML = `<div class="rnote ${ok ? 'ok' : 'bad'}"><strong>${ok ? '✅ Rätt!' : `❌ Det var ${esc(right)}`}</strong>${it.info ? `<br><span class="small">${esc(it.info)}</span>` : ''}
        <br><button class="btn" id="ncnext">${i + 1 < ROUND ? 'Nästa →' : 'Se resultatet →'}</button></div>`;
      const nb = stage.querySelector('#ncnext'); nb.focus();
      nb.onclick = () => { i++; i < ROUND ? show() : finish(); };
    });
  }
  function finish() {
    dots();
    const score = res.filter(Boolean).length;
    Store.updateWords(nameKey(quiz), round.map((it, k) => ({ key: it.q, ok: res[k] })));
    Store.addAttempt({ quiz: `${quiz.id}/val`, title: `🔘 ${quiz.title}`, at: new Date().toISOString(), score, total: ROUND, secs: 0, missed: [] });
    stage.innerHTML = `<div class="result"><strong>${score === ROUND ? '🎉 Alla rätt!' : 'Klart!'}</strong> ${score} av ${ROUND} rätt.<br><button class="btn" id="ncagain">Kör igen</button></div>`;
    stage.querySelector('#ncagain').onclick = () => playNameChoice(track, quiz, onBack);
  }
  show();
}
