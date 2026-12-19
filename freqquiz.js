// 🔢 De N vanligaste orden: frekvensordnade ordlistor (FREQ_WORDS, t.ex. quizzes/vanligaste-pt.js) spelas i block om 50.
// Ord som redan finns i spelets andra ordlistor delar progress med dem (samma nyckel) – kan du ordet där kan du det här.
// Dessutom: ℹ️-märkning och "Så räknas det" på Språks infoverktyg (📊 🎯 📖), som inte är quiz.
// Laddas efter freq.js och textcover.js. Använder TRACKS, Store, KNOWN_AT, getPair, wordKey, pairKey, alts, buildVocabQuiz,
// startVocab, answersFor, dispWord, card, esc, shuffle, stopTimer.
(() => {
  const BLOCK = 50;
  const strip = s => String(s).replace(/\s*\[[^\]]*\]/g, '').trim();            // ledtråd bort (för svar)
  const hint = s => String(s).replace(/\[([^\]]*)\]/g, (_, x) => '(' + x.replace(/\//g, ', ') + ')').trim();          // ledtråd som (…) (för frågan)
  const low = s => alts(strip(s))[0].toLowerCase();

  // Listor vars språk finns i ämnet (t.ex. portugisiska i Språk)
  function listsFor(track) {
    const F = window.FREQ_WORDS || {};
    return Object.keys(F).filter(b => track.languages && track.languages[b]).map(base => {
      const L = F[base];
      L.parsed ||= L.rows.trim().split('\n').map((r, i) => { const p = r.split('=').map(x => x.trim()); const o = { rank: i + 1 }; L.langs.forEach((c, k) => { o[c] = p[k]; }); return o; });
      return { base, rows: L.parsed, langs: L.langs.filter(c => track.languages[c]) };
    });
  }
  // Riktning för listan: sparas per lista. Standard = ämnets språkpar om det innehåller listans språk, annars svenska → listans språk.
  function freqDir(track, fl) {
    const saved = Store.getSetting(`freqdir-${track.id}-${fl.base}`), ok = d => d && fl.langs.includes(d.from) && fl.langs.includes(d.to) && d.from !== d.to && [d.from, d.to].includes(fl.base);
    if (ok(saved)) return saved;
    const p = getPair(track);
    if (ok(p)) return p;
    const other = fl.langs.includes(p.from) && p.from !== fl.base ? p.from : fl.langs.find(c => c !== fl.base);
    return { from: other, to: fl.base };
  }

  // Nyckel per ord: ordets plats i en befintlig ordlista om det finns där, annars en egen
  function keysFor(track, base, rows) {
    const existing = new Map();
    track.categories.forEach(c => c.words.forEach(w => { if (w[base]) { const k = low(w[base]); if (!existing.has(k)) existing.set(k, wordKey(track, c, w)); } }));
    return rows.map(r => existing.get(low(r[base])) || `freq-${base}/${strip(r[base])}`);
  }

  function buildFreqQuiz(track, from, to, base, rows, keys, idx, title, full, onlyU) {
    const L = track.languages;
    const q = buildVocabQuiz(track, { id: 'freq-' + base, name: title, icon: '🔢', words: [rows[idx[0]]] }, from, to, false);
    // Samma fråga kan ha flera rätta svar ("är" → é, está, sou …): godkänn alla ord i listan med samma fråga
    const same = new Map();
    rows.forEach(r => { const k = low(r[from]); (same.get(k) || same.set(k, []).get(k)).push(r); });
    q.items = shuffle([...idx]).map(i => {
      const r = rows[i], a = [...new Set(same.get(low(r[from])).flatMap(x => answersFor(to, strip(x[to]))))];
      return {
        q: alts(hint(r[from])).slice(0, 2).map(x => dispWord(from, x)).join(' / '), a, show: dispWord(to, alts(strip(r[to]))[0]), tile: alts(strip(r[to]))[0], key: keys[i],
        info: Object.entries(L).filter(([c]) => r[c]).map(([c, n]) => `<p><strong>${esc(n)}:</strong> ${esc(alts(hint(r[c])).join(' / '))}</p>`).join('') + `<p class="small">#${r.rank} bland de vanligaste orden på ${esc(L[base].toLowerCase())}</p>`,
      };
    });
    q.title = q.baseTitle = `🔢 ${title}: ${L[from]} → ${L[to]}`;
    q.id = `${track.id}/freq-${base}/${from}-${to}`;
    q.time = Math.max(30, q.items.length * 6);
    // Rutan "Bara ord jag inte kan" i quizet: bygg om med eller utan de ord man redan kan (full = hela blocket)
    q.only = !!onlyU;
    q.rebuild = o => {
      const mm = Store.known(pairKey(track, from, to)), all = full || idx, left = all.filter(i => (mm[keys[i]] || 0) < KNOWN_AT);
      return buildFreqQuiz(track, from, to, base, rows, keys, o && left.length ? left : all, title, all, o);
    };
    return q;
  }

  function showFreqQuiz(track, base) {
    stopTimer();
    const L = track.languages, all = listsFor(track), fl = all.find(x => x.base === base) || all[0];
    if (!fl) return showTrack(track);
    const { from, to } = freqDir(track, fl);
    const { rows } = fl; base = fl.base;
    const keys = keysFor(track, base, rows), m = Store.known(pairKey(track, from, to));
    const kan = i => (m[keys[i]] || 0) >= KNOWN_AT;
    const nKan = rows.filter((_, i) => kan(i)).length, shared = keys.filter(k => !k.startsWith('freq-')).length;
    const blocks = []; for (let s = 0; s < rows.length; s += BLOCK) blocks.push([s, Math.min(rows.length, s + BLOCK)]);
    const onlyU = Store.getSetting('onlyUnknown') !== false;
    const play = (idx, title, full) => startVocab(buildFreqQuiz(track, from, to, base, rows, keys, idx, title, full || idx, onlyU && full && full.length !== idx.length), () => showFreqQuiz(track, base));
    app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>🔢 De ${rows.length} vanligaste orden på ${esc(L[base].toLowerCase())}</h2>
      <p class="legend">Börja med de ord som används mest – de första 100 orden täcker ungefär hälften av allt vi säger. Spela ett block i taget.
      ${shared} av orden finns också i spelets andra ordlistor – kan du dem där räknas de redan här, och tvärtom.</p>
      <p><label>Riktning: <select id="fqdir">${fl.langs.filter(c => c !== base).flatMap(c => [[c, base], [base, c]]).map(([f, t]) => `<option value="${f}-${t}" ${f === from && t === to ? 'selected' : ''}>${esc(L[f])} → ${esc(L[t])}</option>`).join('')}</select></label>
        <span class="small">Progressen räknas per riktning, precis som i de andra ordlistorna.</span></p>
      ${knownRuleHtml()}
      <p><label class="check"><input type="checkbox" id="fqonly" ${onlyU ? 'checked' : ''}> Träna bara ord jag inte kan</label></p>
      <div class="gstats"><div class="gstat"><span>🧠</span><strong>${nKan} / ${rows.length}</strong><small>av de vanligaste orden kan du</small></div></div>
      <p><button class="btn" id="fqnext">🎯 Nästa 20 vanliga ord jag inte kan</button></p>
      <div class="quizzes" id="fqblocks"></div>
      <p class="small">Ordningen kommer från <a href="https://github.com/hermitdave/FrequencyWords" target="_blank" rel="noopener">FrequencyWords</a> (Hermit Dave, filmundertexter, CC BY-SA 4.0) – därför mycket talspråk. Ord i (parentes) i frågan är ledtrådar och behöver inte skrivas i svaret.</p>`;
    app.querySelector('.back').onclick = () => showTrack(track);
    app.querySelector('#fqonly').onchange = e => { Store.setSetting('onlyUnknown', e.target.checked); showFreqQuiz(track, base); };
    app.querySelector('#fqdir').onchange = e => { const [f, t] = e.target.value.split('-'); Store.setSetting(`freqdir-${track.id}-${base}`, { from: f, to: t }); showFreqQuiz(track, base); };
    const box = app.querySelector('#fqblocks');
    blocks.forEach(([a, b]) => {
      const idx = Array.from({ length: b - a }, (_, k) => a + k), k = idx.filter(kan).length, pct = Math.round(100 * k / idx.length);
      box.appendChild(card(`<strong>${a + 1}–${b}</strong><small>${k}/${idx.length} ord kan du${k === idx.length ? ' ✅' : ''}</small><div class="progress"><div style="width:${pct}%"></div></div>`,
        () => { const left = idx.filter(i => !kan(i)); play(onlyU && left.length ? left : idx, `De vanligaste orden ${a + 1}–${b}`, idx); }));
    });
    app.querySelector('#fqnext').onclick = () => {
      const left = rows.map((_, i) => i).filter(i => !kan(i)).slice(0, 20);
      if (!left.length) return alert('Du kan alla ord i listan! 🎉');
      play(left, `Nästa vanliga ord (#${left[0] + 1}–)`);
    };
  }
  window.showFreqQuiz = showFreqQuiz;

  // Infoverktygen: ℹ️-märkning + förklaring av hur det räknas
  const INFO = {
    '📊': 'Så räknas det: varje ord i spelets ordlistor slås upp i en frekvenslista med de 50 000 vanligaste orden i filmundertexter. <em>Täckning</em> = hur stor andel av alla ord i undertexterna som utgörs av orden du kan (vanliga ord väger tungt – "e" och "que" står för flera procent var). Ett ord räknas som <em>kan</em> enligt regeln: 2 rätt i rad, eller rätt redan första gången du ser det. <em>Nivån</em> är en grov tumregel efter antal ord du kan (~500 ≈ A1 … ~8 000 ≈ C1), inte ett riktigt prov.',
    '🎯': 'Så räknas det: texten delas upp i ord, och varje ord jämförs med hur vanligt det är i vanligt språk (frekvenslistan). Ord som är <em>mycket vanligare i din text än i vanligt språk</em> är typiska för just det ämnet och hamnar överst; de 150 allra vanligaste orden (och, att …) hoppas över. Inget sparas – det är ett verktyg för att hitta ord, inte ett quiz.',
    '📖': 'Så räknas det: varje ord i texten jämförs med spelets ordlistor för det språket. Böjningar matchas ungefär med enkla ändelseregler (katten → katt, running → run). Ett ord räknas som känt om du kan det i spelet (2 rätt i rad, eller rätt första gången). <em>Täckningen</em> är andelen av textens ord – upprepningar räknas – som du kan. Texten sparas inte och skickas ingenstans.',
  };
  const TAG = '<span class="infotag" title="Ett verktyg som visar information – inget quiz och ingen poäng">ℹ️ Info – inget quiz</span>';
  if (typeof freqCards === 'function') {
    const baseCards = freqCards;
    freqCards = function (track, box, from, to) {
      const before = box.children.length;
      baseCards(track, box, from, to);
      const added = [...box.children].slice(before);
      added.forEach(c => { const s = c.querySelector('strong'); if (s && INFO[[...s.textContent][0]]) { c.classList.add('infocard'); s.insertAdjacentHTML('afterend', TAG); } });
      const first = added.find(c => c.classList.contains('infocard'));
      if (first) first.insertAdjacentHTML('beforebegin', '<div class="infolegend small">ℹ️ = informationsverktyg: de visar statistik eller analyserar en text du klistrar in. De är inga quiz och ger ingen poäng – öppna dem för att se hur det räknas.</div>');
      listsFor(track).forEach(fl => {
        const c = card(`<strong>🔢 De ${fl.rows.length} vanligaste orden – ${esc(track.languages[fl.base].toLowerCase())}</strong><small>I frekvensordning, 50 ord i taget. Ord du redan kan i andra listor räknas in.</small>`, () => showFreqQuiz(track, fl.base));
        const lg = box.querySelector('.infolegend');
        lg ? box.insertBefore(c, lg) : box.appendChild(c);
      });
    };
  }
  const explain = (name, emoji) => {
    const orig = window[name]; if (typeof orig !== 'function') return;
    window[name] = function () {
      const r = orig.apply(this, arguments);
      app.querySelector('h2')?.insertAdjacentHTML('afterend', `<details class="howcalc" open><summary>ℹ️ Det här är ett informationsverktyg – inget quiz. Så räknas det</summary><p>${INFO[emoji]}</p></details>`);
      return r;
    };
  };
  explain('showFreq', '📊'); explain('showGoalWords', '🎯'); explain('showTextCover', '📖');
})();
