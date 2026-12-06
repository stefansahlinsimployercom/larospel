// 📍 Var och när? (type 'story') – en berättelse ur en bok eller film: klicka var den utspelar sig på världskartan
// och dra reglaget till när. Rätt = högst 700 km fel och nära i tid (10 år efter 1500, 30 år 0–1500, 100 år före vår tideräkning).
// Laddas efter geo.js (loadLand, gx, gy, haversine, kmStr) och game.js. Wrappar showTrackPage för typen 'story'.
const TALE_ROUND = 8, TALE_KM = 700;
const taleTol = y => (y < 0 ? 100 : y < 1500 ? 30 : 10);
const taleKey = t => t.key || 'berattelser/varnar';
const taleYear = y => (y < 0 ? `${-y} f.Kr.` : String(y));

function showTaleTrack(track) {
  stopTimer();
  const m = Store.known(taleKey(track)), kn = track.stories.filter(s => (m[s.t] || 0) >= KNOWN_AT).length;
  app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2>
    <p class="legend">${track.legend || `Böcker och filmer utspelar sig någonstans och någon gång. Placera berättelsen på kartan och i tiden – det är ett bra sätt att knyta ihop historia, geografi och kultur.
    Tiden gäller när handlingen utspelar sig, inte när boken skrevs eller filmen spelades in.`}</p><div class="quizzes"></div>`;
  app.querySelector('.back').onclick = showHome;
  app.querySelector('.quizzes').appendChild(card(`<strong>${track.title || '📍 Var och när?'}</strong><small>${track.stories.length} berättelser · ${kn} kan du</small>
    <div class="progress"><div style="width:${Math.round(100 * kn / track.stories.length)}%"></div></div>`, () => playTale(track)));
}

function playTale(track) {
  stopTimer();
  const m = Store.known(taleKey(track)), pool = shuffle(track.stories);
  const qs = [...pool.filter(s => (m[s.t] || 0) < KNOWN_AT), ...pool.filter(s => (m[s.t] || 0) >= KNOWN_AT)].slice(0, TALE_ROUND);
  const res = []; let i = 0, guess = null, done = false;
  const VB0 = { x: 0, y: 5, w: 360, h: 150 }; let vb = { ...VB0 };
  app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>${track.title || '📍 Var och när?'} <small class="lvl" id="tsc"></small></h2><div class="dots" id="dots"></div>
    <div class="geo-ask" id="ask"></div>
    <div class="mapwrap"><svg id="map" viewBox="${VB0.x} ${VB0.y} ${VB0.w} ${VB0.h}"><rect x="-360" y="-180" width="1080" height="540" class="ocean"/><path id="land" class="land" d=""/><g id="marks"></g></svg>
      <div class="zoomctl"><button data-z="in" title="Zooma in">＋</button><button data-z="out" title="Zooma ut">－</button><button data-z="reset" title="Hela världen">⟲</button></div>
      <div class="maphint">1. Klicka var berättelsen utspelar sig</div></div>
    <div class="taleyear"><label>2. När? <input type="number" id="tyn" step="1"> <span class="small">(minus = före vår tideräkning)</span></label>
      <input type="range" id="tyr" min="-1500" max="2025" step="1"></div>
    <p><button class="btn" id="tok">Svara</button></p><div id="tres"></div>`;
  app.querySelector('.back').onclick = () => showTaleTrack(track);
  const svg = app.querySelector('#map'), marks = app.querySelector('#marks'), tyn = app.querySelector('#tyn'), tyr = app.querySelector('#tyr');
  loadLand().then(d => { const el = app.querySelector('#land'); if (el) el.setAttribute('d', d); });
  const setVB = () => { vb.w = Math.min(360, Math.max(12, vb.w)); vb.h = vb.w * VB0.h / VB0.w; vb.x = Math.min(360 - vb.w, Math.max(0, vb.x)); vb.y = Math.min(180 - vb.h, Math.max(0, vb.y)); svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`); draw(); };
  const toMap = (cx, cy) => { const p = svg.createSVGPoint(); p.x = cx; p.y = cy; return p.matrixTransform(svg.getScreenCTM().inverse()); };
  const zoomAt = (f, cx, cy) => { const p = cx != null ? toMap(cx, cy) : { x: vb.x + vb.w / 2, y: vb.y + vb.h / 2 }; const nw = Math.min(360, Math.max(12, vb.w * f)); vb.x = p.x - (p.x - vb.x) * nw / vb.w; vb.y = p.y - (p.y - vb.y) * nw / vb.w; vb.w = nw; setVB(); };
  svg.addEventListener('wheel', e => { e.preventDefault(); zoomAt(e.deltaY < 0 ? 0.8 : 1.25, e.clientX, e.clientY); }, { passive: false });
  app.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { if (b.dataset.z === 'reset') { vb = { ...VB0 }; setVB(); } else zoomAt(b.dataset.z === 'in' ? 0.6 : 1.6); });
  let drag = null;
  svg.addEventListener('mousedown', e => { drag = { x: e.clientX, y: e.clientY, vx: vb.x, vy: vb.y, moved: false }; });
  svg.addEventListener('mousemove', e => { if (!drag) return; const k = vb.w / svg.clientWidth, dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true; if (drag.moved) { vb.x = drag.vx - dx * k; vb.y = drag.vy - dy * k; setVB(); } });
  svg.addEventListener('mouseup', e => { const moved = drag && drag.moved; drag = null; if (moved || done) return; const p = toMap(e.clientX, e.clientY); guess = { lon: p.x - 180, lat: 90 - p.y }; draw(); });
  svg.addEventListener('mouseleave', () => { drag = null; });
  tyr.oninput = () => { tyn.value = tyr.value; };
  tyn.oninput = () => { tyr.value = tyn.value; };

  function draw() {
    const s = vb.w / 360, q = qs[i];
    let h = '';
    if (done) {
      const ry = TALE_KM / 111, rx = TALE_KM / (111 * Math.max(0.2, Math.cos(q.lat * Math.PI / 180)));
      h += `<ellipse cx="${gx(q.lon)}" cy="${gy(q.lat)}" rx="${rx}" ry="${ry}" class="zone ${res[i] ? 'ok' : 'bad'}"/>`;
      if (guess) h += `<line x1="${gx(guess.lon)}" y1="${gy(guess.lat)}" x2="${gx(q.lon)}" y2="${gy(q.lat)}" class="gline ${res[i] ? 'ok' : 'bad'}" stroke-width="${1.2 * s}"/>`;
      h += `<circle cx="${gx(q.lon)}" cy="${gy(q.lat)}" r="${3 * s}" class="truth"/>`;
    }
    if (guess) h += `<circle cx="${gx(guess.lon)}" cy="${gy(guess.lat)}" r="${3 * s}" class="guess ${done && !res[i] ? 'bad' : 'ok'}"/>`;
    marks.innerHTML = h;
  }
  const dots = () => app.querySelector('#dots').innerHTML = qs.map((_, k) => `<span class="fdot ${k < res.length ? (res[k] ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('');
  function show() {
    done = false; guess = null; dots();
    const q = qs[i];
    app.querySelector('#ask').className = 'geo-ask';
    app.querySelector('#ask').innerHTML = q.txt ? `${q.k} <span class="small">${esc(q.by)}</span><p class="taletxt">${esc(q.txt)}</p>Var och när är du?` : `${q.k} <strong>${esc(q.t)}</strong> <span class="small">(${esc(q.by)})</span><br>Var och när utspelar sig berättelsen?`;
    tyn.value = tyr.value = 1500; tyn.disabled = tyr.disabled = false;
    app.querySelector('#tres').innerHTML = '';
    const b = app.querySelector('#tok'); b.textContent = 'Svara'; b.onclick = answer;
    draw();
  }
  function answer() {
    const q = qs[i], y = parseInt(tyn.value, 10);
    if (!guess) { app.querySelector('#tres').innerHTML = '<p class="rnote bad">Klicka först på kartan var berättelsen utspelar sig.</p>'; return; }
    if (isNaN(y)) return;
    const km = haversine(guess.lat, guess.lon, q.lat, q.lon), dy = Math.abs(y - q.y);
    const okP = km <= TALE_KM, okT = dy <= taleTol(q.y), ok = okP && okT;
    res.push(ok); done = true; tyn.disabled = tyr.disabled = true;
    app.querySelector('#tsc').textContent = `${res.filter(Boolean).length}/${qs.length}`;
    app.querySelector('#ask').className = 'geo-ask ' + (ok ? 'ok' : 'bad');
    app.querySelector('#tres').innerHTML = `<div class="rnote ${ok ? 'ok' : 'bad'}"><strong>${ok ? '✅ Rätt plats och tid!' : okP ? '📍 Rätt plats – men fel tid' : okT ? '🕰️ Rätt tid – men fel plats' : '❌ Inte riktigt'}</strong>
      ${q.txt ? `<br>${q.k} <strong>${esc(q.t)}</strong>` : ''}<br>📍 ${esc(q.place)} – du var ${kmStr(km)} bort ${okP ? '✅' : '❌'} · 🕰️ ${taleYear(q.y)} – du sa ${taleYear(y)} (${dy} år fel) ${okT ? '✅' : '❌'}
      <br><span class="small">${esc(q.note)}</span></div>`;
    if (typeof juice === 'function') juice(ok, app.querySelector('#ask'), 0);
    const b = app.querySelector('#tok'); b.textContent = i + 1 < qs.length ? 'Nästa →' : 'Se resultatet →'; b.onclick = () => { i++; i < qs.length ? show() : finish(); };
    draw();
  }
  function finish() {
    dots();
    const score = res.filter(Boolean).length;
    Store.updateWords(taleKey(track), qs.map((q, k) => ({ key: q.t, ok: res[k] })));
    Store.addAttempt({ quiz: taleKey(track), title: track.title || '📍 Var och när?', at: new Date().toISOString(), score, total: qs.length, secs: 0, missed: qs.filter((_, k) => !res[k]).map(q => ({ q: q.t, a: `${q.place}, ${taleYear(q.y)}` })) });
    app.querySelector('#ask').className = 'geo-ask';
    app.querySelector('#ask').innerHTML = `<strong>${score === qs.length ? '🎉 Alla rätt!' : 'Klart!'}</strong> ${score} av ${qs.length} rätt`;
    app.querySelector('#tres').innerHTML = `<ul>${qs.map((q, k) => `<li>${res[k] ? '✅' : '❌'} ${esc(q.t)} – ${esc(q.place)}, ${taleYear(q.y)}</li>`).join('')}</ul>`;
    const b = app.querySelector('#tok'); b.textContent = 'Kör igen'; b.onclick = () => playTale(track);
  }
  show();
}

(() => {
  const orig = window.showTrackPage; if (typeof orig !== 'function') return;
  window.showTrackPage = function (track) { if (track && track.type === 'story') { stopTimer(); return showTaleTrack(track); } return orig.apply(this, arguments); };
})();
