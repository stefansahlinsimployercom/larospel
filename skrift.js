// 🔎 Känn igen språket och skriften (speltyp: langid) – ett textprov visas i stor stil, du gissar språk eller skrift.
// Efteråt: vad texten betyder (svenska), romanisering och framför allt VAD SOM GÖR ATT MAN KÄNNER IGEN det (bokstäver, tecken, småord).
// Innehåll i quizzes/kanna-*.js: window.LANGID.push({ id, name, icon, desc, ask: 'lang' | 'script', items: [{ id, lang, script, fam, text, say, translit?, clues, note? }] }).
// Dessutom byggs två blandade set automatiskt (alla skrifter / alla språk) och en fusklapp med allt. Laddas efter innehållsfilerna och före privat.js.
(() => {
  const SETS = window.LANGID || [];
  // Blandade set: ett item per skrift (första exemplet) respektive per språk
  const mixed = () => {
    const all = SETS.filter(s => !s.mixed).flatMap(s => s.items.map(it => ({ ...it, _ask: s.ask || 'lang' })));
    const byScript = new Map(), byLang = new Map();
    all.forEach(it => { if (!byScript.has(it.script)) byScript.set(it.script, it); if (!byLang.has(it.lang)) byLang.set(it.lang, it); });
    return [
      { id: 'blandat-skrift', mixed: true, name: 'Blandat: vilken skrift?', icon: '🔀', desc: 'Alla skrifter från alla set. Ett exempel per skrift.', ask: 'script', items: [...byScript.values()] },
      { id: 'blandat-sprak', mixed: true, name: 'Blandat: vilket språk?', icon: '🌐', desc: 'Alla språk från alla set på en gång – svårt, men här får du se nytta av alla ledtrådar.', ask: 'lang', items: [...byLang.values()] }
    ];
  };
  const track = { id: 'kannigen', name: 'Känn igen språket och skriften', icon: '🔎', type: 'langid', langsets: [] };
  const build = () => { track.langsets = SETS.concat(SETS.length ? mixed() : []); };
  (window.TRACKS ||= []).push(track);
  build();
  const ROUND = 10;
  const askOf = p => p.ask || 'lang';
  const keyOf = (p, it) => askOf(p) === 'script' ? 'skrift:' + it.script : 'sprak:' + it.lang;
  const labelOf = (p, it) => askOf(p) === 'script' ? it.script : it.lang;
  const pk = p => 'kannigen/' + p.id;
  const prog = p => { const m = Store.known(pk(p)); return { known: p.items.filter(it => (m[keyOf(p, it)] || 0) >= KNOWN_AT).length, total: p.items.length }; };
  const FONT = `font-family: 'Noto Sans','Segoe UI','Nirmala UI','Microsoft YaHei','Yu Gothic','Malgun Gothic','Segoe UI Historic','Segoe UI Symbol',sans-serif`;
  const hl = it => { const k = (it.lang + ' ' + it.script).toLowerCase(); return /förenklad/.test(k) ? 'zh-Hans' : /traditionell kinesiska|kantonesiska/.test(k) ? 'zh-Hant' : /japansk/.test(k) ? 'ja' : /koreansk/.test(k) ? 'ko' : ''; };
  const sample = it => `<div class="lgtext" dir="auto"${hl(it) ? ' lang="' + hl(it) + '"' : ''} style="${FONT}">${esc(it.text)}</div>`;

  function showSets(track) {
    stopTimer(); build();
    const n = SETS.reduce((s, p) => s + p.items.length, 0);
    app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2>
      <p class="legend">Se ett textprov, gissa vilket språk eller vilken skrift det är – och lär dig <b>varför</b>. Efter varje svar får du vad texten betyder och ledtrådarna som avslöjar språket (särskilda bokstäver, vanliga småord, hur skriften ser ut), så att du kan känna igen det även utan att kunna språket. ${n} textprov. Ledtrådarna är skrivna från minnet – hittar du fel, tryck ⚑ Rapportera fel.</p>
      <p><button class="btn" id="lgcheat">📖 Fusklapp: alla språk och ledtrådar</button></p><div class="quizzes"></div>`;
    app.querySelector('.back').onclick = showHome;
    app.querySelector('#lgcheat').onclick = () => cheat(track);
    const box = app.querySelector('.quizzes');
    track.langsets.forEach(p => { const g = prog(p);
      box.appendChild(card(`<strong>${p.icon} ${esc(p.name)}</strong><small>${p.items.length} ${askOf(p) === 'script' ? 'skrifter' : 'språk'} · ${g.known === g.total ? '✅ Du kan alla' : g.known + '/' + g.total + ' kan du'}</small><small class="muted">${esc(p.desc || '')}</small>
        <div class="progress"><div style="width:${Math.round(100 * g.known / Math.max(1, g.total))}%"></div></div>`, () => play(track, p))); });
  }

  // Fusklapp: allt på en sida, grupperat per set
  function cheat(track) {
    stopTimer();
    app.innerHTML = `<button class="back">← ${track.name}</button><h2>📖 Fusklapp</h2><p class="legend">Alla textprov med översättning och ledtrådar.</p>` +
      SETS.map(p => `<h3>${p.icon} ${esc(p.name)}</h3><div class="lgcheat">${p.items.map(it => `<div class="lgc"><div class="lgtext sm" dir="auto" style="${FONT}">${esc(it.text)}</div><div><b>${esc(it.lang)}</b> · ${esc(it.script)}${it.fam ? ' · ' + esc(it.fam) : ''}<br><span class="small">${esc(it.say || '')}${it.translit ? ' <i>(' + esc(it.translit) + ')</i>' : ''}</span><br><span class="small">🔍 ${esc(it.clues || '')}</span></div></div>`).join('')}</div>`).join('');
    app.querySelector('.back').onclick = () => showSets(track);
  }

  function play(track, pack) {
    stopTimer();
    const ask = askOf(pack), m = Store.known(pk(pack));
    const unk = shuffle(pack.items.filter(it => (m[keyOf(pack, it)] || 0) < KNOWN_AT)), kn = shuffle(pack.items.filter(it => (m[keyOf(pack, it)] || 0) >= KNOWN_AT));
    const items = shuffle(unk.concat(kn).slice(0, ROUND));
    const labels = [...new Set(pack.items.map(it => labelOf(pack, it)))];
    const res = []; let i = 0;
    app.innerHTML = `<button class="back">← ${track.name}</button><h2>${pack.icon} ${esc(pack.name)}</h2><div class="dots" id="dots"></div><div id="stage"></div>`;
    app.querySelector('.back').onclick = () => { document.removeEventListener('keydown', onKey); showSets(track); };
    const dots = () => app.querySelector('#dots').innerHTML = items.map((_, k) => `<span class="dot ${k < res.length ? (res[k].ok ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('');
    const onKey = e => { if (!document.body.contains(app.querySelector('#stage'))) { document.removeEventListener('keydown', onKey); return; }
      const b = app.querySelectorAll('.lgopt:not([disabled])')[+e.key - 1]; if (b) b.click(); else if (e.key === 'Enter') app.querySelector('#lgnext')?.click(); };
    document.addEventListener('keydown', onKey);
    // Alternativ: rätt svar + 3 felaktiga. Gärna sådana som liknar (samma skrift) så att ledtrådarna behövs.
    const options = it => {
      const right = labelOf(pack, it);
      const others = pack.items.filter(x => labelOf(pack, x) !== right);
      const same = shuffle(others.filter(x => x.script === it.script)), rest = shuffle(others.filter(x => x.script !== it.script));
      const wrong = [...new Set((ask === 'lang' ? same.concat(rest) : shuffle(others)).map(x => labelOf(pack, x)))].slice(0, 3);
      return shuffle([right, ...wrong]);
    };
    function show() {
      if (i >= items.length) return finish();
      const it = items[i], opts = options(it); dots();
      app.querySelector('#stage').innerHTML = `<div class="toq"><small>Prov ${i + 1} av ${items.length}</small><p>${ask === 'script' ? 'Vilken skrift är det här?' : 'Vilket språk är det här?'}</p></div>${sample(it)}
        <div class="vopts col">${opts.map((o, k) => `<button class="vopt lgopt" data-o="${esc(o)}"><span class="tokey">${k + 1}</span> ${esc(o)}</button>`).join('')}</div><div id="lgfb"></div>`;
      app.querySelectorAll('.lgopt').forEach(b => b.onclick = () => answer(it, b));
    }
    function answer(it, b) {
      const right = labelOf(pack, it), ok = b.dataset.o === right;
      res.push({ it, ok, picked: b.dataset.o });
      app.querySelectorAll('.lgopt').forEach(x => { x.disabled = true; if (x.dataset.o === right) x.classList.add('ok'); else if (x === b) x.classList.add('bad'); });
      app.querySelector('#lgfb').innerHTML = `<div class="rnote ${ok ? 'ok' : 'bad'}"><strong>${ok ? '✅ Rätt!' : '❌ Det är'} ${ok ? '' : esc(right)}</strong><br>
        <b>${esc(it.lang)}</b> · ${esc(it.script)}${it.fam ? ' · ' + esc(it.fam) : ''}<br>
        <span class="lgsay">”${esc(it.say || '')}”${it.translit ? ` <i class="muted">(${esc(it.translit)})</i>` : ''}</span><br>
        <div class="lgclues">🔍 <b>Så känner du igen det:</b> ${esc(it.clues || '')}</div>${it.note ? `<div class="small muted">💡 ${esc(it.note)}</div>` : ''}</div>
        <p><button class="btn" id="lgnext">${i + 1 >= items.length ? 'Visa resultat' : 'Nästa →'}</button></p>`;
      try { sfx(ok); } catch {}
      dots(); app.querySelector('#lgnext').onclick = () => { i++; show(); };
      app.querySelector('#lgnext').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    function finish() {
      document.removeEventListener('keydown', onKey);
      const good = res.filter(r => r.ok).length;
      const fresh = Store.updateWords(pk(pack), res.map(r => ({ key: keyOf(pack, r.it), ok: r.ok })));
      Store.addAttempt({ quiz: pk(pack), title: `${pack.icon} ${pack.name}`, at: new Date().toISOString(), score: good, total: res.length, secs: 0,
        missed: res.filter(r => !r.ok).map(r => ({ q: r.it.text.slice(0, 80), a: labelOf(pack, r.it) })) });
      const miss = res.filter(r => !r.ok);
      app.querySelector('#dots').innerHTML = '';
      app.querySelector('#stage').innerHTML = `<div class="result"><strong>${good === res.length ? '🎉 Alla rätt!' : 'Klart!'}</strong> ${good} av ${res.length} rätt.${fresh ? `<br>📚 ${fresh} nya som du nu kan!` : ''}
        ${miss.length ? `<h4>Värt att repetera</h4><ul class="misslist">${miss.map(r => `<li><span class="lgtext sm" dir="auto" style="${FONT}">${esc(r.it.text)}</span><br>Du valde <b>${esc(r.picked)}</b> – det är <b>${esc(labelOf(pack, r.it))}</b><br><span class="small">🔍 ${esc(r.it.clues || '')}</span></li>`).join('')}</ul>` : ''}
        <p><button class="btn" id="lgagain">Spela igen</button> <button class="link" id="lgback">Alla set</button></p></div>`;
      app.querySelector('#lgagain').onclick = () => play(track, pack); app.querySelector('#lgback').onclick = () => showSets(track);
    }
    show();
  }

  const base = window.showTrackPage;
  window.showTrackPage = function (track) {
    if (track && track.type === 'langid') { stopTimer(); if (typeof setScene === 'function') setScene(track.id); return showSets(track); }
    return base.apply(this, arguments);
  };
})();
