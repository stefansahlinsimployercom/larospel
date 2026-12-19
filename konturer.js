// 🗺️ Konturer – prototyp (type 'contour'): känn igen landet på formen. Fyra svarsalternativ.
// Kartdata: Natural Earth (public domain) via world-atlas på jsDelivr – samma källa som kartspelet.
// Använder Store, KNOWN_AT, esc, card, shuffle, stopTimer, juice.
const CONTOUR_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json';
const CONTOUR_ROUND = 8;
// Hur många former per runda (inställning): 8, 20, 50 eller alla i vald världsdel/hela världen
const ctCount = () => { const n = localStorage.getItem('ct-n'); return n === 'alla' ? Infinity : Math.max(1, parseInt(n, 10) || CONTOUR_ROUND); };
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
  return { km: Math.max(x1 - x0, y1 - y0) * 111.195, d, vb: `${(x0 - pad).toFixed(2)} ${(y0 - pad).toFixed(2)} ${(x1 - x0 + 2 * pad).toFixed(2)} ${(y1 - y0 + 2 * pad).toFixed(2)}` };
}

// Lägen (sparas i webbläsaren): svar med fyra alternativ eller ✍️ skriv namnet (Sporcle-läge), och 🔄 roterade former.
const ctPref = (k, v) => { try { if (v === undefined) return localStorage.getItem('ct-' + k); localStorage.setItem('ct-' + k, v); } catch {} };
const landVariants = n => (window.landVariants ? window.landVariants(n) : []);
const ctKey = s => norm(String(s)).replace(/[^a-z0-9åäöæøü]/g, '');
function ctClose(a, b) {   // högst ett skrivfel (för namn på minst 6 bokstäver)
  if (a === b) return true; if (b.length < 6 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, e = 0;
  while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++e > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } }
  return e + (a.length - i) + (b.length - j) <= 1;
}
function ctRotated(sh, deg) {   // kvadratisk ruta runt mitten så att den roterade formen alltid får plats
  const [x, y, w, h] = sh.vb.split(' ').map(Number), cx = x + w / 2, cy = y + h / 2, r = Math.hypot(w, h) / 2;
  return { vb: `${(cx - r).toFixed(2)} ${(cy - r).toFixed(2)} ${(2 * r).toFixed(2)} ${(2 * r).toFixed(2)}`, g: `rotate(${deg} ${cx.toFixed(2)} ${cy.toFixed(2)})` };
}

function showContourTrack(track) {
  stopTimer();
  const m = Store.known('konturer/varlden'), kn = track.countries.filter(([, sv]) => (m[sv] || 0) >= KNOWN_AT).length;
  app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2>
    <p class="legend">Bara formen – inga grannländer, inget hav, ingen skala. Känner du igen landet? Kartdata: Natural Earth (fri att använda).</p>
    <div class="ctmodes"><span>Svara:</span>
      <label><input type="radio" name="ctmode" value="val" ${ctPref('mode') !== 'skriv' ? 'checked' : ''}> 🔘 Fyra alternativ</label>
      <label><input type="radio" name="ctmode" value="skriv" ${ctPref('mode') === 'skriv' ? 'checked' : ''}> ✍️ Skriv namnet (Sporcle-läge)</label>
      <label><input type="radio" name="ctmode" value="alla" ${ctPref('mode') === 'alla' ? 'checked' : ''}> 🧩 Allt på en gång (matcha åtta former)</label>
      <label>🔢 Antal per runda: <select id="ctn">${[['8', '8'], ['20', '20'], ['50', '50'], ['alla', 'Alla i valt område']].map(([v, t]) => `<option value="${v}" ${(ctPref('n') || '8') === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
      <label><input type="checkbox" id="ctonly" ${ctPref('only') !== '0' ? 'checked' : ''}> 🎯 Träna bara länder jag inte kan</label>
      <label><input type="checkbox" id="ctrot" ${ctPref('rot') === '1' ? 'checked' : ''}> 🔄 Roterade former</label>
      <label><input type="checkbox" id="ctscale" ${ctPref('scale') === '1' ? 'checked' : ''}> 📏 Skalstock (visar hur stort landet är)</label></div>
    <div class="quizzes"></div>`;
  app.querySelectorAll('input[name=ctmode]').forEach(r => r.onchange = () => ctPref('mode', r.value));
  app.querySelector('#ctn').onchange = e => ctPref('n', e.target.value);
  app.querySelector('#ctonly').onchange = e => ctPref('only', e.target.checked ? '1' : '0');
  app.querySelector('#ctrot').onchange = e => ctPref('rot', e.target.checked ? '1' : '0');
  app.querySelector('#ctscale').onchange = e => ctPref('scale', e.target.checked ? '1' : '0');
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
  const unk = pool.filter(([, sv]) => (m[sv] || 0) < KNOWN_AT), kn = pool.filter(([, sv]) => (m[sv] || 0) >= KNOWN_AT);
  // "Träna bara länder jag inte kan" (på som standard): kända länder tas bara med när alla redan är kända
  const qs = [...unk, ...(ctPref('only') !== '0' && unk.length ? [] : kn)].slice(0, ctPref('mode') === 'alla' ? Math.min(ctCount(), 8) : ctCount());
  if (ctPref('mode') === 'alla') return playContourAll(track, cont, topo, qs);
  const results = [];
  let i = 0, ended = false;
  if (qs.length > 20) { const w = document.createElement('p'); w.innerHTML = `<button class="btn secondary" id="ctstop">⏹ Avsluta och spara (${qs.length} former i rundan)</button>`; app.querySelector('#dots').after(w); w.querySelector('#ctstop').onclick = () => { if (results.length) finish(); else showContourTrack(track); }; }
  const dots = () => app.querySelector('#dots').innerHTML = qs.map((_, k) => `<span class="fdot ${k < results.length ? (results[k] ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('');
  function show() {
    dots();
    const [en, sv] = qs[i], sh = contourShape(topo, en);
    const near = track.contOf ? track.countries.filter(([e]) => track.contOf[e] === track.contOf[en]) : track.countries;
    const typing = ctPref('mode') === 'skriv', rot = ctPref('rot') === '1' ? ctRotated(sh, 45 + Math.floor(Math.random() * 271)) : null;
    let svg = `<svg class="ctshape" viewBox="${rot ? rot.vb : sh.vb}" role="img" aria-label="Landets kontur"><path d="${sh.d}" ${rot ? `transform="${rot.g}"` : ''}/></svg>${rot ? '<p class="small ctrotnote">🔄 Formen är vriden</p>' : ''}`;
    if (ctPref('scale') === '1' && sh.km) {   // skalstock: en stapel med ett runt antal km, ritad i samma enheter som formen (1 enhet = 1° latitud = 111 km)
      const [vx, vy, vw, vh] = (rot ? rot.vb : sh.vb).split(' ').map(Number);
      const nice = [50, 100, 200, 250, 500, 1000, 2000, 2500, 5000].filter(n => n <= sh.km * 0.4).pop() || 50, bw = nice / 111.195;
      const bx = vx + vw * 0.05, by = vy + vh * 0.94, sw = vh * 0.012, fs = vh * 0.045;
      svg = svg.replace('</svg>', `<g class="ctscale"><line x1="${bx}" y1="${by}" x2="${bx + bw}" y2="${by}" stroke-width="${sw}"/><line x1="${bx}" y1="${by - sw * 3}" x2="${bx}" y2="${by + sw * 3}" stroke-width="${sw}"/><line x1="${bx + bw}" y1="${by - sw * 3}" x2="${bx + bw}" y2="${by + sw * 3}" stroke-width="${sw}"/><text transform="translate(${bx} ${by - sw * 5}) scale(${fs / 12})" font-size="12">${nice} km</text></g></svg>`);
    }
    const answer = (ok, given) => {
      results.push(ok);
      app.querySelector('#ctsc').textContent = `${results.filter(Boolean).length}/${qs.length}`;
      st.querySelector('#ctmsg').innerHTML = `<div class="rnote ${ok ? 'ok' : 'bad'}"><strong>${ok ? `✅ Rätt – ${esc(sv)}!` : `❌ Det är ${esc(sv)}${given ? ` (du skrev ${esc(given)})` : ''}.`}</strong>${rot ? `<br><button class="btn secondary" id="ctunrot">↻ Visa rättvänd</button>` : ''}<br><button class="btn" id="ctn">${i + 1 < qs.length ? 'Nästa →' : 'Se resultatet →'}</button></div>`;
      if (typeof juice === 'function') juice(ok, st.querySelector('.ctshape'), 0);
      const ur = st.querySelector('#ctunrot'); if (ur) ur.onclick = () => { const sv0 = st.querySelector('.ctshape'); sv0.setAttribute('viewBox', sh.vb); sv0.querySelector('path').removeAttribute('transform'); ur.remove(); };
      const nb = st.querySelector('#ctn'); nb.focus();
      nb.onclick = () => { i++; i < qs.length ? show() : finish(); };
    };
    if (typing) {
      const ok = [sv, en, ...alts(sv), ...alts(en), ...landVariants(sv), ...landVariants(en)].map(ctKey);
      st.innerHTML = `${svg}<form class="estform" id="ctf"><input id="ctin" autocomplete="off" placeholder="Landets namn (svenska eller engelska)"> <button class="btn" type="submit">Svara</button> <button class="btn secondary" type="button" id="ctgive">🤷 Vet inte</button></form><div id="ctmsg"></div>`;
      const inp = st.querySelector('#ctin'); inp.focus();
      const lock = () => st.querySelectorAll('#ctf input, #ctf button').forEach(x => x.disabled = true);
      st.querySelector('#ctgive').onclick = () => { lock(); answer(false); };
      st.querySelector('#ctf').onsubmit = e => {
        e.preventDefault();
        const v = ctKey(inp.value); if (!v) return;
        // Exakt rätt, eller ett skrivfel – men bara om inget annat land också ligger ett skrivfel bort (Irland/Island)
        const other = track.countries.filter(c => c[1] !== sv).flatMap(c => [...alts(c[0]), ...alts(c[1]), ...landVariants(c[0]), ...landVariants(c[1])]).map(ctKey);
        const hit = ok.includes(v) || (!other.includes(v) && ok.some(k => ctClose(v, k)) && !other.some(k => ctClose(v, k)));
        lock(); answer(hit, hit ? '' : inp.value.trim());
      };
      return;
    }
    const opts = shuffle([sv, ...shuffle((near.length > 4 ? near : track.countries).map(c => c[1]).filter(x => x !== sv)).slice(0, 3)]);
    st.innerHTML = `${svg}
      <div class="vopts">${opts.map(o => `<button class="vopt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div><div id="ctmsg"></div>`;
    st.querySelectorAll('.vopt').forEach(b => b.onclick = () => {
      st.querySelectorAll('.vopt').forEach(x => { x.disabled = true; x.classList.add(x.dataset.o === sv ? 'ok' : x === b ? 'bad' : 'off'); });
      answer(b.dataset.o === sv);
    });
  }
  function finish() {
    if (ended) return; ended = true;
    const done = qs.slice(0, results.length);   // Avslutas rundan i förtid sparas bara det man hunnit svara på
    dots();
    const stop = app.querySelector('#ctstop'); if (stop) stop.parentNode.remove();
    const score = results.filter(Boolean).length;
    Store.updateWords('konturer/varlden', done.map((q, k) => ({ key: q[1], ok: results[k] })));
    Store.addAttempt({ quiz: 'konturer/varlden', title: '🌍 Konturer', at: new Date().toISOString(), score, total: done.length, secs: 0, missed: done.filter((_, k) => !results[k]).map(q => q[1]) });
    st.innerHTML = `<div class="result"><strong>${score === done.length ? '🎉 Alla rätt!' : 'Klart!'}</strong> ${score} av ${done.length} rätt<br><button class="btn" id="again">Kör igen</button></div>`;
    st.querySelector('#again').onclick = () => playContour(track, cont);
  }
  show();
}

// 🧩 Allt på en gång: åtta former synliga samtidigt, och varje form får ett av de åtta namnen (rullgardin med samma namnbank).
function playContourAll(track, cont, topo, qs) {
  const st = app.querySelector('#ctst'), names = shuffle(qs.map(q => q[1]));
  st.innerHTML = `<p class="small">Välj rätt namn under varje form – alla åtta namn används en gång var.</p>
    <div class="ctgrid">${qs.map(([en], k) => `<div class="ctcell"><svg class="ctshape" viewBox="${contourShape(topo, en).vb}" role="img" aria-label="Landets kontur"><path d="${contourShape(topo, en).d}"/></svg>
      <select data-k="${k}"><option value="">Välj land …</option>${names.map(n => `<option value="${esc(n)}">${esc(n)}</option>`).join('')}</select></div>`).join('')}</div>
    <p><button class="btn" id="ctcheck">Kontrollera</button></p><div id="ctmsg"></div>`;
  st.querySelector('#ctcheck').onclick = () => {
    const sels = [...st.querySelectorAll('select')];
    if (sels.some(x => !x.value)) { st.querySelector('#ctmsg').innerHTML = '<div class="rnote bad">Välj ett namn för alla former först.</div>'; return; }
    const results = qs.map((q, k) => sels[k].value === q[1]);
    sels.forEach((x, k) => { x.disabled = true; x.classList.add(results[k] ? 'ok' : 'bad'); if (!results[k]) x.insertAdjacentHTML('afterend', `<div class="small">Det var ${esc(qs[k][1])}</div>`); });
    const score = results.filter(Boolean).length;
    Store.updateWords('konturer/varlden', qs.map((q, k) => ({ key: q[1], ok: results[k] })));
    Store.addAttempt({ quiz: 'konturer/varlden', title: '🌍 Konturer (allt på en gång)', at: new Date().toISOString(), score, total: qs.length, secs: 0, missed: qs.filter((_, k) => !results[k]).map(q => q[1]) });
    app.querySelector('#ctsc').textContent = `${score}/${qs.length}`;
    st.querySelector('#ctcheck').outerHTML = `<button class="btn" id="again">Kör igen</button>`;
    st.querySelector('#ctmsg').innerHTML = `<div class="rnote ${score === qs.length ? 'ok' : 'bad'}"><strong>${score === qs.length ? '🎉 Alla rätt!' : `${score} av ${qs.length} rätt`}</strong></div>`;
    st.querySelector('#again').onclick = () => playContour(track, cont);
  };
}
