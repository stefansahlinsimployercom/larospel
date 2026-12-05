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
    <p class="legend small">En halmgubbe är en förvrängd, svag version av motståndarens åsikt. En stålman är den starkaste versionen – den som de som tycker så själva skulle skriva under på. Flera alternativ är <em>halvbra</em>: rimliga, men de saknar belägg, en förklaring av hur det fungerar eller ett svar på motsidans bästa invändning.</p><div class="dots" id="dots"></div><div id="cvst"></div>`;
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
      st.querySelectorAll('.vopt').forEach(x => { x.disabled = true; const q = it.opts[+x.dataset.k].q; x.classList.add(q === 'bra' ? 'ok' : q === 'meh' || q === 'halv' ? 'meh' : x === b ? 'bad' : 'off'); });
      app.querySelector('#cvsc').textContent = `${results.filter(Boolean).length}/${items.length}`;
      st.querySelector('#cvmsg').innerHTML = `<div class="rnote ${ok ? 'ok' : 'bad'}"><strong>${ok ? '✅ Stålman!' : o.q === 'halv' ? '🙂 Halvbra – men inte det starkaste.' : o.q === 'meh' ? '😐 Svagt argument.' : '❌ Halmgubbe.'}</strong> ${esc(o.why)}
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
// Labyrintkarta: varje avvägning är en korsning med två gångar (övre = första alternativet, undre = andra).
// Din väg ritas tjock, idétraditionernas vägar tunt – så ser man vart man hade hamnat med andra val.
const MZ_COL = ['#2f6db5', '#c0392b', '#7a5b2e', '#2e8b57', '#d68910'];
function mazeMapSvg(M, choices, done) {
  const F = M.forks.length, X = k => 70 + k * 78, Y = o => o ? 150 : 60, W = X(F - 1) + 230, Hh = 210;
  const ideas = M.ideas.map((id, i) => ({ id, i, path: [...id.p].map(Number) }));
  const lx = X(F - 1) + 80, ly = i => 22 + i * (Hh - 30) / Math.max(1, ideas.length - 1);
  const pts = (path, off) => [[18, 105], ...path.map((o, k) => [X(k), Y(o) + off])];
  const line = (pp, attrs) => `<polyline points="${pp.map(p => p.join(',')).join(' ')}" fill="none" ${attrs}/>`;
  let g = `<rect width="${W}" height="${Hh}" rx="14" fill="#2b2f3a"/>`;
  // gångar: alla möjliga vägar mellan korsningarna
  for (let k = 0; k < F; k++) [0, 1].forEach(o => {
    const from = k ? [0, 1].map(p => [X(k - 1), Y(p)]) : [[18, 105]];
    from.forEach(([fx, fy]) => g += `<line x1="${fx}" y1="${fy}" x2="${X(k)}" y2="${Y(o)}" stroke="#454b5a" stroke-width="16" stroke-linecap="round"/>`);
  });
  [0, 1].forEach(p => ideas.forEach(d => { if (d.path[F - 1] === p) g += `<line x1="${X(F - 1)}" y1="${Y(p)}" x2="${lx - 14}" y2="${ly(d.i)}" stroke="#454b5a" stroke-width="10" stroke-linecap="round"/>`; }));
  // idétraditionernas vägar (tunna, lite förskjutna så att de syns bredvid varandra)
  ideas.forEach(d => { g += line([...pts(d.path, (d.i - 2) * 3), [lx - 14, ly(d.i)]], `stroke="${MZ_COL[d.i % MZ_COL.length]}" stroke-width="2.5" stroke-opacity="${done ? .9 : .45}" stroke-dasharray="${done ? '' : '4 4'}"`); });
  // korsningar
  for (let k = 0; k < F; k++) [0, 1].forEach(o => g += `<circle cx="${X(k)}" cy="${Y(o)}" r="9" fill="${choices[k] === o ? '#ffcf4a' : '#5b6274'}"><title>${esc(M.forks[k].e + ' ' + M.forks[k].opts[o].t)}</title></circle>`);
  for (let k = 0; k < F; k++) g += `<text x="${X(k)}" y="${Hh / 2 + 6}" text-anchor="middle" font-size="18">${M.forks[k].e}</text>`;
  // din väg
  if (choices.length) {
    const mine = pts(choices, 0);
    if (done) { const top = mazeRank(M, choices)[0].id, i = M.ideas.indexOf(top); mine.push([lx - 14, ly(i)]); }
    g += line(mine, `stroke="#ffcf4a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"`);
  }
  const [hx, hy] = choices.length ? [X(choices.length - 1), Y(choices[choices.length - 1])] : [18, 105];
  if (!done) g += `<text x="${hx}" y="${hy - 14}" text-anchor="middle" font-size="20">🧍</text>`;
  g += `<text x="18" y="96" text-anchor="middle" font-size="14">🚪</text>`;
  ideas.forEach(d => g += `<text x="${lx}" y="${ly(d.i) + 5}" font-size="13" fill="#fff"><tspan font-size="16">${d.id.e}</tspan> ${esc(d.id.n.length > 18 ? d.id.n.split(' ')[0] : d.id.n)}</text>`);
  return `<div class="mzmap"><svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Karta över labyrinten">${g}</svg>
    <div class="small">🟡 = din väg · tunna linjer = vägen till varje idétradition. ${done ? 'Följ en linje bakåt för att se vilka val som hade lett dit.' : 'Övre gången = första alternativet, undre = andra.'}</div></div>`;
}
function playMaze(track, choices) {
  stopTimer();
  const M = track.maze, k = choices.length;
  if (k >= M.forks.length) return mazeResult(track, choices);
  const f = M.forks[k];
  app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>🧭 Politisk labyrint <small class="lvl">${k + 1}/${M.forks.length}</small></h2>
    <p class="legend small">Inga svar är fel. Varje val kostar något – det är just därför det är politik.</p>
    ${k ? `<div class="mzpath">${choices.map((c, j) => `<button class="chip" data-j="${j}" title="Gå tillbaka hit">${M.forks[j].e} ${esc(M.forks[j].opts[c].t)}</button>`).join('<span>→</span>')}</div>` : ''}
    ${mazeMapSvg(M, choices, false)}
    <div class="stsit"><span class="small">I Zorbia</span><div>${f.e} ${esc(f.sit)}</div></div>
    <div class="vopts col">${[0, 1].map(o => `<button class="vopt" data-o="${o}"><span class="small">${o ? '⬇️ Undre gången' : '⬆️ Övre gången'}</span><br>${esc(f.opts[o].t)}<br><span class="small">Du avstår: ${esc(f.opts[o].cost)}</span></button>`).join('')}</div>`;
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
      ${top.people ? `<div class="mzpeople">🧑‍🤝‍🧑 Du hamnar nära: ${top.people.map(([n, d]) => `<strong>${esc(n)}</strong> <span class="small">(${esc(d)})</span>`).join(' och ')}</div>` : ''}
      <div class="small">Därnäst: ${rank.slice(1, 3).map(r => `${r.id.e} ${esc(r.id.n)} (${r.same})`).join(' · ')}</div></div>
    ${mazeMapSvg(M, choices, true)}
    ${M.dims.map(bar).join('')}
    <h3>Din väg – byt ett val och se vad som händer</h3>
    <div class="mzlist">${choices.map((c, j) => `<div class="mzstep"><span>${M.forks[j].e} ${esc(M.forks[j].opts[c].t)} <span class="small">(du avstod: ${esc(M.forks[j].opts[c].cost)})</span></span><button class="btn secondary" data-j="${j}">🔀 Byt</button></div>`).join('')}</div>
    <h3>Baklänges: vilken väg leder till…</h3>
    <div class="mzideas">${M.ideas.map((id, k) => `<button class="chip" data-i="${k}">${id.e} ${esc(id.n)}</button>`).join('')}</div><div id="mzrev"></div>
    <p class="small">Förenkling: verkliga idétraditioner är rikare än fyra axlar, och de flesta människor håller med flera. Personerna är en lekfull fingervisning – historiska tänkare och påhittade figurer, inga nu levande politiker. Poängen är att se att vägen – vilka avvägningar man gör – avgör var man hamnar.</p>
    <p class="center"><button class="btn" id="again">Gå labyrinten igen</button></p>`;
  app.querySelector('.back').onclick = () => showCivics(track);
  app.querySelector('#again').onclick = () => playMaze(track, []);
  app.querySelectorAll('.mzstep button').forEach(b => b.onclick = () => { const c = [...choices]; c[+b.dataset.j] = 1 - c[+b.dataset.j]; mazeResult(track, c, top.n); window.scrollTo(0, 0); });
  app.querySelectorAll('.mzideas .chip').forEach(b => b.onclick = () => {
    const id = M.ideas[+b.dataset.i];
    app.querySelector('#mzrev').innerHTML = `<div class="stammo"><div><strong>${id.e} ${esc(id.n)}</strong> – ”${esc(id.d)}”</div>
      <ol>${M.forks.map((f, k) => { const o = f.opts[+id.p[k]], mine = choices[k] === +id.p[k]; return `<li>${f.e} ${esc(o.t)} ${mine ? '✅' : ''}</li>`; }).join('')}</ol>
      ${id.people ? `<div class="small">🧑‍🤝‍🧑 Liknande värderingar: ${id.people.map(([n]) => esc(n)).join(', ')}</div>` : ''}<div class="small">✅ = samma val som du gjorde.</div>
      <div class="small">Försök förklara varför någon med den här synen skulle välja så – det är stålmannen i praktiken.</div></div>`;
  });
}
