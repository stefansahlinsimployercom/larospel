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
  if (track.threads) q.appendChild(card(`<strong>🧵 Bygg vidare</strong><small>${track.threads.length} samtal i flera led – håll tråden vid liv</small>`, () => playThread(track)));
  q.appendChild(card(`<strong>⚡ Snabbtänkt</strong><small>${gameInfinite() ? 'Ingen tidsgräns' : String(+(8 / gameSpeed()).toFixed(1)).replace('.', ',') + ' sekunder per replik'} – nytt ämne eller fortsättning, fort</small>`, () => stPlayQuick(track)));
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
    st.querySelector('#again').onclick = () => ({ repliker: playReplies, amnen: playTopics, tradar: playThread, snabb: stPlayQuick })[key](track);
  }
  dots(); render(st, items[0], next);
}

// En situation med svarsalternativ. pre = html överst (t.ex. samtalet hittills), secs = tidsgräns (Snabbtänkt).
function stScene(st, s, next, pre = '', secs = 0) {
  const best = s.opts.find(x => x.q === 'bra');
  st.innerHTML = `<div class="stsit">${pre}${s.sit ? `<span class="small">Situation</span><div>${esc(s.sit)}</div>` : ''}${s.said ? `<div class="stsaid">💬 ${esc(s.said)}</div>` : ''}</div>
    ${secs ? '<div class="sttime"><div></div></div>' : ''}
    <p class="center">Vad säger du?</p><div class="vopts col">${shuffle(s.opts.map((o, k) => ({ ...o, k }))).map(o => `<button class="vopt" data-k="${o.k}">${esc(o.t)}</button>`).join('')}</div><div id="stmsg"></div>`;
  const answer = b => {
    stopTimer();
    const o = b ? s.opts[+b.dataset.k] : null, ok = !!o && o.q === 'bra';
    st.querySelectorAll('.vopt').forEach(x => { x.disabled = true; const q = s.opts[+x.dataset.k].q; x.classList.add(q === 'bra' ? 'ok' : q === 'meh' ? 'meh' : x === b ? 'bad' : 'off'); });
    st.querySelector('#stmsg').innerHTML = `<div class="rnote ${ok ? 'ok' : 'bad'}"><strong>${!o ? '⏰ Hann inte – i ett samtal blir det tyst.' : ok ? '✅ Snyggt!' : o.q === 'meh' ? '😐 Funkar – men det finns bättre.' : '❌ Oj.'}</strong> ${o ? esc(o.why) : ''}
      ${ok ? '' : `<br>💡 Bäst: ”${esc(best.t)}” – ${esc(best.why)}`}</div>`;
    next(ok, best);
  };
  st.querySelectorAll('.vopt').forEach(b => b.onclick = () => answer(b));
  if (secs) {
    const t0 = Date.now(), bar = st.querySelector('.sttime div');
    stopTimer();
    timerId = setInterval(() => {
      const f = (Date.now() - t0) / (secs * 1000);
      if (!bar.isConnected) return stopTimer();
      bar.style.width = `${Math.max(0, 100 - f * 100)}%`;
      if (f >= 1) answer(null);
    }, 100);
  }
}

function playReplies(track) {
  stRound(track, '🎯 Välj bästa repliken', shuffle([...track.scenes]).slice(0, 6), (st, s, next) => stScene(st, s, next), 'repliker');
}

// 🧵 Bygg vidare: ett samtal i flera led – varje replik bygger på det som sagts innan
function playThread(track) {
  const th = shuffle([...track.threads])[0], log = [];
  const items = th.turns.map((t, k) => ({ ...t, id: `${th.id}-${k}`, sit: k ? '' : th.start }));
  stRound(track, `🧵 Bygg vidare: ${th.name}`, items, (st, s, next) => {
    const pre = log.length ? `<div class="stlog">${log.map(([said, you]) => `<div>💬 ${esc(said)}</div><div class="stme">🙂 ${esc(you)}</div>`).join('')}</div>` : '';
    stScene(st, s, (ok, best) => { log.push([s.said, best.t]); next(ok); }, pre);
  }, 'tradar');
}

// ⚡ Snabbtänkt: blandat från situationer, trådar och snabbfrågor – 8 sekunder per replik
function stPlayQuick(track) {
  const pool = [...track.scenes, ...(track.quick || []),
    ...(track.threads || []).flatMap(th => th.turns.map((t, k) => ({ ...t, id: `${th.id}-${k}`, sit: k ? '' : th.start })))];
  stRound(track, '⚡ Snabbtänkt', shuffle(pool).slice(0, 8), (st, s, next) => stScene(st, s, next, '', gameInfinite() ? 0 : 8 / gameSpeed()), 'snabb');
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
  const b = T('biologi'); if (b) Object.values(b.facts).forEach(f => out.push([f, 'Visste du det? Vilket djur tycker du är mest fascinerande?', '🧬 Biologi', 'biologi']));
  const h = T('hogrelagre'); if (h) h.categories.forEach(c => c.items.filter(x => x.note).forEach(x => out.push([`${x.n}: ${x.note}`, 'Hade du gissat det?', '⬆️ Högre eller lägre?', 'hogrelagre'])));
  const v = T('vadvisste'); if (v) v.sets.forEach(s => s.items.filter(x => x.b === 'nej').slice(0, 2).forEach(x => out.push([`${s.name}: man kände inte till ${x.n.charAt(0).toLowerCase() + x.n.slice(1)}. ${x.why}`, 'Vad tror du att framtiden kommer att skratta åt hos oss?', '🕰️ Vad visste man då?', 'vadvisste'])));
  const g = T('grannsprak'); if (g) out.push(['På danska betyder "rolig" lugn – och "frokost" är lunch, inte frukost.', 'Har du varit med om något språkligt missförstånd utomlands?', '🤝 Grannspråk', 'grannsprak']);
  const k = T('hurvetvi'); if (k) k.cases.forEach(c => out.push([`${c.name} – ${c.timeline[0][1] || 'man'} räknade ut det redan ${c.timeline[0][0]}: ${c.timeline[0][2]}.`, 'Hur tror du att de kom fram till det?', '🔬 Hur vet vi det?', 'hurvetvi']));
  return out;
}
// Hur mycket man kan i ett spår (antal saker man kan) – låser upp fler samtalsämnen därifrån
function stKnownIn(trackId) {
  const d = Store.load(); let n = 0;
  Object.entries(d.known || {}).forEach(([pk, o]) => { if (pk === trackId || pk.startsWith(trackId + '/')) n += Object.values(o).filter(v => v >= KNOWN_AT).length; });
  return n;
}
function showAmmo(track) {
  stopTimer();
  const all = smalltalkAmmo(), bySrc = {};
  all.forEach(a => (bySrc[a[3]] ||= []).push(a));
  // Två ämnen per källa är alltid öppna; varje sak du kan i källspåret låser upp ett till
  const open = [], locked = [];
  Object.entries(bySrc).forEach(([id, list]) => { const n = 2 + stKnownIn(id); open.push(...list.slice(0, n)); if (list.length > n) locked.push([list[0][2], list.length - n]); });
  const pick = shuffle(open).slice(0, 3), m = new Date().getMonth() + 1, season = shuffle([...((track.season || {})[m] || [])]).slice(0, 2);
  const MON = ['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december'];
  app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>💡 Dagens samtalsämnen</h2>
    <p class="legend">Tre kul fakta från spelet att ha på lager – och en fråga som ger tillbaka ordet. Tips: säg faktan kort och ställ sedan frågan. Det är frågan som gör samtalet.</p>
    ${pick.map(([fact, q, src]) => `<div class="stammo"><div>💡 ${esc(fact)}</div><div class="stq">❓ ${esc(q)}</div><div class="small">Från ${esc(src)}</div></div>`).join('')}
    ${season.length ? `<h3>📅 Aktuellt i ${MON[m - 1]}</h3>${season.map(([n, q]) => `<div class="stammo season"><div>🗓️ ${esc(n)}</div><div class="stq">❓ ${esc(q)}</div></div>`).join('')}` : ''}
    <p class="small">🔓 ${open.length} av ${all.length} samtalsämnen upplåsta.${locked.length ? ` Lär dig mer i ${locked.map(([src, n]) => `${esc(src)} (${n} till)`).join(', ')} för att låsa upp fler – det du kan blir det du kan prata om.` : ' Alla upplåsta!'}</p>
    <p class="center"><button class="btn" id="stmore">🔄 Nya samtalsämnen</button></p>`;
  app.querySelector('.back').onclick = () => showSmalltalk(track);
  app.querySelector('#stmore').onclick = () => showAmmo(track);
}
