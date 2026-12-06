// Grannspråk: 🔊 Dansk uttal. Webbläsarens talsyntes (speechSynthesis) läser danska ord högt med en dansk röst.
// Tre delar: ljudskolan (ljud som regelbundet skiljer sig från svenska, med exempel att lyssna på),
// "Hör ordet" (vanliga danska ord – välj vad det betyder) och "Danska tal" (hör ett tal och skriv siffrorna).
// Laddas efter hometools.js. Använder Store, KNOWN_AT, esc, card, shuffle, stopTimer, showTrack, juice.
const DA_SOUNDS = [
  ['Mjuka d:et', 'Ett d efter en vokal låter nästan som engelskans "th" i the – tungan ligger löst mot tänderna.', [['mad', 'mat'], ['gade', 'gata'], ['hvad', 'vad'], ['rød', 'röd'], ['bad', 'bad']]],
  ['p, t, k blir b, d, g', 'Mellan vokaler mjuknar de hårda konsonanterna. Danskan skriver dem också så: där svenskan har p, t, k har danskan ofta b, d, g.', [['købe', 'köpa'], ['gade', 'gata'], ['kage', 'kaka'], ['bog', 'bok'], ['søge', 'söka']]],
  ['g och v försvinner', 'Efter en vokal blir g ofta ett j- eller u-ljud eller tystnar helt, och v blir ett u-ljud.', [['pige', 'flicka'], ['uge', 'vecka'], ['dag', 'dag'], ['sove', 'sova'], ['hav', 'hav']]],
  ['Stødet – ett litet stopp i halsen', 'Många ord har en knyck i struphuvudet, nästan som ett hack. Det kan skilja ord åt: "hun" (hon) mot "hund".', [['hund', 'hund'], ['hus', 'hus'], ['mand', 'man (person)'], ['ven', 'vän'], ['vin', 'vin']]],
  ['r:et färgar vokalen', 'Danskt r sägs långt bak i halsen och efter en vokal sväljs det nästan – vokalen blir i stället mörkare.', [['mor', 'mor'], ['far', 'far'], ['bror', 'bror'], ['år', 'år'], ['der', 'där']]],
  ['hv- = v', 'Frågeorden börjar med hv i skrift, men h:et hörs inte.', [['hvad', 'vad'], ['hvem', 'vem'], ['hvor', 'var'], ['hvornår', 'när'], ['hvorfor', 'varför']]],
  ['Svaga ändelser', 'Ord som slutar på -e eller -er får ett kort, otydligt slutljud, ungefär "ö" eller "a".', [['kage', 'kaka'], ['tale', 'tala'], ['dansker', 'danskar'], ['sommer', 'sommar'], ['vinter', 'vinter']]],
  ['Talen 50–90', 'Danskan räknar i tjog (20). Halvtreds = 2,5 × 20 = 50, tres = 3 × 20 = 60, halvfjerds = 3,5 × 20 = 70, firs = 4 × 20 = 80, halvfems = 4,5 × 20 = 90. Ental kommer först: 73 = treoghalvfjerds.', [['halvtreds', '50'], ['tres', '60'], ['halvfjerds', '70'], ['firs', '80'], ['halvfems', '90']]],
];
// De vanligaste danska orden (ungefär i frekvensordning) – danska = svenska
const DA_COMMON = `jeg = jag; du = du; han = han; hun = hon; vi = vi; de = de; det = det; er = är; har = har; ikke = inte; og = och; at = att; til = till; på = på;
  med = med; for = för; af = av; som = som; men = men; kan = kan; skal = ska; vil = vill; være = vara; have = ha; hvad = vad; hvor = var; hvem = vem;
  hvordan = hur; nej = nej; ja = ja; tak = tack; godt = bra; meget = mycket; lidt = lite; nu = nu; her = här; der = där; også = också; efter = efter;
  sammen = tillsammans; mange = många; noget = något; ingen = ingen; alle = alla; altid = alltid; aldrig = aldrig; måske = kanske; i dag = i dag; i morgen = i morgon;
  spise = äta; drikke = dricka; sige = säga; gøre = göra; komme = komma; gå = gå; se = se; vide = veta; tale = tala; arbejde = arbeta; hjem = hem; pige = flicka;
  dreng = pojke; sjov = rolig; dejlig = härlig; hyggelig = mysig; frokost = lunch; morgenmad = frukost; rødgrød = röd bärgröt`
  .split(';').map(s => s.split('=').map(x => x.trim())).filter(x => x[0]);

let daVoice = null;
function daVoiceFind() {
  if (!('speechSynthesis' in window)) return null;
  const vs = speechSynthesis.getVoices();
  return daVoice = vs.find(v => /^da/i.test(v.lang) && /natural|online/i.test(v.name)) || vs.find(v => /^da/i.test(v.lang)) || null;
}
if ('speechSynthesis' in window) { daVoiceFind(); speechSynthesis.onvoiceschanged = daVoiceFind; }
function daSay(text, rate = 0.85) {
  if (!('speechSynthesis' in window)) return false;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'da-DK'; u.rate = rate; if (daVoice || daVoiceFind()) u.voice = daVoice;
  speechSynthesis.speak(u);
  return true;
}
const daVoiceNote = () => !('speechSynthesis' in window) ? '<p class="rnote bad">Din webbläsare kan inte läsa upp text. Prova Chrome, Edge eller Safari.</p>'
  : daVoiceFind() ? `<p class="small">🔊 Röst: ${esc(daVoice.name)}</p>`
  : '<p class="rnote">⚠️ Ingen dansk röst hittades – uppläsningen kan låta svensk eller engelsk. I Edge finns danska röster inbyggt; i Windows kan du lägga till danska under Inställningar › Tid och språk › Tal.</p>';
const daBtn = (w, label) => `<button class="btn secondary dasay" data-say="${esc(w)}" title="Lyssna">🔊 ${esc(label || w)}</button>`;
const daWire = root => root.querySelectorAll('.dasay').forEach(b => b.onclick = e => { e.stopPropagation(); daSay(b.dataset.say); });

function showDaSound(track, onBack) {
  stopTimer();
  const m = Store.known('grannsprak/uttal'), kn = DA_COMMON.filter(([da]) => (m[da] || 0) >= KNOWN_AT).length;
  app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>🔊 Dansk uttal</h2>
    <p class="legend">Skriven danska är lätt för svenskar – det är uttalet som gör det svårt. Här hör du de vanligaste orden och de ljud som regelbundet skiljer sig från svenskan.</p>
    ${daVoiceNote()}<div class="quizzes"></div>
    <h3>📚 Ljudskolan – det här skiljer sig</h3><div class="dasounds">${DA_SOUNDS.map(([h, txt, ex]) => `<div class="dasound"><strong>${esc(h)}</strong><p>${esc(txt)}</p>
      <div class="daex">${ex.map(([da, sv]) => `${daBtn(da)} <span class="small">= ${esc(sv)}</span>`).join(' ')}</div></div>`).join('')}</div>`;
  app.querySelector('.back').onclick = onBack;
  const box = app.querySelector('.quizzes');
  box.appendChild(card(`<strong>👂 Hör ordet</strong><small>${DA_COMMON.length} vanliga ord · ${kn} kan du</small>
    <div class="progress"><div style="width:${Math.round(100 * kn / DA_COMMON.length)}%"></div></div>`, () => playDaListen(track, onBack)));
  box.appendChild(card('<strong>🔢 Danska tal</strong><small>Hör ett tal – skriv siffrorna. Tjugo-systemet!</small>', () => playDaNumbers(track, onBack)));
  daWire(app);
}

function playDaListen(track, onBack) {
  stopTimer();
  const m = Store.known('grannsprak/uttal'), ROUND = 10;
  const pool = shuffle(DA_COMMON), qs = [...pool.filter(([d]) => (m[d] || 0) < KNOWN_AT), ...pool.filter(([d]) => (m[d] || 0) >= KNOWN_AT)].slice(0, ROUND);
  const res = []; let i = 0;
  app.innerHTML = `<button class="back">← Dansk uttal</button><h2>👂 Hör ordet <small class="lvl" id="dasc"></small></h2>
    <p>Lyssna – vad betyder ordet? Du kan lyssna hur många gånger du vill (🐢 = långsamt).</p><div class="dots" id="dots"></div><div id="dast"></div>`;
  app.querySelector('.back').onclick = () => showDaSound(track, onBack);
  const st = app.querySelector('#dast');
  const dots = () => app.querySelector('#dots').innerHTML = qs.map((_, k) => `<span class="fdot ${k < res.length ? (res[k] ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('');
  function show() {
    dots();
    const [da, sv] = qs[i], opts = shuffle([sv, ...shuffle(DA_COMMON.map(x => x[1]).filter(x => x !== sv)).slice(0, 3)]);
    st.innerHTML = `<div class="dabig"><button class="btn" id="daplay">🔊 Lyssna</button> <button class="btn secondary" id="daslow">🐢 Långsamt</button></div>
      <div class="vopts">${opts.map(o => `<button class="vopt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div><div id="damsg"></div>`;
    st.querySelector('#daplay').onclick = () => daSay(da);
    st.querySelector('#daslow').onclick = () => daSay(da, 0.5);
    setTimeout(() => daSay(da), 250);
    st.querySelectorAll('.vopt').forEach(b => b.onclick = () => {
      const ok = b.dataset.o === sv; res.push(ok);
      st.querySelectorAll('.vopt').forEach(x => { x.disabled = true; x.classList.add(x.dataset.o === sv ? 'ok' : x === b ? 'bad' : 'off'); });
      app.querySelector('#dasc').textContent = `${res.filter(Boolean).length}/${qs.length}`;
      st.querySelector('#damsg').innerHTML = `<div class="rnote ${ok ? 'ok' : 'bad'}"><strong>${ok ? '✅ Rätt!' : '❌ Inte riktigt.'}</strong> Ordet var <strong>${esc(da)}</strong> = ${esc(sv)} ${daBtn(da, 'igen')}
        <br><button class="btn" id="dan">${i + 1 < qs.length ? 'Nästa →' : 'Se resultatet →'}</button></div>`;
      daWire(st);
      if (typeof juice === 'function') juice(ok, st.querySelector('.dabig'), 0);
      const nb = st.querySelector('#dan'); nb.focus(); nb.onclick = () => { i++; i < qs.length ? show() : finish(); };
    });
  }
  function finish() {
    dots();
    const score = res.filter(Boolean).length;
    Store.updateWords('grannsprak/uttal', qs.map((q, k) => ({ key: q[0], ok: res[k] })));
    Store.addAttempt({ quiz: 'grannsprak/uttal', title: '👂 Dansk uttal: hör ordet', at: new Date().toISOString(), score, total: qs.length, secs: 0, missed: qs.filter((_, k) => !res[k]).map(q => ({ q: q[0], a: q[1] })) });
    st.innerHTML = `<div class="result"><strong>${score === qs.length ? '🎉 Alla rätt!' : 'Klart!'}</strong> ${score} av ${qs.length} rätt<br>
      <div class="daex">${qs.map(([d, s], k) => `${res[k] ? '✅' : '❌'} ${daBtn(d)} <span class="small">= ${esc(s)}</span>`).join('<br>')}</div>
      <button class="btn" id="again">Kör igen</button></div>`;
    daWire(st);
    st.querySelector('#again').onclick = () => playDaListen(track, onBack);
  }
  show();
}

function playDaNumbers(track, onBack) {
  stopTimer();
  const ROUND = 10;
  // Mest tjugotal (50–99) – det är där danskan skiljer sig – men också några lägre och några hundratal
  const qs = Array.from({ length: ROUND }, (_, k) => k < 6 ? 50 + Math.floor(Math.random() * 50) : k < 8 ? 11 + Math.floor(Math.random() * 39) : 100 + Math.floor(Math.random() * 900));
  shuffle(qs);
  const res = []; let i = 0;
  app.innerHTML = `<button class="back">← Dansk uttal</button><h2>🔢 Danska tal <small class="lvl" id="dasc"></small></h2>
    <p>Lyssna och skriv talet med siffror. Tips: ental före tiotal, och 50–90 räknas i tjog – halvtreds (50), tres (60), halvfjerds (70), firs (80), halvfems (90).</p>
    <div class="dots" id="dots"></div><div id="dast"></div>`;
  app.querySelector('.back').onclick = () => showDaSound(track, onBack);
  const st = app.querySelector('#dast');
  const dots = () => app.querySelector('#dots').innerHTML = qs.map((_, k) => `<span class="fdot ${k < res.length ? (res[k] ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('');
  function show() {
    dots();
    const n = qs[i];
    st.innerHTML = `<div class="dabig"><button class="btn" type="button" id="daplay">🔊 Lyssna</button> <button class="btn secondary" type="button" id="daslow">🐢 Långsamt</button></div>
      <form class="estform" id="daf"><input id="dain" inputmode="numeric" autocomplete="off" placeholder="Talet"> <button class="btn" type="submit">Svara</button></form><div id="damsg"></div>`;
    st.querySelector('#daplay').onclick = () => daSay(String(n));
    st.querySelector('#daslow').onclick = () => daSay(String(n), 0.5);
    const inp = st.querySelector('#dain'); inp.focus();
    setTimeout(() => daSay(String(n)), 250);
    st.querySelector('#daf').onsubmit = e => {
      e.preventDefault();
      const v = parseInt(inp.value.replace(/\D/g, ''), 10); if (isNaN(v)) return;
      const ok = v === n; res.push(ok);
      st.querySelectorAll('#daf input, #daf button').forEach(x => x.disabled = true);
      app.querySelector('#dasc').textContent = `${res.filter(Boolean).length}/${qs.length}`;
      st.querySelector('#damsg').innerHTML = `<div class="rnote ${ok ? 'ok' : 'bad'}"><strong>${ok ? '✅ Rätt!' : `❌ Det var ${n}.`}</strong> ${daBtn(String(n), 'igen')}
        <br><button class="btn" id="dan">${i + 1 < qs.length ? 'Nästa →' : 'Se resultatet →'}</button></div>`;
      daWire(st);
      const nb = st.querySelector('#dan'); nb.focus(); nb.onclick = () => { i++; i < qs.length ? show() : finish(); };
    };
  }
  function finish() {
    dots();
    const score = res.filter(Boolean).length;
    Store.addAttempt({ quiz: 'grannsprak/uttal-tal', title: '🔢 Danska tal', at: new Date().toISOString(), score, total: qs.length, secs: 0, missed: qs.filter((_, k) => !res[k]).map(n => ({ q: '🔊', a: String(n) })) });
    st.innerHTML = `<div class="result"><strong>${score === qs.length ? '🎉 Alla rätt!' : 'Klart!'}</strong> ${score} av ${qs.length} rätt<br><button class="btn" id="again">Kör igen</button></div>`;
    st.querySelector('#again').onclick = () => playDaNumbers(track, onBack);
  }
  show();
}

// Kortet "🔊 Dansk uttal" först på Grannspråks sida
(() => {
  const orig = window.showTrack; if (typeof orig !== 'function') return;
  window.showTrack = function (track) {
    const r = orig.apply(this, arguments);
    if (track && track.id === 'grannsprak') {
      const box = app.querySelector('.quizzes');
      if (box && !app.querySelector('.dacard')) {
        const c = card('<strong>🔊 Dansk uttal</strong><small>Lyssna: vanliga ord, ljuden som skiljer sig och de danska talen</small>', () => showDaSound(track, () => showTrack(track)));
        c.classList.add('dacard'); box.prepend(c);
      }
    }
    return r;
  };
})();
