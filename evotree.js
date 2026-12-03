// Biologi – släktträdet. "Vem är udda?": tre djur, två är närmare släkt med varandra – vilket är udda?
// Svaret räknas ut ur trädet (den grupp två djur delar längst ner i trädet). "Livets träd" visar hela trädet.
// Använder Store, KNOWN_AT, esc, card, shuffle, stopTimer.

const EVO_ROUND = 8;
function evoLeaves(node, path = []) {
  const p = [...path, node];
  return node.c ? node.c.flatMap(ch => evoLeaves(ch, p)) : [{ ...node, path: p }];
}
// Närmaste gemensamma grupp (djupast i trädet) för två djur
function evoLca(a, b) { let i = 0; while (a.path[i] && a.path[i] === b.path[i]) i++; return { node: a.path[i - 1], depth: i }; }

function showEvoTrack(track) {
  stopTimer();
  app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2>
    <p class="legend">Alla djur är släkt – frågan är hur nära. Släktträdet visar vilka grupper som delade förfader senast. Vissa svar överraskar: valen är närmare släkt med flodhästen än med fiskar, och fåglarna är levande dinosaurier.</p>
    <div class="quizzes"></div>`;
  app.querySelector('.back').onclick = showHome;
  const q = app.querySelector('.quizzes'), m = Store.known('biologi/udda');
  q.appendChild(card(`<strong>🌳 Vem är udda?</strong><small>Tre djur – två är närmare släkt. Vilket är udda? · ${Object.values(m).filter(v => v >= KNOWN_AT).length} klarade</small>`, () => playEvo(track, () => showEvoTrack(track))));
  q.appendChild(card(`<strong>🧬 Livets träd</strong><small>Hela släktträdet med svenska och latinska namn</small>`, () => showEvoTree(track)));
  const ce = TRACKS.find(t => t.id === 'celler');
  if (ce) q.appendChild(card(`<strong>${ce.icon} ${ce.name} →</strong><small>Cellens delar och vad växtens delar gör</small>`, () => showTrack(ce)));
  const kr = TRACKS.find(t => t.id === 'kroppen');
  if (kr) q.appendChild(card(`<strong>${kr.icon} ${kr.name} →</strong><small>Organen och deras system – svenska och latin</small>`, () => showTrack(kr)));
  const z = TRACKS.find(t => t.id === 'zoologi');
  if (z) q.appendChild(card(`<strong>${z.icon} ${z.name} →</strong><small>Djurgrupper och världsdelar – sorteringsspel</small>`, () => showTrack(z)));
}

function showEvoTree(track) {
  stopTimer();
  const li = n => `<li>${n.c ? `<strong>${esc(n.n)}</strong> <em class="small">${esc(n.lat)}</em><ul>${n.c.map(li).join('')}</ul>` : `${n.e || ''} ${esc(n.n)} <em class="small">${esc(n.lat)}</em>${n.note ? ` <span class="small">– ${esc(n.note)}</span>` : ''}`}</li>`;
  app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>🧬 Livets träd</h2>
    <p class="legend">Förenklat träd över ryggradsdjuren. Ju längre ner två djur delar grupp, desto närmare släkt är de.</p><ul class="evotree">${li(track.tree)}</ul>`;
  app.querySelector('.back').onclick = () => showEvoTrack(track);
}

// Fria bilder från Wikimedia Commons på korten (picFor/picCredit i picquiz.js). Emojin står kvar om bild saknas.
function evoPics(st, animals) {
  if (typeof picFor !== 'function') return;
  animals.filter(a => a.w).forEach(a => picFor(a).then(pic => {
    const c = pic && st.querySelector(`.evocard[data-n="${CSS.escape(a.n)}"]`);
    if (c) c.querySelector('span').outerHTML = `<img src="${esc(pic.src)}" alt="${esc(a.n)}" loading="lazy">`;
  }));
}
// Fotograf och licens visas efter svaret (attribution enligt bildernas licenser)
function evoCredits(st, animals) {
  if (typeof picFor !== 'function') return;
  Promise.all(animals.map(a => a.w ? picFor(a) : null)).then(pics => Promise.all(pics.map((p, k) => p ? picCredit(p).then(c => `<a href="${p.page}" target="_blank" rel="noopener">${esc(animals[k].n)}</a>: ${c}`) : null)))
    .then(cs => { const el = st.querySelector('.evocred'); if (el) el.innerHTML = cs.filter(Boolean).join(' · '); });
}

function playEvo(track, onBack) {
  stopTimer();
  const leaves = evoLeaves(track.tree), L = n => leaves.find(x => x.n === n);
  // Frågor: de utvalda överraskningarna först, sedan slumpade tripplar där paret verkligen är närmare släkt
  const qs = shuffle(track.picks.map(([a, b, odd]) => ({ pair: [L(a), L(b)], odd: L(odd) }))).slice(0, 5);
  for (let g = 0; qs.length < EVO_ROUND && g < 200; g++) {
    const [a, b, c] = shuffle([...leaves]).slice(0, 3), ab = evoLca(a, b).depth;
    if (ab > evoLca(a, c).depth && ab > evoLca(b, c).depth) qs.push({ pair: [a, b], odd: c });
  }
  const results = [];
  let i = 0;
  app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>🌳 Vem är udda? <small class="lvl" id="evsc"></small></h2><div class="dots" id="dots"></div><div id="evst"></div>`;
  app.querySelector('.back').onclick = onBack;
  const st = app.querySelector('#evst');
  const dots = () => app.querySelector('#dots').innerHTML = qs.map((_, k) => `<span class="fdot ${k < results.length ? (results[k] ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('');
  function show() {
    dots();
    const q = qs[i], three = shuffle([...q.pair, q.odd]);
    st.innerHTML = `<p class="center">Två av djuren är närmare släkt med varandra. <strong>Vilket är udda?</strong></p>
      <div class="evorow">${three.map(x => `<button class="evocard" data-n="${esc(x.n)}"><span>${x.e}</span><strong>${esc(x.n)}</strong><em>${esc(x.lat)}</em></button>`).join('')}</div><div id="evmsg"></div>`;
    evoPics(st, three);
    st.querySelectorAll('.evocard').forEach(b => b.onclick = () => {
      const ok = b.dataset.n === q.odd.n, lca = evoLca(q.pair[0], q.pair[1]).node, all = evoLca(q.pair[0], q.odd).node;
      results.push(ok);
      st.querySelectorAll('.evocard').forEach(x => { x.disabled = true; x.classList.add(x.dataset.n === q.odd.n ? 'odd' : 'pair'); });
      const fact = track.facts[[q.pair[0].n, q.pair[1].n].sort().join('|')];
      app.querySelector('#evsc').textContent = `${results.filter(Boolean).length}/${qs.length}`;
      st.querySelector('#evmsg').innerHTML = `<div class="rnote ${ok ? 'ok' : 'bad'}"><strong>${ok ? '✅ Rätt!' : `❌ Udda är ${esc(q.odd.n)}.`}</strong>
        ${esc(q.pair[0].n)} och ${esc(q.pair[1].n)} hör båda till <strong>${esc(lca.n)}</strong> <em>(${esc(lca.lat)})</em> – ${esc(q.odd.n)} delar bara gruppen <strong>${esc(all.n)}</strong> med dem.
        ${fact ? `<br>💡 ${esc(fact)}` : ''}<div class="small evocred"></div><button class="btn" id="evn">${i + 1 < qs.length ? 'Nästa →' : 'Se resultatet →'}</button></div>`;
      evoCredits(st, three);
      const nb = st.querySelector('#evn'); nb.focus();
      nb.onclick = () => { i++; i < qs.length ? show() : finish(); };
    });
  }
  function finish() {
    dots();
    const score = results.filter(Boolean).length;
    Store.updateWords('biologi/udda', qs.map((q, k) => ({ key: [q.pair[0].n, q.pair[1].n, q.odd.n].join('|'), ok: results[k] })));
    Store.addAttempt({ quiz: 'biologi/udda', title: '🌳 Vem är udda?', at: new Date().toISOString(), score, total: qs.length, secs: 0, missed: [] });
    st.innerHTML = `<div class="result"><strong>${score === qs.length ? '🎉 Alla rätt!' : 'Klart!'}</strong> ${score} av ${qs.length} rätt
      <br><button class="btn" id="again">Kör igen</button> <button class="btn secondary" id="tree">🧬 Se hela trädet</button></div>`;
    st.querySelector('#again').onclick = () => playEvo(track, onBack);
    st.querySelector('#tree').onclick = () => showEvoTree(track);
  }
  show();
}
