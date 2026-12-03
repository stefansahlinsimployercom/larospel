// 🏛️ Samhälle – prototyp (type 'civics'): Fakta/modell/värdering (sorteringsmotorn), Stålmannen och Politisk labyrint.
// Allt utspelar sig i det påhittade Zorbia – spelet tar inte ställning i verkliga partifrågor.
// Använder Store, KNOWN_AT, esc, card, shuffle, stopTimer, playSort (sort.js), juice (juice.js).

function showCivics(track) {
  stopTimer();
  app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2>
    <p class="legend">Samhällsfrågor är svåra att öva på utan att ta ställning. Därför utspelar sig det här i det påhittade landet <strong>Zorbia</strong>, där bananskatten och kamelhjälmen väcker lika starka känslor som våra frågor gör hos oss. Målet är inte att tycka rätt, utan att se skillnad på fakta, modeller och värderingar – och att förstå de starkaste argumenten på alla sidor.</p>
    <div class="quizzes"></div>`;
  app.querySelector('.back').onclick = showHome;
  const q = app.querySelector('.quizzes'), back = () => showCivics(track);
  track.sets.forEach(s => q.appendChild(card(`<strong>${s.icon} ${s.name}</strong><small>${s.items.length} påståenden att sortera</small>`, () => playSort(track, s, false, back))));
  const nq = track.issues.reduce((a, x) => a + x.qs.length, 0), m = Store.known('samhalle/stalmannen');
  q.appendChild(card(`<strong>🦸 Stålmannen</strong><small>Hitta det starkaste argumentet – inte halmgubben · ${nq} frågor · ${Object.values(m).filter(v => v >= KNOWN_AT).length} klarade</small>`, () => playSteel(track)));
  q.appendChild(card(`<strong>🧭 Politisk labyrint</strong><small>${track.maze.forks.length} avvägningar → vilken idétradition leder din väg till? Byt ett val och se vad som händer</small>`, () => playMaze(track, [])));
}

// --- Stålmannen ---
function playSteel(track) {
  stopTimer();
  const items = track.issues.flatMap(is => is.qs.map((q, k) => ({ ...q, is, key: `${is.id}-${k}` })));
  const results = [];
  let i = 0;
  app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>🦸 Stålmannen <small class="lvl" id="cvsc"></small></h2>
    <p class="legend small">En halmgubbe är en förvrängd, svag version av motståndarens åsikt. En stålman är den starkaste versionen – den som de som tycker så själva skulle skriva under på.</p><div class="dots" id="dots"></div><div id="cvst"></div>`;
  app.querySelector('.back').onclick = () => showCivics(track);
  const st = app.querySelector('#cvst');
  const dots = () => app.querySelector('#dots').innerHTML = items.map((_, k) => `<span class="fdot ${k < results.length ? (results[k] ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('');
  function show() {
    dots();
    const it = items[i];
    st.innerHTML = `<div class="stsit"><span class="small">I Zorbia</span><div>${it.is.e} ${esc(it.is.prop)}</div></div><p class="center"><strong>${esc(it.ask)}</strong></p>
      <div class="vopts col">${shuffle(it.opts.map((o, k) => ({ ...o, k }))).map(o => `<button class="vopt" data-k="${o.k}">${esc(o.t)}</button>`).join('')}</div><div id="cvmsg"></div>`;
    st.querySelectorAll('.vopt').forEach(b => b.onclick = () => {
      const o = it.opts[+b.dataset.k], ok = o.q === 'bra', best = it.opts.find(x => x.q === 'bra');
      results.push(ok);
      st.querySelectorAll('.vopt').forEach(x => { x.disabled = true; const q = it.opts[+x.dataset.k].q; x.classList.add(q === 'bra' ? 'ok' : q === 'meh' ? 'meh' : x === b ? 'bad' : 'off'); });
      app.querySelector('#cvsc').textContent = `${results.filter(Boolean).length}/${items.length}`;
      st.querySelector('#cvmsg').innerHTML = `<div class="rnote ${ok ? 'ok' : 'bad'}"><strong>${ok ? '✅ Stålman!' : o.q === 'meh' ? '😐 Svagt argument.' : '❌ Halmgubbe.'}</strong> ${esc(o.why)}
        ${ok ? '' : `<br>💪 Starkast: ${esc(best.why)}`}<br><button class="btn" id="cvn">${i + 1 < items.length ? 'Nästa →' : 'Se resultatet →'}</button></div>`;
      if (typeof juice === 'function') juice(ok, b, 0);
      const nb = st.querySelector('#cvn'); nb.focus();
      nb.onclick = () => { i++; i < items.length ? show() : finish(); };
    });
  }
  function finish() {
    dots();
    const score = results.filter(Boolean).length;
    Store.updateWords('samhalle/stalmannen', items.map((it, k) => ({ key: it.key, ok: results[k] })));
    Store.addAttempt({ quiz: 'samhalle/stalmannen', title: '🦸 Stålmannen', at: new Date().toISOString(), score, total: items.length, secs: 0, missed: [] });
    st.innerHTML = `<div class="result"><strong>${score === items.length ? '🦸 Riktig stålman!' : 'Klart!'}</strong> ${score} av ${items.length} rätt
      <p class="small">Testa på riktigt: kan du formulera den andra sidans bästa argument så bra att de själva skulle nicka?</p><button class="btn" id="again">Kör igen</button></div>`;
    st.querySelector('#again').onclick = () => playSteel(track);
  }
  show();
}

// --- Politisk labyrint ---
function mazeVec(M, choices) {
  const sum = {}, cnt = {};
  choices.forEach((c, k) => Object.entries(M.forks[k].opts[c].fx).forEach(([d, v]) => { sum[d] = (sum[d] || 0) + v; cnt[d] = (cnt[d] || 0) + Math.abs(v); }));
  return Object.fromEntries(M.dims.map(d => [d.id, cnt[d.id] ? sum[d.id] / cnt[d.id] : 0]));
}
function mazeRank(M, choices) {
  return M.ideas.map(id => ({ id, same: choices.filter((c, k) => +id.p[k] === c).length })).sort((a, b) => b.same - a.same);
}
function playMaze(track, choices) {
  stopTimer();
  const M = track.maze, k = choices.length;
  if (k >= M.forks.length) return mazeResult(track, choices);
  const f = M.forks[k], order = shuffle([0, 1]);
  app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>🧭 Politisk labyrint <small class="lvl">${k + 1}/${M.forks.length}</small></h2>
    <p class="legend small">Inga svar är fel. Varje val kostar något – det är just därför det är politik.</p>
    ${k ? `<div class="mzpath">${choices.map((c, j) => `<button class="chip" data-j="${j}" title="Gå tillbaka hit">${M.forks[j].e} ${esc(M.forks[j].opts[c].t)}</button>`).join('<span>→</span>')}</div>` : ''}
    <div class="stsit"><span class="small">I Zorbia</span><div>${f.e} ${esc(f.sit)}</div></div>
    <div class="vopts col">${order.map(o => `<button class="vopt" data-o="${o}">${esc(f.opts[o].t)}<br><span class="small">Du avstår: ${esc(f.opts[o].cost)}</span></button>`).join('')}</div>`;
  app.querySelector('.back').onclick = () => showCivics(track);
  app.querySelectorAll('.mzpath .chip').forEach(b => b.onclick = () => playMaze(track, choices.slice(0, +b.dataset.j)));
  app.querySelectorAll('.vopt').forEach(b => b.onclick = () => playMaze(track, [...choices, +b.dataset.o]));
}
function mazeResult(track, choices, prev) {
  const M = track.maze, vec = mazeVec(M, choices), rank = mazeRank(M, choices), top = rank[0].id, tie = rank.filter(r => r.same === rank[0].same).length > 1;
  const bar = d => { const v = vec[d.id], pct = Math.round(50 + 50 * v); return `<div class="mzdim"><span>${d.neg}</span><div class="mzbar"><i style="left:${pct}%"></i></div><span>${d.pos}</span></div>`; };
  app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>🧭 Din väg genom labyrinten</h2>
    ${prev && prev !== top.n ? `<div class="rnote ok">🔀 Ett enda ändrat val – och du hamnar nu närmast <strong>${esc(top.n)}</strong> i stället för ${esc(prev)}.</div>` : prev ? `<div class="rnote">🔀 Du hamnar fortfarande närmast ${esc(top.n)} – ett val räckte inte för att byta riktning.</div>` : ''}
    <div class="stammo"><div><strong>${top.e} Närmast: ${esc(top.n)}</strong> <span class="small">– ${rank[0].same} av ${choices.length} val gemensamma${tie ? `, lika nära som ${rank.filter(r => r !== rank[0] && r.same === rank[0].same).map(r => esc(r.id.n)).join(' och ')}` : ''}</span></div><div>”${esc(top.d)}”</div>
      <div class="small">Därnäst: ${rank.slice(1, 3).map(r => `${r.id.e} ${esc(r.id.n)} (${r.same})`).join(' · ')}</div></div>
    ${M.dims.map(bar).join('')}
    <h3>Din väg – byt ett val och se vad som händer</h3>
    <div class="mzlist">${choices.map((c, j) => `<div class="mzstep"><span>${M.forks[j].e} ${esc(M.forks[j].opts[c].t)} <span class="small">(du avstod: ${esc(M.forks[j].opts[c].cost)})</span></span><button class="btn secondary" data-j="${j}">🔀 Byt</button></div>`).join('')}</div>
    <h3>Baklänges: vilken väg leder till…</h3>
    <div class="mzideas">${M.ideas.map((id, k) => `<button class="chip" data-i="${k}">${id.e} ${esc(id.n)}</button>`).join('')}</div><div id="mzrev"></div>
    <p class="small">Förenkling: verkliga idétraditioner är rikare än fyra axlar, och de flesta människor håller med flera. Poängen är att se att vägen – vilka avvägningar man gör – avgör var man hamnar.</p>
    <p class="center"><button class="btn" id="again">Gå labyrinten igen</button></p>`;
  app.querySelector('.back').onclick = () => showCivics(track);
  app.querySelector('#again').onclick = () => playMaze(track, []);
  app.querySelectorAll('.mzstep button').forEach(b => b.onclick = () => { const c = [...choices]; c[+b.dataset.j] = 1 - c[+b.dataset.j]; mazeResult(track, c, top.n); window.scrollTo(0, 0); });
  app.querySelectorAll('.mzideas .chip').forEach(b => b.onclick = () => {
    const id = M.ideas[+b.dataset.i];
    app.querySelector('#mzrev').innerHTML = `<div class="stammo"><div><strong>${id.e} ${esc(id.n)}</strong> – ”${esc(id.d)}”</div>
      <ol>${M.forks.map((f, k) => { const o = f.opts[+id.p[k]], mine = choices[k] === +id.p[k]; return `<li>${f.e} ${esc(o.t)} ${mine ? '✅' : ''}</li>`; }).join('')}</ol>
      <div class="small">✅ = samma val som du gjorde.</div>
      <div class="small">Försök förklara varför någon med den här synen skulle välja så – det är stålmannen i praktiken.</div></div>`;
  });
}
