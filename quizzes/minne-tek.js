// 🧠 Minnestekniker-spel i spåret 'minne': Minnespalats, Major-systemet, Chunking + guide för intervallrepetition.
// Kräver minne.js (window.MINNE). Rekord via Store.addAttempt, quiz 'minne/<id>' (palats5.., major1.., chunk12..).
(() => {
  const M = window.MINNE; if (!M) return;
  const { GAMES, attempts, save, frame } = M;
  const bestOf = id => Math.max(0, ...attempts(id));
  const rnd = n => Math.floor(Math.random() * n);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const live = el => el && el.isConnected;   // spelet är kvar på skärmen
  const done = (g, id, score, unit, again, extra = '') => {
    const prev = bestOf(id); save({ id, name: g.name }, score);
    const r = app.querySelector('#mres');
    r.innerHTML = `<div class="result"><strong>${score > prev ? '🏆 Nytt rekord!' : 'Klart!'}</strong> ${score} ${unit}${prev && score <= prev ? ` (rekord ${prev})` : ''}${extra}<br><button class="btn" id="magain">Försök igen</button></div>`;
    r.querySelector('#magain').onclick = again; r.querySelector('#magain').focus();
  };
  const opts = (right, pool, n = 4) => shuffle([right, ...shuffle(pool.filter(x => x !== right)).slice(0, n - 1)]);
  const choiceHtml = (list, cls = '') => `<div class="mcards" id="mopts">${list.map((o, i) => `<button class="mcard ${cls}" data-o="${esc(o)}" style="font-size:1rem">${esc(o)}</button>`).join('')}</div>`;

  // ---------- 🏰 Minnespalats ----------
  const SV = () => window.MSVG || { places: {}, items: {} };
  const ico = (svg, px) => svg ? `<span class="mico" style="display:inline-block;width:${px}px;height:${px}px;vertical-align:middle">${svg.replace('<svg ', '<svg width="100%" height="100%" ')}</span>` : '';
  const pIco = (rt, p, px) => ico(SV().places[rt + '/' + p], px);
  const iIco = (w, px) => ico(SV().items[w], px);
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const ROUTES = window.MROUTES || {};
  const LV = [5, 10, 15, 20, 25];
  function palaceBest() { return LV.map(n => `${n}: ${bestOf('palats' + n)}`).join(', '); }
  function playPalace(track, g) {
    const rkeys = Object.keys(ROUTES);
    frame(track, g, `<p class="small">Välj ett tema (en rutt) och hur många platser. Först placerar du ett föremål på varje plats – sedan ska du minnas vilket som låg var. Teman: ${rkeys.length} rutter med 25 platser vardera.</p>
      <p><strong>Rutt:</strong> ${rkeys.map(k => `<button class="btn secondary" data-r="${k}">${ROUTES[k].name}</button>`).join(' ')}</p>
      <p><strong>Antal platser:</strong> ${LV.map(n => `<button class="btn secondary" data-n="${n}">${n}</button>`).join(' ')} <small>(rekord ${palaceBest()})</small></p>
      <p><label><input type="checkbox" id="mshuf"> Blandad ordning i frågorna</label> &nbsp; <label><input type="checkbox" id="mfree"> Skriv svaret själv</label></p>
      <p><button class="btn" id="mgo">Starta</button></p><div id="mfeed"></div><div id="mres"></div>`);
    let rt = rkeys[0], n = 5;
    const sel = () => { app.querySelectorAll('[data-r]').forEach(b => b.className = 'btn' + (b.dataset.r === rt ? '' : ' secondary')); app.querySelectorAll('[data-n]').forEach(b => b.className = 'btn' + (+b.dataset.n === n ? '' : ' secondary')); };
    app.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { rt = b.dataset.r; sel(); });
    app.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { n = +b.dataset.n; sel(); });
    sel();
    app.querySelector('#mgo').onclick = () => {
      const shuf = app.querySelector('#mshuf').checked, free = app.querySelector('#mfree').checked;
      const pool = [...new Set(window.MITEMS || [])], places = ROUTES[rt].places.slice(0, n), items = shuffle(pool).slice(0, n);
      let i = 0;
      const learn = () => {
        frame(track, g, `<div class="rnote"><strong>Plats ${i + 1} av ${n}</strong> – ${ROUTES[rt].name}</div>
          <div class="mbig" style="font-size:1.4rem">${pIco(rt, places[i], 96)} <span style="font-size:1.6rem">＋</span> ${iIco(items[i], 96)}<br><span class="small">${esc(cap(places[i]))}:</span><br><strong>${esc(items[i].toUpperCase())}</strong></div>
          <p class="small">Se ${esc(items[i])} på ${esc(places[i])} framför dig – överdriven, jättestor, lustig, med ljud och lukt. Ju konstigare bild, desto bättre fastnar den.</p>
          <p><button class="btn" id="mnext">${i + 1 < n ? 'Nästa →' : 'Se hela rutten'}</button></p>`);
        app.querySelector('#mnext').onclick = () => { if (++i < n) learn(); else overview(); };
        app.querySelector('#mnext').focus();
      };
      const overview = () => {
        frame(track, g, `<div class="rnote"><strong>Hela rutten i en blick</strong> – gå den i tankarna en gång till.</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px">${places.map((p, k) => `<div class="rnote" style="text-align:center;padding:6px"><div>${pIco(rt, p, 44)}${iIco(items[k], 44)}</div><small>${esc(p)}<br><strong>${esc(items[k])}</strong></small></div>`).join('')}</div>
          <p><button class="btn" id="mnext">Jag är redo – testa mig</button></p>`);
        app.querySelector('#mnext').onclick = quiz; app.querySelector('#mnext').focus();
      };
      let order, q, score;
      const quiz = () => { order = shuf ? shuffle([...places.keys()]) : [...places.keys()]; q = 0; score = 0; ask(); };
      const ask = () => {
        const k = order[q];
        const choices = opts(items[k], pool);
        frame(track, g, `<div class="rnote"><strong>Fråga ${q + 1} av ${n}</strong> – rätt hittills: ${score}</div><div class="mbig" style="font-size:1.4rem">${pIco(rt, places[k], 80)}<br>Vad låg på <strong>${esc(places[k])}</strong>?</div>
          ${free ? '<p><input id="mtxt" class="mdin" autocomplete="off" placeholder="skriv föremålet …"> <button class="btn" id="mok">Svara</button></p>' : `<div class="mcards" id="mopts">${choices.map(o => `<button class="mcard" data-o="${esc(o)}" style="font-size:1rem">${iIco(o, 44)}<br>${esc(o)}</button>`).join('')}</div>`}<div id="mfeed"></div><div id="mres"></div>`);
        const answer = a => {
          const ok = a.trim().toLowerCase() === items[k]; if (ok) score++;
          app.querySelectorAll('.mcard,#mok,#mtxt').forEach(x => x.disabled = true);
          app.querySelectorAll('.mcard').forEach(b => { if (b.dataset.o === items[k]) b.style.borderColor = '#3bb273'; else if (b.dataset.o === a) b.classList.add('wrong'); });
          app.querySelector('#mfeed').innerHTML = `<p class="rnote ${ok ? 'ok' : 'bad'}">${ok ? '✅ Rätt!' : `❌ Det var <strong>${esc(items[k])}</strong>.`}</p><p><button class="btn" id="mnext">${q + 1 < n ? 'Nästa →' : 'Se resultat'}</button></p>`;
          const nx = app.querySelector('#mnext'); nx.focus();
          nx.onclick = () => { if (++q < n) ask(); else finish(); };
        };
        if (free) { const t = app.querySelector('#mtxt'); t.focus(); app.querySelector('#mok').onclick = () => answer(t.value); t.onkeydown = e => { if (e.key === 'Enter') answer(t.value); }; }
        else app.querySelectorAll('.mcard').forEach(b => b.onclick = () => answer(b.dataset.o));
      };
      const finish = () => {
        frame(track, g, `<div id="mres"></div>`);
        done(g, 'palats' + n, score, `av ${n} rätt`, () => playPalace(track, g), `<br><span class="small">Rutt: ${ROUTES[rt].name}. Prova att gå rutten baklänges också.</span>`);
      };
      learn();
    };
  }

  // ---------- 🔢 Major-systemet ----------
  const SND = ['s/z', 't/d', 'n', 'm', 'r', 'l', 'j/sj', 'k/g', 'f/v', 'p/b'];
  // siffror för ett ord: vokaler, h, w, y tas bort, dubbla bokstäver räknas en gång, tecken för sj-ljud hanteras
  function codes(word) {
    const w = word.toLowerCase().replace(/[^a-zåäö]/g, '').replace(/(.)\1+/g, '$1');
    const out = new Set();
    const go = (i, acc) => {
      if (i >= w.length) { out.add(acc); return; }
      const rest = w.slice(i), two = rest.slice(0, 2), three = rest.slice(0, 3);
      if (/^(sch|skj|stj)/.test(rest)) return go(i + 3, acc + '6');
      if (/^(sj|tj|ch)/.test(two)) return go(i + 2, acc + '6');
      if (two === 'ck') return go(i + 2, acc + '7');
      if (two === 'ng') return go(i + 2, acc + '2');
      const c = w[i];
      if ('aeiouyåäöhw'.includes(c)) return go(i + 1, acc);
      const m = { t: '1', d: '1', n: '2', m: '3', r: '4', l: '5', j: '6', k: '7', q: '7', f: '8', v: '8', p: '9', b: '9', s: '0', z: '0', x: '70' }[c];
      if (c === 'g') { go(i + 1, acc + '7'); go(i + 1, acc + '6'); return; }
      if (c === 'c') { go(i + 1, acc + '7'); go(i + 1, acc + '0'); return; }
      if (m) go(i + 1, acc + m);
    };
    go(0, ''); return out;
  }
  const MWORDS = 'mun ros nål lök mil tur tal tum ben bil bro bok mus nos lus ris kam rim mor kil fil vin ful tak dag lag rov tass tid tån dam fem sol lås sko nyp bad bil pil rak ton dom dusch duva tub nät nunna nemo norr nisch nyck nav näbb mås mat mamma mur mål maj mack muffa mopp rad ren rum rör rulla röja rik rev rep lada lån lamm lur lila leja lock liv lapp jus jade juni jam jura jul tjej jak tjuv jeep kiss kod kan kor kaj kaka kaffe kopp fas fot far väja fika fiffi vipa bus puma paj påve pipa'.split(' ');
  const M2 = MWORDS.map(w => [w, [...codes(w)]]).filter(([w, c]) => c.length === 1 && c[0].length === 2 && +c[0] >= 10).map(([w, c]) => [w, c[0]]);
  const MLV = [['major1', 'Nivå 1: siffra ↔ ljud'], ['major2', 'Nivå 2: ord → tal'], ['major3', 'Nivå 3: skapa ord för tal']];
  function majorBest() { return MLV.map((l, i) => `${i + 1}: ${bestOf(l[0])}`).join(', '); }
  function playMajor(track, g) {
    frame(track, g, `<p class="small">Varje siffra har ett konsonantljud. Vokaler, h, w och y räknas inte. Välj nivå – du spelar tills du svarar fel, poängen är antal rätt i rad.</p>
      <details open><summary><strong>Ljudtabell</strong></summary><p class="mdigits" style="font-size:1rem">${SND.map((s, d) => `${d} = ${s}`).join(' &nbsp; ')}</p><p class="small">Exempel: 32 = m, n = <em>mun</em>. 40 = r, s = <em>ros</em>. Dubbelkonsonanter räknas en gång.</p></details>
      <p>${MLV.map(([id, nm]) => `<button class="btn secondary" data-l="${id}">${nm}</button>`).join(' ')}</p><p class="small">Rekord i rad: ${majorBest()}</p>
      <p><strong>🖼️ Minneslista med bilder:</strong> lär dig tal ↔ bild och testa dig. ${[10, 15, 25].map(n => `<button class="btn secondary" data-ml="${n}">${n} tal</button>`).join(' ')} <small>(rekord ${[10, 15, 25].map(n => n + ': ' + bestOf('majorlista' + n)).join(', ')})</small></p><div id="mfeed"></div><div id="mres"></div>`);
    app.querySelectorAll('[data-ml]').forEach(b => b.onclick = () => peg(+b.dataset.ml));
    app.querySelectorAll('[data-l]').forEach(b => b.onclick = () => run(b.dataset.l));
    function peg(n) {
      const have = M2.filter(([w]) => SV().items[w]);
      const byNum = new Map(); have.forEach(([w, c]) => { if (!byNum.has(c)) byNum.set(c, w); });
      const pairs = shuffle([...byNum.entries()]).slice(0, n).map(([c, w]) => ({ c, w })).sort((a, b) => +a.c - +b.c);
      if (pairs.length < 5) { app.querySelector('#mres').innerHTML = '<p class="rnote bad">Bilderna till Major-orden är inte laddade ännu.</p>'; return; }
      const N = pairs.length; let i = 0, q = 0, score = 0, order;
      const learn = () => {
        const p = pairs[i];
        frame(track, g, `<div class="rnote"><strong>Tal ${i + 1} av ${N}</strong></div><div class="mbig" style="font-size:1.4rem">${iIco(p.w, 110)}<br><span style="font-size:2.4rem"><strong>${p.c}</strong></span><br><span class="small">${[...p.c].map(x => SND[x]).join(' + ')} → <strong>${esc(p.w)}</strong></span></div>
          <p class="small">Se ${esc(p.w)} tydligt framför dig och tänk talet ${p.c}.</p><p><button class="btn" id="mnext">${i + 1 < N ? 'Nästa →' : 'Testa mig'}</button></p>`);
        app.querySelector('#mnext').onclick = () => { if (++i < N) learn(); else { order = shuffle([...pairs.keys()]); ask(); } }; app.querySelector('#mnext').focus();
      };
      const ask = () => {
        const p = pairs[order[q]], choices = opts(p.c, pairs.map(x => x.c).concat(Array.from({ length: 6 }, () => String(10 + rnd(90)))));
        frame(track, g, `<div class="rnote"><strong>Fråga ${q + 1} av ${N}</strong> – rätt: ${score}</div><div class="mbig" style="font-size:1.4rem">${iIco(p.w, 110)}<br>Vilket tal står bilden för?</div>${choiceHtml(choices)}<div id="mfeed"></div><div id="mres"></div>`);
        app.querySelectorAll('.mcard').forEach(b => b.onclick = () => {
          const ok = b.dataset.o === p.c; if (ok) score++;
          app.querySelectorAll('.mcard').forEach(x => { x.disabled = true; if (x.dataset.o === p.c) x.style.borderColor = '#3bb273'; else if (x === b) x.classList.add('wrong'); });
          app.querySelector('#mfeed').innerHTML = `<p class="rnote ${ok ? 'ok' : 'bad'}">${ok ? '✅ Rätt!' : `❌ ${esc(p.w)} = <strong>${p.c}</strong>`}</p><p><button class="btn" id="mnext">${q + 1 < N ? 'Nästa →' : 'Se resultat'}</button></p>`;
          const nx = app.querySelector('#mnext'); nx.focus(); nx.onclick = () => { if (++q < N) ask(); else { frame(track, g, '<div id="mres"></div>'); done(g, 'majorlista' + n, score, `av ${N} rätt`, () => playMajor(track, g)); } };
        });
      };
      learn();
    }
    function run(id) {
      let streak = 0, last = '';
      const next = () => {
        let prompt, right, kind, pool = null, num;
        if (id === 'major1') {
          const d = rnd(10);
          if (Math.random() < .5) { prompt = `Vilket ljud har siffran <strong>${d}</strong>?`; right = SND[d]; pool = SND; }
          else { prompt = `Vilken siffra har ljudet <strong>${SND[d]}</strong>?`; right = String(d); pool = '0123456789'.split(''); }
          kind = 'c';
        } else if (id === 'major2') {
          const [w, c] = M2[rnd(M2.length)]; prompt = `${iIco(w, 72)}<br>Vilket tal står ordet <strong>${esc(w)}</strong> för?`; right = c;
          pool = [c, ...Array.from({ length: 12 }, () => String(10 + rnd(90)))]; kind = 'c';
          // lockbete: sifferbyte
          pool.push(c[1] + c[0]);
        } else { num = String(10 + rnd(90)); prompt = `Hitta på ett ord för talet <strong>${num}</strong> (${[...num].map(x => SND[x]).join(' + ')}).`; kind = 't'; right = num; }
        frame(track, g, `<div class="rnote"><strong>${MLV.find(l => l[0] === id)[1]}</strong> – rätt i rad: ${streak}</div><div class="mbig" style="font-size:1.4rem">${prompt}</div>
          ${kind === 'c' ? choiceHtml(opts(right, pool)) : '<p><input id="mtxt" class="mdin" autocomplete="off" placeholder="ett ord …"> <button class="btn" id="mok">Svara</button></p>'}<p class="small">${last}</p><div id="mfeed"></div><div id="mres"></div>`);
        const answer = a => {
          let ok, msg;
          if (kind === 'c') { ok = a === right; msg = ok ? '' : `Rätt svar: <strong>${esc(right)}</strong>`; }
          else { ok = codes(a).has(right); const cs = [...codes(a)].join(' eller '); msg = ok ? `"${esc(a)}" ger ${right}.` : `"${esc(a)}" ger ${cs || 'ingenting'}, inte ${right}.`; }
          app.querySelectorAll('.mcard,#mok,#mtxt').forEach(x => x.disabled = true);
          if (kind === 'c') app.querySelectorAll('.mcard').forEach(b => { if (b.dataset.o === right) b.style.borderColor = '#3bb273'; else if (b.dataset.o === a) b.classList.add('wrong'); });
          if (ok) { streak++; last = `✅ ${msg}`; app.querySelector('#mfeed').innerHTML = `<p class="rnote ok">✅ Rätt! ${msg}</p><p><button class="btn" id="mnext">Nästa →</button></p>`; const nx = app.querySelector('#mnext'); nx.focus(); nx.onclick = next; }
          else { app.querySelector('#mfeed').innerHTML = `<p class="rnote bad">❌ ${msg}</p>`; done(g, id, streak, 'rätt i rad', () => playMajor(track, g)); }
        };
        if (kind === 't') { const t = app.querySelector('#mtxt'); t.focus(); const go = () => t.value.trim() && answer(t.value.trim()); app.querySelector('#mok').onclick = go; t.onkeydown = e => { if (e.key === 'Enter') go(); }; }
        else app.querySelectorAll('.mcard').forEach(b => b.onclick = () => answer(b.dataset.o));
      };
      next();
    }
  }

  // ---------- 🔗 Chunking ----------
  const CL = [12, 16, 20, 24, 30, 40];
  const CT = { s: ['🎲 Slumpsiffror', null], t: ['📞 Telefonnummer', [3, 3, 2, 2]], k: ['💳 Kortnummer', [4]], p: ['🪪 Personnummer', [6, 4]], a: ['📅 Årtal i rad', [4]] };
  const chunkBest = () => CL.map(n => `${n}: ${bestOf('chunk' + n)}`).join(', ');
  function playChunk(track, g) {
    frame(track, g, `<p class="small">En lång sifferrad visas en kort stund och ska skrivas från minnet. Prova både som en enda klump och uppdelad i grupper – känn skillnaden! Poängen är antal siffror i rätt ordning från början.</p>
      <p><strong>Längd:</strong> ${CL.map(n => `<button class="btn secondary" data-n="${n}">${n}</button>`).join(' ')} <small>(rekord ${chunkBest()})</small></p>
      <p><strong>Tema:</strong> ${Object.entries(CT).map(([k, v]) => `<button class="btn secondary" data-t="${k}">${v[0]}</button>`).join(' ')}</p>
      <p><strong>Visning:</strong> <button class="btn" data-m="k">Klump</button> <button class="btn secondary" data-m="g">Grupper</button></p>
      <p><button class="btn" id="mgo">Starta</button></p><div id="mfeed"></div><div id="mres"></div>`);
    let n = 12, mode = 'k', th = 's';
    const sel = () => { app.querySelectorAll('[data-n]').forEach(b => b.className = 'btn' + (+b.dataset.n === n ? '' : ' secondary')); app.querySelectorAll('[data-t]').forEach(b => b.className = 'btn' + (b.dataset.t === th ? '' : ' secondary')); app.querySelectorAll('[data-m]').forEach(b => b.className = 'btn' + (b.dataset.m === mode ? '' : ' secondary')); };
    app.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { n = +b.dataset.n; sel(); });
    app.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { th = b.dataset.t; sel(); });
    app.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mode = b.dataset.m; sel(); });
    sel();
    app.querySelector('#mgo').onclick = () => {
      const seq = th === 'a' ? Array.from({ length: Math.ceil(n / 4) }, () => 1000 + rnd(1030)).join('').slice(0, n) : Array.from({ length: n }, () => rnd(10)).join(''), sz = n % 4 === 0 && n % 3 !== 0 ? 4 : 3, pat = CT[th][1] || [sz];
      const grp = s => { const o = []; let k = 0, j = 0; while (k < s.length) { o.push(s.slice(k, k + pat[j % pat.length])); k += pat[j % pat.length]; j++; } return o.join(' '); };
      const secs = Math.round(n * 0.7), shown = mode === 'g' ? grp(seq) : seq;
      frame(track, g, `<div class="rnote">Du ser ${n} siffror i ${secs} sekunder (${mode === 'g' ? `grupper om ${pat.join("-")}` : 'en klump'}).</div>
        <div class="mbig" id="mshow" style="letter-spacing:.12em;word-break:break-all">${shown}</div><div id="mfeed"></div><div id="mres"></div>`);
      const box = app.querySelector('#mshow');
      setTimeout(() => {
        if (!live(box)) return;
        box.textContent = '✍️';
        app.querySelector('#mfeed').innerHTML = `<p><input id="mtxt" class="mdin" inputmode="numeric" autocomplete="off" placeholder="${n} siffror"> <button class="btn" id="mok">Svara</button></p>`;
        const t = app.querySelector('#mtxt'); t.focus();
        const go = () => {
          const a = t.value.replace(/\D/g, ''); let k = 0; while (k < a.length && a[k] === seq[k]) k++;
          t.disabled = true; app.querySelector('#mok').disabled = true;
          box.textContent = seq.slice(0, k) ? seq : seq;
          app.querySelector('#mfeed').innerHTML = `<p class="rnote ${k === n ? 'ok' : 'bad'}">Rätt rad: <strong>${shown}</strong><br>Du skrev: ${esc(a || '–')}</p>`;
          done(g, 'chunk' + (th === 's' ? '' : th) + n, k, `av ${n} siffror rätt från början`, () => playChunk(track, g), `<br><span class="small">${mode === 'k' ? 'Prova samma längd med Grupper och jämför.' : 'Gruppera även när du repeterar högt – som ett telefonnummer.'}</span>`);
        };
        app.querySelector('#mok').onclick = go; t.onkeydown = e => { if (e.key === 'Enter') go(); };
      }, secs * 1000);
    };
  }

  // ---------- Registrera spelen bredvid de andra ----------
  [
    { id: 'palats', icon: '🏰', name: 'Minnespalats', desc: 'Placera föremål längs en rutt med bilder – hemma, kroppen, solsystemet, Europa eller organen – och minns vilket som låg var. 5 till 25 platser.', bestTxt: palaceBest, play: playPalace },
    { id: 'major', icon: '🔢', name: 'Major-systemet', desc: 'Siffra till ljud, ord till tal och egna ord för tal. Poäng = rätt i rad.', bestTxt: majorBest, play: playMajor },
    { id: 'chunk', icon: '🔗', name: 'Chunking', desc: 'Lång sifferrad som klump eller i grupper – skriv den från minnet och känn skillnaden.', bestTxt: chunkBest, play: playChunk },
  ].forEach(x => { if (!GAMES.some(y => y.id === x.id)) GAMES.push(x); });

  window.MINNE_AFTER = root => {
    const d = document.createElement('div'); d.className = 'rnote mtech';
    d.innerHTML = `<strong>📅 Intervallrepetition – guide</strong><ul>
      <li><strong>Repetera i steg:</strong> efter ungefär 1 timme, 1 dag, 1 vecka och 1 månad. Varje gång du lyckas plocka fram det ur minnet blir spåret starkare och glömskan långsammare.</li>
      <li><strong>Plocka fram, titta inte först:</strong> försök minnas innan du kollar facit. Det är själva ansträngningen som lagrar.</li>
      <li><strong>Kort och ofta:</strong> fem minuter vid rätt tillfälle slår en lång pluggstund.</li>
      <li><strong>Gäller allt:</strong> glosor, begrepp, årtal och minnespalatsets rutt.</li>
      <li class="small">I ord- och begreppsspelen här i appen kommer det du kan tillbaka för repetition efter några dagar (1, 3, 7, 30 och 90 dagar).</li></ul>`;
    root.appendChild(d);
  };
})();
