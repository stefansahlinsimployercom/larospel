// 🔤 Fyll i rutorna (speltyp: boxes) – som Sporcles "fyll i rutorna": varje ord har sin egen ruta och sitt eget svar, så stavningen
// bedöms mot just det ordet (till skillnad från skrivlistor där man skriver var som helst). Passar ihop med stavningstoleransen (fuzzy.js):
// rätt, 🟡 nära (med de missade bokstäverna understrukna) eller fel. Källor: ordlistorna i Språk (sv → valt språk) och frågesporterna med listor.
// Använder Store, Fuzzy, answersFor (lang.js), alts, esc, shuffle, stopTimer, showHome, app, card, KNOWN_AT, sfx.
(() => {
  const track = { id: 'fyllirutor', name: 'Fyll i rutorna', icon: '🔤', type: 'boxes', fills: [{ id: 'ord' }, { id: 'lista' }] };
  (window.TRACKS ||= []).push(track);
  const NOSCRIPT = new Set(['sv', 'ru', 'zh']);   // skriftsystem som inte går att skriva rakt in här

  const langs = () => { const sp = TRACKS.find(t => t.id === 'sprak'); return sp ? Object.entries(sp.languages).filter(([k]) => !NOSCRIPT.has(k)) : []; };
  const wordSets = lang => { const sp = TRACKS.find(t => t.id === 'sprak'); return sp ? sp.categories.filter(c => (c.words || []).filter(w => w.sv && w[lang]).length >= 6) : []; };
  const listQuizzes = () => TRACKS.filter(t => !t.type && t.quizzes && !t.secret).flatMap(t => t.quizzes.filter(q => q.items && q.items.length >= 5 && q.items.length <= 60).map(q => ({ ...q, _t: t })));

  function show() {
    stopTimer();
    const L = langs(); let src = 'ord', lang = (L.find(([k]) => k === 'en') || L[0] || ['en'])[0], n = 15;
    app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2>
      <p class="legend">Varje ruta har sitt eget ord. Skriv svaret i rutan (Enter hoppar till nästa) och tryck <b>Rätta</b>. Du måste alltså stå på <i>just det</i> ordet – men med snäll stavning räcker det att vara nära, och facit visar vilka bokstäver du missade.</p>
      <div class="bar fbar"><label>Källa <select id="fsrc"><option value="ord">Ordlistor (svenska → språk)</option><option value="lista">Frågesporter med listor</option></select></label>
      <span id="fopts"></span> ${Fuzzy.picker()} <button class="btn" id="fgo">Starta</button></div><div id="fgame"></div>`;
    app.querySelector('.back').onclick = showHome;
    const opts = app.querySelector('#fopts'), srcSel = app.querySelector('#fsrc');
    const paint = () => {
      src = srcSel.value;
      if (src === 'ord') {
        opts.innerHTML = `<label>Språk <select id="flang">${L.map(([k, nm]) => `<option value="${k}" ${k === lang ? 'selected' : ''}>${esc(nm)}</option>`).join('')}</select></label>
          <label>Kategori <select id="fcat"></select></label> <label>Antal <select id="fn">${[10, 15, 20, 30].map(x => `<option ${x === n ? 'selected' : ''}>${x}</option>`).join('')}</select></label>`;
        const fillCats = () => { lang = opts.querySelector('#flang').value;
          opts.querySelector('#fcat').innerHTML = `<option value="*">🎲 Blandat ur alla</option>` + wordSets(lang).map(c => `<option value="${esc(c.id)}">${esc((c.icon || '') + ' ' + c.name)}</option>`).join(''); };
        opts.querySelector('#flang').onchange = fillCats; fillCats();
      } else {
        const qs = listQuizzes();
        opts.innerHTML = `<label>Lista <select id="fq">${qs.map((q, i) => `<option value="${i}">${esc((q.title || q.id).replace(/<[^>]+>/g, '').slice(0, 70))} (${q.items.length})</option>`).join('')}</select></label>`;
      }
    };
    srcSel.onchange = paint; paint(); Fuzzy.wire(app);
    app.querySelector('#fgo').onclick = () => {
      let items, title, pk;
      if (src === 'ord') {
        const cat = opts.querySelector('#fcat').value; n = +opts.querySelector('#fn').value; lang = opts.querySelector('#flang').value;
        const pool = (cat === '*' ? wordSets(lang).flatMap(c => c.words.map(w => ({ ...w, _c: c.id }))) : wordSets(lang).find(c => c.id === cat).words.map(w => ({ ...w, _c: cat }))).filter(w => w.sv && w[lang]);
        const m = Store.known('fyllirutor/' + lang);
        const unk = shuffle(pool.filter(w => (m[w.sv] || 0) < KNOWN_AT)), kn = shuffle(pool.filter(w => (m[w.sv] || 0) >= KNOWN_AT));
        items = unk.concat(kn).slice(0, n).map(w => ({ q: alts(w.sv)[0], a: answersFor(lang, w[lang]), key: w.sv }));
        title = `Ord → ${(L.find(([k]) => k === lang) || [0, lang])[1]}`; pk = 'fyllirutor/' + lang;
      } else {
        const qz = listQuizzes()[+opts.querySelector('#fq').value];
        items = shuffle(qz.items.slice()).map(it => ({ q: it.q, a: [].concat(it.a), key: it.q, show: it.show }));
        title = (qz.title || qz.id).replace(/<[^>]+>/g, ''); pk = 'fyllirutor/lista/' + qz.id;
      }
      play(items, title, pk);
    };
  }

  function play(items, title, pk) {
    const g = app.querySelector('#fgame'); app.querySelector('.bar').style.display = 'none';
    g.innerHTML = `<h3>${esc(title)}</h3><p class="small">${Fuzzy.picker()} <span class="muted">(kan ändras medan du spelar)</span></p>
      <div class="fgrid">${items.map((it, i) => `<label class="fbox" id="fb${i}"><span class="fq">${esc(it.q)}</span><input type="text" id="fi${i}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="${i + 1 < items.length ? 'next' : 'done'}"><span class="fres"></span></label>`).join('')}</div>
      <p><button class="btn" id="fcheck">Rätta</button></p><div id="fresult"></div>`;
    Fuzzy.wire(g);
    const inputs = items.map((_, i) => g.querySelector('#fi' + i));
    inputs.forEach((inp, i) => inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); (inputs[i + 1] || g.querySelector('#fcheck')).focus(); } }));
    inputs[0].focus();
    g.querySelector('#fcheck').onclick = () => {
      const lvl = Fuzzy.level(); let ex = 0, nr = 0, miss = [];
      const res = items.map((it, i) => { const v = inputs[i].value.trim(), r = v ? Fuzzy.grade(v, it.a, lvl) : { tier: 'wrong' }; inputs[i].disabled = true;
        const box = g.querySelector('#fb' + i), shown = it.show || it.a[0];
        box.classList.add(r.tier === 'exact' ? 'fok' : r.tier === 'near' ? 'fnear' : 'fbad');
        box.querySelector('.fres').innerHTML = r.tier === 'exact' ? '✅' : r.tier === 'near' ? `🟡 <b>${Fuzzy.mark(v, r.ans)}</b>` : `❌ <b>${esc(shown)}</b>`;
        if (r.tier === 'exact') ex++; else if (r.tier === 'near') nr++; else miss.push({ q: it.q, a: shown });
        return { key: it.key, ok: r.tier === 'exact' }; });
      Store.updateWords(pk, res);
      Store.addAttempt({ quiz: pk, title: '🔤 ' + title, at: new Date().toISOString(), score: ex, total: items.length, secs: 0, missed: miss });
      try { ex === items.length ? sfx(true, true) : ex + nr >= items.length / 2 ? sfx(true) : sfx(false); } catch {}
      const pts = ex + nr * 0.5;
      g.querySelector('#fcheck').hidden = true;
      g.querySelector('#fresult').innerHTML = `<div class="result"><strong>${ex === items.length ? '🎉 Allt rätt!' : 'Klart!'}</strong> ${ex} rätt${nr ? `, ${nr} nära 🟡 (räknas som halv)` : ''}, ${miss.length} fel – ${pts} av ${items.length} poäng.
        <p class="small muted">${nr ? '🟡 räknas inte som kunnat ord förrän du skrivit det exakt. ' : ''}Understrukna bokstäver är de du missade.</p>
        <p><button class="btn" id="fagain">Spela igen</button> <button class="link" id="fback">Ändra urval</button></p></div>`;
      g.querySelector('#fagain').onclick = () => app.querySelector('#fgo').click(); g.querySelector('#fback').onclick = show;
    };
  }

  const base = window.showTrackPage;
  window.showTrackPage = function (t) {
    if (t && t.type === 'boxes') { stopTimer(); if (typeof setScene === 'function') setScene(t.id); return show(); }
    return base.apply(this, arguments);
  };
})();
