// Juju: bygger allt från ordlistan i juju-ord.js (window.JUJU_ORD).
//  1) Hemligt ämne "Juju" (bara via länken #/juju – syns sedan på startsidan i den webbläsaren):
//     ordträning mellan svenska (med en/ett), bestämd form, plural, bestämd plural och engelska + fraser.
//  2) Grammatik: sorteringsspel – en eller ett?, vilken plural?, vilket svar passar?, vädret.
//  3) Språk: en ordlista (svenska ↔ engelska) per grupp.
//  4) Klockspelet "Vad är klockan?" (playJujuClock).
// Juju-läget (stanna i Juju) och övningsläget (sparar inget) finns i juju-mode.js.
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);
  const isEn = () => { try { return localStorage.getItem('larospel-ui-lang') === 'en'; } catch { return false; } };
  const EN = isEn();
  const T = (sv, en) => EN ? en : sv;
  const slug = s => s.toLowerCase().replace(/[åä]/g, 'a').replace(/ö/g, 'o').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const noArt = s => s.replace(/^(en|ett)\s+/i, '');
  const first = s => s.split('/')[0].trim();
  // Fraser: godkänn svaret även utan skiljetecken ("jag mår bra tack")
  const loose = v => [...new Set(v.split('/').map(x => x.trim()).filter(Boolean).flatMap(x => [x, x.replace(/[?.!,]/g, '').replace(/\s+/g, ' ').trim()]))].join('/');

  // ---- Läs ordlistan ----
  const groups = [];
  let g = null;
  (window.JUJU_ORD || '').split('\n').map(r => r.trim()).forEach((r, k) => {
    if (!r || r.startsWith('//')) return;
    if (r.startsWith('#')) {
      const [sv, en, icon, kind] = r.slice(1).split('|').map(x => (x || '').trim());
      groups.push(g = { id: slug(sv), name: sv, en: en || sv, icon: icon || '📘', fras: /^fras/i.test(kind || ''), words: [] });
      return;
    }
    const i = r.indexOf('=');
    const left = i < 0 ? '' : r.slice(0, i).trim(), eng = i < 0 ? '' : r.slice(i + 1).trim();
    if (!g) groups.push(g = { id: 'ord', name: 'Ord', en: 'Words', icon: '📘', fras: false, words: [] });
    if (g.fras) {
      if (!left || !eng) { console.warn(`juju-ord.js: rad ${k} har fel format och hoppas över:`, r); return; }
      g.words.push({ grund: loose(left), en: loose(eng) });
      return;
    }
    const f = left.split(',').map(x => x.trim());
    if (f.length !== 4 || f.some(x => !x) || !eng || !/^(en|ett)\s/i.test(f[0])) { console.warn(`juju-ord.js: rad ${k} har fel format och hoppas över:`, r); return; }
    g.words.push({ grund: f[0], best: f[1], pl: f[2], bpl: f[3], en: eng });
  });
  const nounGroups = groups.filter(x => !x.fras && x.words.length), frasGroups = groups.filter(x => x.fras && x.words.length);
  // Alla substantiv, utan dubbletter (samma ord kan stå i flera grupper)
  const seen = new Set(), nouns = nounGroups.flatMap(x => x.words).filter(w => { const k = first(w.grund); return seen.has(k) ? false : seen.add(k); });
  if (!nouns.length && !frasGroups.length) return;
  const facit = w => [w.grund, w.best, w.pl, w.bpl].map(first).join(' – ');

  // ---- 1) Hemliga ämnet ----
  const LN = { grund: T('Svenska (med en/ett)', 'Swedish (with en/ett)'), best: T('Bestämd form', 'Definite form'), pl: T('Plural', 'Plural'),
    bpl: T('Bestämd plural', 'Definite plural'), en: T('Engelska', 'English') };
  const juju = {
    id: 'juju', name: 'Juju', icon: '🌟', secret: true, languages: LN,
    teaserAlso: ['grammatik/sv-juju-genus', 'grammatik/sv-juju-plural', 'grammatik/sv-juju-svar', 'grammatik/sv-juju-vader'],
    categories: [
      ...nounGroups.map(x => ({ id: x.id, name: T(x.name, x.en), icon: x.icon, words: x.words })),
      ...(nouns.length ? [{ id: 'alla', name: T('Alla substantiv', 'All nouns'), icon: '🌟', words: nouns }] : []),
      ...frasGroups.map(x => ({ id: x.id, name: T(x.name, x.en), icon: x.icon, langs: ['grund', 'en'], words: x.words })),
    ],
  };
  (window.TRACKS ||= []).push(juju);

  // Tydlig instruktion med exempel när quizet startar (game.js anropar promptFor)
  const HOW = {
    grund: T('Skriv det svenska ordet. Substantiv skrivs med en eller ett framför.', 'Write the Swedish word. Nouns are written with en or ett in front.'),
    best: T('Skriv bestämd form singular – ett enda, ett bestämt (-en, -n, -et eller -t).', 'Write the definite singular – one specific thing (-en, -n, -et or -t).'),
    pl: T('Skriv plural, obestämd form – flera stycken, utan en/ett.', 'Write the plural, indefinite – several, without en/ett.'),
    bpl: T('Skriv bestämd form plural – alla de där (-na eller -en).', 'Write the definite plural – all those (-na or -en).'),
    en: T('Skriv på engelska. Substantiv skrivs utan a, an och the.', 'Write in English. Nouns are written without a, an or the.'),
  };
  const EX = { grund: 'en lampa', best: 'lampan', pl: 'lampor', bpl: 'lamporna', en: 'lamp' };
  // Engelsk motsvarighet till en svensk form, så att exemplet visar VILKEN form som väntas utan att avslöja svaret:
  // fridge + bpl → "the fridges"
  const IRR = { man: 'men', woman: 'women', child: 'children', person: 'people', mouse: 'mice', tooth: 'teeth', foot: 'feet', wife: 'wives', knife: 'knives', shelf: 'shelves' };
  const plural = x => { const ws = x.split(' '), l = ws.pop();
    const p = IRR[l] || (/(s|x|z|ch|sh)$/.test(l) ? l + 'es' : /[^aeiou]y$/.test(l) ? l.slice(0, -1) + 'ies' : l + 's');
    return [...ws, p].join(' '); };
  const gloss = (form, enWord) => { const b = first(enWord).replace(/\s*\(.*\)$/, '');
    return { grund: `${/^[aeiou]/i.test(b) ? 'an' : 'a'} ${b}`, best: `the ${b}`, pl: plural(b), bpl: `the ${plural(b)}`, en: b }[form]; };
  juju.promptFor = (from, to, words) => {
    const w = words[0];
    if (!w || !w.best) return `${HOW[to]} ${T('Exempel: Det är kallt. ↔ It\'s cold.', 'Example: Det är kallt. ↔ It\'s cold.')}`;
    const q = first(w[from]);
    const ex = to === 'en'
      ? T(`Exempel: vid <b>${q}</b> skriver du bara det engelska ordet, utan a/the.`, `Example: for <b>${q}</b> just write the English word, without a/the.`)
      : T(`Exempel: vid <b>${q}</b> ska du skriva svenskans <b>"${gloss(to, w.en)}"</b>${to === 'grund' ? ' – alltså med en eller ett' : ''}.`,
          `Example: for <b>${q}</b> write the Swedish for <b>"${gloss(to, w.en)}"</b>${to === 'grund' ? ' – i.e. with en or ett' : ''}.`);
    return `${HOW[to]}<br>👉 ${ex}`;
  };
  // Fraser m.m. finns bara på svenska och engelska – spela dem då svenska ↔ engelska, åt det håll som är valt
  juju.catPair = (cat, from, to) => {
    if (!cat.langs) return [from, to];
    const f = from === 'en' ? 'en' : 'grund', t = to === 'en' ? 'en' : 'grund';
    return f !== t ? [f, t] : f === 'en' ? ['en', 'grund'] : ['grund', 'en'];
  };

  // ---- 2) Grammatik ----
  const gr = TR('grammatik');
  const plEnd = w => {
    const b = noArt(first(w.grund)), p = first(w.pl);
    if (p === b) return 'noll';
    if (p.length <= b.length && !p.endsWith('er')) return 'oregel';   // man → män (bara vokalen ändras)
    for (const e of ['or', 'ar']) if (p.endsWith(e)) return e;
    if (p.endsWith('r')) return 'er';   // -er och -r hör ihop (katter, hustrur)
    if (p.endsWith('n')) return 'n';
    return 'oregel';   // mus → möss
  };
  const PL_B = [['or', '-or', '🟠'], ['ar', '-ar', '🔵'], ['er', '-er / -r', '🟢'], ['n', '-n', '🟡'], ['noll', 'ingen ändelse', '⚪'], ['oregel', 'oregelbunden', '🔴']];
  if (gr && nouns.length) {
    gr.sets.push({
      id: 'sv-juju-genus', name: 'Svenska: en eller ett? (hemmet, familjen och skolan)', icon: '📘',
      desc: 'Är det en eller ett? Facit visar alla fyra formerna: obestämd, bestämd, plural och bestämd plural. Tips: bestämd form slutar på -en/-n för en-ord och -et/-t för ett-ord.',
      baskets: [{ id: 'en', name: 'en', icon: '🔵' }, { id: 'ett', name: 'ett', icon: '🟠' }],
      items: nouns.map(w => ({ n: noArt(first(w.grund)), e: '', b: /^ett\s/i.test(w.grund) ? 'ett' : 'en', why: facit(w) })),
    });
    const used = new Set(nouns.map(plEnd));
    gr.sets.push({
      id: 'sv-juju-plural', name: 'Svenska: vilken plural?', icon: '📘',
      desc: 'Hur blir ordet i plural? Svenska har fem vanliga pluraländelser: -or (flickor), -ar (bilar), -er eller -r (katter, hustrur) och -n (äpplen) – och många ett-ord får ingen ändelse alls (ett hus – två hus). Några är oregelbundna (en man – två män).',
      baskets: PL_B.filter(([id]) => used.has(id)).map(([id, name, icon]) => ({ id, name, icon })),
      items: nouns.map(w => ({ n: first(w.grund), e: '', b: plEnd(w), why: facit(w) })),
    });
  }
  if (gr) {
    const qa = (id, name, icon, txt) => [id, name, icon, txt];
    gr.sets.push({
      id: 'sv-juju-svar', name: 'Svenska: vilket svar passar på frågan?', icon: '📘',
      desc: 'Vanliga frågor när man träffar någon ny. Sortera svaren till rätt fråga.',
      ...(() => {
        const B = [
          qa('namn', 'Vad heter du?', '🙂', 'Jag heter Sara.|Man kan också svara bara med namnet., Mitt namn är Ali.|Lite mer formellt än "Jag heter …"., Sara – och du?|Kort svar + motfråga.'),
          qa('mar', 'Hur mår du?', '😊', 'Bra tack!|Vanligaste svaret., Jag mår bra – och du?|Artigt att fråga tillbaka., Inte så bra – jag är förkyld.|Ärligt svar när man är sjuk., Det är okej.|Varken bra eller dåligt.'),
          qa('alder', 'Hur gammal är du?', '🎂', 'Jag är 25 år.|Ålder: "Jag är … år (gammal)"., Tjugofem.|Kort svar med bara siffran., Jag fyller 30 i maj.|"fylla år" = ha födelsedag.'),
          qa('bor', 'Var bor du?', '🏠', 'Jag bor i Göteborg.|Stad: "bo i"., I en lägenhet i centrum.|Kort svar om boendet., Nära skolan.|Kort svar om platsen.'),
          qa('familj', 'Föräldrar, syskon, pojkvän?', '👪', 'Mina föräldrar heter Anna och Omar.|Svar på "Vad heter dina föräldrar?", Ja – en bror och en syster.|Svar på "Har du några syskon?", De heter Lina och Adam.|Svar på "Vad heter de?", Nej – jag är ensambarn.|ensambarn = har inga syskon., Nej – jag har ingen pojkvän.|Svar på "Har du flickvän eller pojkvän?"'),
          qa('jobb', 'Arbetar du?', '💼', 'Ja – jag arbetar på ett sjukhus.|"arbeta på" + arbetsplats., Nej – jag studerar.|studera = plugga., Ja – jag är lärare.|Yrke utan en/ett: "Jag är lärare".'),
        ];
        return {
          baskets: B.map(([id, name, icon]) => ({ id, name, icon })),
          items: B.flatMap(([id, , , txt]) => txt.split(/,\s(?=[A-ZÅÄÖ])/).map(x => { const [n, why] = x.split('|'); return { n: n.trim(), e: '', b: id, why: `${n.trim()} – ${(why || '').trim()}` }; })),
        };
      })(),
    });
    const W = [['kallt', 'adj', 'kall → kallt'], ['varmt', 'adj', 'varm → varmt'], ['soligt', 'adj', 'solig → soligt'], ['molnigt', 'adj', 'molnig → molnigt'],
      ['blåsigt', 'adj', 'blåsig → blåsigt'], ['dimmigt', 'adj', 'dimmig → dimmigt'], ['halt', 'adj', 'hal → halt'], ['mulet', 'adj', 'mulen → mulet'],
      ['regnar', 'verb', 'regna → regnar'], ['snöar', 'verb', 'snöa → snöar'], ['blåser', 'verb', 'blåsa → blåser'], ['åskar', 'verb', 'åska → åskar'],
      ['duggar', 'verb', 'dugga → duggar (lite regn)'], ['haglar', 'verb', 'hagla → haglar'], ['fryser', 'verb', 'frysa → fryser'], ['stormar', 'verb', 'storma → stormar']];
    gr.sets.push({
      id: 'sv-juju-vader', name: 'Svenska: vädret – "Det är …" eller "Det …"?', icon: '📘',
      desc: 'Väder med ett adjektiv: "Det är kallt" (adjektivet får -t). Väder med ett verb: "Det regnar" (inget "är"). Sortera orden.',
      baskets: [{ id: 'adj', name: 'Det är ___', icon: '🌡️' }, { id: 'verb', name: 'Det ___', icon: '🌧️' }],
      items: W.map(([n, b, why]) => ({ n, e: '', b, why: `Det ${b === 'adj' ? 'är ' : ''}${n}. (${why})` })),
    });
  }

  // ---- 3) Språk (svenska ↔ engelska) ----
  const sp = TR('sprak');
  if (sp) groups.filter(x => x.words.length).forEach(x => sp.categories.push({ id: 'juju-' + x.id, name: x.name, icon: x.icon, langs: ['sv', 'en'],
    words: x.words.map(w => ({ sv: w.grund.split('/').map(a => noArt(a.trim())).join('/'), en: w.en })) }));

  // ---- 4) Klockan ----
  const H = ['tolv', 'ett', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio', 'elva'];
  const clockName = (h, m) => {
    const a = H[h % 12], b = H[(h + 1) % 12];
    return { 0: `${a} (prick)`, 5: `fem över ${a}`, 10: `tio över ${a}`, 15: `kvart över ${a}`, 20: `tjugo över ${a}`, 25: `fem i halv ${b}`,
      30: `halv ${b}`, 35: `fem över halv ${b}`, 40: `tjugo i ${b}`, 45: `kvart i ${b}`, 50: `tio i ${b}`, 55: `fem i ${b}` }[m];
  };
  const clockSvg = (h, m) => {
    const hand = (deg, len, w, c) => { const r = (deg - 90) * Math.PI / 180; return `<line x1="100" y1="100" x2="${100 + len * Math.cos(r)}" y2="${100 + len * Math.sin(r)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
    const nums = Array.from({ length: 12 }, (_, i) => { const r = ((i + 1) * 30 - 90) * Math.PI / 180; return `<text x="${100 + 72 * Math.cos(r)}" y="${100 + 72 * Math.sin(r) + 6}" text-anchor="middle" font-size="17" font-weight="600" fill="#334">${i + 1}</text>`; }).join('');
    const ticks = Array.from({ length: 60 }, (_, i) => { const r = i * 6 * Math.PI / 180, a = i % 5 ? 86 : 82; return `<line x1="${100 + a * Math.cos(r)}" y1="${100 + a * Math.sin(r)}" x2="${100 + 90 * Math.cos(r)}" y2="${100 + 90 * Math.sin(r)}" stroke="#556" stroke-width="${i % 5 ? 1 : 2.5}"/>`; }).join('');
    return `<svg viewBox="0 0 200 200" width="220" height="220" role="img" aria-label="klocka"><circle cx="100" cy="100" r="94" fill="#fffdf6" stroke="#334" stroke-width="4"/>${ticks}${nums}
      ${hand((h % 12 + m / 60) * 30, 46, 7, '#223')}${hand(m * 6, 70, 4, '#c0392b')}<circle cx="100" cy="100" r="5" fill="#223"/></svg>`;
  };
  window.playJujuClock = function (onBack) {
    stopTimer();
    const N = 10, qs = Array.from({ length: N }, () => [1 + Math.floor(Math.random() * 12), 5 * Math.floor(Math.random() * 12)]);
    let i = 0, score = 0;
    app.innerHTML = `<button class="back">← Juju</button><h2>🕐 ${T('Vad är klockan?', 'What time is it?')} <small class="lvl" id="cscore"></small></h2>
      <p class="legend">${T('Titta på klockan och välj rätt svar. Den korta visaren visar timmen, den långa (röda) minuterna. Kom ihåg: "halv fyra" = 3:30 – halv till nästa timme!',
        'Look at the clock and choose the right Swedish answer. The short hand shows the hour, the long (red) hand the minutes. Remember: "halv fyra" = 3:30 – half TO the next hour!')}</p><div id="cstage"></div>`;
    app.querySelector('.back').onclick = onBack;
    const stage = app.querySelector('#cstage');
    function show() {
      const [h, m] = qs[i], right = clockName(h, m);
      const wrong = new Set();
      const cand = [[h + 1, m], [h - 1 + 12, m], [h, (m + 30) % 60], [h, (60 - m) % 60], [h, (m + 5) % 60], [h, (m + 55) % 60], [h + 1, (m + 30) % 60]];
      for (const [hh, mm] of cand.sort(() => Math.random() - .5)) { const x = clockName(hh % 12 || 12, mm); if (x !== right) wrong.add(x); if (wrong.size === 3) break; }
      const opts = [right, ...wrong].sort(() => Math.random() - .5);
      const dig = `${h}:${String(m).padStart(2, '0')} ${T('eller', 'or')} ${h + 12}:${String(m).padStart(2, '0')}`;
      stage.innerHTML = `<p class="small">${i + 1} / ${N}</p><div style="text-align:center">${clockSvg(h, m)}</div>
        <div class="vopts col">${opts.map(o => `<button class="vopt" data-o="${o}">${o}</button>`).join('')}</div><div id="cmsg"></div>`;
      stage.querySelectorAll('.vopt').forEach(b => b.onclick = () => {
        const ok = b.dataset.o === right; if (ok) score++;
        stage.querySelectorAll('.vopt').forEach(x => { x.disabled = true; if (x.dataset.o === right) x.classList.add('ok'); else if (x === b) x.classList.add('bad'); });
        app.querySelector('#cscore').textContent = `${score}/${i + 1}`;
        stage.querySelector('#cmsg').innerHTML = `<div class="rnote ${ok ? 'ok' : 'bad'}"><strong>${ok ? T('✅ Rätt!', '✅ Correct!') : `❌ ${T('Klockan är', 'It is')} ${right}.`}</strong> (${dig})
          <br><button class="btn" id="cnext">${i + 1 < N ? T('Nästa →', 'Next →') : T('Se resultatet →', 'See the result →')}</button></div>`;
        const nb = stage.querySelector('#cnext'); nb.focus();
        nb.onclick = () => { i++; i < N ? show() : stage.innerHTML = `<div class="result"><strong>${score === N ? T('🎉 Alla rätt!', '🎉 All correct!') : T('Klart!', 'Done!')}</strong> ${score} ${T('av', 'of')} ${N}<br><button class="btn" id="cagain">${T('Kör igen', 'Play again')}</button></div>`;
          const ag = stage.querySelector('#cagain'); if (ag) ag.onclick = () => playJujuClock(onBack); };
      });
    }
    show();
  };

  // ---- Juju-sidan: förklaring, genvägar och lägen (anropas av showVocabTrack i game.js) ----
  juju.onShow = track => {
    const only = () => Store.getSetting('onlyUnknown') !== false, back = () => showTrack(track);
    const box = document.createElement('div');
    box.className = 'reviewbox jujubox';
    box.innerHTML = `<strong>🌟 ${T('Juju – öva på orden i alla former', 'Juju – practise the words in every form')}</strong>
      <span class="small">${T('Välj <b>Från</b> och <b>Till</b> nedan. Exempel:', 'Choose <b>From</b> and <b>To</b> below. Examples:')}<br>
      • ${T('Svenska → Bestämd plural', 'Swedish → Definite plural')}: <em>en lampa → lamporna</em><br>
      • ${T('Engelska → Svenska', 'English → Swedish')}: <em>lamp → en lampa</em> ${T('(skriv en eller ett!)', '(write en or ett!)')}<br>
      • ${T('Fraser, siffror, månader m.m. tränas mellan Svenska och Engelska.', 'Phrases, numbers, months etc. are practised between Swedish and English.')}</span>
      <div class="rvlist">
        <button class="rvbtn" data-s="sv-juju-genus">🔵🟠 ${T('en eller ett?', 'en or ett?')}</button>
        <button class="rvbtn" data-s="sv-juju-plural">🟢 ${T('vilken plural?', 'which plural?')}</button>
        <button class="rvbtn" data-s="sv-juju-svar">💬 ${T('vilket svar passar?', 'which answer fits?')}</button>
        <button class="rvbtn" data-s="sv-juju-vader">🌦️ ${T('vädret', 'the weather')}</button>
        <button class="rvbtn" id="jclock">🕐 ${T('Vad är klockan?', 'What time is it?')}</button>
      </div>`;
    app.querySelector('.langbar')?.before(box);
    box.querySelectorAll('[data-s]').forEach(b => { const s = gr && gr.sets.find(x => x.id === b.dataset.s); if (!s) return b.remove(); b.onclick = () => playSort(gr, s, only(), back); });
    box.querySelector('#jclock').onclick = () => playJujuClock(back);
    if (typeof jujuModeUi === 'function') jujuModeUi(box);
  };
})();
