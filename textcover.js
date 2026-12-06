// 📖 Hur mycket av texten förstår jag? Klistra in en text – varje ord färgas efter vad du kan i spelet,
// täckningen räknas i procent och spelet föreslår vilka ord/listor som ger mest ny förståelse.
// Böjningar matchas ungefär med enkla ändelseregler per språk (katten → katt, running → run). Ingen ordbok behövs.
// Texten stannar i webbläsaren – den sparas inte och skickas ingenstans.
// Använder TRACKS, Store, KNOWN_AT, getPair, wordKey, pairKey, alts, buildVocabQuiz, startVocab, card, esc, stopTimer, freqCards.

const TC_SUFFIX = {
  sv: ['arnas', 'ernas', 'ornas', 'arna', 'erna', 'orna', 'heten', 'ningen', 'ningar', 'ning', 'aste', 'ande', 'ende', 'are', 'ast', 'ade', 'het', 'ar', 'er', 'or', 'en', 'et', 'na', 'ad', 'at', 'de', 'te', 'a', 'e', 'n', 'r', 's', 't'],
  en: ['ing', 'ies', 'ied', 'est', 'es', 'ed', 'er', 'ly', 's'],
  de: ['ern', 'en', 'er', 'es', 'em', 'st', 'te', 'e', 'n', 's', 't'],
  es: ['mente', 'ciones', 'ción', 'ando', 'endo', 'ado', 'ido', 'as', 'os', 'es', 'ar', 'er', 'ir', 'a', 'o', 'e', 's'],
  pt: ['mente', 'ções', 'ção', 'ando', 'endo', 'ado', 'ido', 'as', 'os', 'es', 'ar', 'er', 'ir', 'a', 'o', 'e', 's'],
  it: ['mente', 'zioni', 'zione', 'ando', 'endo', 'ato', 'ito', 'are', 'ere', 'ire', 'a', 'o', 'e', 'i'],
  fr: ['aient', 'ait', 'ent', 'ons', 'ez', 'er', 'ées', 'és', 'ée', 'é', 'es', 'e', 's', 'x'],
};
const TC_FILLER = { sv: ['en', 'ett', 'att'], en: ['to', 'a', 'an', 'the'], de: ['der', 'die', 'das', 'sich'], fr: ['le', 'la', 'les', 'se', 'un', 'une'],
  es: ['el', 'la', 'los', 'las', 'se', 'un', 'una'], pt: ['o', 'a', 'os', 'as', 'se', 'um', 'uma'], it: ['il', 'la', 'lo', 'gli', 'le', 'si', 'un', 'una'] };
const TC_RE = /\p{L}+(?:['’-]\p{L}+)*/gu;

// Möjliga grundformer: ordet självt + ordet utan varje ändelse som passar (minst 3 bokstäver kvar)
function tcStems(w, lang) {
  const out = new Set([w]);
  (TC_SUFFIX[lang] || ['s', 'es', 'en', 'er', 'e', 'a', 'o']).forEach(s => {
    if (w.length - s.length >= 3 && w.endsWith(s)) { const b = w.slice(0, -s.length); out.add(b); if (lang === 'en' && s.startsWith('ie')) out.add(b + 'y'); }
  });
  if (lang === 'en' && /([b-df-hj-np-tv-z])\1$/.test([...out].pop())) out.add([...out].pop().slice(0, -1)); // running → runn → run
  return [...out];
}

// Hur väl kan spelaren ett ord på textens språk? Bästa värdet över alla språkpar där språket ingår.
function tcIndex(track, lang) {
  const codes = Object.keys(track.languages), maps = [];
  codes.forEach(a => { if (a !== lang) maps.push(Store.known(pairKey(track, a, lang)), Store.known(pairKey(track, lang, a))); });
  const exact = new Map(), stem = new Map();
  track.categories.forEach(c => c.words.forEach(w => {
    if (!w[lang]) return;
    const key = wordKey(track, c, w), lvl = Math.max(0, ...maps.map(m => m[key] || 0));
    const e = { c, w, key, kan: lvl >= KNOWN_AT };
    alts(w[lang]).forEach(a => {
      const toks = (a.toLowerCase().split('|')[0].match(TC_RE) || []);
      const main = toks.length > 1 ? toks.filter(t => !(TC_FILLER[lang] || []).includes(t)) : toks;
      main.forEach(t => {
        (exact.get(t) || exact.set(t, []).get(t)).push(e);
        if (t.length >= 3) tcStems(t, lang).forEach(s => (stem.get(s) || stem.set(s, []).get(s)).push(e));
      });
    });
  }));
  // De vanligaste orden (FREQ_WORDS, t.ex. 1000 portugisiska) räknas också – samma nycklar som i 🔢-listan
  const F = (window.FREQ_WORDS || {})[lang];
  if (F) {
    const strip = x => String(x).replace(/\s*\[[^\]]*\]/g, '').trim(), low = x => alts(strip(x))[0].toLowerCase();
    const existing = new Map();
    track.categories.forEach(c => c.words.forEach(w => { if (w[lang]) { const k = low(w[lang]); if (!existing.has(k)) existing.set(k, wordKey(track, c, w)); } }));
    const fc = { id: 'freq-' + lang, name: 'De vanligaste orden', icon: '🔢' };
    F.rows.trim().split(/\n/).forEach(r => {
      const p = r.split('=').map(x => strip(x)), w = {}; F.langs.forEach((c, k) => { if (p[k]) w[c] = p[k]; });
      if (!w[lang]) return;
      const key = existing.get(low(w[lang])) || `freq-${lang}/${alts(w[lang])[0]}`, lvl = Math.max(0, ...maps.map(m => m[key] || 0));
      const e = { c: fc, w, key, kan: lvl >= KNOWN_AT };
      alts(w[lang]).forEach(a => (a.toLowerCase().match(TC_RE) || []).slice(0, 1).forEach(t => {
        (exact.get(t) || exact.set(t, []).get(t)).push(e);
        if (t.length >= 3) tcStems(t, lang).forEach(st => (stem.get(st) || stem.set(st, []).get(st)).push(e));
      }));
    });
  }
  return { exact, stem };
}

function tcLookup(idx, tok, lang) {
  if (idx.exact.has(tok)) return { hits: idx.exact.get(tok), bent: false };
  if (tok.length < 4) return null;
  for (const s of tcStems(tok, lang)) if (idx.stem.has(s)) return { hits: idx.stem.get(s), bent: true };
  return null;
}

// Ett tillfälligt quiz blandar orden – ge varje fråga tillbaka ordets riktiga nyckel (kategori/ord) så att progressen hamnar rätt.
function tcRekey(track, q, list) {
  const first = Object.keys(track.languages)[0], byWord = new Map(list.map(h => [alts(h.w[first])[0], h.key]));
  q.items.forEach(it => { const k = byWord.get(it.key.slice(it.key.indexOf('/') + 1)); if (k) it.key = k; });
}

function showTextCover(track) {
  stopTimer();
  const L = track.languages, { from, to } = getPair(track);
  const langs = Object.keys(L).filter(c => c !== 'zh');
  app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>📖 Det här kan du – i en text på ${esc(L[to].toLowerCase())}</h2>
    <p class="legend">Klistra in en text – en nyhet, en sångtext, undertexter. Varje ord färgas efter vad du kan i spelet, och du ser vilka ord som skulle ge mest ny förståelse.
    Texten stannar i din webbläsare och sparas inte.</p>
    <p class="rnote">🌍 Utgår från ditt <strong>till-språk: ${esc(L[to])}</strong> (det du valt på språksidan, ${esc(L[from])} → ${esc(L[to])}). Är texten på ett annat språk – välj det nedan.
      Både ordlistorna och listan med de vanligaste orden räknas.</p>
    <label>Textens språk: <select id="tclang">${langs.map(c => `<option value="${c}" ${c === to ? 'selected' : ''}>${esc(L[c])}</option>`).join('')}</select></label>
    <textarea id="tctext" rows="8" placeholder="Klistra in en text här …"></textarea>
    <p><button class="btn" id="tcok">🔍 Räkna ut</button></p><div id="tcout"></div>`;
  app.querySelector('.back').onclick = () => showTrack(track);
  app.querySelector('#tcok').onclick = () => {
    const lang = app.querySelector('#tclang').value, text = app.querySelector('#tctext').value, out = app.querySelector('#tcout');
    if ((text.match(TC_RE) || []).length < 5) { out.innerHTML = '<p class="rnote bad">Klistra in lite mer text – minst en mening.</p>'; return; }
    const idx = tcIndex(track, lang), toks = [];
    let html = '', last = 0, m, sentenceStart = true;
    TC_RE.lastIndex = 0;
    while ((m = TC_RE.exec(text))) {
      const raw = m[0], tok = raw.toLowerCase(), between = text.slice(last, m.index);
      if (/[.!?:\n]/.test(between)) sentenceStart = true;
      const r = tcLookup(idx, tok, lang);
      let cls, tip;
      if (r) {
        const best = r.hits.find(h => h.kan) || r.hits[0];
        cls = best.kan ? (r.bent ? 'tc-kb' : 'tc-k') : 'tc-l';
        tip = `${best.kan ? (r.bent ? '🔵 Du kan grundordet – det här är en böjd form' : '✅ Du kan') : '🟡 Finns i spelet'}: ${alts(best.w[lang])[0]} = ${alts(best.w[lang === 'sv' ? (from !== 'sv' ? from : to) : 'sv'] || '–')[0]} (${best.c.name})${r.bent ? ' · böjd form' : ''}`;
      } else if (!sentenceStart && lang !== 'de' && /^\p{Lu}/u.test(raw)) { cls = 'tc-n'; tip = 'Troligen ett namn – räknas inte'; }
      else { cls = 'tc-u'; tip = 'Finns inte i spelets ordlistor än'; }
      toks.push({ tok, cls, r });
      html += esc(between) + `<span class="${cls}${r && r.bent ? ' tc-b' : ''}" title="${esc(tip)}">${esc(raw)}</span>`;
      last = m.index + raw.length; sentenceStart = false;
    }
    html += esc(text.slice(last));
    const counted = toks.filter(t => t.cls !== 'tc-n'), n = counted.length || 1;
    const pct = k => Math.round(1000 * k / n) / 10, fmt = k => pct(k).toLocaleString('sv-SE');
    const nK = counted.filter(t => t.cls === 'tc-k' || t.cls === 'tc-kb').length, nKB = counted.filter(t => t.cls === 'tc-kb').length, nL = counted.filter(t => t.cls === 'tc-l').length;
    // Vilka okända spelord ger mest? Räkna förekomster per ord och per lista.
    const gainW = new Map(), gainC = new Map();
    counted.filter(t => t.cls === 'tc-l').forEach(t => {
      const seen = new Set();
      t.r.hits.filter(h => !h.kan).forEach(h => {
        const g = gainW.get(h.key) || gainW.set(h.key, { h, n: 0 }).get(h.key); g.n++;
        if (!seen.has(h.c.id)) { seen.add(h.c.id); const c = gainC.get(h.c.id) || gainC.set(h.c.id, { c: h.c, n: 0, words: new Map() }).get(h.c.id); c.n++; c.words.set(h.key, h); }
      });
    });
    const topW = [...gainW.values()].sort((a, b) => b.n - a.n);
    // Hur många ord i texten blir kända om man lär sig en viss uppsättning ord (varje ord i texten räknas en gång)
    const gainOf = keys => counted.filter(t => t.cls === 'tc-l' && t.r.hits.some(h => keys.has(h.key))).length;
    const topC = [...gainC.values()].sort((a, b) => b.n - a.n).slice(0, 6);
    const missing = new Map(); counted.filter(t => t.cls === 'tc-u').forEach(t => missing.set(t.tok, (missing.get(t.tok) || 0) + 1));
    const topMiss = [...missing].sort((a, b) => b[1] - a[1]).slice(0, 30);
    const level = p => (p >= 98 ? '🟢 Du kan läsa texten nästan obehindrat.' : p >= 95 ? '🟢 Du bör förstå texten bra – resten kan du gissa ur sammanhanget.'
      : p >= 80 ? '🟡 Du förstår huvuddragen men missar en del.' : p >= 50 ? '🟠 Du känner igen mycket, men texten blir svår att följa.' : '🔴 Texten är fortfarande svår – börja med orden nedan.');
    out.innerHTML = `
      <div class="gstats">
        <div class="gstat"><span>✅</span><strong>${fmt(nK)} %</strong><small>av orden i texten kan du${nKB ? ` (varav ${fmt(nKB)} % böjda former)` : ''}</small></div>
        <div class="gstat"><span>🟡</span><strong>${fmt(nK + nL)} %</strong><small>om du lär dig alla spelets ord i texten</small></div>
        <div class="gstat"><span>🔤</span><strong>${n}</strong><small>ord räknade (namn borträknade)</small></div>
      </div>
      <p>${level(pct(nK))} <span class="small">Forskning om läsning säger ungefär: man behöver kunna 95–98 % av orden i en text för att förstå den bra.</span></p>
      <p class="small"><span class="tc-k">grönt</span> = kan · <span class="tc-kb">blått</span> = du kan grundordet, här i en böjd form · <span class="tc-l">gult</span> = finns i spelet, inte inlärt än · <span class="tc-u">rött</span> = finns inte i spelet än · <span class="tc-n">grått</span> = namn ·
        <span class="tc-k tc-b">prickat</span> = böjd form (gissad – kan bli fel). Håll muspekaren över ett ord för detaljer.</p>
      <div class="tcbox">${html}</div>
      ${topW.length ? `<h3>🎯 Lär dig dessa för att förstå mer</h3>
        <p><button class="btn" id="tcplay">Träna de ${Math.min(20, topW.length)} ord som ger mest (+${fmt(gainOf(new Set(topW.slice(0, 20).map(x => x.h.key))))} %)</button></p>
        <div class="tclist">${topC.map((x, i) => `<button class="btn secondary" data-c="${i}">${x.c.icon} ${esc(x.c.name)} · ${x.words.size} ord · +${fmt(x.n)} %</button>`).join(' ')}</div>` : ''}
      ${topMiss.length ? `<h3>🔴 Vanligaste orden som saknas i spelet</h3>
        <div class="freqlist">${topMiss.map(([w, k]) => `<span class="chip">${esc(w)} <span class="frank">×${k}</span></span>`).join(' ')}</div>
        <p class="small">Vill du lära dig dem? Använd <em>🎯 Ordförråd för ett mål</em> för att göra en egen ordlista av texten.</p>` : ''}`;
    // Träna utvalda ord – progressen sparas på ordens vanliga platser
    const train = (list, name, icon) => {
      const other = from !== lang ? from : to !== lang ? to : Object.keys(L).find(c => c !== lang);
      const first = Object.keys(L)[0], seenW = new Set();
      const ok = list.filter(h => h.w[other] && !seenW.has(alts(h.w[first])[0]) && seenW.add(alts(h.w[first])[0]));   // samma ord i två listor → en gång
      if (!ok.length) return alert(`Orden saknas på ${L[other].toLowerCase()} – byt språkpar på språksidan.`);
      const q = buildVocabQuiz(track, { id: 'text', name, icon, words: ok.map(h => h.w) }, other, lang, false);
      tcRekey(track, q, ok);
      q.rebuild = null;
      startVocab(q, () => showTextCover(track));
    };
    const play = out.querySelector('#tcplay');
    if (play) play.onclick = () => train(topW.slice(0, 20).map(x => x.h), 'Ord ur din text', '📖');
    out.querySelectorAll('[data-c]').forEach(b => { const x = topC[+b.dataset.c]; b.onclick = () => train([...x.words.values()], x.c.name, x.c.icon); });
    if (lang === 'sv') { const h = document.createElement('h3'), sub = document.createElement('div'); h.textContent = '🧠 Saker från spelets andra ämnen i texten'; out.append(h, sub); tcConceptRender(sub, text); }
  };
}

// ---------- 🧠 Ämneskunskap i en text: vilka saker från spelets ALLA ämnen nämns, och kan du dem? ----------
// Bygger på kunskapskartans inventering (samma lägen: kan / repetera / på gång / inte än).
// Bara korta namn (1–3 ord) används – platser, djur, organ, begrepp, företag, byggdelar … – inte hela meningar.
const TC_STATE = { known: ['tc-k', '✅ Du kan'], due: ['tc-d', '🔁 Dags att repetera'], half: ['tc-l', '🟡 På gång'], none: ['tc-o', '⬜ Finns i spelet, inte spelat än'] };
const TC_RANK = { known: 3, due: 2, half: 1, none: 0 };
const TC_SKIP = ['grammatik', 'grannsprak', 'meningar', 'fulknep', 'juju'];
// Fler källor än kunskapskartan: bildsamlingarna, biologins släktträd och historiska händelser (via namn i händelsen)
const TC_HIST_STOP = new Set(['första', 'den', 'det', 'de', 'en', 'ett', 'slaget', 'sverige', 'svenska', 'sveriges', 'kung', 'drottning', 'freden', 'franska', 'ryska',
  'amerikanska', 'andra', 'stora', 'nya', 'kristendomen', 'nobelpriset', 'europa', 'europas', 'världens', 'usa', 'kina', 'tyskland', 'england', 'frankrike', 'ryssland']);
function tcExtraConcepts(add) {
  const T = id => TRACKS.find(t => t.id === id);
  const st = (pk, key) => (typeof kmState === 'function' ? kmState(pk, key) : 'none');
  const best = (...s) => s.reduce((a, b) => (TC_RANK[b] > TC_RANK[a] ? b : a), 'none');
  const pics = T('bilder');
  if (pics) pics.sets.filter(x => x.id !== 'flaggor').forEach(set => set.items.forEach(it =>
    add(it.n, { state: st(`bilder/${set.id}`, it.n), track: pics, area: set.name })));
  const bio = T('biologi');
  if (bio && bio.tree) {
    const m = Store.known('biologi/udda'), lvl = n => Math.max(0, ...Object.entries(m).filter(([k]) => k.split('|').includes(n)).map(([, v]) => v));
    const walk = (node, path) => { const v = lvl(node.n); add(node.n, { state: v >= KNOWN_AT ? 'known' : v > 0 ? 'half' : 'none', track: bio, area: path || 'Släktträdet' });
      (node.c || []).forEach(c => walk(c, node.n)); };
    walk(bio.tree, '');
  }
  const h = T('historia');
  if (h) {
    const evs = [];
    h.categories.forEach(c => (c.events || []).forEach(ev => evs.push({ ev, c, state: best(st('historia/fritext', `${c.id}/${ev.e}`), st('historia/tidslinje', `${c.id}/${ev.e}`)) })));
    // Namn i händelserna: ord (eller par av ord) med stor bokstav, minst 4 tecken, inte vanliga startord
    const names = new Map();
    evs.forEach(x => {
      const toks = x.ev.e.match(/\p{L}+(?:['’-]\p{L}+)*/gu) || [];
      for (let i = 0; i < toks.length; i++) {
        const a = toks[i], b = toks[i + 1];
        if (!/^\p{Lu}/u.test(a) || a.length < 4 || TC_HIST_STOP.has(a.toLowerCase())) continue;
        const k = b && /^\p{Lu}/u.test(b) ? `${a} ${b}` : a;
        (names.get(k) || names.set(k, new Set()).get(k)).add(x);
        if (k !== a) i++;
      }
    });
    names.forEach((set, k) => { if (set.size <= 3) set.forEach(x => add(k, { label: x.ev.e, state: x.state, track: h, area: `${x.c.name} · ${fmtYear(x.ev.y)}` })); });
    tcYears = new Map(); evs.forEach(x => { if (x.ev.y >= 1000 && x.ev.y <= 2100) (tcYears.get(x.ev.y) || tcYears.set(x.ev.y, []).get(x.ev.y)).push({ label: x.ev.e, state: x.state, track: h, area: `${x.c.name} · ${x.ev.y}` }); });
  }
}
let tcYears = new Map();

function tcConceptIndex() {
  const out = new Map();   // normaliserad fras → [{ label, state, track, area }]
  if (typeof knowledgeInventory !== 'function') return out;
  knowledgeInventory().forEach(x => {
    if (x.track.languages || TC_SKIP.includes(x.track.id)) return;   // språk sköts av ordkollen; grammatikens ordlistor är inga ämnesbegrepp
    x.areas.forEach(a => a.items.forEach(i => {
      if (i.state === 'soon' || /[:→?!]/.test(i.label)) return;
      const name = i.label.replace(/\s*\(.*?\)\s*/g, ' ').trim();
      const toks = name.toLowerCase().match(TC_RE) || [];
      if (!toks.length || toks.length > 3 || name.length < 3) return;
      const k = toks.join(' ');
      (out.get(k) || out.set(k, []).get(k)).push({ label: name, state: i.state, track: x.track, area: a.name });
    }));
  });
  tcExtraConcepts((label, item) => {
    const name = label.replace(/\s*\(.*?\)\s*/g, ' ').trim(), toks = name.toLowerCase().match(TC_RE) || [];
    if (!toks.length || toks.length > 3 || name.length < 3) return;
    const k = toks.join(' ');
    (out.get(k) || out.set(k, []).get(k)).push({ label: item.label || name, ...item });
  });
  return out;
}

// Hitta fraserna i texten (längsta först, böjda svenska former för enstaka ord)
function tcConcepts(text) {
  const idx = tcConceptIndex(), words = [];
  let m; TC_RE.lastIndex = 0;
  while ((m = TC_RE.exec(text))) words.push({ s: m.index, e: m.index + m[0].length, t: m[0].toLowerCase() });
  const single = new Map();   // ordstam → fras (bara enkla ord, minst 4 bokstäver)
  idx.forEach((v, k) => { if (!k.includes(' ') && k.length >= 3) tcStems(k, 'sv').forEach(s => single.has(s) || single.set(s, k)); });
  const hits = [];
  for (let i = 0; i < words.length; i++) {
    let found = null;
    for (let n = 3; n >= 1 && !found; n--) {
      if (i + n > words.length) continue;
      const k = words.slice(i, i + n).map(w => w.t).join(' ');
      if (idx.has(k)) found = { k, n, bent: false };
      else if (n === 1 && k.length >= 4) { const s = tcStems(k, 'sv').find(x => single.has(x)); if (s) found = { k: single.get(s), n, bent: true }; }
    }
    if (found) {
      const items = idx.get(found.k), best = items.reduce((a, b) => (TC_RANK[b.state] > TC_RANK[a.state] ? b : a));
      hits.push({ s: words[i].s, e: words[i + found.n - 1].e, bent: found.bent, best });
      i += found.n - 1;
    }
  }
  const yr = /\b(1\d{3}|20\d{2})\b/g; let y;
  while ((y = yr.exec(text))) {
    const list = tcYears.get(+y[1]); if (!list) continue;
    const best = list.reduce((a, b) => (TC_RANK[b.state] > TC_RANK[a.state] ? b : a));
    hits.push({ s: y.index, e: y.index + y[0].length, bent: false, best, also: list.length - 1 });
  }
  return hits.sort((a, b) => a.s - b.s);
}

// Visa resultatet i en låda och koppla knapparna (ett klick på ett ämne öppnar det)
function tcConceptRender(box, text) {
  const hits = tcConcepts(text);
  if (!hits.length) { box.innerHTML = '<p class="small">Hittade inga saker från spelets ämnen i texten.</p>'; return; }
  let html = '', last = 0;
  hits.forEach(h => {
    const b = h.best, [cls, lbl] = TC_STATE[b.state];
    html += esc(text.slice(last, h.s)) + `<span class="${cls}${h.bent ? ' tc-b' : ''}" title="${esc(`${lbl}: ${b.label} – ${b.track.icon} ${b.track.name} › ${b.area}${h.bent ? ' · böjd form' : ''}${h.also ? ` · +${h.also} händelse(r) till samma år` : ''}`)}">${esc(text.slice(h.s, h.e))}</span>`;
    last = h.e;
  });
  html += esc(text.slice(last));
  const uniq = new Map(); hits.forEach(h => uniq.set(`${h.best.track.id}|${h.best.label}`, h.best));
  const items = [...uniq.values()], known = items.filter(b => b.state === 'known' || b.state === 'due').length;
  const byTrack = new Map(); items.forEach(b => (byTrack.get(b.track) || byTrack.set(b.track, []).get(b.track)).push(b));
  const order = [...byTrack].sort((a, b) => b[1].length - a[1].length);
  box.innerHTML = `<div class="gstats">
      <div class="gstat"><span>🧠</span><strong>${known} av ${items.length}</strong><small>saker i texten som finns i spelet kan du</small></div>
      <div class="gstat"><span>📚</span><strong>${byTrack.size}</strong><small>ämnen i spelet som texten berör</small></div>
    </div>
    <p class="small"><span class="tc-k">grönt</span> = kan · <span class="tc-d">orange</span> = dags att repetera · <span class="tc-l">gult</span> = på gång · <span class="tc-o">blått</span> = finns i spelet, inte spelat än.
      Känner igen platser, djur, bilder, begrepp, organ, företag – och historiska händelser via namn och årtal. Håll muspekaren över ett ord för detaljer.</p>
    <div class="tcbox">${html}</div>
    <h3>📚 Ämnen i texten</h3>
    <div>${order.map(([t, list], i) => `<div class="tcsubjrow"><button class="btn secondary" data-t="${i}">${t.icon} ${esc(t.name)}</button>
      ${list.map(b => `<span class="chip ${TC_STATE[b.state][0]}" title="${esc(b.area)}">${esc(b.label)}</span>`).join(' ')}</div>`).join('')}</div>
    <p class="small">Klicka på ett ämne för att öva på det.</p>`;
  box.querySelectorAll('[data-t]').forEach(b => { b.onclick = () => showTrack(order[+b.dataset.t][0]); });
}

// Egen sida (från kunskapskartan): klistra in en svensk text om vad som helst
function showTextKnowledge() {
  stopTimer();
  app.innerHTML = `<button class="back">← Kunskapskartan</button><h2>🧠 Vad känner jag igen i texten?</h2>
    <p class="legend">Klistra in en svensk text – en nyhet, en Wikipedia-artikel, ett läxkapitel. Spelet letar upp allt som finns i spelets ämnen (platser, djur, begrepp, organ, företag …) och visar vad du kan. Texten stannar i din webbläsare och sparas inte.</p>
    <textarea id="tctext" rows="8" placeholder="Klistra in en text här …"></textarea>
    <p><button class="btn" id="tcok">🔍 Leta</button></p><div id="tcout"></div>
    <p class="small">🌍 Är texten på ett annat språk? Öppna <a href="#/sprak" id="tcsprak">Språk</a> → <em>📖 Det här kan du – i en text</em>: där markeras orden du kan på ditt till-språk.</p>`;
  const ts = app.querySelector('#tcsprak'); if (ts) ts.onclick = e => { e.preventDefault(); showTrack(TRACKS.find(t => t.id === 'sprak')); };
  app.querySelector('.back').onclick = () => showKnowledgeMap();
  app.querySelector('#tcok').onclick = () => {
    const text = app.querySelector('#tctext').value, out = app.querySelector('#tcout');
    if ((text.match(TC_RE) || []).length < 5) { out.innerHTML = '<p class="rnote bad">Klistra in lite mer text – minst en mening.</p>'; return; }
    tcConceptRender(out, text);
  };
}

// Lägg till ett tredje verktygskort under språklistorna
if (typeof freqCards === 'function') {
  const tcBaseCards = freqCards;
  freqCards = function (track, box, from, to) {
    tcBaseCards(track, box, from, to);
    if (!track.secret) box.appendChild(card(`<strong>📖 Det här kan du – i en text på ${esc((track.languages[to] || '').toLowerCase())}</strong><small>Klistra in en text: grönt = kan, blått = böjd form av ett ord du kan, gult = finns i spelet</small>`, () => showTextCover(track)));
  };
}
