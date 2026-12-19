// 🧭 Gränsar till (speltyp: borders) – ett land visas, du anger alla länder det har landgräns mot.
// Två lägen: ⌨️ skriv (fria svar, stavningstolerans via Fuzzy) och 🖱️ klicka (rätt grannar blandade med länder som ligger nära men inte gränsar).
// Data: quizzes/grannlander.js (window.GRANNAR). Laddas efter den filen och före privat.js. Ett gemensamt "kan"-register ('grannar') för alla set.
(() => {
  const G = window.GRANNAR; if (!G) return;
  const REG = { E: ['europa', 'Europa', '🏰'], A: ['asien', 'Asien', '🏯'], F: ['afrika', 'Afrika', '🦁'], M: ['amerika', 'Nord- och Sydamerika', '🌎'] };
  const adj = {}, reg = {};
  Object.keys(REG).forEach(r => (G[r] || '').split('\n').forEach(l => { const [n, a] = l.split(': '); if (!n || !a) return; adj[n] = a.split(', '); reg[n] = r; }));
  const all = Object.keys(adj);
  // Alla namn man kan skriva → rätt land
  const lookup = new Map();
  all.forEach(n => { lookup.set(ansKey(n), n); [...(G.alias[n] || []), ...(window.landVariants ? landVariants(n) : [])].forEach(a => { const k = ansKey(a); if (!lookup.has(k)) lookup.set(k, n); }); });
  // Länder som bara förekommer som grannar (borde inte finnas) läggs till för säkerhets skull
  const packs = [
    ...Object.entries(REG).map(([r, [id, name, icon]]) => ({ id, name: 'Länder i ' + name.replace('Nord- och Sydamerika', 'Nord- och Sydamerika'), icon, items: all.filter(n => reg[n] === r) })),
    { id: 'varlden', name: 'Hela världen', icon: '🌍', items: all.slice() },
  ];
  packs[3].name = 'Nord- och Sydamerika';
  const track = { id: 'grannar', name: 'Gränsar till – vilka är grannarna?', icon: '🧭', type: 'borders', home: 'Ange alla länder som ett land gränsar till – hela världen, ' + all.length + ' länder', packs };
  (window.TRACKS ||= []).push(track);
  window.GRANNAR_DATA = { adj, reg, all };

  const ROUND = 8, PK = 'grannar';
  const nb = n => adj[n];
  const MODE = 'grannarMode';
  const mode = () => Store.getSetting(MODE) === 'klicka' ? 'klicka' : 'skriv';
  const prog = p => { const m = Store.known(PK); return { known: p.items.filter(n => (m[n] || 0) >= KNOWN_AT).length, total: p.items.length }; };
  const chips = (arr, cls) => arr.map(n => `<span class="gchip ${cls || ''}">${esc(n)}</span>`).join(' ');
  const plural = n => n === 1 ? 'ett land' : n + ' länder';

  function showPacks(tr) {
    stopTimer();
    const only = Store.getSetting('onlyUnknown') !== false;
    app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${tr.icon} ${tr.name}</h2>
      <p class="legend">Ett land visas. Ange <b>alla</b> länder det har <b>landgräns</b> mot – fastlandet räknas, inte broar, färjor eller sjögränser. Länder utan landgräns (som Island och Japan) är inte med, men väl öar som delas, som Irland och Timor.
        Länderna är <b>${all.length}</b> stycken. Skrivet från minnet och inte källkontrollerat – hittar du ett fel, använd Rapportera fel.</p>
      <p><span class="small">Så vill jag svara:</span> <button class="btn ${mode() === 'skriv' ? '' : 'ghost'}" id="gmskriv">⌨️ Skriv länderna</button> <button class="btn ${mode() === 'klicka' ? '' : 'ghost'}" id="gmklick">🖱️ Klicka på rätt länder</button>
        ${window.Fuzzy ? Fuzzy.picker() : ''}</p>
      <p><label class="small"><input type="checkbox" id="gronly" ${only ? 'checked' : ''}> Träna bara det jag inte kan</label></p><div class="quizzes"></div>`;
    app.querySelector('.back').onclick = showHome;
    app.querySelector('#gmskriv').onclick = () => { Store.setSetting(MODE, 'skriv'); showPacks(tr); };
    app.querySelector('#gmklick').onclick = () => { Store.setSetting(MODE, 'klicka'); showPacks(tr); };
    app.querySelector('#gronly').onchange = e => Store.setSetting('onlyUnknown', e.target.checked);
    if (window.Fuzzy) Fuzzy.wire(app);
    const box = app.querySelector('.quizzes');
    packs.forEach(p => { const g = prog(p);
      box.appendChild(card(`<strong>${p.icon} ${esc(p.name)}</strong><small>${p.items.length} länder · ${g.known === g.total ? '✅ Du kan alla' : g.known + ' av ' + g.total + ' kan du'}</small>
        <div class="progress"><div style="width:${Math.round(100 * g.known / Math.max(1, g.total))}%"></div></div>`, () => play(tr, p))); });
  }

  // Alternativ i klickläget: rätt grannar + länder som ligger nära men inte gränsar (grannarnas grannar först)
  function options(c) {
    const right = nb(c), set = new Set([c, ...right]);
    const near = shuffle([...new Set(right.flatMap(r => adj[r] || []))].filter(x => !set.has(x)));
    const sameReg = shuffle(all.filter(x => reg[x] === reg[c] && !set.has(x) && !near.includes(x)));
    const rest = shuffle(all.filter(x => !set.has(x) && !near.includes(x) && !sameReg.includes(x)));
    const nWrong = Math.min(10, Math.max(5, right.length));
    return shuffle(right.concat(near.concat(sameReg, rest).slice(0, nWrong)));
  }
  // Skrivet svar → land (exakt, med alias, eller stavningstolerans enligt spelarens inställning)
  function resolve(s) {
    const k = ansKey(s); if (!k) return null;
    if (lookup.has(k)) return lookup.get(k);
    if (window.Fuzzy) { const m = Fuzzy.nearest(s, [...lookup.keys()], Fuzzy.level(), ansKey); if (m) return lookup.get(m.key); }
    return null;
  }

  function play(tr, pack) {
    stopTimer();
    const md = mode(), m = Store.known(PK), only = Store.getSetting('onlyUnknown') !== false;
    const unk = shuffle(pack.items.filter(n => (m[n] || 0) < KNOWN_AT)), kn = shuffle(pack.items.filter(n => (m[n] || 0) >= KNOWN_AT));
    const items = (only && unk.length ? unk : unk.concat(kn)).slice(0, ROUND);
    const res = []; let i = 0;
    app.innerHTML = `<button class="back">← ${tr.name}</button><h2>${pack.icon} ${esc(pack.name)} <small class="lvl">${md === 'skriv' ? '⌨️ skriv' : '🖱️ klicka'}</small></h2><div class="dots" id="dots"></div><div id="stage"></div>`;
    app.querySelector('.back').onclick = () => showPacks(tr);
    const dots = () => app.querySelector('#dots').innerHTML = items.map((_, k) => `<span class="dot ${k < res.length ? (res[k].ok ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('');
    const stage = () => app.querySelector('#stage');

    function show() {
      if (i >= items.length) return finish();
      dots();
      const c = items[i], right = nb(c);
      stage().innerHTML = `<div class="toq"><small>Land ${i + 1} av ${items.length}</small><p>Vilka länder gränsar <b>${esc(c)}</b> till?</p><p class="small muted">${esc(c)} har landgräns mot <b>${plural(right.length)}</b>.</p></div><div id="gbody"></div><div id="gfb"></div>`;
      (md === 'skriv' ? typing : clicking)(c, right);
    }

    function done(c, right, got, wrong, gaveUp) {
      const ok = got.length === right.length && !gaveUp && wrong.length <= (md === 'skriv' ? 1 : 0);
      res.push({ c, ok, got, wrong, right, gaveUp });
      const miss = right.filter(x => !got.includes(x));
      const note = G.notes[c];
      stage().querySelector('#gfb').innerHTML = `<div class="rnote ${ok ? 'ok' : 'bad'}"><strong>${ok ? '✅ Alla rätt!' : got.length === right.length ? '🟡 Alla funna, men med missar' : '❌ Inte helt rätt'}</strong><br>
        <b>${esc(c)}</b> gränsar till: ${chips(right, 'ok')}${miss.length ? `<br>Du missade: ${chips(miss, 'miss')}` : ''}${wrong.length ? `<br>Inte grannar: ${chips(wrong, 'bad')}` : ''}${note ? `<div class="small muted">💡 ${esc(note)}</div>` : ''}</div>
        <p><button class="btn" id="gnext">${i + 1 >= items.length ? 'Visa resultat' : 'Nästa →'}</button></p>`;
      try { sfx(ok); } catch {}
      dots();
      const nbtn = stage().querySelector('#gnext'); nbtn.focus(); nbtn.onclick = () => { i++; show(); };
    }

    // ⌨️ Skrivläge
    function typing(c, right) {
      const got = [], wrong = [];
      const body = stage().querySelector('#gbody');
      body.innerHTML = `<form class="estform" id="gf"><input id="gin" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Skriv ett land och tryck Enter" size="30"> <button class="btn" type="submit">Lägg till</button> <button class="link" type="button" id="ggive">Jag kommer inte på fler</button></form>
        <div class="small muted" id="gcount"></div><div id="gchips" class="gchips"></div><div id="gmsg" class="small"></div>`;
      const inp = body.querySelector('#gin'); inp.focus();
      const draw = () => { body.querySelector('#gcount').textContent = `${got.length} av ${right.length}`; body.querySelector('#gchips').innerHTML = chips(got, 'ok') + ' ' + chips(wrong, 'bad'); };
      draw();
      const finishIt = gave => { body.querySelector('#gf').remove(); done(c, right, got, wrong, gave); };
      body.querySelector('#ggive').onclick = () => finishIt(true);
      body.querySelector('#gf').onsubmit = e => {
        e.preventDefault();
        const msg = body.querySelector('#gmsg'), v = inp.value; if (!v.trim()) return;
        const n = resolve(v);
        if (!n) { msg.textContent = '🤔 Känner inte igen det som ett land – kolla stavningen.'; inp.classList.add('wrong'); setTimeout(() => inp.classList.remove('wrong'), 400); return; }
        if (got.includes(n) || wrong.includes(n)) { msg.textContent = `Du har redan sagt ${n}.`; inp.value = ''; return; }
        if (n === c) { msg.textContent = `${c} gränsar förstås inte till sig själv.`; inp.value = ''; return; }
        inp.value = '';
        if (right.includes(n)) { got.push(n); msg.textContent = `✅ ${n}`; } else { wrong.push(n); msg.textContent = `❌ ${n} gränsar inte till ${c}.`; }
        draw();
        if (got.length === right.length) finishIt(false);
      };
    }

    // 🖱️ Klickläge
    function clicking(c, right) {
      const opts = options(c), sel = new Set();
      const body = stage().querySelector('#gbody');
      body.innerHTML = `<div class="small muted">Klicka på alla som gränsar till ${esc(c)} – och sedan på Rätta.</div><div class="gchips big">${opts.map(o => `<button class="vopt gopt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>
        <p><button class="btn" id="gcheck">Rätta</button></p>`;
      body.querySelectorAll('.gopt').forEach(b => b.onclick = () => { const o = b.dataset.o; if (sel.has(o)) { sel.delete(o); b.classList.remove('sel'); } else { sel.add(o); b.classList.add('sel'); } });
      body.querySelector('#gcheck').onclick = () => {
        const got = [...sel].filter(x => right.includes(x)), wrong = [...sel].filter(x => !right.includes(x));
        body.querySelectorAll('.gopt').forEach(b => { const o = b.dataset.o; b.disabled = true; b.classList.remove('sel');
          if (right.includes(o) && sel.has(o)) b.classList.add('ok'); else if (sel.has(o)) b.classList.add('bad'); else if (right.includes(o)) b.classList.add('miss'); });
        body.querySelector('#gcheck').remove();
        done(c, right, got, wrong, false);
      };
    }

    function finish() {
      const good = res.filter(r => r.ok).length;
      const fresh = Store.updateWords(PK, res.map(r => ({ key: r.c, ok: r.ok })));
      Store.addAttempt({ quiz: PK + '/' + pack.id, title: `${pack.icon} Gränsar till – ${pack.name}`, at: new Date().toISOString(), score: good, total: res.length, secs: 0,
        missed: res.filter(r => !r.ok).map(r => ({ q: 'Vilka länder gränsar ' + r.c + ' till?', a: r.right.join(', ') })) });
      const miss = res.filter(r => !r.ok);
      app.querySelector('#dots').innerHTML = '';
      stage().innerHTML = `<div class="result"><strong>${good === res.length ? '🎉 Alla rätt!' : 'Klart!'}</strong> ${good} av ${res.length} länder helt rätt.${fresh ? `<br>📚 ${fresh} nya som du nu kan!` : ''}
        ${miss.length ? `<h4>Värt att repetera</h4><ul class="misslist">${miss.map(r => `<li><b>${esc(r.c)}</b>: ${esc(r.right.join(', '))}</li>`).join('')}</ul>` : ''}
        <p><button class="btn" id="gagain">Spela igen</button> <button class="link" id="gback">Alla set</button></p></div>`;
      app.querySelector('#gagain').onclick = () => play(tr, pack); app.querySelector('#gback').onclick = () => showPacks(tr);
    }
    show();
  }

  const base = window.showTrackPage;
  window.showTrackPage = function (t) {
    if (t && t.type === 'borders') { stopTimer(); if (typeof setScene === 'function') setScene(t.id); return showPacks(t); }
    return base.apply(this, arguments);
  };
})();
