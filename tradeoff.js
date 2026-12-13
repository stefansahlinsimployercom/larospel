// 🧭 Avvägningar (speltyp: tradeoff) – "Vilket verktyg bör man välja när …?" för utvecklare och IT-projektfolk.
// Varje fall är ett scenario med förutsättningar och 3–4 alternativ. Varje alternativ bedöms som bäst / funkar men / dåligt i just det läget,
// med en förklaring av AVVÄGNINGEN, och fallet slutar med en tumregel. Innehållet ligger i quizzes/devval-*.js (window.DEVVAL.push({id,name,icon,desc,cases:[{q,opts:[{n,v,why}],lesson}]})).
// Laddas efter innehållsfilerna och före privat.js. Använder Store, KNOWN_AT, shuffle, esc, card, stopTimer, showHome, app.
(() => {
  const packs = window.DEVVAL || [];
  (window.TRACKS ||= []).push({ id: 'devval', name: 'Vilket verktyg? Avvägningar för utvecklare', icon: '🧭', type: 'tradeoff', packs });
  // Material: samma motor, eget spår (innehåll i quizzes/matval-*.js, window.MATVAL)
  const matpacks = (window.MATVAL || []).map(p => Object.assign(p, { ns: 'matval' }));
  if (matpacks.length) (window.TRACKS ||= []).push({ id: 'matval', name: 'Vilket material? Avvägningar', icon: '🧱', type: 'tradeoff', packs: matpacks, legend: 'Ett krav – vilket material är bäst just här? Det finns sällan ett material som är bäst på allt, så varje alternativ förklaras: vad du vinner och vad du betalar (vikt, pris, hållfasthet, korrosion, värme).' });
  const ROUND = 8;
  const LV = { best: ['✅', 'Bäst här', 'tobest'], ok: ['🟡', 'Funkar, men …', 'took'], bad: ['❌', 'Dåligt här', 'tobad'] };
  const pk = p => (p.ns || 'devval') + '/' + p.id;
  const prog = p => { const m = Store.known(pk(p)); return { known: p.cases.filter(c => (m[c.q] || 0) >= KNOWN_AT).length, total: p.cases.length }; };

  function showPacks(track) {
    stopTimer();
    app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2>
      <p class="legend">${track.legend || 'Ett scenario – vilket verktyg eller upplägg är bäst <b>just här</b>? Det finns sällan ett rätt svar för alla lägen, så varje alternativ förklaras: vad du vinner och vad du betalar. Bra som uppvärmning inför intervjuer eller som repetition i jobbet.'}</p><div class="quizzes"></div>`;
    app.querySelector('.back').onclick = showHome;
    const box = app.querySelector('.quizzes');
    track.packs.forEach(p => { const g = prog(p);
      box.appendChild(card(`<strong>${p.icon} ${esc(p.name)}</strong><small>${p.cases.length} fall · ${g.known === g.total ? '✅ Du kan alla' : g.known + '/' + g.total + ' kan du'}</small><small class="muted">${esc(p.desc || '')}</small>
        <div class="progress"><div style="width:${Math.round(100 * g.known / g.total)}%"></div></div>`, () => play(track, p))); });
  }

  function play(track, pack) {
    stopTimer();
    const m = Store.known(pk(pack));
    let pool = shuffle(pack.cases.slice());
    const unk = pool.filter(c => (m[c.q] || 0) < KNOWN_AT), kn = pool.filter(c => (m[c.q] || 0) >= KNOWN_AT);
    const items = shuffle(unk.concat(kn).slice(0, ROUND));   // okända först, sedan fylls rundan på
    const res = []; let i = 0;
    app.innerHTML = `<button class="back">← ${track.name}</button><h2>${pack.icon} ${esc(pack.name)}</h2><div class="dots" id="dots"></div><div id="stage"></div>`;
    app.querySelector('.back').onclick = () => { document.removeEventListener('keydown', onKey); showPacks(track); };
    const dots = () => app.querySelector('#dots').innerHTML = items.map((_, k) => `<span class="dot ${k < res.length ? (res[k].v === 'best' ? 'ok' : res[k].v === 'ok' ? 'half' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('');
    const onKey = e => { if (!document.body.contains(app.querySelector('#stage'))) { document.removeEventListener('keydown', onKey); return; }
      const b = app.querySelectorAll('.tooption:not([disabled])')[+e.key - 1]; if (b) b.click(); else if (e.key === 'Enter') app.querySelector('#tonext')?.click(); };
    document.addEventListener('keydown', onKey);
    function show() {
      if (i >= items.length) return finish();
      const c = items[i], opts = shuffle(c.opts.slice()); dots();
      app.querySelector('#stage').innerHTML = `<div class="toq"><small>Fall ${i + 1} av ${items.length}</small><p>${esc(c.q)}</p></div>
        <div class="toopts">${opts.map((o, k) => `<button class="tooption" data-k="${k}"><span class="tokey">${k + 1}</span><b>${esc(o.n)}</b></button>`).join('')}</div><div id="tofb"></div>`;
      app.querySelectorAll('.tooption').forEach((b, k) => b.onclick = () => answer(c, opts, k));
    }
    function answer(c, opts, k) {
      const v = opts[k].v; res.push({ c, v, picked: opts[k].n });
      app.querySelectorAll('.tooption').forEach((b, j) => { const o = opts[j], L = LV[o.v] || LV.ok; b.disabled = true; b.classList.add(L[2]); if (j === k) b.classList.add('topicked');
        b.insertAdjacentHTML('beforeend', `<span class="tobadge">${L[0]} ${L[1]}${j === k ? ' · ditt val' : ''}</span><span class="towhy">${esc(o.why)}</span>`); });
      app.querySelector('#tofb').innerHTML = `<div class="tolesson">💡 <b>Tumregel:</b> ${esc(c.lesson || '')}</div>
        <p><button class="btn" id="tonext">${i + 1 >= items.length ? 'Visa resultat' : 'Nästa fall →'}</button></p>`;
      try { v === 'best' ? sfx(true) : sfx(false); } catch {}
      dots(); app.querySelector('#tonext').onclick = () => { i++; show(); };
      app.querySelector('#tonext').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    function finish() {
      document.removeEventListener('keydown', onKey);
      const best = res.filter(r => r.v === 'best').length, pts = res.reduce((s, r) => s + (r.v === 'best' ? 2 : r.v === 'ok' ? 1 : 0), 0);
      const fresh = Store.updateWords(pk(pack), res.map(r => ({ key: r.c.q, ok: r.v === 'best' })));
      Store.addAttempt({ quiz: pk(pack), title: `${pack.icon} ${pack.name}`, at: new Date().toISOString(), score: best, total: res.length, secs: 0,
        missed: res.filter(r => r.v !== 'best').map(r => ({ q: r.c.q.slice(0, 120), a: (r.c.opts.find(o => o.v === 'best') || {}).n })) });
      const miss = res.filter(r => r.v !== 'best');
      app.querySelector('#dots').innerHTML = '';
      app.querySelector('#stage').innerHTML = `<div class="result"><strong>${best === res.length ? '🎉 Bästa valet varje gång!' : 'Klart!'}</strong> ${best} av ${res.length} bästa val · ${pts} av ${res.length * 2} poäng.${fresh ? `<br>📚 ${fresh} nya fall som du nu kan!` : ''}
        ${miss.length ? `<h4>Värt att repetera</h4><ul class="misslist">${miss.map(r => `<li><b>${esc(r.c.q)}</b><br>Du valde <b>${esc(r.picked)}</b> (${LV[r.v][1].toLowerCase()}) – bäst här: <b>${esc((r.c.opts.find(o => o.v === 'best') || {}).n)}</b><br><span class="small">💡 ${esc(r.c.lesson || '')}</span></li>`).join('')}</ul>` : ''}
        <p><button class="btn" id="toagain">Spela igen</button> <button class="link" id="toback">Alla set</button></p></div>`;
      app.querySelector('#toagain').onclick = () => play(track, pack); app.querySelector('#toback').onclick = () => showPacks(track);
    }
    show();
  }

  const base = window.showTrackPage;
  window.showTrackPage = function (track) {
    if (track && track.type === 'tradeoff') { stopTimer(); if (typeof setScene === 'function') setScene(track.id); return showPacks(track); }
    return base.apply(this, arguments);
  };
})();
