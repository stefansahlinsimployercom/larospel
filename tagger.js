// Välj alla som stämmer: en sak (eller ett skämt) + en lista med principer – markera alla som används.
// Har saken delar (parts + punch) kommer ett andra steg: klicka där det händer (t.ex. var skämtet vänder).
// Spår: { type: 'tagger', tags: { id: { n, icon, desc } }, items: [{ id, n, e, tags: [...], parts?, punch?, why }] }
// Använder Store, KNOWN_AT, esc, card, shuffle, stopTimer.

const TAG_ROUND = 6;
function showTagTrack(track) {
  stopTimer();
  const m = Store.known(track.id), kn = track.items.filter(it => (m[it.id] || 0) >= KNOWN_AT).length;
  app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2><p class="legend">${esc(track.intro)}</p>
    <div class="taglegend">${Object.values(track.tags).map(t => `<div><strong>${t.icon} ${esc(t.n)}</strong> <span class="small">– ${esc(t.desc)}</span>${track.tagInfo && t.more ? ' ' + infoBtn(`${t.icon} ${t.n}`, track.tagInfo(t)) : ''}</div>`).join('')}</div>
    <div class="quizzes"></div>`;
  app.querySelector('.back').onclick = showHome;
  if (typeof track.onShow === 'function') track.onShow(track);   // t.ex. genvägar till närliggande spår
  app.querySelector('.quizzes').appendChild(card(`<strong>${track.icon} ${esc(track.play)}</strong><small>${track.items.length} st · ${kn} klarade</small>
    <div class="progress"><div style="width:${Math.round(100 * kn / track.items.length)}%"></div></div>`, () => playTag(track, () => showTagTrack(track))));
}

function playTag(track, onBack) {
  stopTimer();
  const m = Store.known(track.id);
  const round = shuffle([...track.items]).sort((a, b) => ((m[a.id] || 0) >= KNOWN_AT) - ((m[b.id] || 0) >= KNOWN_AT)).slice(0, TAG_ROUND), results = [];
  let i = 0;
  app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>${track.icon} ${esc(track.play)} <small class="lvl" id="tgsc"></small></h2><div class="dots" id="dots"></div><div id="tgst"></div>`;
  app.querySelector('.back').onclick = onBack;
  const st = app.querySelector('#tgst');
  const dots = () => app.querySelector('#dots').innerHTML = round.map((_, k) => `<span class="fdot ${k < results.length ? (results[k] ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('');
  function show() {
    dots();
    const it = round[i], chosen = new Set();
    let tagsOk = null;
    st.innerHTML = `<div class="tagitem">${it.e ? `<span class="tagemo">${it.e}</span>` : ''}${it.parts ? `<div class="claim" id="tparts">”${it.parts.map((p, k) => `<span class="cpart" data-k="${k}">${esc(p)}</span>`).join('')}”</div>` : `<strong>${esc(it.n)}</strong>`}</div>
      <p class="center">${esc(track.ask)}</p>
      <div class="tagbtns">${Object.entries(track.tags).map(([k, t]) => `<button class="tagbtn" data-t="${k}">${t.icon} ${esc(t.n)}</button>`).join('')}</div>
      <p class="center"><button class="btn" id="tgcheck">Kontrollera</button></p><div id="tgmsg"></div>`;
    st.querySelectorAll('.tagbtn').forEach(b => b.onclick = () => { if (tagsOk !== null) return; chosen.has(b.dataset.t) ? chosen.delete(b.dataset.t) : chosen.add(b.dataset.t); b.classList.toggle('on'); });
    const finishItem = ok => {
      results.push(ok);
      app.querySelector('#tgsc').textContent = `${results.filter(Boolean).length}/${round.length}`;
      st.querySelector('#tgmsg').insertAdjacentHTML('beforeend', `<div class="rnote ${ok ? 'ok' : ''}">${esc(it.why)}<br><button class="btn" id="tgn">${i + 1 < round.length ? 'Nästa →' : 'Se resultatet →'}</button></div>`);
      const nb = st.querySelector('#tgn'); nb.focus();
      nb.onclick = () => { i++; i < round.length ? show() : finish(); };
    };
    st.querySelector('#tgcheck').onclick = () => {
      if (tagsOk !== null) return;
      const right = new Set(it.tags);
      tagsOk = right.size === chosen.size && [...right].every(t => chosen.has(t));
      st.querySelectorAll('.tagbtn').forEach(b => { b.disabled = true; const t = b.dataset.t; b.classList.add(right.has(t) ? (chosen.has(t) ? 'ok' : 'missed') : chosen.has(t) ? 'bad' : 'off'); });
      st.querySelector('#tgcheck').remove();
      st.querySelector('#tgmsg').innerHTML = `<div class="rnote ${tagsOk ? 'ok' : 'bad'}"><strong>${tagsOk ? '✅ Rätt!' : '❌ Inte riktigt.'}</strong> ${it.tags.map(t => `${track.tags[t].icon} ${esc(track.tags[t].n)}`).join(' + ')}${tagsOk ? '' : ' <span class="small">(streckade = missade, röda = stämmer inte)</span>'}${track.extra ? track.extra(it) : ''}</div>`;
      if (!it.parts) return finishItem(tagsOk);
      // Steg 2: var sitter det?
      st.querySelector('#tgmsg').insertAdjacentHTML('beforeend', `<p class="center"><strong>👆 ${esc(track.where)}</strong></p>`);
      const parts = st.querySelectorAll('#tparts .cpart');
      parts.forEach(p => { p.classList.add('pick'); p.onclick = () => {
        parts.forEach(x => { x.onclick = null; x.classList.remove('pick'); });
        const ok = +p.dataset.k === it.punch;
        parts[it.punch].classList.add('hit'); if (!ok) p.classList.add('miss');
        st.querySelector('#tgmsg').insertAdjacentHTML('beforeend', `<div class="rnote ${ok ? 'ok' : 'bad'}">${ok ? '✅ Precis där!' : '❌ Det vänder i den markerade delen.'}</div>`);
        finishItem(tagsOk && ok);
      }; });
    };
  }
  function finish() {
    dots();
    const score = results.filter(Boolean).length;
    Store.updateWords(track.id, round.map((it, k) => ({ key: it.id, ok: results[k] })));
    Store.addAttempt({ quiz: track.id, title: `${track.icon} ${track.name}`, at: new Date().toISOString(), score, total: round.length, secs: 0, missed: [] });
    st.innerHTML = `<div class="result"><strong>${score === round.length ? '🎉 Alla rätt!' : 'Klart!'}</strong> ${score} av ${round.length} helt rätt<br><button class="btn" id="again">Kör igen</button></div>`;
    st.querySelector('#again').onclick = () => playTag(track, onBack);
  }
  show();
}
