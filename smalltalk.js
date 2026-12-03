// 🥂 Smalltalker – prototyp: 1 Välj bästa repliken · 2 Säkert, beror på eller undvik? · 3 Samtalsämnen från spelet
// (kul fakta från andra ämnen blir "smalltalk-ammunition"; ju mer du kan i spelet, desto fler ämnen har du på lager).
// Använder Store, KNOWN_AT, esc, card, shuffle, stopTimer, juice (juice.js), kmTotals (knowledgemap.js).

function showSmalltalk(track) {
  stopTimer();
  const ammo = smalltalkAmmo().length, known = typeof kmTotals === 'function' ? kmTotals().known : 0;
  app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2>
    <p class="legend">Bli vass – och bekväm – på mingel. Bra smalltalk handlar mindre om att vara rolig och mer om tre saker: öppna frågor, att lyssna och bygga vidare, och att ha några ofarliga, intressanta ämnen på lager.</p>
    <div class="gstats"><div class="gstat"><span>💬</span><strong>${known}</strong><small>saker du kan i spelet = smalltalkpoäng</small></div>
      <div class="gstat"><span>💡</span><strong>${ammo}</strong><small>kul fakta i spelet att använda</small></div></div>
    <div class="quizzes"></div>`;
  app.querySelector('.back').onclick = showHome;
  const q = app.querySelector('.quizzes');
  q.appendChild(card(`<strong>🎯 Välj bästa repliken</strong><small>${track.scenes.length} minglingssituationer</small>`, () => playReplies(track)));
  q.appendChild(card(`<strong>🚦 Säkert eller riskabelt?</strong><small>${track.topics.length} ämnen – vad passar med någon du precis träffat?</small>`, () => playTopics(track)));
  q.appendChild(card(`<strong>💡 Dagens samtalsämnen</strong><small>Kul fakta från spelets andra ämnen – med en fråga att ställa</small>`, () => showAmmo(track)));
}

function stRound(track, title, items, render, key) {
  stopTimer();
  const results = [];
  let i = 0;
  app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>${title} <small class="lvl" id="stsc"></small></h2><div class="dots" id="dots"></div><div id="stst"></div>`;
  app.querySelector('.back').onclick = () => showSmalltalk(track);
  const st = app.querySelector('#stst');
  const dots = () => app.querySelector('#dots').innerHTML = items.map((_, k) => `<span class="fdot ${k < results.length ? (results[k] ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('');
  const next = ok => {
    results.push(ok); app.querySelector('#stsc').textContent = `${results.filter(Boolean).length}/${items.length}`;
    if (typeof juice === 'function') juice(ok, st.firstElementChild, 0);
    st.insertAdjacentHTML('beforeend', `<p class="center"><button class="btn" id="stn">${i + 1 < items.length ? 'Nästa →' : 'Se resultatet →'}</button></p>`);
    const nb = st.querySelector('#stn'); nb.focus();
    nb.onclick = () => { i++; if (i < items.length) { dots(); render(st, items[i], next); } else finish(); };
  };
  function finish() {
    dots();
    const score = results.filter(Boolean).length;
    Store.updateWords(`smalltalk/${key}`, items.map((it, k) => ({ key: it.id || it[0], ok: results[k] })));
    Store.addAttempt({ quiz: `smalltalk/${key}`, title, at: new Date().toISOString(), score, total: items.length, secs: 0, missed: [] });
    st.innerHTML = `<div class="result"><strong>${score === items.length ? '🥂 Mingelproffs!' : 'Klart!'}</strong> ${score} av ${items.length} rätt<br><button class="btn" id="again">Kör igen</button></div>`;
    st.querySelector('#again').onclick = () => (key === 'repliker' ? playReplies : playTopics)(track);
  }
  dots(); render(st, items[0], next);
}

function playReplies(track) {
  stRound(track, '🎯 Välj bästa repliken', shuffle([...track.scenes]).slice(0, 6), (st, s, next) => {
    st.innerHTML = `<div class="stsit"><span class="small">Situation</span><div>${esc(s.sit)}</div>${s.said ? `<div class="stsaid">💬 ${esc(s.said)}</div>` : ''}</div>
      <p class="center">Vad säger du?</p><div class="vopts col">${shuffle(s.opts.map((o, k) => ({ ...o, k }))).map(o => `<button class="vopt" data-k="${o.k}">${esc(o.t)}</button>`).join('')}</div><div id="stmsg"></div>`;
    st.querySelectorAll('.vopt').forEach(b => b.onclick = () => {
      const o = s.opts[+b.dataset.k], ok = o.q === 'bra';
      st.querySelectorAll('.vopt').forEach(x => { x.disabled = true; const q = s.opts[+x.dataset.k].q; x.classList.add(q === 'bra' ? 'ok' : q === 'meh' ? 'meh' : x === b ? 'bad' : 'off'); });
      st.querySelector('#stmsg').innerHTML = `<div class="rnote ${ok ? 'ok' : 'bad'}"><strong>${ok ? '✅ Snyggt!' : o.q === 'meh' ? '😐 Funkar – men det finns bättre.' : '❌ Oj.'}</strong> ${esc(o.why)}
        ${ok ? '' : `<br>💡 Bäst: ”${esc(s.opts.find(x => x.q === 'bra').t)}” – ${esc(s.opts.find(x => x.q === 'bra').why)}`}</div>`;
      next(ok);
    });
  }, 'repliker');
}

function playTopics(track) {
  const L = { gron: '🟢 Säkert', gul: '🟡 Beror på', rod: '🔴 Undvik med okända' };
  stRound(track, '🚦 Säkert eller riskabelt?', shuffle([...track.topics]).slice(0, 10), (st, [n, ans, why], next) => {
    st.innerHTML = `<div class="sttopic">${esc(n)}</div><p class="center">Passar det som samtalsämne med någon du precis träffat?</p>
      <div class="stlights">${Object.entries(L).map(([k, l]) => `<button class="btn secondary" data-l="${k}">${l}</button>`).join('')}</div><div id="stmsg"></div>`;
    st.querySelectorAll('[data-l]').forEach(b => b.onclick = () => {
      const ok = b.dataset.l === ans;
      st.querySelectorAll('[data-l]').forEach(x => { x.disabled = true; if (x.dataset.l === ans) x.classList.add('right'); });
      st.querySelector('#stmsg').innerHTML = `<div class="rnote ${ok ? 'ok' : 'bad'}"><strong>${L[ans]}</strong> – ${esc(why)}</div>`;
      next(ok);
    });
  }, 'amnen');
}

// Kul fakta från spelets andra ämnen → samtalsämnen med en fråga att ställa
function smalltalkAmmo() {
  const T = id => TRACKS.find(t => t.id === id), out = [];
  const b = T('biologi'); if (b) Object.values(b.facts).forEach(f => out.push([f, 'Visste du det? Vilket djur tycker du är mest fascinerande?', '🧬 Biologi']));
  const h = T('hogrelagre'); if (h) h.categories.forEach(c => c.items.filter(x => x.note).forEach(x => out.push([`${x.n}: ${x.note}`, 'Hade du gissat det?', '⬆️ Högre eller lägre?'])));
  const v = T('vadvisste'); if (v) v.sets.forEach(s => s.items.filter(x => x.b === 'nej').slice(0, 2).forEach(x => out.push([`${s.name}: man kände inte till ${x.n.charAt(0).toLowerCase() + x.n.slice(1)}. ${x.why}`, 'Vad tror du att framtiden kommer att skratta åt hos oss?', '🕰️ Vad visste man då?'])));
  const g = T('grannsprak'); if (g) out.push(['På danska betyder "rolig" lugn – och "frokost" är lunch, inte frukost.', 'Har du varit med om något språkligt missförstånd utomlands?', '🤝 Grannspråk']);
  const k = T('hurvetvi'); if (k) k.cases.forEach(c => out.push([`${c.name} – ${c.timeline[0][1] || 'man'} räknade ut det redan ${c.timeline[0][0]}: ${c.timeline[0][2]}.`, 'Hur tror du att de kom fram till det?', '🔬 Hur vet vi det?']));
  return out;
}
function showAmmo(track) {
  stopTimer();
  const pick = shuffle(smalltalkAmmo()).slice(0, 3);
  app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>💡 Dagens samtalsämnen</h2>
    <p class="legend">Tre kul fakta från spelet att ha på lager – och en fråga som ger tillbaka ordet. Tips: säg faktan kort och ställ sedan frågan. Det är frågan som gör samtalet.</p>
    ${pick.map(([fact, q, src]) => `<div class="stammo"><div>💡 ${esc(fact)}</div><div class="stq">❓ ${esc(q)}</div><div class="small">Från ${esc(src)}</div></div>`).join('')}
    <p class="center"><button class="btn" id="stmore">🔄 Nya samtalsämnen</button></p>`;
  app.querySelector('.back').onclick = () => showSmalltalk(track);
  app.querySelector('#stmore').onclick = () => showAmmo(track);
}
