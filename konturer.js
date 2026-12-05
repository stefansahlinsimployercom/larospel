// 🗺️ Konturer – prototyp (type 'contour'): känn igen landet på formen. Fyra svarsalternativ.
// Kartdata: Natural Earth (public domain) via world-atlas på jsDelivr – samma källa som kartspelet.
// Använder Store, KNOWN_AT, esc, card, shuffle, stopTimer, juice.
const CONTOUR_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json';
const CONTOUR_ROUND = 8;
let contourTopo = null;
function contourData() { return contourTopo ||= fetch(CONTOUR_URL).then(r => r.json()); }

// Ett lands form som SVG-path: avkoda TopoJSON, laga datumgränsen, släng småöar, projicera med cos(lat).
function contourShape(topo, name) {
  const g = topo.objects.countries.geometries.find(x => x.properties.name === name);
  if (!g) return null;
  const { scale, translate } = topo.transform;
  const arc = i => { let x = 0, y = 0; const pts = topo.arcs[i < 0 ? ~i : i].map(([dx, dy]) => { x += dx; y += dy; return [x * scale[0] + translate[0], y * scale[1] + translate[1]]; }); return i < 0 ? pts.reverse() : pts; };
  let polys = (g.type === 'Polygon' ? [g.arcs] : g.arcs).map(p => p.map(r => r.flatMap((i, k) => k ? arc(i).slice(1) : arc(i))));
  const all = polys.flat(2);
  if (all.some(p => p[0] > 150) && all.some(p => p[0] < -150)) polys.forEach(p => p.forEach(r => r.forEach(pt => { if (pt[0] < 0) pt[0] += 360; })));
  const area = r => Math.abs(r.reduce((s, [x, y], k) => { const [x2, y2] = r[(k + 1) % r.length]; return s + x * y2 - x2 * y; }, 0) / 2);
  const big = Math.max(...polys.map(p => area(p[0])));
  polys = polys.filter(p => area(p[0]) >= big * 0.015);
  const pts = polys.flat(2), lat0 = (Math.min(...pts.map(p => p[1])) + Math.max(...pts.map(p => p[1]))) / 2, kx = Math.cos(lat0 * Math.PI / 180);
  const P = ([x, y]) => [x * kx, -y];
  const xy = pts.map(P), x0 = Math.min(...xy.map(p => p[0])), x1 = Math.max(...xy.map(p => p[0])), y0 = Math.min(...xy.map(p => p[1])), y1 = Math.max(...xy.map(p => p[1]));
  const pad = Math.max(x1 - x0, y1 - y0) * 0.05;
  const d = polys.map(p => p.map(r => 'M' + r.map(pt => P(pt).map(v => v.toFixed(3)).join(',')).join('L') + 'Z').join('')).join('');
  return { d, vb: `${(x0 - pad).toFixed(2)} ${(y0 - pad).toFixed(2)} ${(x1 - x0 + 2 * pad).toFixed(2)} ${(y1 - y0 + 2 * pad).toFixed(2)}` };
}

function showContourTrack(track) {
  stopTimer();
  const m = Store.known('konturer/varlden'), kn = track.countries.filter(([, sv]) => (m[sv] || 0) >= KNOWN_AT).length;
  app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2>
    <p class="legend">Bara formen – inga grannländer, inget hav, ingen skala. Känner du igen landet? Kartdata: Natural Earth (fri att använda).</p><div class="quizzes"></div>`;
  app.querySelector('.back').onclick = showHome;
  app.querySelector('.quizzes').appendChild(card(`<strong>🌍 Världens länder</strong><small>${track.countries.length} länder · ${kn} kan du</small>
    <div class="progress"><div style="width:${Math.round(100 * kn / track.countries.length)}%"></div></div>`, () => playContour(track)));
  // En per världsdel (quizzes/konturer-alla.js)
  Object.entries(track.continents || {}).forEach(([c, [name, icon]]) => {
    const list = track.countries.filter(([en]) => track.contOf[en] === c), k = list.filter(([, sv]) => (m[sv] || 0) >= KNOWN_AT).length;
    app.querySelector('.quizzes').appendChild(card(`<strong>${icon} ${esc(name)}</strong><small>${list.length} länder · ${k} kan du</small>
      <div class="progress"><div style="width:${Math.round(100 * k / list.length)}%"></div></div>`, () => playContour(track, c)));
  });
}

async function playContour(track, cont) {
  stopTimer();
  app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>${cont && track.continents ? track.continents[cont][1] + ' ' + esc(track.continents[cont][0]) + ': vilket' : '🌍 Vilket'} land? <small class="lvl" id="ctsc"></small></h2><div class="dots" id="dots"></div><div id="ctst"><p>Hämtar kartan …</p></div>`;
  app.querySelector('.back').onclick = () => showContourTrack(track);
  const st = app.querySelector('#ctst');
  let topo;
  try { topo = await contourData(); } catch { st.innerHTML = '<p>Kunde inte hämta kartan – kontrollera nätet och försök igen.</p>'; contourTopo = null; return; }
  const m = Store.known('konturer/varlden');
  const scope = cont ? track.countries.filter(([en]) => track.contOf[en] === cont) : track.countries;
  const pool = shuffle(scope.filter(([en]) => contourShape(topo, en)));
  const qs = [...pool.filter(([, sv]) => (m[sv] || 0) < KNOWN_AT), ...pool.filter(([, sv]) => (m[sv] || 0) >= KNOWN_AT)].slice(0, CONTOUR_ROUND);
  const results = [];
  let i = 0;
  const dots = () => app.querySelector('#dots').innerHTML = qs.map((_, k) => `<span class="fdot ${k < results.length ? (results[k] ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('');
  function show() {
    dots();
    const [en, sv] = qs[i], sh = contourShape(topo, en);
    const near = track.contOf ? track.countries.filter(([e]) => track.contOf[e] === track.contOf[en]) : track.countries;
    const opts = shuffle([sv, ...shuffle((near.length > 4 ? near : track.countries).map(c => c[1]).filter(x => x !== sv)).slice(0, 3)]);
    st.innerHTML = `<svg class="ctshape" viewBox="${sh.vb}" role="img" aria-label="Landets kontur"><path d="${sh.d}"/></svg>
      <div class="vopts">${opts.map(o => `<button class="vopt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div><div id="ctmsg"></div>`;
    st.querySelectorAll('.vopt').forEach(b => b.onclick = () => {
      const ok = b.dataset.o === sv;
      results.push(ok);
      st.querySelectorAll('.vopt').forEach(x => { x.disabled = true; x.classList.add(x.dataset.o === sv ? 'ok' : x === b ? 'bad' : 'off'); });
      app.querySelector('#ctsc').textContent = `${results.filter(Boolean).length}/${qs.length}`;
      st.querySelector('#ctmsg').innerHTML = `<div class="rnote ${ok ? 'ok' : 'bad'}"><strong>${ok ? '✅ Rätt!' : `❌ Det är ${esc(sv)}.`}</strong><br><button class="btn" id="ctn">${i + 1 < qs.length ? 'Nästa →' : 'Se resultatet →'}</button></div>`;
      if (typeof juice === 'function') juice(ok, st.querySelector('.ctshape'), 0);
      const nb = st.querySelector('#ctn'); nb.focus();
      nb.onclick = () => { i++; i < qs.length ? show() : finish(); };
    });
  }
  function finish() {
    dots();
    const score = results.filter(Boolean).length;
    Store.updateWords('konturer/varlden', qs.map((q, k) => ({ key: q[1], ok: results[k] })));
    Store.addAttempt({ quiz: 'konturer/varlden', title: '🌍 Konturer', at: new Date().toISOString(), score, total: qs.length, secs: 0, missed: qs.filter((_, k) => !results[k]).map(q => q[1]) });
    st.innerHTML = `<div class="result"><strong>${score === qs.length ? '🎉 Alla rätt!' : 'Klart!'}</strong> ${score} av ${qs.length} rätt<br><button class="btn" id="again">Kör igen</button></div>`;
    st.querySelector('#again').onclick = () => playContour(track, cont);
  }
  show();
}
