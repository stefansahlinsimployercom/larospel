// Meningsbygge – grammatik som algebra. Precis som operationskorten i algebran: dra kort till meningen
// tills den blir målmeningen. Korten är regler (dåtid, fråga, nekande …) och motorn bygger meningen enligt svensk ordföljd:
//   påstående: [Igår] FINIT subjekt …  /  subjekt FINIT …   ·   fråga: FINIT subjekt …?   ·   inte efter subjektet/finita verbet
// Använder Store, KNOWN_AT, esc, card, shuffle, stopTimer.

const SENT_ROUND = 6;
const SENT_OPS = {
  past: { label: '⏪ Dåtid', rule: 'Dåtid (preteritum): verbet byter form – äter → åt.', apply: s => ({ ...s, tense: 'past' }) },
  perf: { label: '✅ Har + supinum', rule: 'Perfekt: "har" blir det finita verbet och huvudverbet står i supinum – har ätit.', apply: s => ({ ...s, tense: 'perf' }) },
  fut: { label: '⏩ Framtid (ska)', rule: 'Framtid: "ska" + infinitiv – ska äta.', apply: s => ({ ...s, tense: 'fut' }) },
  q: { label: '❓ Fråga', rule: 'Fråga: det finita verbet flyttar först – Äter du …?', apply: s => ({ ...s, q: !s.q, front: s.q ? s.front : null }) },
  neg: { label: '🚫 Nekande', rule: '"inte" står efter det finita verbet – eller efter subjektet när verbet står först (Äter du inte …?).', apply: s => ({ ...s, neg: !s.neg }) },
  igar: { label: '📅 Börja med "Igår"', rule: 'V2-regeln: verbet står alltid på plats två – Igår åt du … (inte "Igår du åt").', apply: s => ({ ...s, front: s.front ? null : 'igår', q: false, tense: s.front ? s.tense : (s.tense === 'pres' || s.tense === 'fut' ? 'past' : s.tense) }) },
};
const cap = w => w.charAt(0).toUpperCase() + w.slice(1);
// Bygg meningen ur delarna och läget { tense, q, neg, front }
function sentRender(d, st) {
  const [pres, past, sup, inf] = d.v;
  const fin = { pres, past, perf: 'har', fut: 'ska' }[st.tense], rest = { pres: '', past: '', perf: sup, fut: inf }[st.tense];
  const tail = [st.neg ? 'inte' : '', rest, d.p || '', d.o].filter(Boolean);
  const words = st.q ? [fin, d.s, ...tail] : st.front ? [st.front, fin, d.s, ...tail] : [d.s, fin, ...tail];
  const out = words.join(' ');
  return cap(out) + (st.q ? '?' : '.');
}
const sentKey = st => `${st.tense}|${st.q ? 1 : 0}|${st.neg ? 1 : 0}|${st.front || ''}`;

function showSentenceTrack(track) {
  stopTimer();
  const m = Store.known('meningar'), kn = track.sentences.filter(s => (m[s.id] || 0) >= KNOWN_AT).length;
  app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2>
    <p class="legend">Grammatik som algebra: precis som du drar räknekort till en ekvation drar du här <strong>regelkort</strong> till en mening – dåtid, fråga, nekande, "Igår" först … – tills den blir målmeningen. Du ser direkt hur ordföljden ändras.</p>
    <div class="quizzes"></div>`;
  app.querySelector('.back').onclick = showHome;
  app.querySelector('.quizzes').appendChild(card(`<strong>🧩 Bygg om meningen</strong><small>${track.sentences.length} meningar · ${kn} klarade</small>
    <div class="progress"><div style="width:${Math.round(100 * kn / track.sentences.length)}%"></div></div>`, () => playSentence(track, () => showSentenceTrack(track))));
}

function playSentence(track, onBack) {
  stopTimer();
  const round = shuffle([...track.sentences]).slice(0, SENT_ROUND), results = [];
  let i = 0;
  app.innerHTML = `<button class="back">← ${track.name}</button><h2>🧩 Bygg om meningen</h2>
    <div class="qprompt sguide"><strong>Uppgiften:</strong> Du får en mening (<em>Från</em>) och ett mål (<em>🎯 Mål</em>). Gör om meningen så att den blir <strong>exakt som målet</strong>.
      Det gör du genom att klicka på <strong>regelkorten</strong> längst ner. Varje kort ändrar meningen på ett bestämt sätt, och du ser direkt resultatet i den stora rutan "Din mening just nu".
      <br>👉 <strong>Exempel:</strong> Från <em>Du äter glass.</em> till målet <em>Åt du glass?</em> Klicka på <b>⏪ Dåtid</b> (äter → åt) och sedan <b>❓ Fråga</b> (verbet flyttar först). Klart på två kort!
      <details><summary>Vad gör korten?</summary><ul class="srules">${Object.values(SENT_OPS).map(o => `<li><b>${o.label}</b> – ${esc(o.rule)}</li>`).join('')}</ul></details>
      <span class="small">Försök klara det med så få kort som möjligt. Fel kort? Tryck ↩ Ångra.</span></div>
    <div class="dots" id="dots"></div><div id="sstage"></div>`;
  app.querySelector('.back').onclick = onBack;
  const dots = () => app.querySelector('#dots').innerHTML = round.map((_, k) => `<span class="fdot ${k < results.length ? (results[k] ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('');

  function show() {
    dots();
    const d = round[i], start = { tense: 'pres', q: false, neg: false, front: null };
    // Målet: 2–3 slumpade kort (Igår och Fråga utesluter varandra)
    let ops, goal;
    do {
      ops = shuffle(Object.keys(SENT_OPS)).slice(0, 2 + (Math.random() < 0.4 ? 1 : 0));
      if (ops.includes('igar') && ops.includes('q')) continue;
      if (ops.filter(o => ['past', 'perf', 'fut'].includes(o)).length > 1) continue;
      goal = ops.reduce((s, o) => SENT_OPS[o].apply(s), start);
    } while (!goal || sentKey(goal) === sentKey(start));
    const best = ops.length;
    let cur = start, used = [], tries = 0, mistakes = 0;
    const st = app.querySelector('#sstage');
    const render = () => {
      const done = sentKey(cur) === sentKey(goal);
      st.innerHTML = `<p class="small">Från: <strong>${esc(sentRender(d, start))}</strong></p>
        <div class="sgoal">🎯 Mål: <strong>${esc(sentRender(d, goal))}</strong></div>
        <p class="small">Din mening just nu:</p><div class="scur ${done ? 'ok' : ''}">${esc(sentRender(d, cur))}</div>
        <div class="sused">${used.map(o => `<span class="chip">${SENT_OPS[o].label}</span>`).join(' → ') || '<span class="small">Inga kort än – välj ett regelkort nedan.</span>'}</div>
        <p class="small"><strong>Regelkort</strong> – klicka för att ändra meningen:</p><div class="sops">${Object.entries(SENT_OPS).map(([k, o]) => `<button class="btn secondary" data-op="${k}" ${done ? 'disabled' : ''}>${o.label}</button>`).join('')}</div>
        <p><button class="link" id="sundo" ${used.length && !done ? '' : 'disabled'}>↩ Ångra</button> · <button class="link" id="sreset" ${done ? 'disabled' : ''}>Börja om</button> · <button class="link" id="shint" ${done ? 'disabled' : ''}>💡 Ledtråd</button></p>
        <div id="smsg"></div>`;
      st.querySelectorAll('[data-op]').forEach(b => b.onclick = () => { cur = SENT_OPS[b.dataset.op].apply(cur); used.push(b.dataset.op); tries++; render(); });
      st.querySelector('#sundo').onclick = () => { used.pop(); cur = used.reduce((s, o) => SENT_OPS[o].apply(s), start); render(); };
      st.querySelector('#sreset').onclick = () => { used = []; cur = start; render(); };
      st.querySelector('#shint').onclick = () => { mistakes++; st.querySelector('#smsg').innerHTML = `<div class="rnote">💡 Du behöver korten: ${ops.map(o => SENT_OPS[o].label).join(', ')}</div>`; };
      if (done) {
        const ok = tries <= best + 1 && !mistakes;
        results.push(ok);
        st.querySelector('#smsg').innerHTML = `<div class="rnote ok"><strong>✅ Rätt!</strong> ${tries <= best ? 'Kortaste vägen! 👌' : `Det går på ${best} kort.`}
          <ul class="srules">${ops.map(o => `<li>${esc(SENT_OPS[o].rule)}</li>`).join('')}</ul>
          <button class="btn" id="snext">${i + 1 < round.length ? 'Nästa mening →' : 'Se resultatet →'}</button></div>`;
        const nb = st.querySelector('#snext'); nb.focus();
        nb.onclick = () => { i++; i < round.length ? show() : finish(); };
      }
    };
    render();
  }
  function finish() {
    dots();
    const score = results.filter(Boolean).length;
    Store.updateWords('meningar', round.map((d, k) => ({ key: d.id, ok: results[k] })));
    Store.addAttempt({ quiz: 'meningar', title: '🧩 Meningsbygge', at: new Date().toISOString(), score, total: round.length, secs: 0, missed: [] });
    app.querySelector('#sstage').innerHTML = `<div class="result"><strong>${score === round.length ? '🎉 Alla på kortaste vägen!' : 'Klart!'}</strong>
      ${score} av ${round.length} på (nästan) kortaste vägen utan ledtråd<br><button class="btn" id="again">Kör igen</button></div>`;
    app.querySelector('#again').onclick = () => playSentence(track, onBack);
  }
  show();
}
