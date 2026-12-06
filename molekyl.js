// ⚗️ Kemi: 🧪 Bygg molekylen – dra atomer till kolven (eller tryck på dem) för att bygga en förening; dra ut eller tryck i kolven
// för att ta bort. Uppdrag: bygg föreningen som efterfrågas. Spelet känner också igen allt du råkar bygga.
// Laddas efter game.js. Lägger ett kort på Kemis sida.
const MOL_ATOMS = {
  H: ['Väte', '#f4f4f4', '#555'], O: ['Syre', '#e74c3c', '#fff'], C: ['Kol', '#333', '#fff'], N: ['Kväve', '#3b6fd8', '#fff'],
  Cl: ['Klor', '#2ecc71', '#123'], Na: ['Natrium', '#9b59b6', '#fff'], S: ['Svavel', '#f1c40f', '#333'], Ca: ['Kalcium', '#95a5a6', '#123'], Fe: ['Järn', '#b0603a', '#fff'],
};
// formel, namn, förklaring
const MOL_LIST = [
  ['H2O', 'vatten', 'Två väteatomer och en syreatom – den vanligaste föreningen på jordytan.'],
  ['CO2', 'koldioxid', 'Bildas när kol brinner och när vi andas ut. Växterna tar upp den.'],
  ['O2', 'syrgas', 'Syre i luften finns som par av atomer.'],
  ['H2', 'vätgas', 'Det lättaste ämnet – kan bli bränsle utan koldioxid.'],
  ['N2', 'kvävgas', '78 % av luften vi andas.'],
  ['NaCl', 'koksalt', 'Natrium och klor – båda farliga var för sig, men tillsammans vanligt salt.'],
  ['CH4', 'metan', 'Naturgas – och gas från kossornas magar.'],
  ['NH3', 'ammoniak', 'Stickande lukt – används för att göra konstgödsel.'],
  ['HCl', 'väteklorid (saltsyra)', 'Löst i vatten blir det saltsyra – finns i magsäcken.'],
  ['CO', 'kolmonoxid', 'Bildas vid dålig förbränning – giftig och luktfri.'],
  ['H2O2', 'väteperoxid', 'Vatten med en extra syreatom – blekmedel och desinfektion.'],
  ['O3', 'ozon', 'Tre syreatomer – ozonlagret skyddar mot UV-strålning.'],
  ['C2H6O', 'etanol', 'Alkoholen i vin och öl – och i spolarvätska.'],
  ['C3H8', 'propan', 'Gasol till grillen och campingköket.'],
  ['CaCO3', 'kalciumkarbonat (kalksten)', 'Kalksten, marmor, krita och snäckskal.'],
  ['CaO', 'kalciumoxid (bränd kalk)', 'Görs genom att hetta upp kalksten – blir cement och murbruk.'],
  ['H2SO4', 'svavelsyra', 'Världens mest tillverkade kemikalie – i bilbatterier och gödsel.'],
  ['NaOH', 'natriumhydroxid (lut)', 'Stark bas – används för att göra tvål och rensa avlopp.'],
  ['SO2', 'svaveldioxid', 'Bildas när kol och olja med svavel brinner – gav surt regn.'],
  ['NO2', 'kvävedioxid', 'Brunaktig gas från bilavgaser.'],
  ['N2O', 'dikväveoxid (lustgas)', 'Lustgas – används vid tandläkaren och i gräddsifoner.'],
  ['Fe2O3', 'järnoxid (rost)', 'Rost – järn som reagerat med syre.'],
  ['NaHCO3', 'natriumvätekarbonat (bikarbonat)', 'Bikarbonat – får degen att jäsa och bubblar med ättika.'],
  ['C6H12O6', 'glukos (druvsocker)', 'Sockret som växterna gör av koldioxid och vatten med solljus.'],
];
const molParse = f => { const o = {}; f.replace(/([A-Z][a-z]?)(\d*)/g, (_, e, n) => { o[e] = (o[e] || 0) + (+n || 1); }); return o; };
const molSame = (a, b) => { const ka = Object.keys(a).filter(k => a[k]), kb = Object.keys(b).filter(k => b[k]); return ka.length === kb.length && ka.every(k => a[k] === b[k]); };
const molFmt = f => f.replace(/(\d+)/g, '<sub>$1</sub>');
// Formel av det man byggt: C först, sedan H, sedan resten i bokstavsordning (Hill)
const molOf = counts => { const ks = Object.keys(counts).filter(k => counts[k]); const ord = ks.includes('C') ? ['C', 'H', ...ks.filter(k => k !== 'C' && k !== 'H').sort()] : ks.sort(); return ord.filter(k => counts[k]).map(k => k + (counts[k] > 1 ? counts[k] : '')).join(''); };

function playMolecule(track, onBack) {
  stopTimer();
  const m = Store.known('kemi/bygg'), ROUND = 8, pool = shuffle(MOL_LIST);
  const qs = [...pool.filter(x => (m[x[0]] || 0) < KNOWN_AT), ...pool.filter(x => (m[x[0]] || 0) >= KNOWN_AT)].slice(0, ROUND);
  let i = 0, flask = [], tries = 0; const res = [];
  app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>🧪 Bygg molekylen <small class="lvl" id="msc"></small></h2>
    <p class="small">Dra atomer till kolven – eller tryck på dem. Tryck på en atom i kolven (eller dra ut den) för att ta bort den. Samma atom kan behövas flera gånger.</p>
    <div class="dots" id="dots"></div><div class="geo-ask" id="mask"></div>
    <div class="molpal" id="pal">${Object.entries(MOL_ATOMS).map(([s, [n, bg, fg]]) => `<span class="atom" draggable="true" data-a="${s}" style="background:${bg};color:${fg}" title="${n}">${s}<small>${n}</small></span>`).join('')}</div>
    <div class="molflask" id="flask"></div>
    <div class="molnow" id="now"></div>
    <p><button class="btn" id="mok">Kontrollera</button> <button class="btn secondary" id="mclr">Töm kolven</button> <button class="btn secondary" id="mskip">Visa svaret</button></p><div id="mres"></div>`;
  app.querySelector('.back').onclick = onBack;
  const fl = app.querySelector('#flask'), pal = app.querySelector('#pal');
  const counts = () => flask.reduce((o, a) => (o[a] = (o[a] || 0) + 1, o), {});
  function render() {
    fl.innerHTML = flask.length ? flask.map((a, k) => { const [n, bg, fg] = MOL_ATOMS[a]; return `<span class="atom" draggable="true" data-k="${k}" style="background:${bg};color:${fg}" title="${n} – tryck för att ta bort">${a}</span>`; }).join('') : '<span class="small">⚗️ Kolven är tom – dra hit atomer</span>';
    const f = molOf(counts()), hit = MOL_LIST.find(x => molSame(molParse(x[0]), counts()));
    app.querySelector('#now').innerHTML = flask.length ? `I kolven: <strong>${molFmt(f)}</strong>${hit ? ` = ${esc(hit[1])} 🎉` : ''}` : '';
  }
  const add = a => { if (flask.length < 24) { flask.push(a); render(); } };
  const del = k => { flask.splice(k, 1); render(); };
  pal.addEventListener('click', e => { const a = e.target.closest('.atom'); if (a) add(a.dataset.a); });
  fl.addEventListener('click', e => { const a = e.target.closest('.atom'); if (a) del(+a.dataset.k); });
  const onDrag = e => { const a = e.target.closest?.('.atom'); if (!a) return; e.dataTransfer.setData('text/plain', a.dataset.a ? 'add:' + a.dataset.a : 'del:' + a.dataset.k); };
  pal.addEventListener('dragstart', onDrag); fl.addEventListener('dragstart', onDrag);
  fl.addEventListener('dragover', e => e.preventDefault());
  fl.addEventListener('drop', e => { e.preventDefault(); const d = e.dataTransfer.getData('text/plain'); if (d.startsWith('add:')) add(d.slice(4)); });
  pal.addEventListener('dragover', e => e.preventDefault());
  pal.addEventListener('drop', e => { e.preventDefault(); const d = e.dataTransfer.getData('text/plain'); if (d.startsWith('del:')) del(+d.slice(4)); });
  app.querySelector('#mclr').onclick = () => { flask = []; render(); };
  const dots = () => app.querySelector('#dots').innerHTML = qs.map((_, k) => `<span class="fdot ${k < res.length ? (res[k] ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('');
  function show() {
    dots(); flask = []; tries = 0; render();
    const [, name] = qs[i];
    const ask = app.querySelector('#mask'); ask.className = 'geo-ask';
    ask.innerHTML = `Bygg <strong>${esc(name)}</strong>`;
    app.querySelector('#mres').innerHTML = '';
    const ok = app.querySelector('#mok'); ok.textContent = 'Kontrollera'; ok.onclick = check;
    app.querySelector('#mskip').hidden = false;
    app.querySelector('#mskip').onclick = () => reveal(false);
  }
  function check() {
    const [f] = qs[i];
    if (molSame(molParse(f), counts())) return reveal(tries === 0);
    tries++;
    const want = molParse(f), have = counts(), tips = [];
    Object.keys({ ...want, ...have }).forEach(a => { const d = (want[a] || 0) - (have[a] || 0); if (d > 0) tips.push(`fler ${MOL_ATOMS[a][0].toLowerCase()}`); else if (d < 0) tips.push(`färre ${MOL_ATOMS[a][0].toLowerCase()}`); });
    app.querySelector('#mres').innerHTML = `<div class="rnote bad">Inte riktigt – ledtråd: ${tips.slice(0, tries).join(', ') || 'kolla atomerna igen'}.</div>`;
  }
  function reveal(ok) {
    const [f, name, why] = qs[i];
    res.push(ok);
    flask = Object.entries(molParse(f)).flatMap(([a, n]) => Array(n).fill(a)); render();
    app.querySelector('#msc').textContent = `${res.filter(Boolean).length}/${qs.length}`;
    const ask = app.querySelector('#mask'); ask.className = 'geo-ask ' + (ok ? 'ok' : 'bad');
    app.querySelector('#mres').innerHTML = `<div class="rnote ${ok ? 'ok' : ''}"><strong>${ok ? '✅ Rätt på första försöket!' : 'Så här ser den ut:'}</strong> ${esc(name)} = ${molFmt(f)}<br>${esc(why)}</div>`;
    if (typeof juice === 'function') juice(ok, ask, 0);
    app.querySelector('#mskip').hidden = true;
    const b = app.querySelector('#mok'); b.textContent = i + 1 < qs.length ? 'Nästa →' : 'Se resultatet →'; b.onclick = () => { i++; i < qs.length ? show() : finish(); };
  }
  function finish() {
    dots();
    const score = res.filter(Boolean).length;
    Store.updateWords('kemi/bygg', qs.map((q, k) => ({ key: q[0], ok: res[k] })));
    Store.addAttempt({ quiz: 'kemi/bygg', title: '🧪 Bygg molekylen', at: new Date().toISOString(), score, total: qs.length, secs: 0, missed: qs.filter((_, k) => !res[k]).map(q => ({ q: q[1], a: q[0] })) });
    app.querySelector('#mask').innerHTML = `<strong>${score === qs.length ? '🎉 Alla rätt!' : 'Klart!'}</strong> ${score} av ${qs.length} på första försöket`;
    app.querySelector('#mres').innerHTML = `<ul>${qs.map((q, k) => `<li>${res[k] ? '✅' : '❌'} ${esc(q[1])} = ${molFmt(q[0])}</li>`).join('')}</ul>`;
    const b = app.querySelector('#mok'); b.textContent = 'Kör igen'; b.onclick = () => playMolecule(track, onBack);
  }
  show();
}

(() => {
  const orig = window.showTrack; if (typeof orig !== 'function') return;
  window.showTrack = function (track) {
    const r = orig.apply(this, arguments);
    if (track && track.id === 'kemi') {
      const box = app.querySelector('.quizzes');
      if (box && !app.querySelector('.molcard')) {
        const m = Store.known('kemi/bygg'), k = MOL_LIST.filter(x => (m[x[0]] || 0) >= KNOWN_AT).length;
        const c = card(`<strong>🧪 Bygg molekylen</strong><small>Dra ihop atomer till ${MOL_LIST.length} föreningar · ${k} kan du</small>`, () => playMolecule(track, () => showTrack(track)));
        c.classList.add('molcard'); box.prepend(c);
      }
    }
    // Webbutveckling ↔ Kedjor: vad händer när en sida laddas?
    if (track && track.id === 'webb') {
      const box = app.querySelector('.quizzes'), kt = TRACKS.find(t => t.id === 'kedjor'), ch = kt && kt.chains.find(c => c.id === 'webbsida');
      if (box && ch && !app.querySelector('.webbchain')) {
        const c = card(`<strong>🔗 Från adressfältet till färdig sida</strong><small>Kedjor & flöden: vad händer när sidan laddas och din dator pratar med resten av internet?</small>`, () => playChain(kt, ch, () => showTrack(track)));
        c.classList.add('webbchain'); box.appendChild(c);
      }
    }
    return r;
  };
})();
