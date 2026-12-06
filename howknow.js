// Hur vet vi det? – ett detektivfall i fem steg: 1 Ledtrådarna 2 Välj metod 3 Resonemanget steg för steg 4 Räkna själv 5 Historien.
// Använder Store, KNOWN_AT, esc, card, shuffle, stopTimer, parseNum (math.js).
const HK_STEPS = ['Ledtrådar', 'Metod', 'Resonemang', 'Räkna', 'Historien'];
const HK_ASK = [false, true, false, true, false];   // ❓ = du svarar, 📖 = du läser

function showHowTrack(track) {
  stopTimer();
  const m = Store.known('hurvetvi');
  app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2>
    <p class="legend">Hur kan forskarna veta hur mycket jorden väger, eller hur gammalt ett ben är? Lös fallen som en detektiv: med ledtrådarna man hade, rätt metod och lite räkning – och se hur svaret blivit bättre genom historien.</p>
    <div class="quizzes"></div>`;
  app.querySelector('.back').onclick = showHome;
  track.cases.forEach(c => app.querySelector('.quizzes').appendChild(card(`<strong>${c.icon} ${c.name}</strong>
    <small>${(m[c.id] || 0) >= KNOWN_AT ? '✅ Löst' : 'Olöst fall'}</small>`, () => playHow(track, c, () => showHowTrack(track)))));
}

function playHow(track, c, onBack) {
  stopTimer();
  let step = 0, maxStep = 0, methodOk = null, calcOk = null, shownChain = 1, methodDone = false, calcDone = false, saved = false;
  app.innerHTML = `<button class="back">← ${track.name}</button><h2>${c.icon} ${c.name}</h2><div class="rsteps" id="hksteps"></div>
    <p class="small hklegend"><span class="hkkind ask">❓</span> = frågesteg (du svarar) · <span class="hkkind read">📖</span> = läs­steg · tryck på ett steg du redan varit på för att gå tillbaka</p><div id="hkstage"></div><div id="hkprev"></div>`;
  app.querySelector('.back').onclick = onBack;
  const stage = app.querySelector('#hkstage');
  const steps = () => {
    const el = app.querySelector('#hksteps');
    el.innerHTML = HK_STEPS.map((s, i) => `<span class="rstep hkstep ${HK_ASK[i] ? 'ask' : 'read'} ${i === step ? 'cur' : i <= maxStep ? 'done' : ''}" data-i="${i}" ${i <= maxStep && i !== step ? 'role="button" tabindex="0" title="Gå till steget"' : ''}>${HK_ASK[i] ? '❓' : '📖'} ${i + 1} ${s}</span>`).join('<span class="rarrow">→</span>');
    el.querySelectorAll('.hkstep').forEach(x => { const i = +x.dataset.i; if (i <= maxStep && i !== step) x.onclick = () => go(i); });
    const pv = app.querySelector('#hkprev');
    pv.innerHTML = step > 0 ? '<button class="btn secondary" id="hkpb">← Föregående steg</button>' : '';
    if (step > 0) pv.querySelector('#hkpb').onclick = () => go(step - 1);
  };
  const go = i => { step = i; maxStep = Math.max(maxStep, i); render(); window.scrollTo(0, 0); };
  const next = () => go(step + 1);
  function render() {
    steps();
    if (step === 0) {
      stage.innerHTML = `<h3>🕵️ Vad visste man?</h3><ul class="hkclues">${c.clues.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <button class="btn" id="hkn">Hur skulle du ta reda på det? →</button>`;
      stage.querySelector('#hkn').onclick = next;
    } else if (step === 1) {
      stage.innerHTML = `<h3>🧭 Vilken metod fungerar?</h3><div class="vopts col">${shuffle(c.methods.map((x, k) => ({ ...x, k }))).map(x => `<button class="vopt" data-k="${x.k}">${esc(x.t)}</button>`).join('')}</div><div id="hkmsg"></div>`;
      stage.querySelectorAll('.vopt').forEach(b => b.onclick = () => {
        const mth = c.methods[+b.dataset.k];
        if (methodOk === null) methodOk = !!mth.ok;
        b.classList.add(mth.ok ? 'ok' : 'bad'); b.disabled = true;
        stage.querySelector('#hkmsg').innerHTML = `<div class="rnote ${mth.ok ? 'ok' : 'bad'}">${mth.ok ? '✅' : '❌'} ${esc(mth.why)}${mth.ok ? '<br><button class="btn" id="hkn">Följ resonemanget →</button>' : ''}</div>`;
        if (mth.ok) { methodDone = true; stage.querySelectorAll('.vopt').forEach(x => x.disabled = true); stage.querySelector('#hkn').onclick = next; }
      });
      if (methodDone) {   // tillbaka till ett besvarat steg: visa rätt metod direkt
        const okBtn = [...stage.querySelectorAll('.vopt')].find(b => c.methods[+b.dataset.k].ok); okBtn && okBtn.click();
      }
    } else if (step === 2) {
      stage.innerHTML = `<h3>🔗 Resonemanget</h3><ol class="hkchain">${c.chain.slice(0, shownChain).map(x => `<li>${esc(x)}</li>`).join('')}</ol>
        ${shownChain < c.chain.length ? '<button class="btn secondary" id="hkmore">Nästa steg ↓</button>' : '<button class="btn" id="hkn">Räkna själv →</button>'}`;
      const more = stage.querySelector('#hkmore'); if (more) more.onclick = () => { shownChain++; render(); };
      const n = stage.querySelector('#hkn'); if (n) n.onclick = next;
    } else if (step === 3) {
      const k = c.calc;
      stage.innerHTML = `<h3>🧮 ${esc(k.q)}</h3><form class="estform" id="hkf"><input id="hkin" inputmode="decimal" autocomplete="off" placeholder="Ditt svar"> <span class="eunit">${esc(k.unit)}</span>
        <button class="btn" type="submit">Svara</button> <button class="btn secondary" type="button" id="hkhint">💡 Visa uträkningen</button></form><div id="hkmsg"></div>`;
      const inp = stage.querySelector('#hkin'); inp.focus();
      const reveal = ok => {
        stage.querySelectorAll('#hkf input, #hkf button').forEach(x => x.disabled = true);
        stage.querySelector('#hkmsg').innerHTML = `<div class="rnote ${ok ? 'ok' : ''}"><strong>${ok ? '✅ Rätt räknat!' : 'Så här räknar man:'}</strong>
          <ol>${k.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol><button class="btn" id="hkn">Se historien →</button></div>`;
        stage.querySelector('#hkn').onclick = next;
      };
      stage.querySelector('#hkhint').onclick = () => { calcOk = false; calcDone = true; reveal(false); };
      if (calcDone) { inp.value = ''; reveal(!!calcOk); }
      stage.querySelector('#hkf').onsubmit = e => {
        e.preventDefault();
        const v = parseNum(inp.value.replace(/\s/g, ''));
        if (v == null) return;
        const ok = Math.abs(v - k.answer) <= Math.abs(k.answer) * k.tol;
        if (ok) { if (calcOk === null) calcOk = true; calcDone = true; reveal(true); }
        else { calcOk = false; inp.classList.add('wrong'); setTimeout(() => inp.classList.remove('wrong'), 400); stage.querySelector('#hkmsg').innerHTML = '<div class="rnote bad">Inte riktigt – försök igen eller visa uträkningen.</div>'; }
      };
    } else {
      const solved = methodOk && calcOk;
      if (!saved) { saved = true; Store.updateWords('hurvetvi', [{ key: c.id, ok: !!solved }]);
      Store.addAttempt({ quiz: 'hurvetvi', title: `${c.icon} ${c.name}`, at: new Date().toISOString(), score: (methodOk ? 1 : 0) + (calcOk ? 1 : 0), total: 2, secs: 0, missed: [] }); }
      stage.innerHTML = `<h3>📜 Så har svaret förbättrats</h3><div class="hktime">${c.timeline.map(([y, who, what]) => `<div class="hkt"><strong>${esc(y)}</strong><span>${who ? `<em>${esc(who)}:</em> ` : ''}${esc(what)}</span></div>`).join('')}</div>
        <p class="small">🔗 Bygger på: ${esc(c.refs)}</p>
        <div class="result"><strong>${solved ? '🕵️ Fallet löst!' : 'Fallet genomgånget'}</strong> ${methodOk ? '✅ rätt metod direkt' : '❌ metoden kom inte direkt'} · ${calcOk ? '✅ rätt uträkning' : '📖 uträkningen visad'}
          <br><button class="btn" id="hkback">Fler fall →</button></div>`;
      stage.querySelector('#hkback').onclick = onBack;
    }
  }
  render();
}
