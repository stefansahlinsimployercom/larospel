// Två mattespel utanför färdighetsträdet:
//  📈 Vilken linje? – para ihop linjens ekvation med rätt graf. Går från y = kx + m med heltal, via bråk-lutningar,
//     till andra skrivsätt (ax + by = c, y − y₁ = k(x − x₁), lodräta/vågräta) och till sist baklänges: graf → ekvation.
//  📑 Läs aktierapporten – en påhittad kvartalsrapport: peka ut nyckeltalen (EBIT, vinst per aktie …) och dra/klicka in
//     siffrorna i formler för rörelsemarginal, P/E, soliditet m.m.
// Korten visas under matteträdet (showMathTree), på Ekonomi och i Vardagsmatte. Laddas efter math.js.
(() => {
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const MIN = s => String(s).replace(/-/g, '−');
  const FR = { '1/2': '½', '-1/2': '−½', '1/3': '⅓', '-1/3': '−⅓', '2/3': '⅔', '-2/3': '−⅔', '1/4': '¼', '-1/4': '−¼', '3/4': '¾', '-3/4': '−¾', '3/2': '1,5', '-3/2': '−1,5' };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };

  // ---------- 📈 Vilken linje? ----------
  // En linje: { v: true, x0 } (lodrät) eller { p, q, m }: y = (p/q)·x + m
  const L = (p, q, m) => { const g = gcd(p, q) * Math.sign(q); return { p: p / g, q: q / g, m }; };
  const yAt = (l, x) => l.p / l.q * x + l.m;
  const same = (a, b) => (a.v || b.v) ? (a.v && b.v && a.x0 === b.x0) : (a.p * b.q === b.p * a.q && a.m === b.m);
  const kStr = l => { const s = `${l.p}/${l.q}`; if (l.q === 1) return l.p === 1 ? '' : l.p === -1 ? '−' : MIN(l.p); return FR[s] || MIN((l.p / l.q).toFixed(2).replace('.', ',')); };
  const plus = n => (n < 0 ? ` − ${-n}` : n > 0 ? ` + ${n}` : '');
  function eqStr(l, form) {
    if (l.v) return `x = ${MIN(l.x0)}`;
    if (l.p === 0) return `y = ${MIN(l.m)}`;
    if (form === 'std') {                                   // −p·x + q·y = q·m, med positivt y-tal
      let a = -l.p, b = l.q, c = l.q * l.m;
      const ax = a === 1 ? 'x' : a === -1 ? '−x' : MIN(a) + 'x', by = b === 1 ? 'y' : b + 'y';
      return a < 0 ? `${by} − ${ax.replace('−', '')} = ${MIN(c)}` : `${ax} + ${by} = ${MIN(c)}`;
    }
    if (form === 'ps') {                                    // y − y₁ = k(x − x₁), x₁ en multipel av q så y₁ blir heltal
      const x1 = l.q * pick([-2, -1, 1, 2].filter(s => Math.abs(l.q * s) <= 4)), y1 = yAt(l, x1);
      return `y${plus(-y1)} = ${kStr(l) === '' ? '' : kStr(l) === '−' ? '−' : kStr(l)}(x${plus(-x1)})`;
    }
    return `y = ${kStr(l)}x${plus(l.m)}`;
  }
  const LEVELS = [
    null,
    { name: 'y = kx + m med heltal', tip: 'm = där linjen skär y-axeln. k = hur många steg upp (eller ner) för varje steg åt höger.' },
    { name: 'Lutning som bråk', tip: 'k = ½ betyder ett steg upp för varje två steg åt höger. k = −⅔: två ner för tre åt höger.' },
    { name: 'Andra skrivsätt', tip: 'Skriv om till y = kx + m: 2x + y = 4 → y = −2x + 4. y − 1 = 3(x − 2) går genom (2, 1) med k = 3. x = 3 är lodrät, y = 3 vågrät.' },
    { name: 'Baklänges: vilken ekvation?', tip: 'Läs av m där linjen korsar y-axeln och räkna lutningen mellan två tydliga rutpunkter.' },
  ];
  function genLine(lv) {
    if (lv === 1) return L(r(-3, 3) || 1, 1, r(-4, 4));
    if (lv === 2) { const [p, q] = pick([[1, 2], [-1, 2], [1, 3], [-1, 3], [2, 3], [-2, 3], [3, 2], [-3, 2], [1, 4], [-3, 4]]); return L(p, q, r(-3, 3)); }
    const t = r(0, 9);
    if (t === 0) return { v: true, x0: r(-4, 4) || 2 };
    if (t === 1) return L(0, 1, r(-4, 4) || 3);
    return pick([genLine(1), genLine(1), genLine(2)]);
  }
  function trap(l, form) {          // ett typiskt misstag
    if (l.v) return L(0, 1, l.x0);                         // x = 3 förväxlas med y = 3
    if (l.p === 0) return { v: true, x0: l.m || 2 };
    if (form === 'std') return L(-l.p * 1, l.q, -l.m);     // tecknen fel när man flyttar över
    return pick([L(-l.p, l.q, l.m), L(l.p, l.q, -l.m), L(l.q, l.p || 1, l.m)]);
  }
  const W = 240, S = 20, X = x => (x + 6) * S, Y = y => (6 - y) * S;
  const COLORS = ['#e4572e', '#2e86ab', '#3bb273', '#a05eb5'];
  function lineSvg(l, col, i, label) {
    let x1, y1, x2, y2;
    if (l.v) { x1 = x2 = X(l.x0); y1 = 0; y2 = W; } else { x1 = X(-6); y1 = Y(yAt(l, -6)); x2 = X(6); y2 = Y(yAt(l, 6)); }
    // etikett där linjen syns: en punkt inne i rutan
    let lx, ly; const xs = [4.5, -4.5, 2.5, -2.5, 0.8];
    if (l.v) { lx = X(l.x0) + 4; ly = 14 + 22 * i; } else { const x = xs.find(x => Math.abs(yAt(l, x)) < 5.2) ?? 0; lx = X(x) + 4; ly = Y(yAt(l, x)) - 4; }
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="3" data-i="${i}" class="lgline"/>` + (label ? `<text x="${lx}" y="${ly}" fill="${col}" font-weight="700" font-size="14">${label}</text>` : '');
  }
  function gridSvg(inner) {
    let g = '';
    for (let i = -6; i <= 6; i++) g += `<line x1="${X(i)}" y1="0" x2="${X(i)}" y2="${W}" class="lggrid"/><line x1="0" y1="${Y(i)}" x2="${W}" y2="${Y(i)}" class="lggrid"/>`;
    g += `<line x1="${X(0)}" y1="0" x2="${X(0)}" y2="${W}" class="lgaxis"/><line x1="0" y1="${Y(0)}" x2="${W}" y2="${Y(0)}" class="lgaxis"/>`;
    for (let i = -5; i <= 5; i++) if (i && i % 1 === 0) g += `<text x="${X(i) - 3}" y="${Y(0) + 12}" class="lgnum">${i % 2 ? '' : MIN(i)}</text><text x="${X(0) + 3}" y="${Y(i) + 4}" class="lgnum">${i % 2 ? '' : MIN(i)}</text>`;
    return `<svg class="lgsvg" viewBox="0 0 ${W} ${W}"><defs><clipPath id="lgclip"><rect width="${W}" height="${W}"/></clipPath></defs>${g}<g clip-path="url(#lgclip)">${inner}</g></svg>`;
  }

  window.playLines = function (onBack) {
    stopTimer();
    const plan = [1, 1, 1, 2, 2, 3, 3, 3, 4, 4], res = [];
    let i = 0, tries = 0;
    function show() {
      if (i >= plan.length) return done();
      const lv = plan[i], form = lv >= 3 ? pick(['km', 'std', 'ps', 'std']) : 'km';
      const right = genLine(Math.min(lv, 3)), cands = [right], tr = trap(right, form);
      if (!cands.some(c => same(c, tr))) cands.push(tr);
      while (cands.length < 4) { const c = genLine(Math.min(lv, 3)); if (!cands.some(x => same(x, c))) cands.push(c); }
      const order = cands.map((c, k) => [Math.random(), c]).sort((a, b) => a[0] - b[0]).map(x => x[1]), ri = order.indexOf(right);
      const rev = lv === 4;
      app.innerHTML = `
        <button class="back">← Tillbaka</button>
        <h2>📈 Vilken linje? <small>${i + 1}/${plan.length} · nivå ${lv}: ${LEVELS[lv].name}</small></h2>
        <p class="small">${LEVELS[lv].tip}</p>
        <div class="lgwrap">
          ${rev ? gridSvg(lineSvg(right, COLORS[1], 0, '')) : gridSvg(order.map((c, k) => lineSvg(c, COLORS[k], k, 'ABCD'[k])).join(''))}
          <div class="lgside">
            ${rev ? '<p><strong>Vilken ekvation hör till linjen?</strong></p>' : `<p class="lgeq">${eqStr(right, form)}</p><p>Vilken linje är det? Klicka på linjen eller bokstaven.</p>`}
            <div class="lgopts">${order.map((c, k) => `<button class="btn secondary lgopt" data-k="${k}" ${rev ? '' : `style="border-color:${COLORS[k]};color:${COLORS[k]}"`}>${rev ? eqStr(c, pick(['km', 'km', 'std'])) : 'ABCD'[k]}</button>`).join('')}</div>
            <div id="lgfeed"></div>
          </div>
        </div>`;
      app.querySelector('.back').onclick = onBack;
      const answer = k => {
        const ok = k === ri, feed = app.querySelector('#lgfeed');
        if (!ok) {
          tries++;
          const c = order[k];
          feed.innerHTML = `<p class="rnote bad">❌ ${rev ? 'Den ekvationen' : 'Den linjen'} är ${eqStr(c, 'km')}. ${c.v ? 'Lodrät linje: x är samma hela vägen.' : `Den skär y-axeln i ${MIN(c.m)} och har lutningen ${kStr(c) === '' ? '1' : kStr(c) === '−' ? '−1' : kStr(c)}.`}</p>`;
          if (tries < 2) return;
        }
        res.push(ok && tries === 0);
        feed.innerHTML += `<p class="rnote ${ok ? 'good' : ''}">${ok ? (tries ? '✅ Rätt nu!' : '✅ Rätt!') : '👉 Rätt svar var ' + (rev ? eqStr(right, 'km') : 'ABCD'[ri])} – i formen y = kx + m: <strong>${eqStr(right, 'km')}</strong></p><p><button class="btn" id="lgnext">Nästa →</button></p>`;
        app.querySelectorAll('.lgopt').forEach(b => b.disabled = true);
        app.querySelector('#lgnext').onclick = () => { i++; tries = 0; show(); };
        app.querySelector('#lgnext').focus();
      };
      app.querySelectorAll('.lgopt').forEach(b => b.onclick = () => answer(+b.dataset.k));
      if (!rev) app.querySelectorAll('.lgline').forEach(l => l.onclick = () => { if (!app.querySelector('#lgnext')) answer(+l.dataset.i); });
    }
    function done() {
      const score = res.filter(Boolean).length;
      const byLv = [1, 2, 3, 4].map(lv => ({ key: 'niva' + lv, ok: plan.every((p, k) => p !== lv || res[k]) }));
      Store.updateWords('matte/linjer', byLv);
      Store.addAttempt({ quiz: 'matte/linjer', title: '📈 Vilken linje?', at: new Date().toISOString(), score, total: plan.length, secs: 0, missed: [] });
      app.innerHTML = `<button class="back">← Tillbaka</button><h2>📈 Vilken linje? – klart</h2>
        <p class="big">${score} av ${plan.length} rätt på första försöket</p>
        <p>${[1, 2, 3, 4].map(lv => `${byLv[lv - 1].ok ? '✅' : '🔁'} Nivå ${lv}: ${LEVELS[lv].name}`).join('<br>')}</p>
        <p><button class="btn" id="again">Spela igen</button></p>`;
      app.querySelector('.back').onclick = onBack;
      app.querySelector('#again').onclick = () => playLines(onBack);
    }
    show();
  };

  // ---------- 📑 Läs aktierapporten ----------
  const COMP = ['Nordljus Teknik AB', 'Fjällbo Livs AB', 'Kustvind Energi AB', 'Granit Medtech AB', 'Älvdal Logistik AB', 'Solsidan Spel AB'];
  const sek = n => Math.round(n).toLocaleString('sv-SE').replace(/-/g, '−');
  const kr = (n, d = 2) => n.toFixed(d).replace('.', ',').replace('-', '−');
  function makeReport() {
    const oms = 10 * r(80, 600), brutto = oms * (0.35 + Math.random() * 0.25), ebit = oms * (0.05 + Math.random() * 0.15), fin = -r(5, 40);
    const ebt = ebit + fin, skatt = ebt * 0.206, netto = ebt - skatt, aktier = r(20, 200), eps = netto / aktier;
    const kurs = Math.round(eps * r(8, 30) * 4) / 4 || 10, utd = Math.max(0.25, Math.round(eps * (0.3 + Math.random() * 0.3) * 4) / 4);
    const tillg = oms * (0.8 + Math.random() * 0.8), ek = tillg * (0.25 + Math.random() * 0.4), skulder = tillg - ek, kassa = netto * (1.1 + Math.random() * 0.5);
    const rows = [
      { id: 'oms', g: 'Resultaträkning (MSEK)', l: 'Nettoomsättning', v: oms, s: sek(oms) },
      { id: 'brutto', l: 'Bruttoresultat', v: brutto, s: sek(brutto) },
      { id: 'ebit', l: 'Rörelseresultat', v: ebit, s: sek(ebit) },
      { id: 'fin', l: 'Finansnetto', v: fin, s: sek(fin) },
      { id: 'ebt', l: 'Resultat efter finansiella poster', v: ebt, s: sek(ebt) },
      { id: 'skatt', l: 'Skatt', v: -skatt, s: sek(-skatt) },
      { id: 'netto', l: 'Periodens resultat', v: netto, s: sek(netto) },
      { id: 'tillg', g: 'Balansräkning (MSEK)', l: 'Summa tillgångar', v: tillg, s: sek(tillg) },
      { id: 'ek', l: 'Eget kapital', v: ek, s: sek(ek) },
      { id: 'skulder', l: 'Skulder', v: skulder, s: sek(skulder) },
      { id: 'kassa', g: 'Kassaflöde och aktien', l: 'Kassaflöde från den löpande verksamheten (MSEK)', v: kassa, s: sek(kassa) },
      { id: 'aktier', l: 'Antal aktier (miljoner)', v: aktier, s: String(aktier) },
      { id: 'eps', l: 'Resultat per aktie (kr)', v: eps, s: kr(eps) },
      { id: 'utd', l: 'Föreslagen utdelning per aktie (kr)', v: utd, s: kr(utd) },
      { id: 'kurs', l: 'Aktiekurs vid periodens slut (kr)', v: kurs, s: kr(kurs) },
    ];
    return { name: pick(COMP), q: pick(['Q1', 'Q2', 'Q3', 'Helår']), rows };
  }
  const FIND = [
    ['oms', 'Omsättningen ("topline")', 'Nettoomsättning = allt företaget sålt för, efter rabatter och moms.'],
    ['ebit', 'EBIT', 'EBIT = Earnings Before Interest and Taxes = rörelseresultatet: vinsten från själva verksamheten, före räntor och skatt.'],
    ['netto', 'Vinsten efter skatt ("bottom line")', 'Periodens resultat är sista raden – det som blir kvar till ägarna.'],
    ['eps', 'Vinst per aktie (EPS)', 'Resultat per aktie = periodens resultat delat med antalet aktier.'],
    ['ek', 'Ägarnas pengar i bolaget', 'Eget kapital = tillgångar minus skulder – det ägarna "äger" i bolaget.'],
    ['ebt', 'Resultatet före skatt', 'Resultat efter finansiella poster = rörelseresultatet plus finansnettot, före skatt.'],
    ['kassa', 'De pengar verksamheten faktiskt drog in', 'Kassaflödet visar riktiga pengar in och ut – vinst kan finnas på papperet utan att pengarna kommit in.'],
    ['brutto', 'Vinsten efter varornas kostnad', 'Bruttoresultat = omsättning minus kostnaden för det som sålts – före löner, hyror och marknadsföring.'],
  ];
  const RATIOS = [
    { n: 'Rörelsemarginal', f: ['ebit', 'oms'], pct: true, why: 'Hur många öre av varje försäljningskrona blir rörelsevinst. Över 10 % är bra i många branscher.' },
    { n: 'Vinstmarginal', f: ['netto', 'oms'], pct: true, why: 'Hur stor del av försäljningen som blir vinst efter allt – även räntor och skatt.' },
    { n: 'P/E-tal', f: ['kurs', 'eps'], why: 'Hur många års vinst du betalar för aktien. Lågt P/E kan vara billigt – eller ett tecken på att marknaden tror vinsten faller.' },
    { n: 'Soliditet', f: ['ek', 'tillg'], pct: true, why: 'Hur stor del av tillgångarna som är finansierad med eget kapital. Högre = tål motgångar bättre.' },
    { n: 'Direktavkastning', f: ['utd', 'kurs'], pct: true, why: 'Utdelningen i procent av aktiekursen – som "räntan" du får på aktien.' },
    { n: 'Skuldsättningsgrad', f: ['skulder', 'ek'], why: 'Skulder per krona eget kapital. Över 2 brukar räknas som högt belånat.' },
  ];

  window.playReport = function (onBack) {
    stopTimer();
    const rep = makeReport(), plan = [...FIND.sort(() => Math.random() - 0.5).slice(0, 5).map(f => ({ t: 'find', f })), ...RATIOS.slice().sort(() => Math.random() - 0.5).slice(0, 4).map(x => ({ t: 'ratio', x }))];
    const res = [];
    let i = 0, tries = 0, slots = [];
    function render() {
      if (i >= plan.length) return done();
      const task = plan[i]; slots = task.t === 'ratio' ? [null, null] : [];
      const rowsHtml = rep.rows.map(x => (x.g ? `<tr class="rpg"><td colspan="2">${x.g}</td></tr>` : '') + `<tr><td>${x.l}</td><td class="rpv" draggable="true" data-id="${x.id}">${x.s}</td></tr>`).join('');
      app.innerHTML = `
        <button class="back">← Tillbaka</button>
        <h2>📑 Läs aktierapporten <small>${i + 1}/${plan.length}</small></h2>
        <div class="rpwrap">
          <div class="rpreport"><div class="rphead">${rep.name} · Delårsrapport ${rep.q} <small>(påhittat bolag)</small></div><table class="rptable">${rowsHtml}</table></div>
          <div class="rpside">
            ${task.t === 'find' ? `<p class="lgeq">Peka på: <strong>${task.f[1]}</strong></p><p class="small">Klicka på siffran i rapporten.</p>`
              : `<p class="lgeq">${task.x.n} = <span class="rpslot" data-s="0">?</span> / <span class="rpslot" data-s="1">?</span>${task.x.pct ? ' · 100 %' : ''}</p><p class="small">Dra siffrorna från rapporten till rutorna – eller klicka på en siffra, så hamnar den i nästa tomma ruta. Klicka på en ruta för att tömma den.</p>`}
            <div id="rpfeed"></div>
          </div>
        </div>`;
      app.querySelector('.back').onclick = onBack;
      app.querySelectorAll('.rpv').forEach(td => {
        td.onclick = () => pickVal(td.dataset.id);
        td.addEventListener('dragstart', e => e.dataTransfer.setData('text/plain', td.dataset.id));
      });
      app.querySelectorAll('.rpslot').forEach(s => {
        s.onclick = () => { slots[+s.dataset.s] = null; drawSlots(); };
        s.addEventListener('dragover', e => e.preventDefault());
        s.addEventListener('drop', e => { e.preventDefault(); slots[+s.dataset.s] = e.dataTransfer.getData('text/plain'); drawSlots(); check(); });
      });
    }
    const row = id => rep.rows.find(x => x.id === id);
    function drawSlots() { app.querySelectorAll('.rpslot').forEach(s => { const v = slots[+s.dataset.s]; s.textContent = v ? row(v).s : '?'; s.classList.toggle('full', !!v); }); }
    function pickVal(id) {
      if (app.querySelector('#rpnext')) return;
      const task = plan[i];
      if (task.t === 'find') {
        const ok = id === task.f[0];
        app.querySelectorAll('.rpv').forEach(td => td.classList.toggle(ok ? 'ok' : 'bad', td.dataset.id === id));
        if (!ok) { tries++; app.querySelector('#rpfeed').innerHTML = `<p class="rnote bad">❌ Det där är <em>${row(id).l}</em>.${tries >= 2 ? '' : ' Försök igen!'}</p>`; if (tries < 2) return; }
        finish(ok, `${task.f[2]}${ok ? '' : ` Rätt rad: <strong>${row(task.f[0]).l}</strong>.`}`, task.f[0]);
        return;
      }
      const k = slots.indexOf(null); if (k < 0) return;
      slots[k] = id; drawSlots(); check();
    }
    function check() {
      const task = plan[i]; if (task.t !== 'ratio' || slots.includes(null)) return;
      const ok = slots[0] === task.x.f[0] && slots[1] === task.x.f[1];
      if (!ok) {
        tries++;
        app.querySelector('#rpfeed').innerHTML = `<p class="rnote bad">❌ Inte riktigt. ${task.x.n} = ${row(task.x.f[0]).l.split(' (')[0].toLowerCase()} delat med …? ${tries >= 2 ? '' : 'Töm en ruta och försök igen.'}</p>`;
        if (tries < 2) return;
        slots = task.x.f.slice(); drawSlots();
      }
      const v = row(task.x.f[0]).v / row(task.x.f[1]).v;
      finish(ok, `${task.x.n} = ${row(task.x.f[0]).l.split(' (')[0]} / ${row(task.x.f[1]).l.split(' (')[0]} = <strong>${task.x.pct ? kr(100 * v, 1) + ' %' : kr(v, 1)}</strong>. ${task.x.why}`);
    }
    function finish(ok, html, mark) {
      res.push(ok && tries === 0);
      if (mark) app.querySelectorAll('.rpv').forEach(td => td.classList.toggle('ok', td.dataset.id === mark));
      app.querySelector('#rpfeed').innerHTML += `<p class="rnote ${ok ? 'good' : ''}">${ok ? '✅ ' : '👉 '}${html}</p><p><button class="btn" id="rpnext">Nästa →</button></p>`;
      app.querySelector('#rpnext').onclick = () => { i++; tries = 0; render(); };
    }
    function done() {
      const score = res.filter(Boolean).length;
      Store.updateWords('ekonomi/aktierapport', plan.map((p, k) => ({ key: p.t === 'find' ? p.f[0] : p.x.n, ok: res[k] })));
      Store.addAttempt({ quiz: 'ekonomi/aktierapport', title: '📑 Läs aktierapporten', at: new Date().toISOString(), score, total: plan.length, secs: 0, missed: [] });
      app.innerHTML = `<button class="back">← Tillbaka</button><h2>📑 Läs aktierapporten – klart</h2>
        <p class="big">${score} av ${plan.length} rätt på första försöket</p>
        <p class="small">Varje runda är ett nytt påhittat bolag med nya siffror.</p>
        <p><button class="btn" id="again">Ny rapport</button></p>`;
      app.querySelector('.back').onclick = onBack;
      app.querySelector('#again').onclick = () => playReport(onBack);
    }
    render();
  };

  // ---------- Kort ----------
  const lineCard = back => card(`<strong>📈 Vilken linje?</strong><small>Para ihop ekvation och graf – från y = kx + m till andra skrivsätt och baklänges</small>`, () => playLines(back));
  const repCard = back => card(`<strong>📑 Läs aktierapporten</strong><small>Hitta nyckeltalen i en kvartalsrapport och räkna marginal, P/E och soliditet</small>`, () => playReport(back));
  const origTree = window.showMathTree;
  if (typeof origTree === 'function') window.showMathTree = function (track) {
    const out = origTree.apply(this, arguments);
    const tree = app.querySelector('.tree');
    if (tree && track.id === 'matte' && !app.querySelector('.mspel')) {
      const box = document.createElement('div'); box.className = 'quizzes mspel';
      tree.insertAdjacentHTML('afterend', '<h3 class="mspelh">🎮 Fler mattespel</h3>');
      app.querySelector('.mspelh').after(box);
      box.append(lineCard(() => showMathTree(track)), repCard(() => showMathTree(track)));
    }
    return out;
  };
  const origShow = window.showTrack;
  if (typeof origShow === 'function') window.showTrack = function (track) {
    const out = origShow.apply(this, arguments);
    if (track && (track.id === 'ekonomi' || track.type === 'mtpl')) {
      const q = app.querySelector('.quizzes');
      if (q && !app.querySelector('.repcard')) { const c = repCard(() => showTrack(track)); c.classList.add('repcard'); q.prepend(c); }
    }
    return out;
  };
})();
