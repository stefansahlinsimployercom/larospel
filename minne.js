// 🧠 Minne – korttidsminne och sifferminne (typ 'memory'):
//   π och e: hur många decimaler kan du? (skriv tills du gör fel)
//   Sifferspann: siffror blinkar förbi – skriv dem i samma ordning (växer med en siffra per rätt)
//   Färgföljd: färgerna lyser i en följd – upprepa den (som Simon)
//   Färgrutor: några rutor färgas en kort stund – klicka på rätt rutor och rätt färg
// Rekord = högsta resultatet i dina försök (Store.addAttempt, quiz 'minne/<spel>'). Laddas efter game.js. Wrappar showTrackPage.
(() => {
  const PI = '141592653589793238462643383279502884197169399375105820974944592307816406286208998628034825342117067982148086513282306647093844609550582231725359408128481117450284102701938521105559644622948954930381964428810975665933446128475648233786783165271201909145648566923460348610454326648213393607260249141273';
  const E = '718281828459045235360287471352662497757247093699959574966967627724076630353547594571382178525166427427466391932003059921817413596629043572900334295260595630738132328627943490763233829880753195251019011573834187930702154089149934884167509244761460668082264800168477411853742345442437107539077744992069';
  const COLS = [['#e4572e', 'röd'], ['#2e86ab', 'blå'], ['#3bb273', 'grön'], ['#f2c14e', 'gul'], ['#a05eb5', 'lila'], ['#f08a24', 'orange']];
  const GAMES = [
    { id: 'pi', icon: 'π', name: 'Decimalerna i π', desc: 'Hur många decimaler av pi kan du? Rekordet är över 70 000.', unit: 'decimaler' },
    { id: 'e', icon: 'e', name: 'Decimalerna i e', desc: 'Talet e = 2,71828… Lär dig några i taget – de upprepar sig inte.', unit: 'decimaler' },
    { id: 'spann', icon: '🔢', name: 'Sifferspann', desc: 'Siffror visas en kort stund – skriv dem i samma ordning. De flesta klarar 7 ± 2.', unit: 'siffror' },
    { id: 'simon', icon: '🌈', name: 'Färgföljd', desc: 'Färgerna lyser upp i en följd – tryck på dem i samma ordning. En till för varje runda.', unit: 'färger i rad' },
    { id: 'rutor', icon: '🟦', name: 'Färgrutor', desc: 'Några rutor färgas i två sekunder. Klicka på rätt rutor – och välj rätt färg.', unit: 'rutor' },
  ];
  const best = id => Math.max(0, ...(Store.load().attempts || []).filter(a => a.quiz === 'minne/' + id).map(a => a.score || 0));
  const save = (g, score) => Store.addAttempt({ quiz: 'minne/' + g.id, title: `🧠 ${g.name}`, at: new Date().toISOString(), score, total: score, secs: 0, missed: [] });
  const sleep = ms => new Promise(res => setTimeout(res, ms));
  let token = 0;   // avbryter pågående animationer när man lämnar spelet

  function showMemoryTrack(track) {
    stopTimer(); token++;
    app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2>
      <p class="legend">Träna korttidsminnet och sifferminnet. Korttidsminnet rymmer bara runt sju saker – men med knep (dela upp i grupper, gör bilder, berättelser) går det att klara mycket mer.</p><div class="quizzes"></div>`;
    app.querySelector('.back').onclick = showHome;
    GAMES.forEach(g => app.querySelector('.quizzes').appendChild(card(`<strong>${g.icon} ${g.name}</strong><small>${g.desc}</small><small>🏆 Ditt rekord: ${best(g.id)} ${g.unit}</small>`, () => play(track, g))));
  }

  function frame(track, g, inner) {
    app.innerHTML = `<button class="back">← ${track.name}</button><h2>${g.icon} ${g.name} <small class="lvl">🏆 ${best(g.id)} ${g.unit}</small></h2>${inner}`;
    app.querySelector('.back').onclick = () => showMemoryTrack(track);
  }
  function result(track, g, score, extra = '') {
    const prev = best(g.id); save(g, score);
    app.querySelector('#mres').innerHTML = `<div class="result"><strong>${score > prev ? '🏆 Nytt rekord!' : 'Klart!'}</strong> ${score} ${g.unit}${prev && score <= prev ? ` (rekord ${prev})` : ''}${extra}
      <br><button class="btn" id="magain">Försök igen</button></div>`;
    app.querySelector('#magain').onclick = () => play(track, g);
    app.querySelector('#magain').focus();
  }

  function play(track, g) {
    stopTimer(); const my = ++token;
    if (g.id === 'pi' || g.id === 'e') return playDigits(track, g, g.id === 'pi' ? PI : E, g.id === 'pi' ? '3,' : '2,');
    if (g.id === 'spann') return playSpan(track, g, my);
    if (g.id === 'simon') return playSimon(track, g, my);
    return playGrid(track, g, my);
  }

  // π och e: skriv decimal för decimal. Fel = slut. "Visa nästa 10" för att lära sig (räknas då inte som rekord).
  function playDigits(track, g, D, start) {
    frame(track, g, `<p class="small">Skriv decimalerna efter <strong>${start}</strong> – en i taget. Ett fel och omgången är slut. Tips: dela upp i grupper om 5 och säg dem som en ramsa.</p>
      <div class="mdigits" id="mdig">${start}</div><input id="min" inputmode="numeric" autocomplete="off" placeholder="nästa siffra …" class="mdin">
      <p><button class="btn secondary" id="mlearn">👀 Visa de första ${Math.max(10, best(g.id) + 10)} (övning)</button></p><div id="mres"></div>`);
    const out = app.querySelector('#mdig'), inp = app.querySelector('#min'); let n = 0, over = false;
    inp.focus();
    app.querySelector('#mlearn').onclick = () => {
      const k = Math.max(10, best(g.id) + 10);
      app.querySelector('#mres').innerHTML = `<div class="rnote"><span class="mdigits">${start}${D.slice(0, k).replace(/(\d{5})/g, '$1 ')}</span><br><span class="small">Läs, blunda, säg dem högt – sedan försöker du utan att titta.</span></div>`;
    };
    inp.oninput = () => {
      if (over) return;
      for (const ch of inp.value.replace(/\D/g, '')) {
        if (ch === D[n]) { n++; out.textContent = start + D.slice(0, n).replace(/(\d{5})/g, '$1 '); }
        else {
          over = true; inp.disabled = true;
          out.innerHTML = `${start}${D.slice(0, n).replace(/(\d{5})/g, '$1 ')}<span class="mwrong">${ch}</span>`;
          return result(track, g, n, `<br>Nästa siffra var <strong>${D[n]}</strong>. Fortsättningen: ${D.slice(n, n + 10)}…`);
        }
        if (n >= D.length) { over = true; return result(track, g, n, ' – du kan alla vi har!'); }
      }
      inp.value = '';
    };
  }

  // Sifferspann: börja på 4, en siffra till efter varje rätt, två fel totalt
  async function playSpan(track, g, my) {
    frame(track, g, `<p class="small">Siffrorna visas en i taget. Skriv dem sedan i samma ordning.</p><div class="mbig" id="mshow">Gör dig redo …</div>
      <p><input id="min" inputmode="numeric" autocomplete="off" class="mdin" disabled> <button class="btn" id="mok" disabled>Svara</button></p><div id="mfeed"></div><div id="mres"></div>`);
    const show = app.querySelector('#mshow'), inp = app.querySelector('#min'), ok = app.querySelector('#mok');
    let len = 4, lives = 2, bestLen = 0;
    while (lives > 0) {
      const seq = Array.from({ length: len }, () => Math.floor(Math.random() * 10)).join('');
      inp.value = ''; inp.disabled = ok.disabled = true;
      await sleep(700); if (my !== token) return;
      for (const ch of seq) { show.textContent = ch; await sleep(650); if (my !== token) return; show.textContent = ''; await sleep(200); }
      show.textContent = `✍️ ${len} siffror`;
      inp.disabled = ok.disabled = false; inp.focus();
      const ans = await new Promise(res => { ok.onclick = () => res(inp.value.replace(/\D/g, '')); inp.onkeydown = e => { if (e.key === 'Enter') res(inp.value.replace(/\D/g, '')); }; });
      if (my !== token) return;
      const right = ans === seq;
      app.querySelector('#mfeed').innerHTML = `<p class="rnote ${right ? 'ok' : 'bad'}">${right ? `✅ ${len} siffror rätt!` : `❌ Det var ${seq.replace(/(\d{3})/g, '$1 ')} (du skrev ${ans || '–'})`}</p>`;
      if (right) { bestLen = len; len++; } else lives--;
    }
    show.textContent = '🧠';
    result(track, g, bestLen, '<br><span class="small">Knep: gruppera i tretal, som ett telefonnummer.</span>');
  }

  // Färgföljd (Simon)
  async function playSimon(track, g, my) {
    const cols = COLS.slice(0, 4);
    frame(track, g, `<p class="small">Titta på följden – tryck sedan på färgerna i samma ordning.</p><div class="mbig" id="mshow">Gör dig redo …</div>
      <div class="msimon">${cols.map(([c, n], k) => `<button class="mpad" data-k="${k}" style="background:${c}" title="${n}" disabled></button>`).join('')}</div><div id="mres"></div>`);
    const pads = [...app.querySelectorAll('.mpad')], show = app.querySelector('#mshow'), seq = [];
    const flash = async k => { pads[k].classList.add('lit'); await sleep(450); pads[k].classList.remove('lit'); await sleep(180); };
    while (true) {
      seq.push(Math.floor(Math.random() * 4));
      show.textContent = `Följd ${seq.length} – titta!`; pads.forEach(p => p.disabled = true);
      await sleep(700); if (my !== token) return;
      for (const k of seq) { await flash(k); if (my !== token) return; }
      show.textContent = 'Din tur!'; pads.forEach(p => p.disabled = false);
      let pos = 0;
      const ok = await new Promise(res => pads.forEach(p => p.onclick = () => {
        const k = +p.dataset.k; flash(k);
        if (k !== seq[pos]) return res(false);
        if (++pos === seq.length) res(true);
      }));
      if (my !== token) return;
      if (!ok) { pads.forEach(p => p.disabled = true); show.textContent = `❌ Rätt följd: ${seq.map(k => cols[k][1]).join(', ')}`; return result(track, g, seq.length - 1); }
      show.textContent = '✅'; await sleep(400);
    }
  }

  // Färgrutor: 4×4 rutnät, k rutor i olika färger i 2 s – klicka ruta och välj färg
  async function playGrid(track, g, my) {
    frame(track, g, `<p class="small">Kom ihåg vilka rutor som färgas och vilken färg de har. Klicka sedan på en ruta flera gånger för att byta färg, och tryck Klar.</p>
      <div class="mbig" id="mshow">Gör dig redo …</div><div class="mgrid" id="mgrid">${Array.from({ length: 16 }, (_, i) => `<button class="mcell" data-i="${i}" disabled></button>`).join('')}</div>
      <p><button class="btn" id="mdone" disabled>Klar</button></p><div id="mfeed"></div><div id="mres"></div>`);
    const cells = [...app.querySelectorAll('.mcell')], show = app.querySelector('#mshow'), done = app.querySelector('#mdone');
    let k = 3, lives = 2, bestK = 0;
    const nc = () => Math.min(COLS.length, 2 + Math.floor(k / 3));
    while (lives > 0) {
      const target = {}; shuffle([...Array(16).keys()]).slice(0, k).forEach(i => target[i] = Math.floor(Math.random() * nc()));
      cells.forEach((c, i) => { c.style.background = target[i] != null ? COLS[target[i]][0] : ''; c.disabled = true; c.dataset.v = ''; c.classList.remove('bad', 'good'); });
      show.textContent = `${k} rutor – titta!`;
      await sleep(2000 + 150 * k); if (my !== token) return;
      cells.forEach(c => { c.style.background = ''; c.disabled = false; });
      show.textContent = `Färger att välja: ${COLS.slice(0, nc()).map(x => x[1]).join(', ')}`;
      cells.forEach(c => c.onclick = () => { const v = c.dataset.v === '' ? 0 : +c.dataset.v + 1; if (v >= nc()) { c.dataset.v = ''; c.style.background = ''; } else { c.dataset.v = v; c.style.background = COLS[v][0]; } });
      done.disabled = false;
      await new Promise(res => done.onclick = res); if (my !== token) return;
      done.disabled = true; cells.forEach(c => c.disabled = true);
      let right = true;
      cells.forEach((c, i) => { const want = target[i] != null ? String(target[i]) : '', got = c.dataset.v; if (want !== got) { right = false; c.classList.add('bad'); c.style.background = want === '' ? '' : COLS[+want][0]; } else if (want !== '') c.classList.add('good'); });
      app.querySelector('#mfeed').innerHTML = `<p class="rnote ${right ? 'ok' : 'bad'}">${right ? `✅ Alla ${k} rätt!` : '❌ Inte riktigt – de röda kanterna visar rätt svar.'}</p>`;
      await sleep(right ? 900 : 1800); if (my !== token) return;
      if (right) { bestK = k; k++; } else lives--;
    }
    show.textContent = '🧠';
    result(track, g, bestK);
  }

  window.showMemoryTrack = showMemoryTrack;
  const orig = window.showTrackPage; if (typeof orig !== 'function') return;
  window.showTrackPage = function (track) { if (track && track.type === 'memory') { stopTimer(); return showMemoryTrack(track); } return orig.apply(this, arguments); };
})();
(window.TRACKS ||= []).push({ id: 'minne', name: 'Minne', icon: '🧠', type: 'memory', home: 'π, e, sifferspann och färger' });
