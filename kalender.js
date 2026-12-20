// Kalenderknep (type 'kalender'): räkna ut veckodag för vilket datum som helst i huvudet (Conways Doomsday-regel), dagar framåt (mod 7), skottår och påskdagen.
// Allt skapas av spelet och facit räknas ut av kod (inte från minnet). De historiska händelserna är skrivna från minnet – veckodagen är dock alltid uträknad.
// Använder Store, KNOWN_AT, esc, card, shuffle, stopTimer, showHome, juice (om den finns).
(() => {
  const DAYS = ['söndag', 'måndag', 'tisdag', 'onsdag', 'torsdag', 'fredag', 'lördag'], ORDER = [1, 2, 3, 4, 5, 6, 0];
  const MON = ['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december'];
  const mod = (x, m) => ((x % m) + m) % m, rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)];
  const isLeap = y => y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
  const dow = (y, m, d) => new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  const fmtD = (y, m, d) => `${d} ${MON[m - 1]} ${y}`;
  const DD = y => [0, isLeap(y) ? 4 : 3, isLeap(y) ? 29 : 28, 14, 4, 9, 6, 11, 8, 5, 10, 7, 12];   // "domedagsdatum" per månad
  const anchorOf = c => (5 * (c % 4) + 2) % 7;
  const ANCH = '1800-tal fredag · 1900-tal onsdag · 2000-tal tisdag · 2100-tal söndag';
  const cap = s => s[0].toUpperCase() + s.slice(1);

  // Hela uträkningen som en lista – används både som facit och i den lilla kalkylatorn.
  function doomsday(y, m, d) {
    const c = Math.floor(y / 100), yy = y % 100, A = anchorOf(c), a = Math.floor(yy / 12), b = yy % 12, q = Math.floor(b / 4), doom = (A + a + b + q) % 7;
    const dd = DD(y)[m], off = d - dd, ans = mod(doom + off, 7);
    return { c, yy, A, a, b, q, doom, dd, off, ans };
  }
  function stepsHtml(y, m, d) {
    const s = doomsday(y, m, d), w = Math.trunc(Math.abs(s.off) / 7), r = Math.abs(s.off) % 7;
    const offTxt = s.off === 0 ? 'Samma dag som domedagsdatumet.' : `${d} − ${s.dd} = ${s.off} dagar` + (Math.abs(s.off) > 7 ? ` (${w} veckor + ${r} dagar – veckorna spelar ingen roll, bara resten ${r})` : '') + ` ${s.off > 0 ? 'efter' : 'före'} domedagsdatumet.`;
    return `<ol class="calsteps">
      <li><strong>Århundradets ankardag:</strong> ${s.c * 100}-talet → <strong>${DAYS[s.A]}</strong>. <span class="small">(${ANCH})</span></li>
      <li><strong>Årets domedag:</strong> ${s.yy} ÷ 12 = ${s.a} rest ${s.b}; ${s.b} ÷ 4 = ${s.q}. Summan ${s.a} + ${s.b} + ${s.q} = ${s.a + s.b + s.q} dagar framåt från ${DAYS[s.A]} → <strong>${DAYS[s.doom]}</strong>.</li>
      <li><strong>Närmaste domedagsdatum:</strong> ${s.dd}/${m} är en ${DAYS[s.doom]} det här året. ${offTxt} → <strong>${DAYS[s.ans]}</strong>.</li></ol>`;
  }
  const DOOMS = '<strong>Domedagsdatum</strong> (alltid samma veckodag inom ett år): 4/4, 6/6, 8/8, 10/10, 12/12 · 9/5 och 5/9 · 11/7 och 7/11 · sista dagen i februari (28 eller 29) · 14/3 · 3/1 (4/1 i skottår).';

  // ---------- Historiska datum (nutida gregorianska datum; händelserna från minnet) ----------
  const HIST = [
    [1789, 7, 14, 'Bastiljen stormas'], [1809, 3, 13, 'Gustav IV Adolf avsätts'], [1809, 6, 6, 'Regeringsformen antas'], [1815, 6, 18, 'Slaget vid Waterloo'],
    [1865, 4, 14, 'Abraham Lincoln skjuts'], [1876, 3, 10, 'Första telefonsamtalet'], [1903, 12, 17, 'Bröderna Wrights första flygning'], [1905, 6, 7, 'Norges unionsupplösning proklameras'],
    [1912, 4, 15, 'Titanic sjunker'], [1914, 6, 28, 'Skotten i Sarajevo'], [1918, 11, 11, 'Vapenstilleståndet i första världskriget'], [1919, 6, 28, 'Versaillesfreden undertecknas'],
    [1933, 1, 30, 'Hitler blir tysk rikskansler'], [1939, 9, 1, 'Tyskland anfaller Polen'], [1944, 6, 6, 'D-dagen i Normandie'], [1945, 5, 8, 'Segerdagen i Europa'],
    [1945, 8, 6, 'Atombomben över Hiroshima'], [1948, 5, 14, 'Staten Israel utropas'], [1963, 11, 22, 'Kennedy mördas'], [1967, 9, 3, 'Dagen H – högertrafik i Sverige'],
    [1969, 7, 20, 'Första månlandningen'], [1986, 2, 28, 'Olof Palme mördas'], [1986, 4, 26, 'Tjernobylolyckan'], [1989, 11, 9, 'Berlinmuren öppnas'],
    [1991, 12, 26, 'Sovjetunionen upplöses'], [1994, 9, 28, 'M/S Estonia förliser'], [1995, 1, 1, 'Sverige går med i EU'], [2001, 9, 11, 'Terrorattackerna mot USA'],
    [2004, 12, 26, 'Tsunamikatastrofen i Indiska oceanen'], [2020, 3, 11, 'WHO förklarar covid-19 som pandemi'], [1999, 1, 1, 'Euron införs som bokföringsvaluta'], [1945, 4, 30, 'Hitler tar sitt liv'],
  ];

  // ---------- Påskdagen (anonym gregoriansk algoritm) ----------
  function easter(y) {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,
      i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mm = Math.floor((h + l - 7 * m + 114) / 31), dd = ((h + l - 7 * m + 114) % 31) + 1;
    return [mm, dd];
  }

  // ---------- Frågegeneratorer ----------
  const dayOpts = () => ORDER.map(i => ({ v: i, label: cap(DAYS[i]) }));
  const PER = { mix: 'Blandat 1800–2199', n: '1900–2099 (enklast)', f: '1800-tal', s: '2100-tal' };
  const period = () => Store.getSetting('kal-period') || 'n';
  const randYear = () => { const p = period(); if (p === 'n') return 1900 + rnd(200); if (p === 'f') return 1800 + rnd(100); if (p === 's') return 2100 + rnd(100); const r = Math.random(); return r < .55 ? 1900 + rnd(200) : r < .8 ? 1800 + rnd(100) : 2100 + rnd(100); };
  const MODES = {
    veckodag: {
      name: 'Vilken veckodag? (slumpade datum)', icon: '📅', blurb: 'Räkna ut dagen med Doomsday-regeln – gå från lätt till svårt', n: 8,
      make() {
        const y = randYear(), m = 1 + rnd(12), d = 1 + rnd(new Date(Date.UTC(y, m, 0)).getUTCDate()), ans = dow(y, m, d), s = doomsday(y, m, d);
        return { text: `Vilken veckodag var <strong>${fmtD(y, m, d)}</strong>?`, opts: dayOpts(), ans, key: 'wd' + Math.floor(y / 100) * 100,
          hint: `Ankardag för ${Math.floor(y / 100) * 100}-talet: ${DAYS[s.A]}. Domedagsdatum i ${MON[m - 1]}: ${s.dd}/${m}.`, expl: `Rätt svar: <strong>${DAYS[ans]}</strong>.${stepsHtml(y, m, d)}` };
      },
    },
    historia: {
      name: 'Historiska datum', icon: '🏛️', blurb: 'Vilken veckodag var Berlinmuren, D-dagen, månlandningen …?', n: 8,
      make() {
        const [y, m, d, ev] = pick(HIST), ans = dow(y, m, d);
        return { text: `Vilken veckodag var <strong>${fmtD(y, m, d)}</strong>?<br><span class="small">📜 ${esc(ev)}</span>`, opts: dayOpts(), ans, key: `h${y}-${m}-${d}`,
          hint: `Ankardag för ${Math.floor(y / 100) * 100}-talet: ${DAYS[doomsday(y, m, d).A]}.`, expl: `<strong>${esc(ev)}</strong> inträffade en <strong>${DAYS[ans]}</strong>.${stepsHtml(y, m, d)}` };
      },
    },
    framat: {
      name: 'Dagar framåt (mod 7)', icon: '➕', blurb: 'Idag är det torsdag – vilken dag blir det om 100 dagar?', n: 8,
      make() {
        const start = rnd(7), N = pick([10, 20, 30, 45, 50, 60, 75, 90, 100, 120, 150, 180, 200, 250, 300, 365, 400, 1000]), back = Math.random() < .3, ans = mod(start + (back ? -N : N), 7), r = N % 7, w = Math.floor(N / 7);
        return { text: `Det är <strong>${DAYS[start]}</strong>. Vilken veckodag är det ${back ? 'för' : 'om'} <strong>${N}</strong> dagar ${back ? 'sedan' : ''}?`, opts: dayOpts(), ans, key: 'mod7',
          hint: 'En vecka är 7 dagar – bara resten efter delning med 7 spelar roll.',
          expl: `${N} = ${w} veckor + <strong>${r}</strong> dagar. Veckorna ger samma veckodag, så du flyttar bara ${r} dagar ${back ? 'bakåt' : 'framåt'} från ${DAYS[start]} → <strong>${DAYS[ans]}</strong>.<br><span class="small">Bra att veta: 365 dagar = 52 veckor + 1 dag (därför hoppar samma datum fram en veckodag nästa år; i skottår två). 100 dagar = 14 veckor + 2 dagar.</span>` };
      },
    },
    skott: {
      name: 'Skottår eller inte?', icon: '🗓️', blurb: 'Regeln med 4, 100 och 400 – testa den på vanliga fallgropar', n: 8,
      make() {
        const y = Math.random() < .4 ? pick([1700, 1800, 1900, 2000, 2100, 2200, 2400, 1600, 2300, 1500]) : 1600 + rnd(800), ans = isLeap(y) ? 1 : 0;
        const why = y % 400 === 0 ? `${y} är delbart med 400 → skottår (även århundradeår är skottår om de är delbara med 400).` : y % 100 === 0 ? `${y} är delbart med 100 men inte med 400 → <strong>inte</strong> skottår.` : y % 4 === 0 ? `${y} är delbart med 4 men inte med 100 → skottår.` : `${y} är inte delbart med 4 → inte skottår.`;
        return { text: `Var <strong>${y}</strong> ett skottår?`, opts: [{ v: 1, label: 'Ja' }, { v: 0, label: 'Nej' }], ans, key: 'skott', hint: 'Regeln: delbart med 4 – utom hela hundratal, som bara räknas om de är delbara med 400.',
          expl: `${why}<br><span class="small">Skottårsregeln gör att kalenderåret blir 365,2425 dagar lång – nästan exakt lika långt som solåret.</span>` };
      },
    },
    pask: {
      name: 'Påskdagen', icon: '🐣', blurb: 'Första söndagen efter första fullmånen efter vårdagjämningen', n: 6,
      make() {
        const y = 1950 + rnd(100), [m, d] = easter(y), cor = new Date(Date.UTC(y, m - 1, d)), ds = new Set([0]);
        const opts = [{ v: 0, label: `${d} ${MON[m - 1]}`, dt: cor.getTime() }];
        for (const off of shuffle([-14, -7, 7, 14, 21, -21])) { if (opts.length >= 4) break; const t = new Date(cor.getTime() + off * 864e5); const mm = t.getUTCMonth() + 1, dd = t.getUTCDate(); if (mm === 3 && dd < 22 || mm === 4 && dd > 25 || mm < 3 || mm > 4) continue; opts.push({ v: opts.length, label: `${dd} ${MON[mm - 1]}`, dt: t.getTime() }); }
        const sh = shuffle(opts).map((o, i) => ({ ...o, v: i, ok: o.dt === cor.getTime() }));
        return { text: `Vilket datum var påskdagen år <strong>${y}</strong>?`, opts: sh, ans: sh.findIndex(o => o.ok), key: 'pask',
          hint: 'Påskdagen är alltid en söndag mellan 22 mars och 25 april.',
          expl: `Påskdagen ${y} föll på <strong>${d} ${MON[m - 1]}</strong> (en ${DAYS[dow(y, m, d)]}). Regeln: första söndagen efter första fullmånen på eller efter vårdagjämningen (21 mars). Fullmånen följer månens 29,5-dagarscykel och därför flyttar sig påsken mellan 22 mars och 25 april. Att räkna ut det i huvudet är riktigt svårt – Gauss gjorde en formel för det.` };
      },
    },
  };
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- Sidor ----------
  function showCalTrack(track) {
    stopTimer();
    app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${esc(track.name)}</h2>
      <p class="legend">${esc(track.intro)}</p>
      <label class="check">Tidsperiod för veckodagsuppgifterna: <select id="calper">${Object.entries(PER).map(([k, n]) => `<option value="${k}" ${k === period() ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <div class="quizzes"></div>`;
    app.querySelector('.back').onclick = showHome;
    app.querySelector('#calper').onchange = e => Store.setSetting('kal-period', e.target.value);
    const box = app.querySelector('.quizzes');
    box.appendChild(card('<strong>📘 Lär dig Doomsday-knepet</strong><small>Tre steg, en tabell att komma ihåg – och en kalkylator som visar uträkningen för vilket datum du vill</small>', () => showCalLearn(track)));
    Object.entries(MODES).forEach(([id, M]) => {
      const m = Store.known('kalender/' + id), k = Object.values(m).filter(v => v >= KNOWN_AT).length;
      box.appendChild(card(`<strong>${M.icon} ${esc(M.name)}</strong><small>${esc(M.blurb)}${k ? ` · ✅ ${k} klarade` : ''}</small>`, () => playCal(track, id)));
    });
  }

  function showCalLearn(track) {
    stopTimer();
    const today = new Date(), iso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>📘 Doomsday-regeln</h2>
      <p>John Conway kom på ett sätt att räkna ut veckodagen för <em>vilket datum som helst</em> i huvudet. Hemligheten: i varje år finns några <strong>domedagsdatum</strong> som alltid faller på samma veckodag – och från dem räknar du till ditt datum.</p>
      <h3>1. Lär dig domedagsdatumen</h3><p>${DOOMS}</p>
      <p class="small">Minnesregler: <em>"4/4, 6/6, 8/8, 10/10, 12/12"</em> – de jämna månaderna – och <em>"9-5 på 7-Eleven"</em>: 9/5 och 5/9, 7/11 och 11/7. Mars har 14/3 (pi-dagen) och februari har sin sista dag.</p>
      <h3>2. Räkna ut årets domedag</h3>
      <ol><li><strong>Ankardag för århundradet:</strong> ${ANCH}. (Mönstret upprepas var 400:e år.)</li>
      <li>Ta de två sista siffrorna <strong>yy</strong>. Dela med 12: <em>a</em> = antal hela tolvor, <em>b</em> = resten. Dela b med 4 (avrunda ner): <em>c</em>.</li>
      <li>Årets domedag = ankardagen + <em>a + b + c</em> dagar (räkna veckodagar, 7 dagar = samma dag igen).</li></ol>
      <h3>3. Gå från domedagsdatumet till ditt datum</h3><p>Hitta närmaste domedagsdatum i samma månad och räkna dagarna fram eller tillbaka. <em>Exempel: 20 juli 1969.</em> Ankardag 1900-tal = onsdag. 69 ÷ 12 = 5 rest 9; 9 ÷ 4 = 2. 5 + 9 + 2 = 16 → 16 mod 7 = 2 → onsdag + 2 = fredag. Domedagsdatum i juli: 11/7 (en fredag). 20 − 11 = 9 → 9 mod 7 = 2 → fredag + 2 = <strong>söndag</strong> ✓.</p>
      <h3>🧮 Kalkylator</h3>
      <p><label>Datum: <input type="date" id="caldate" value="${iso}" min="1583-01-01" max="2999-12-31"></label></p><div id="calout"></div>
      <p class="small">Metoden gäller den nuvarande (gregorianska) kalendern. Sverige gick över till den 1753 – före dess gäller andra datum.</p>
      <p><button class="btn" id="calplay">🎯 Öva veckodagar</button></p>`;
    app.querySelector('.back').onclick = () => showCalTrack(track);
    const out = app.querySelector('#calout'), inp = app.querySelector('#caldate');
    const upd = () => { const [y, m, d] = inp.value.split('-').map(Number); if (!y) { out.innerHTML = ''; return; } out.innerHTML = `<p><strong>${fmtD(y, m, d)} är en ${DAYS[dow(y, m, d)]}.</strong></p>${stepsHtml(y, m, d)}`; };
    inp.oninput = upd; upd();
    app.querySelector('#calplay').onclick = () => playCal(track, 'veckodag');
  }

  function playCal(track, modeId) {
    stopTimer();
    const M = MODES[modeId], qs = Array.from({ length: M.n }, () => M.make()), res = []; let i = 0, streak = 0;
    const t0 = Date.now();
    function show() {
      const q = qs[i];
      app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>${M.icon} ${esc(M.name)} <small class="lvl">${i + 1}/${qs.length}</small></h2>
        <div class="dots">${qs.map((_, k) => `<span class="fdot ${k < res.length ? (res[k] ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('')}</div>
        <p class="calq">${q.text}</p>
        <p><button class="btn secondary" id="calhint">💡 Tips</button> <span class="small" id="calhintt"></span></p>
        <div class="calopts">${q.opts.map((o, k) => `<button class="btn" data-k="${k}">${esc(o.label)}</button>`).join(' ')}</div>
        <div id="calres"></div>`;
      app.querySelector('.back').onclick = () => showCalTrack(track);
      app.querySelector('#calhint').onclick = () => { app.querySelector('#calhintt').textContent = q.hint; };
      app.querySelectorAll('.calopts button').forEach(b => b.onclick = () => {
        const k = +b.dataset.k, ok = q.opts[k].v === q.ans;
        res.push(ok); streak = ok ? streak + 1 : 0;
        app.querySelectorAll('.calopts button').forEach(x => { x.disabled = true; if (q.opts[+x.dataset.k].v === q.ans) x.style.outline = '3px solid #2a9d3f'; });
        if (!ok) b.style.outline = '3px solid #d33';
        Store.updateWords('kalender/' + modeId, [{ key: q.key, ok }]);
        if (typeof juice === 'function') try { juice(ok, b, streak); } catch { }
        app.querySelector('#calres').innerHTML = `<div class="rnote ${ok ? 'good' : 'bad'}">${ok ? '✅ Rätt!' : '❌ Inte riktigt.'}</div>${q.expl}<p><button class="btn" id="calnext">${i + 1 < qs.length ? 'Nästa →' : 'Se resultat'}</button></p>`;
        app.querySelector('#calnext').onclick = () => { i++; i < qs.length ? show() : done(); };
      });
    }
    function done() {
      const sc = res.filter(Boolean).length;
      Store.addAttempt({ quiz: 'kalender/' + modeId, title: `${M.icon} ${M.name}`, at: new Date().toISOString(), score: sc, total: qs.length, secs: Math.round((Date.now() - t0) / 1000), missed: [] });
      app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>${M.icon} ${esc(M.name)}</h2><h3>${sc} av ${qs.length} rätt${sc === qs.length ? ' 🎉' : ''}</h3>
        <p><button class="btn" id="calagain">Spela igen</button> <button class="btn secondary" id="callearn">📘 Doomsday-knepet</button></p>`;
      app.querySelector('.back').onclick = () => showCalTrack(track);
      app.querySelector('#calagain').onclick = () => playCal(track, modeId);
      app.querySelector('#callearn').onclick = () => showCalLearn(track);
    }
    show();
  }

  window.showCalTrack = showCalTrack;
  window.__calDoomsday = doomsday;   // för testning
  (window.TRACKS ||= []).push({
    id: 'kalender', name: 'Kalenderknep: veckodag i huvudet', icon: '📅', type: 'kalender',
    intro: 'Vilken veckodag var Berlinmuren? Vilken dag blir det om 100 dagar? Med lite knep räknar du det i huvudet: Doomsday-regeln för veckodagar, mod 7 för dagar framåt, skottårsregeln och påskdagen.',
  });
})();
