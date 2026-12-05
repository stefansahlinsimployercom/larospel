// Juju: bygger allt från ordlistan i juju-ord.js (window.JUJU_ORD).
//  1) Hemligt ämne "Juju" (bara via länken #/juju – syns sedan på startsidan i den webbläsaren):
//     ordträning mellan grundform (en/ett), bestämd form, plural, bestämd plural och engelska.
//  2) Grammatik: två sorteringsspel – "en eller ett?" och "vilken plural?" – med samma ord.
//  3) Språk: en ordlista (svenska ↔ engelska) per grupp.
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);
  const slug = s => s.toLowerCase().replace(/[åä]/g, 'a').replace(/ö/g, 'o').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const noArt = s => s.replace(/^(en|ett)\s+/i, '');
  const first = s => s.split('/')[0].trim();

  // ---- Läs ordlistan ----
  const groups = [];
  let g = null;
  (window.JUJU_ORD || '').split('\n').map(r => r.trim()).forEach((r, k) => {
    if (!r || r.startsWith('//')) return;
    if (r.startsWith('#')) {
      const [sv, en, icon] = r.slice(1).split('|').map(x => (x || '').trim());
      groups.push(g = { id: slug(sv), name: sv, en: en || sv, icon: icon || '📘', words: [] });
      return;
    }
    const [forms, eng] = r.split('=').map(x => (x || '').trim());
    const f = (forms || '').split(',').map(x => x.trim());
    if (f.length !== 4 || f.some(x => !x) || !eng || !/^(en|ett)\s/i.test(f[0])) { console.warn(`juju-ord.js: rad ${k} har fel format och hoppas över:`, r); return; }
    if (!g) groups.push(g = { id: 'ord', name: 'Ord', en: 'Words', icon: '📘', words: [] });
    g.words.push({ grund: f[0], best: f[1], pl: f[2], bpl: f[3], en: eng });
  });
  const all = groups.flatMap(x => x.words);
  if (!all.length) return;
  const facit = w => [w.grund, w.best, w.pl, w.bpl].map(first).join(' – ');

  // ---- 1) Hemliga ämnet ----
  (window.TRACKS ||= []).push({
    id: 'juju', name: 'Juju', icon: '🌟', secret: true,
    languages: { grund: 'Grundform (en/ett)', best: 'Bestämd form', pl: 'Plural', bpl: 'Bestämd plural', en: 'Engelska' },
    categories: [
      ...groups.map(x => ({ id: x.id, name: x.name, icon: x.icon, words: x.words })),
      { id: 'alla', name: 'Alla ord', icon: '🌟', words: all },
    ],
  });

  // ---- 2) Grammatik ----
  const gr = TR('grammatik');
  const plEnd = w => {
    const b = noArt(first(w.grund)), p = first(w.pl);
    if (p === b) return 'noll';
    if (p.length <= b.length && !p.endsWith('er')) return 'oregel';   // man → män (bara vokalen ändras)
    for (const e of ['or', 'ar']) if (p.endsWith(e)) return e;
    if (p.endsWith('r')) return 'er';   // -er och -r hör ihop (katter, hustrur)
    if (p.endsWith('n')) return 'n';
    return 'oregel';
  };
  const PL_B = [['or', '-or', '🟠', 'flicka → flickor'], ['ar', '-ar', '🔵', 'bil → bilar'], ['er', '-er / -r', '🟢', 'katt → katter'],
    ['n', '-n', '🟡', 'äpple → äpplen'], ['noll', 'ingen ändelse', '⚪', 'hus → hus'], ['oregel', 'oregelbunden', '🔴', 'man → män']];
  if (gr) {
    gr.sets.push({
      id: 'sv-juju-genus', name: 'Svenska: en eller ett? (hemmet och familjen)', icon: '📘',
      desc: 'Är det en eller ett? Facit visar alla fyra formerna: obestämd, bestämd, plural och bestämd plural. Tips: bestämd form slutar på -en/-n för en-ord och -et/-t för ett-ord.',
      baskets: [{ id: 'en', name: 'en', icon: '🔵' }, { id: 'ett', name: 'ett', icon: '🟠' }],
      items: all.map(w => ({ n: noArt(first(w.grund)), e: '', b: /^ett\s/i.test(w.grund) ? 'ett' : 'en', why: facit(w) })),
    });
    const used = new Set(all.map(plEnd));
    gr.sets.push({
      id: 'sv-juju-plural', name: 'Svenska: vilken plural?', icon: '📘',
      desc: 'Hur blir ordet i plural? Svenska har fem vanliga pluraländelser: -or (flickor), -ar (bilar), -er eller -r (katter, hustrur) och -n (äpplen) – och många ett-ord får ingen ändelse alls (ett hus – två hus). Några är oregelbundna (en man – två män).',
      baskets: PL_B.filter(([id]) => used.has(id)).map(([id, name, icon]) => ({ id, name, icon })),
      items: all.map(w => ({ n: first(w.grund), e: '', b: plEnd(w), why: facit(w) })),
    });
  }

  // ---- 3) Språk (svenska ↔ engelska) ----
  const sp = TR('sprak');
  if (sp) groups.forEach(x => sp.categories.push({ id: 'juju-' + x.id, name: x.name, icon: x.icon, langs: ['sv', 'en'],
    words: x.words.map(w => ({ sv: w.grund.split('/').map(a => noArt(a.trim())).join('/'), en: w.en })) }));

  // ---- Juju-sidan: genvägar till grammatikspelen överst (anropas av showVocabTrack i game.js) ----
  TR('juju').onShow = track => {
    if (gr) {
      const box = document.createElement('div');
      box.className = 'reviewbox';
      box.innerHTML = `<strong>🌟 Juju – öva på orden i alla former</strong>
        <span class="small">Välj <em>Från</em> och <em>Till</em> nedan, t.ex. <em>Grundform → Bestämd plural</em> (en cykel → cyklarna) eller <em>Engelska → Grundform</em> (då måste du skriva en/ett). Eller sortera:</span>
        <div class="rvlist"><button class="rvbtn" data-s="sv-juju-genus">🔵🟠 en eller ett?</button><button class="rvbtn" data-s="sv-juju-plural">🟢 vilken plural?</button></div>`;
      app.querySelector('.langbar')?.before(box);
      box.querySelectorAll('.rvbtn').forEach(b => b.onclick = () => playSort(gr, gr.sets.find(s => s.id === b.dataset.s), Store.getSetting('onlyUnknown') !== false, () => showTrack(track)));
    }
  };
})();
