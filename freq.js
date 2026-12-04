// 📊 Ordfrekvens, "de vanligaste orden först", uppskattad nivå – och 🎯 ordförråd för ett mål (klistra in en text).
// Frekvenslistorna hämtas bara när vyn öppnas: FrequencyWords (Hermit Dave), byggda på filmundertexter (OpenSubtitles), CC BY-SA 4.0.
// Använder TRACKS, Store, KNOWN_AT, getPair, wordKey, pairKey, alts, buildVocabQuiz, startVocab, card, esc, stopTimer.

const FREQ_CODE = { sv: 'sv', en: 'en', es: 'es', pt: 'pt', ru: 'ru', zh: 'zh_cn', de: 'de', fr: 'fr', it: 'it', da: 'da', nb: 'no', nl: 'nl', pl: 'pl' };
const freqCache = new Map();
async function loadFreq(lang) {
  if (freqCache.has(lang)) return freqCache.get(lang);
  const c = FREQ_CODE[lang]; if (!c) return null;
  const p = fetch(`https://raw.githubusercontent.com/hermitdave/FrequencyWords/master/content/2018/${c}/${c}_50k.txt`)
    .then(r => (r.ok ? r.text() : '')).then(t => {
      const rank = new Map(); let total = 0;
      t.split('\n').forEach((l, i) => { const [w, n] = l.trim().split(' '); if (w && !rank.has(w)) { rank.set(w, { r: i + 1, n: +n || 0 }); total += +n || 0; } });
      return rank.size ? { rank, total } : null;
    }).catch(() => null);
  freqCache.set(lang, p);
  return p;
}
const freqWord = (lang, w) => (lang === 'zh' ? alts(w)[0].split('|')[0] : alts(w)[0]).toLowerCase();
// Ungefärliga nivåer efter ordförråd (grov tumregel – på skoj, inte officiellt)
const FREQ_LEVELS = [[500, 'A1'], [1000, 'A2'], [2000, 'B1'], [4000, 'B2'], [8000, 'C1']];
const FREQ_CREDIT = '<p class="small">Ordfrekvens: <a href="https://github.com/hermitdave/FrequencyWords" target="_blank" rel="noopener">FrequencyWords</a> (Hermit Dave), byggd på filmundertexter – CC BY-SA 4.0.</p>';

// Två verktygskort längst ner på språksidan
function freqCards(track, box, from, to) {
  if (!FREQ_CODE[to]) return;
  box.appendChild(card(`<strong>📊 Vanligaste orden & nivå</strong><small>Hur vanliga är orden på ${track.languages[to].toLowerCase()}? Träna de vanligaste först.</small>`, () => showFreq(track)));
  box.appendChild(card(`<strong>🎯 Ordförråd för ett mål</strong><small>Klistra in en text eller undertexter – se vilka ord du behöver</small>`, () => showGoalWords(track)));
}

async function showFreq(track) {
  stopTimer();
  const { from, to } = getPair(track), L = track.languages;
  app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>📊 Vanligaste orden – ${esc(L[to])}</h2><div id="freqbody"><p>Hämtar frekvenslistan …</p></div>`;
  app.querySelector('.back').onclick = () => showTrack(track);
  const f = await loadFreq(to), body = app.querySelector('#freqbody');
  if (!body) return;
  if (!f) { body.innerHTML = '<p>Kunde inte hämta frekvenslistan just nu (kräver internet).</p>'; return; }
  const known = Store.known(pairKey(track, from, to));
  const all = track.categories.flatMap(c => c.words.filter(w => w[from] && w[to]).map(w => {
    const fw = f.rank.get(freqWord(to, w[to]));
    return { w, c, rank: fw ? fw.r : null, n: fw ? fw.n : 0, kan: (known[wordKey(track, c, w)] || 0) >= KNOWN_AT };
  }));
  const ranked = all.filter(x => x.rank).sort((a, b) => a.rank - b.rank);
  const cover = list => (Math.round(1000 * list.reduce((s, x) => s + x.n, 0) / f.total) / 10).toLocaleString('sv-SE');
  const nKan = all.filter(x => x.kan).length, lvl = FREQ_LEVELS.find(([n]) => nKan < n) || [Infinity, 'C2'];
  const prev = [...FREQ_LEVELS].reverse().find(([n]) => nKan >= n);
  body.innerHTML = `
    <div class="gstats">
      <div class="gstat"><span>🧠</span><strong>${nKan}</strong><small>ord du kan i spelet</small></div>
      <div class="gstat"><span>📖</span><strong>${cover(ranked.filter(x => x.kan))} %</strong><small>av vanlig talad text täcks av orden du kan</small></div>
      <div class="gstat"><span>🎮</span><strong>${cover(ranked)} %</strong><small>täcks av alla spelets ord</small></div>
      <div class="gstat"><span>🎓</span><strong>${prev ? prev[1] : '–'}</strong><small>uppskattad nivå (på skoj)</small></div>
    </div>
    <p class="small">🎓 Grov tumregel för ordförråd: ~500 ord ≈ A1, ~1 000 ≈ A2, ~2 000 ≈ B1, ~4 000 ≈ B2, ~8 000 ≈ C1. Riktiga nivåer mäter också hörförståelse, tal och skrivande – det här är bara en lekfull uppskattning.
      ${lvl[0] !== Infinity ? `Du har ${lvl[0] - nKan} ord kvar till ${lvl[1]}.` : ''}</p>
    <p><button class="btn" id="freqplay">🎯 Träna de 20 vanligaste orden du inte kan än</button></p>
    <h3>Spelets ord efter hur vanliga de är på ${esc(L[to].toLowerCase())}</h3>
    <div class="freqlist">${ranked.map(x => `<span class="chip ${x.kan ? 'known' : ''}" title="${esc(L[from])}: ${esc(alts(x.w[from])[0])}"><span class="frank">#${x.rank}</span> ${esc(alts(x.w[to])[0].split('|')[0])}</span>`).join(' ')}</div>
    ${FREQ_CREDIT}`;
  body.querySelector('#freqplay').onclick = () => {
    const pick = ranked.filter(x => !x.kan).slice(0, 20);
    if (!pick.length) return alert('Du kan redan alla spelets ord som finns i listan! 🎉');
    // Ett tillfälligt quiz – men progressen sparas på ordens vanliga platser
    const q = buildVocabQuiz(track, { id: 'vanligast', name: 'De vanligaste orden', icon: '📊', words: pick.map(x => x.w) }, from, to, false);
    const first = Object.keys(track.languages)[0], byWord = new Map(pick.map(x => [alts(x.w[first])[0], wordKey(track, x.c, x.w)]));
    q.items.forEach(it => { const k = byWord.get(it.key.slice(it.key.indexOf('/') + 1)); if (k) it.key = k; });   // orden blandas – matcha på ordet
    q.rebuild = null;
    startVocab(q, () => showFreq(track));
  };
}

// 🎯 Ordförråd för ett mål: vilka ord är typiska för just den här texten – och ovanliga i vanligt språk?
function showGoalWords(track) {
  stopTimer();
  const L = track.languages, { to } = getPair(track);
  app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>🎯 Ordförråd för ett mål</h2>
    <p class="legend">Vill du förstå en viss YouTube-kanal, ett yrke eller en hobby på ett annat språk? Klistra in en text – till exempel undertexterna från ett avsnitt – så plockar spelet fram orden som är typiska för just den texten och mer ovanliga i vanligt språk.</p>
    <label>Textens språk: <select id="glang">${Object.entries(L).filter(([c]) => FREQ_CODE[c]).map(([c, n]) => `<option value="${c}" ${c === to ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <textarea id="gtext" rows="9" placeholder="Klistra in text eller undertexter här …"></textarea>
    <p><button class="btn" id="gok">🔍 Hitta orden</button></p><div id="gout"></div>`;
  app.querySelector('.back').onclick = () => showTrack(track);
  app.querySelector('#gok').onclick = async () => {
    const lang = app.querySelector('#glang').value, text = app.querySelector('#gtext').value, out = app.querySelector('#gout');
    const words = (text.toLowerCase().match(lang === 'zh' ? /\p{Script=Han}+/gu : /\p{L}+(?:['’-]\p{L}+)*/gu) || []).filter(w => w.length > 1 || lang === 'zh');
    if (words.length < 20) { out.innerHTML = '<p class="rnote bad">Klistra in lite mer text – minst några meningar.</p>'; return; }
    out.innerHTML = '<p>Hämtar frekvenslistan …</p>';
    const f = await loadFreq(lang);
    if (!f) { out.innerHTML = '<p>Kunde inte hämta frekvenslistan just nu (kräver internet).</p>'; return; }
    const count = new Map(); words.forEach(w => count.set(w, (count.get(w) || 0) + 1));
    const inGame = new Set(track.categories.flatMap(c => c.words.map(w => w[lang] && freqWord(lang, w[lang])).filter(Boolean)));
    // "Typiskhet": hur mycket vanligare ordet är i texten än i vanligt språk. De 150 vanligaste orden (och, att …) hoppas över.
    const res = [...count].map(([w, n]) => { const g = f.rank.get(w); return { w, n, rank: g ? g.r : null, key: n / words.length / ((g ? g.n : 1) / f.total) }; })
      .filter(x => (x.rank == null || x.rank > 150) && x.n >= (words.length > 400 ? 2 : 1))
      .sort((a, b) => Math.log(b.key) * b.n - Math.log(a.key) * a.n).slice(0, 50);
    if (!res.length) { out.innerHTML = '<p>Hittade inga typiska ord – prova en längre text.</p>'; return; }
    const prompt = `Översätt orden nedan från ${L[lang].toLowerCase()} till svenska för lärospelet Lärospel. Svara ENDAST med rubrikerna nedan i exakt detta format, ett ord per rad: svenska = ${L[lang].toLowerCase()}.\n\n### name\nOrdlista för (beskriv målet)\n\n### icon\n🎯\n\n### words\n${res.map(x => `? = ${x.w}`).join('\n')}`;
    out.innerHTML = `<h3>${res.length} typiska ord i texten</h3>
      <div class="freqlist">${res.map(x => `<span class="chip ${inGame.has(x.w) ? 'known' : ''}" title="${x.n} gånger i texten${x.rank ? ` · #${x.rank} i vanligt språk` : ' · ovanligt i vanligt språk'}">${esc(x.w)} <span class="frank">×${x.n}</span></span>`).join(' ')}</div>
      <p class="small">Gröna ord finns redan i spelet. Siffran visar hur många gånger ordet förekommer i texten.</p>
      <p><button class="btn secondary" id="gprompt">📋 Kopiera som AI-prompt för en ny ordlista</button></p>
      <p class="small">Klistra in prompten i en gratis-AI. Lägg sedan in svaret via <em>➕ Lägg till ordlista → 🤖 Låt en AI skriva förslaget → Fyll i formuläret</em> (välj ${esc(L[lang])} som språk).</p>${FREQ_CREDIT}`;
    out.querySelector('#gprompt').onclick = () => {
      const done = () => (typeof gameToast === 'function' ? gameToast('📋 Prompten är kopierad') : null);
      navigator.clipboard ? navigator.clipboard.writeText(prompt).then(done, () => window.prompt('Kopiera:', prompt)) : window.prompt('Kopiera:', prompt);
    };
  };
}
