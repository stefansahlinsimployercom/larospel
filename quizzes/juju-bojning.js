// Juju: böjning av adjektiv (bra – bättre – bäst) och oregelbundna verb (springa – sprang – sprungit).
//  • Sorteringsspelet "Svenska: hur jämförs adjektivet?" i Grammatik (fyra mönster).
//  • Flervalsspelet playJujuForms('komp' | 'verb'): en form saknas – välj rätt bland fyra. Sparas som juju/komp och juju/verb.
//  • Knappar på Juju-sidan (lindar juju.onShow från juju.js).
// Lägga till ord: en rad i COMP eller VERBS nedan. Flera rätta former skiljs med "/" (den första visas).
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);
  const juju = TR('juju'); if (!juju) return;
  const T = (sv, en) => { try { return localStorage.getItem('larospel-ui-lang') === 'en' ? en : sv; } catch { return sv; } };

  // grundform | komparativ | superlativ | engelska | mönster
  const COMP = `
    snabb | snabbare | snabbast | fast | are
    glad | gladare | gladast | happy | are
    varm | varmare | varmast | warm | are
    kall | kallare | kallast | cold | are
    billig | billigare | billigast | cheap | are
    dyr | dyrare | dyrast | expensive | are
    rolig | roligare | roligast | fun | are
    svår | svårare | svårast | difficult | are
    lätt | lättare | lättast | easy | are
    ny | nyare | nyast | new | are
    trött | tröttare | tröttast | tired | are
    ren | renare | renast | clean | are
    stor | större | störst | big | re
    lång | längre | längst | long/tall | re
    ung | yngre | yngst | young | re
    tung | tyngre | tyngst | heavy | re
    hög | högre | högst | high | re
    låg | lägre | lägst | low | re
    bra | bättre | bäst | good | oregel
    dålig | sämre/dåligare | sämst/dåligast | bad | oregel
    gammal | äldre | äldst | old | oregel
    liten | mindre | minst | small | oregel
    mycket | mer/mera | mest | much | oregel
    många | fler/flera | flest | many | oregel
    gärna | hellre | helst | gladly (rather) | oregel
    få | färre | färst | few | oregel
    intressant | mer intressant | mest intressant | interesting | mer
    spännande | mer spännande | mest spännande | exciting | mer
    praktisk | mer praktisk | mest praktisk | practical | mer
    fantastisk | mer fantastisk | mest fantastisk | fantastic | mer
    intresserad | mer intresserad | mest intresserad | interested | mer`
    .trim().split('\n').map(r => { const [b, k, s, en, g] = r.split('|').map(x => x.trim()); return { b, k, s, en, g }; });

  // infinitiv | presens | preteritum | supinum | engelska
  const VERBS = `
    vara | är | var | varit | be
    ha | har | hade | haft | have
    gå | går | gick | gått | go/walk
    göra | gör | gjorde | gjort | do/make
    säga | säger | sa/sade | sagt | say
    se | ser | såg | sett | see
    komma | kommer | kom | kommit | come
    ta | tar | tog | tagit | take
    ge | ger | gav | gett/givit | give
    få | får | fick | fått | get
    veta | vet | visste | vetat | know
    kunna | kan | kunde | kunnat | can
    vilja | vill | ville | velat | want
    bli | blir | blev | blivit | become
    sova | sover | sov | sovit | sleep
    äta | äter | åt | ätit | eat
    dricka | dricker | drack | druckit | drink
    springa | springer | sprang | sprungit | run
    skriva | skriver | skrev | skrivit | write
    sitta | sitter | satt | suttit | sit
    stå | står | stod | stått | stand
    ligga | ligger | låg | legat | lie
    sjunga | sjunger | sjöng | sjungit | sing
    flyga | flyger | flög | flugit | fly
    bära | bär | bar | burit | carry
    hinna | hinner | hann | hunnit | have time to
    lägga | lägger | la/lade | lagt | put
    sälja | säljer | sålde | sålt | sell
    välja | väljer | valde | valt | choose
    dra | drar | drog | dragit | pull
    slå | slår | slog | slagit | hit
    heta | heter | hette | hetat | be called
    le | ler | log | lett | smile`
    .trim().split('\n').map(r => { const [b, pres, pret, sup, en] = r.split('|').map(x => x.trim()); return { b, pres, pret, sup, en }; });

  const first = s => s.split('/')[0];
  const all = s => s.split('/').map(x => x.trim());

  // ---- Sorteringsspel i Grammatik ----
  const gr = TR('grammatik');
  if (gr) gr.sets.push({
    id: 'sv-juju-komp', name: 'Svenska: hur jämförs adjektivet? (bra – bättre – bäst)', icon: '📘',
    desc: 'De flesta adjektiv får -are och -ast (snabb – snabbare – snabbast). Några korta får -re och -st, ofta med ny vokal (stor – större – störst). Några byter helt ord (bra – bättre – bäst). Långa ord och ord på -isk, -ande och -ad använder mer och mest. Sortera orden.',
    baskets: [{ id: 'are', name: '-are / -ast', icon: '🔵' }, { id: 're', name: '-re / -st (ny vokal)', icon: '🟢' },
      { id: 'oregel', name: 'helt nytt ord', icon: '🔴' }, { id: 'mer', name: 'mer / mest', icon: '🟣' }],
    items: COMP.map(c => ({ n: c.b, e: '', b: c.g, why: `${c.b} – ${first(c.k)} – ${first(c.s)} (${c.en})` })),
  });
  juju.teaserAlso = [...(juju.teaserAlso || []), 'grammatik/sv-juju-komp', 'grammatik/sv-verb'];

  // ---- Felaktiga men rimliga alternativ ----
  const stemOf = b => b.endsWith('a') ? b.slice(0, -1) : b;
  const wrongs = {
    k: c => [stemOf(c.b) + 'are', c.b + 're', 'mer ' + c.b, first(c.s), stemOf(c.b) + 'ere'],
    s: c => [stemOf(c.b) + 'ast', c.b + 'st', 'mest ' + c.b, first(c.k) + 'st', first(c.k)],
    pres: v => [stemOf(v.b) + 'ar', stemOf(v.b) + 'er', v.b + 'r', v.b, first(v.pret)],
    pret: v => [stemOf(v.b) + 'ade', stemOf(v.b) + 'de', stemOf(v.b) + 'te', v.b + 'dde', first(v.sup), v.pres],
    sup: v => [stemOf(v.b) + 'at', stemOf(v.b) + 'it', first(v.pret) + 'it', first(v.pret), stemOf(v.b) + 't', stemOf(v.b) + 'tt'],
  };
  const KINDS = {
    komp: { data: COMP, slots: ['k', 's'], title: () => T('📈 bra – bättre – bäst', '📈 good – better – best'),
      legend: () => T('En form saknas. Välj rätt! Komparativ = "mer" (större än …), superlativ = "mest" (störst av alla).',
        'One form is missing. Choose the right one! Comparative = "more" (bigger than …), superlative = "most" (the biggest of all).'),
      row: c => [c.b, c.k, c.s], name: { k: T('komparativ', 'comparative'), s: T('superlativ', 'superlative') } },
    verb: { data: VERBS, slots: ['pres', 'pret', 'sup'], title: () => T('🏃 Oregelbundna verb', '🏃 Irregular verbs'),
      legend: () => T('En form saknas. Välj rätt! Ordningen är: infinitiv (att …) – presens (nu) – preteritum (förr) – supinum (har …).',
        'One form is missing. Choose the right one! The order is: infinitive (to …) – present (now) – past (before) – supine (has …).'),
      row: v => [v.b, v.pres, v.pret, v.sup], name: { pres: T('presens', 'present'), pret: T('preteritum', 'past'), sup: T('supinum', 'supine') } },
  };
  const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);

  window.playJujuForms = function (kind, onBack) {
    stopTimer();
    const K = KINDS[kind], pk = 'juju/' + kind, N = 10;
    const km = Store.known(pk), pool = shuffle(K.data.filter(x => (km[x.b] || 0) < KNOWN_AT));
    const qs = (pool.length >= N ? pool : [...pool, ...shuffle(K.data.filter(x => !pool.includes(x)))]).slice(0, N)
      .map(x => ({ x, slot: K.slots[Math.floor(Math.random() * K.slots.length)] }));
    let i = 0, score = 0;
    const res = [];
    app.innerHTML = `<button class="back">← Juju</button><h2>${K.title()} <small class="lvl" id="fscore"></small></h2>
      <p class="legend">${K.legend()}</p><div id="fstage"></div>`;
    app.querySelector('.back').onclick = onBack;
    const stage = app.querySelector('#fstage');
    function show() {
      const { x, slot } = qs[i], right = first(x[slot]), ok = new Set(all(x[slot]));
      const wrong = [...new Set(wrongs[slot](x))].filter(w => w && !ok.has(w));
      const opts = shuffle([right, ...shuffle(wrong).slice(0, 3)]);
      const cells = K.row(x).map((f, j) => (kind === 'komp' ? ['b', 'k', 's'] : ['b', 'pres', 'pret', 'sup'])[j] === slot ? '<b class="fblank">___</b>' : esc(first(f)));
      stage.innerHTML = `<p class="small">${i + 1} / ${N}</p>
        <div class="qcard"><div class="frow">${cells.join(' – ')}</div>
        <div class="small">${T('Vilken form saknas?', 'Which form is missing?')} <b>${K.name[slot]}</b> · ${T('engelska', 'English')}: <em>${esc(x.en)}</em></div></div>
        <div class="vopts col">${opts.map(o => `<button class="vopt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div><div id="fmsg"></div>`;
      stage.querySelectorAll('.vopt').forEach(b => b.onclick = () => {
        const good = b.dataset.o === right; if (good) score++;
        res.push({ key: x.b, ok: good });
        stage.querySelectorAll('.vopt').forEach(y => { y.disabled = true; if (y.dataset.o === right) y.classList.add('ok'); else if (y === b) y.classList.add('bad'); });
        app.querySelector('#fscore').textContent = `${score}/${i + 1}`;
        const full = K.row(x).map(f => f.replace(/\//g, ' / ')).join(' – ');
        stage.querySelector('#fmsg').innerHTML = `<div class="rnote ${good ? 'ok' : 'bad'}"><strong>${good ? T('✅ Rätt!', '✅ Correct!') : T('❌ Rätt svar:', '❌ Right answer:') + ' ' + esc(right)}</strong>
          <br>${esc(full)}${x.g ? ' <span class="small">(' + esc(gr ? gr.sets.find(s => s.id === 'sv-juju-komp').baskets.find(bk => bk.id === x.g).name : x.g) + ')</span>' : ''}
          <br><button class="btn" id="fnext">${i + 1 < N ? T('Nästa →', 'Next →') : T('Se resultatet →', 'See the result →')}</button></div>`;
        const nb = stage.querySelector('#fnext'); nb.focus();
        nb.onclick = () => { i++; i < N ? show() : done(); };
      });
    }
    function done() {
      const fresh = Store.updateWords(pk, res);
      Store.addAttempt({ quiz: pk, title: K.title(), at: new Date().toISOString(), score, total: N, secs: 0,
        missed: res.filter(r => !r.ok).map(r => ({ q: r.key, a: K.row(K.data.find(d => d.b === r.key)).map(first).join(' – ') })) });
      stage.innerHTML = `<div class="result"><strong>${score === N ? T('🎉 Alla rätt!', '🎉 All correct!') : T('Klart!', 'Done!')}</strong> ${score} ${T('av', 'of')} ${N}
        ${fresh ? `<br>📚 ${fresh === 1 ? T('1 nytt ord som du nu kan!', '1 new word you now know!') : fresh + ' ' + T('nya ord som du nu kan!', 'new words you now know!')}` : ''}
        <br><button class="btn" id="fagain">${T('Kör igen', 'Play again')}</button></div>`;
      stage.querySelector('#fagain').onclick = () => playJujuForms(kind, onBack);
    }
    show();
  };

  // ---- Knappar på Juju-sidan ----
  const baseShow = juju.onShow;
  juju.onShow = track => {
    if (baseShow) baseShow(track);
    const list = app.querySelector('.jujubox .rvlist'); if (!list) return;
    const back = () => showTrack(track), only = () => Store.getSetting('onlyUnknown') !== false;
    list.insertAdjacentHTML('beforeend', `
      <button class="rvbtn" id="jkomp">📈 ${T('bra – bättre – bäst', 'good – better – best')}</button>
      <button class="rvbtn" data-g="sv-juju-komp">📈 ${T('sortera: hur jämförs ordet?', 'sort: how is it compared?')}</button>
      <button class="rvbtn" id="jverb">🏃 ${T('oregelbundna verb', 'irregular verbs')}</button>
      <button class="rvbtn" data-g="sv-verb">🔁 ${T('verbmönster (i – a – u …)', 'verb patterns (i – a – u …)')}</button>`);
    list.querySelector('#jkomp').onclick = () => playJujuForms('komp', back);
    list.querySelector('#jverb').onclick = () => playJujuForms('verb', back);
    list.querySelectorAll('[data-g]').forEach(b => { const s = gr && gr.sets.find(x => x.id === b.dataset.g); if (!s) return b.remove(); b.onclick = () => playSort(gr, s, only(), back); });
  };
})();
