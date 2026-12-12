// 🔲 Multiklick (rutnät i Sporcle-stil): många saker på en gång. Välj en kategori i paletten och klicka på alla saker som hör dit.
// Klicka igen på en sak för att ta bort den (eller klicka med en annan kategori vald för att byta). "Klar" rättar allt på en gång.
// Rutnäten byggs av befintliga sorteringsset (korgarna blir kategorier, korten blir rutor) – inget innehåll dubbleras.
// Lägg till ett rutnät: skriv 'spårid/setid' i REFS nedan. Laddas sist, före privat.js. Speltyp-id: multi.
(() => {
  const TRK = id => (window.TRACKS || []).find(t => t.id === id);
  const REFS = [
    // Natur och vetenskap
    'zoologi/grupper', 'zoologi/varld', 'zoologi/foda', 'kroppen/system', 'kemi/familjer', 'kemi/anvandning', 'kemi/blandning', 'astronomi/stjarntyper', 'astronomi/oden', 'natur-knep/in-superkrafter',
    'sienheter/si-grund',
    // Historia, kultur, myter
    'mytologi/gudar', 'mytologi/varelser', 'mytologi/motsvarar', 'astronomi/myt', 'astronomi/vemvar', 'histsort/uppfinning-epok', 'histsort/livsmedel-ursprung', 'histsort/djur-domesticering',
    'kultur/stil-artist2', 'arketyper/ar-motiv', 'seder/seder-1', 'lanord/lanord-1', 'falskavanner/falska-1', 'ekonomi/ravaror', 'spelteori/mekanismer', 'algoritmer/var', 'fulknep/klassiska', 'fulknep/lomska',
    // Teknik och AI
    'aimodeller/aim-regr', 'aimodeller/aim-kaus', 'aimodeller/aim3-sekv', 'aimodeller/aim3-optim',
    // Nytt (läggs till av respektive innehållsfil)
    'aialgosort/*', 'uppf21sort/*', 'etymologi/*', 'kulturbredd/*', 'datorerai/iot-*', 'datorerai/ar-*',
  ];
  const grids = [];
  const seen = new Set();
  REFS.forEach(ref => {
    const [tid, sid] = ref.split('/'), t = TRK(tid); if (!t || !t.sets) return;
    const re = sid.endsWith('*') ? new RegExp('^' + sid.slice(0, -1)) : null;
    t.sets.filter(s => re ? re.test(s.id) : s.id === sid).forEach(s => {
      const key = t.id + '/' + s.id;
      if (seen.has(key) || s.baskets.length < 2 || s.baskets.length > 6 || s.items.length < 12) return;
      seen.add(key); grids.push({ id: key, name: s.name, icon: s.icon, desc: s.desc, cats: s.baskets, items: s.items, from: t.name });
    });
  });
  (window.TRACKS ||= []).push({ id: 'multiklick', name: 'Multiklick: sortera många på en gång', icon: '🔲', type: 'multi', grids });

  const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];
  const N_KEY = 'multi-n';
  const nPick = () => { const v = +Store.getSetting(N_KEY); return [20, 30, 40, 60].includes(v) ? v : 30; };

  // Välj ut rutor så att varje kategori får med sig något (jämn fördelning, resten slumpas)
  function pick(g, n) {
    const by = {}; shuffle(g.items.slice()).forEach(it => (by[it.b] ||= []).push(it));
    const out = [];
    for (let k = 0; out.length < Math.min(n, g.items.length); k++) {
      let any = false;
      for (const c of g.cats) { const a = by[c.id]; if (a && a[k] && out.length < n) { out.push(a[k]); any = true; } }
      if (!any) break;
    }
    return shuffle(out);
  }

  function showGrids(track) {
    stopTimer();
    app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2>
      <p class="legend">Välj en kategori i paletten och klicka på <b>alla</b> rutor som hör dit – så många du vill innan du trycker <b>Klar</b>. Samma tänk som i sorteringsspelen, men med många rutor på en gång.</p>
      <div class="langbar">Antal rutor: ${[20, 30, 40, 60].map(v => `<button class="htchip ${v === nPick() ? 'on' : ''}" data-n="${v}">${v}</button>`).join(' ')}</div>
      <div class="quizzes"></div>`;
    app.querySelector('.back').onclick = showHome;
    app.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { Store.setSetting(N_KEY, +b.dataset.n); showGrids(track); });
    const box = app.querySelector('.quizzes');
    track.grids.forEach(g => {
      const best = Store.best('multi/' + g.id);
      box.appendChild(card(`<strong>${g.icon} ${esc(g.name)}</strong><small>${g.cats.length} kategorier · ${g.items.length} saker${best != null ? ` · Bäst: ${best}` : ''}</small><small class="muted">${esc(g.from)}</small>`, () => playGrid(track, g)));
    });
  }

  function playGrid(track, g) {
    stopTimer();
    const items = pick(g, nPick());
    const catById = Object.fromEntries(g.cats.map((c, i) => [c.id, { ...c, i }]));
    const choice = new Map();     // index → kategori-id
    let cur = g.cats[0].id, t0 = Date.now(), done = false;
    app.innerHTML = `<button class="back">← ${track.name}</button><h2>${g.icon} ${esc(g.name)}</h2>
      <p>${esc(g.desc || '')}</p>
      <div class="mkbar"><div class="mkpal">${g.cats.map((c, i) => `<button class="mkcat" data-c="${c.id}" style="--c:${COLORS[i]}" title="Tangent ${i + 1}"><span class="mkkey">${i + 1}</span> ${c.icon || ''} ${esc(c.name)} <b class="mkn">0</b></button>`).join('')}</div>
        <div class="mkinfo"><span class="stat" id="mkleft"></span> <span class="stat" id="mktime">0:00</span>
        <button class="btn" id="mkdone">Klar – rätta</button> <button class="link" id="mkclear">Rensa</button></div></div>
      <div class="mkgrid">${items.map((it, k) => `<button class="mkcell" data-k="${k}">${it.e ? `<span class="emo">${it.e}</span> ` : ''}${esc(it.n)}</button>`).join('')}</div>
      <div id="mkres"></div>`;
    const back = () => { stopTimer(); document.removeEventListener('keydown', onKey); showGrids(track); };
    app.querySelector('.back').onclick = back;
    const cells = [...app.querySelectorAll('.mkcell')], pals = [...app.querySelectorAll('.mkcat')];
    const paint = () => {
      pals.forEach(p => { p.classList.toggle('on', p.dataset.c === cur); p.querySelector('.mkn').textContent = [...choice.values()].filter(v => v === p.dataset.c).length; });
      cells.forEach((c, k) => { const v = choice.get(k); c.style.setProperty('--c', v ? COLORS[catById[v].i] : ''); c.classList.toggle('set', !!v); });
      app.querySelector('#mkleft').textContent = `${items.length - choice.size} utan kategori`;
    };
    pals.forEach(p => p.onclick = () => { if (!done) { cur = p.dataset.c; paint(); } });
    cells.forEach((c, k) => c.onclick = () => {
      if (done) return;
      if (choice.get(k) === cur) choice.delete(k); else choice.set(k, cur);
      paint();
    });
    const onKey = e => {
      if (!document.body.contains(app.querySelector('.mkgrid'))) { document.removeEventListener('keydown', onKey); return; }
      const i = +e.key - 1; if (!done && i >= 0 && i < g.cats.length && !/input|textarea/i.test(e.target.tagName)) { cur = g.cats[i].id; paint(); }
    };
    document.addEventListener('keydown', onKey);
    timerId = setInterval(() => { if (!done) app.querySelector('#mktime') && (app.querySelector('#mktime').textContent = fmt(Math.floor((Date.now() - t0) / 1000))); }, 500);
    app.querySelector('#mkclear').onclick = () => { if (!done) { choice.clear(); paint(); } };
    app.querySelector('#mkdone').onclick = () => {
      if (done) return;
      done = true; stopTimer(); document.removeEventListener('keydown', onKey);
      const secs = Math.floor((Date.now() - t0) / 1000);
      const ok = items.map((it, k) => choice.get(k) === it.b);
      const score = ok.filter(Boolean).length, wrong = items.map((it, k) => ({ it, k })).filter(x => !ok[x.k]);
      Store.addAttempt({ quiz: 'multi/' + g.id, title: `🔲 ${g.name}`, at: new Date().toISOString(), score, total: items.length, secs,
        missed: wrong.map(x => ({ q: x.it.n, a: catById[x.it.b].name })) });
      cells.forEach((c, k) => { c.classList.add(ok[k] ? 'mkok' : 'mkbad'); c.disabled = true; if (!ok[k]) c.title = 'Rätt: ' + catById[items[k].b].name; });
      app.querySelector('#mkres').innerHTML = `<div class="result"><strong>${score === items.length ? '🎉 Alla rätt!' : 'Klart!'}</strong> ${score} av ${items.length} rätt på ${fmt(secs)}.
        ${wrong.length ? `<ul class="misslist">${wrong.map(x => `<li><strong>${x.it.e || ''} ${esc(x.it.n)}</strong> → ${esc(catById[x.it.b].name)}
          <span class="small">(${choice.get(x.k) ? 'du valde ' + esc(catById[choice.get(x.k)].name) : 'ingen vald'}) – ${esc(x.it.why || '')}</span></li>`).join('')}</ul>` : ''}
        <p class="small">Alla i rutnätet – klicka på ⓘ för att läsa mer:</p>
        <div>${items.map((it, k) => `<span class="chip ${ok[k] ? 'known' : ''}">${it.e || ''} ${esc(it.n)}${infoBtn(it.n, `<p>${esc(it.why || '')}</p><p class="small">Hör till: <strong>${esc(catById[it.b].name)}</strong></p>`)}</span>`).join(' ')}</div>
        <p><button class="btn" id="mkagain">Spela igen</button> <button class="link" id="mkother">Andra rutnät</button></p></div>`;
      app.querySelector('#mkagain').onclick = () => playGrid(track, g);
      app.querySelector('#mkother').onclick = back;
      app.querySelector('#mkres').scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    paint();
  }

  // Koppla in i spårväljaren i game.js
  const base = window.showTrackPage;
  window.showTrackPage = function (track) {
    if (track && track.type === 'multi') { stopTimer(); if (typeof setScene === 'function') setScene(track.id); return showGrids(track); }
    return base.apply(this, arguments);
  };
})();
