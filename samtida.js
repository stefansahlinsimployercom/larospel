// ⏳ Samtida? – vem eller vad fanns samtidigt? Blandar historiska personer (levnadsår, quizzes/personer.js)
// och historiens händelser. Rätt svar överlappar i tid; fel svar ligger minst 80 år ifrån.
// Använder TRACKS, Store, esc, card, shuffle, stopTimer, fmtYear? (egen yr()).

const CT_ROUND = 8;
const ctYr = y => (y < 0 ? `${-y} f.Kr.` : String(y));
const ctSpan = x => (x.from === x.to ? ctYr(x.from) : `${ctYr(x.from)}–${ctYr(x.to)}`);
function ctItems(track) {
  const ev = (track._base || track.categories).flatMap(c => c.events.map(e => ({ n: e.e, from: e.y, to: e.y, ev: true })));
  return [...(window.PERSONS || []).map(p => ({ ...p, person: true })), ...ev];
}
// Samtida = tidsintervallen överlappar (händelser räknas som samtida om de ligger högst 15 år isär)
const ctOverlap = (a, b) => { const pad = a.ev && b.ev ? 15 : 0; return a.from - pad <= b.to && b.from - pad <= a.to; };
const ctFar = (a, b) => b.from > a.to + 80 || b.to < a.from - 80;
function contempCard(track, back) {
  return card(`<strong>⏳ Samtida?</strong><small>Vem eller vad fanns samtidigt? Personer och händelser blandat</small>`, () => playContemp(track, back));
}

function playContemp(track, onBack) {
  stopTimer();
  const all = ctItems(track), qs = [];
  for (const a of shuffle([...all])) {
    if (qs.length >= CT_ROUND) break;
    const right = shuffle(all.filter(b => b !== a && b.n !== a.n && ctOverlap(a, b)));
    const wrong = shuffle(all.filter(b => ctFar(a, b)));
    if (right.length && wrong.length >= 3) qs.push({ a, right: right[0], opts: shuffle([right[0], ...wrong.slice(0, 3)]) });
  }
  const results = [];
  let i = 0;
  app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>⏳ Samtida? <small class="lvl" id="ctsc"></small></h2><div class="dots" id="dots"></div><div id="ctst"></div>`;
  app.querySelector('.back').onclick = onBack;
  const st = app.querySelector('#ctst');
  const dots = () => app.querySelector('#dots').innerHTML = qs.map((_, k) => `<span class="fdot ${k < results.length ? (results[k] ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('');
  const label = x => `${x.person ? '👤' : '📜'} ${esc(x.n)}`;
  function show() {
    dots();
    const q = qs[i];
    st.innerHTML = `<p class="center" style="font-size:1.15rem">Vem eller vad fanns samtidigt som<br><strong>${label(q.a)}</strong>?</p>
      <div class="vopts col">${q.opts.map((o, k) => `<button class="vopt" data-k="${k}">${label(o)}</button>`).join('')}</div><div id="ctmsg"></div>`;
    st.querySelectorAll('.vopt').forEach(b => b.onclick = () => {
      const pick = q.opts[+b.dataset.k], ok = pick === q.right;
      results.push(ok);
      st.querySelectorAll('.vopt').forEach((x, k) => { x.disabled = true; x.innerHTML += ` <span class="small">(${ctSpan(q.opts[k])})</span>`; if (q.opts[k] === q.right) x.classList.add('ok'); else if (x === b) x.classList.add('bad'); });
      app.querySelector('#ctsc').textContent = `${results.filter(Boolean).length}/${qs.length}`;
      st.querySelector('#ctmsg').innerHTML = `<div class="rnote ${ok ? 'ok' : 'bad'}"><strong>${ok ? '✅ Rätt!' : '❌ Inte samtida.'}</strong>
        ${label(q.a)}: ${ctSpan(q.a)} · ${label(q.right)}: ${ctSpan(q.right)}
        <br><button class="btn" id="ctn">${i + 1 < qs.length ? 'Nästa →' : 'Se resultatet →'}</button></div>`;
      const nb = st.querySelector('#ctn'); nb.focus();
      nb.onclick = () => { i++; i < qs.length ? show() : finish(); };
    });
  }
  function finish() {
    dots();
    const score = results.filter(Boolean).length;
    Store.updateWords('historia/samtida', qs.map((q, k) => ({ key: q.a.n, ok: results[k] })));
    Store.addAttempt({ quiz: 'historia/samtida', title: '⏳ Samtida?', at: new Date().toISOString(), score, total: qs.length, secs: 0, missed: [] });
    st.innerHTML = `<div class="result"><strong>${score === qs.length ? '🎉 Alla rätt!' : 'Klart!'}</strong> ${score} av ${qs.length} rätt<br><button class="btn" id="again">Kör igen</button></div>`;
    st.querySelector('#again').onclick = () => playContemp(track, onBack);
  }
  show();
}
