// 🎁 Bonusspel (dolda): ⚔️ Kunskapsarmén (portar med frågor – rätt port växer armén, sedan monster), 🔍 Gömda saker (hitta föremål efter ledtrådar)
// och 🪙 Myntregn (eggs2.js). Hittas via föremål i startsidans bakgrund (⚱️ kruka, 🏆 pokal, 🧰 kista) eller som belöning när ett helt ämne blivit grönt.
// Upplåsta spel samlas under "🎁 Bonusspel" på "Min utveckling". Frågorna i Kunskapsarmén hämtas ur sorteringsspelen (allmänbildning) och genereras (matte).
// Laddas efter eggs2.js. Använder Store, Profiles, EGGS, findEgg, knowledgeInventory (knowledgemap.js), shuffle, esc, fmt, stopTimer, timerId, app.
(() => {
  const rnd = n => Math.floor(Math.random() * n), pickR = a => a[rnd(a.length)], rr = (lo, hi) => lo + rnd(hi - lo + 1);

  // ---------- Register över bonusspel ----------
  const GAMES = {
    myntregn: { name: 'Myntregn', icon: '🪙', desc: 'Fånga mynt på 20 sekunder.', play: () => window.playMyntregn && window.playMyntregn() },
    armen: { name: 'Kunskapsarmén', icon: '⚔️', desc: 'Välj rätt port, bygg din armé och möt monstret.', play: () => playArmen() },
    gomt: { name: 'Gömda saker', icon: '🔍', desc: 'Hitta föremålen efter ledtrådarna.', play: () => playGomt() },
  };
  const have = () => Store.getSetting('bonusgames') || {};
  function unlock(id) { const h = have(); if (h[id]) return false; h[id] = 1; Store.setSetting('bonusgames', h); return true; }

  EGGS.push(
    { id: 'armen', icon: '⚔️', name: 'Kunskapsarmén', fact: 'Du hittade den gamla kruka med en hel armé i – bonusspelet Kunskapsarmén.', test: () => false },
    { id: 'gomt', icon: '🔍', name: 'Gömda saker', fact: 'Du hittade pokalen och bonusspelet Gömda saker.', test: () => false },
    { id: 'monsterjagare', icon: '🐉', name: 'Monsterjägaren', fact: 'Du besegrade monstret på svår nivå i Kunskapsarmén.', test: () => false },
    { id: 'omrade', icon: '🌟', name: 'Allt grönt!', fact: 'Du har klarat av ett helt ämne – allt är grönt. Det gav en bonus.', test: () => false },
  );

  // Hjälp för eggs2.js: ett klick på ett föremål i bakgrunden. Returnerar true om det startade ett bonusspel.
  window.bonusHit = k => {
    if (k === 'kruka') { if (unlock('armen')) findEgg('armen'); playArmen(); return true; }
    if (k === 'pokal') { if (unlock('gomt')) findEgg('gomt'); playGomt(); return true; }
    return false;
  };
  const mr = window.playMyntregn;
  if (mr) window.playMyntregn = function () { unlock('myntregn'); return mr.apply(this, arguments); };

  // ---------- Små delar ----------
  const modal = html => { document.getElementById('eggpop')?.remove(); const d = Object.assign(document.createElement('div'), { id: 'eggpop', className: 'eggpop' });
    d.innerHTML = `<div class="eggbox">${html}<p><button class="btn" id="eggclose">Stäng</button></p></div>`; d.onclick = e => { if (e.target === d || e.target.id === 'eggclose') d.remove(); }; document.body.appendChild(d); };
  const leave = () => { stopTimer(); showHome(); };

  // ---------- ⚔️ Kunskapsarmén ----------
  const BOSSES = ['👹', '🐉', '🧌', '👾', '🦖', '🧟'];
  const DIFF = { latt: { name: 'Lätt', hp: 80, secs: 9 }, normal: { name: 'Normal', hp: 160, secs: 7 }, svar: { name: 'Svår', hp: 350, secs: 5 } };
  const WAVES = 10;
  const SKIP = new Set(['grammatik', 'juju', 'sprakskillnader', 'fulknep']);
  const STATE = { green: ['🟢', 'Det här borde du kunna', 'st-green'], yellow: ['🟡', 'Du har börjat lära dig det', 'st-yellow'], red: ['🔴', 'Nytt eller svårt för dig', 'st-red'] };
  let qpool = null;
  const sets = () => qpool ||= TRACKS.filter(t => t.type === 'sort' && !t.secret && !SKIP.has(t.id)).flatMap(t => t.sets.filter(s => s.baskets.length >= 2 && s.items.length >= 10 && s.baskets.every(b => b.name.length <= 40)).map(s => ({ s, t })));
  function mkKnow(ent, G, state) {
    const { s, t, it } = ent, ok = s.baskets.find(b => b.id === it.b), others = shuffle(s.baskets.filter(b => b.id !== it.b)).slice(0, G - 1);
    const opts = shuffle([ok.name, ...others.map(b => b.name)]);
    return { q: `${it.e || ''} ${it.n}`, sub: s.name, opts, ok: opts.indexOf(ok.name), why: it.why || '', src: { pk: t.id + '/' + s.id, key: it.n }, state };
  }
  const knowQ = G => { const ent = pickR(sets()); return mkKnow({ ...ent, it: pickR(ent.s.items) }, G); };
  // Mina kunskaper: sorterar alla saker i grönt (du kan), gult (påbörjat/repetition) och rött (nytt) ur din egen kunskapsdata
  function buildK() {
    const d = Store.load(), now = Store.now(), g = [], y = [], r = [];
    sets().forEach(({ s, t }) => {
      const pk = t.id + '/' + s.id, m = (d.known || {})[pk] || {}, rv = (d.review || {})[pk] || {};
      s.items.forEach(it => { let v = m[it.n] || 0; if (v >= KNOWN_AT && rv[it.n] && rv[it.n].due <= now) v = KNOWN_AT - 1; (v >= KNOWN_AT ? g : v > 0 ? y : r).push({ s, t, it }); });
    });
    return { green: g, yellow: y, red: r };
  }
  function kunskapQ(w, G, K) {
    const tier = w < 3 ? ['green', 'yellow', 'red'] : w < 7 ? ['yellow', 'green', 'red'] : ['red', 'yellow', 'green'];
    const st = tier.find(k => K[k].length); return mkKnow(pickR(K[st]), G, st);
  }
  function mathQ(w, G) {
    const tier = Math.min(4, Math.floor(w / 2)), kinds = [['add', 'sub'], ['mul', 'add2'], ['mul2', 'pct', 'sq'], ['pow', 'eq', 'frac'], ['eq2', 'pct2', 'mul3']][tier];
    let q, a; const k = pickR(kinds);
    if (k === 'add') { const x = rr(12, 69), y = rr(12, 69); q = `${x} + ${y}`; a = x + y; }
    else if (k === 'sub') { const x = rr(40, 99), y = rr(11, 39); q = `${x} − ${y}`; a = x - y; }
    else if (k === 'add2') { const x = rr(120, 899), y = rr(23, 98); q = `${x} + ${y}`; a = x + y; }
    else if (k === 'mul') { const x = rr(3, 9), y = rr(4, 12); q = `${x} × ${y}`; a = x * y; }
    else if (k === 'mul2') { const x = rr(11, 19), y = rr(3, 9); q = `${x} × ${y}`; a = x * y; }
    else if (k === 'pct') { const p = pickR([10, 20, 25, 50, 75]), n = pickR([40, 80, 120, 160, 200, 240]); q = `${p} % av ${n}`; a = p * n / 100; }
    else if (k === 'sq') { const x = rr(11, 19); q = `${x}²`; a = x * x; }
    else if (k === 'pow') { const x = rr(6, 12); q = `2^${x}`; a = 2 ** x; }
    else if (k === 'eq') { const x = rr(3, 12), m = rr(2, 6), c = rr(2, 15); q = `Lös x: ${m}x + ${c} = ${m * x + c}`; a = x; }
    else if (k === 'frac') { const d = pickR([3, 4, 5, 8]), n = rr(1, d - 1), m = d * rr(4, 9); q = `${n}/${d} av ${m}`; a = n * m / d; }
    else if (k === 'eq2') { const x = rr(12, 30); q = `√${x * x}`; a = x; }
    else if (k === 'pct2') { const p = pickR([10, 20, 25, 30]), n = pickR([200, 250, 400, 500]); q = `${n} ökar med ${p} % – nytt värde?`; a = n * (100 + p) / 100; }
    else { const x = rr(12, 25), y = rr(12, 25); q = `${x} × ${y}`; a = x * y; }
    const ds = new Set(); let guard = 0;
    while (ds.size < G - 1 && guard++ < 40) { const b = a + pickR([-10, -2, -1, 1, 2, 10, Math.round(a * 0.1) || 3, -Math.round(a * 0.1) || -3, 20, -20]); if (b !== a && b >= 0) ds.add(b); }
    const opts = shuffle([a, ...ds].map(String));
    return { q, sub: 'Matte', opts, ok: opts.indexOf(String(a)), why: `${q} = ${a}` };
  }

  function playArmen() {
    stopTimer();
    const cfg = { mode: Store.getSetting('armen-mode') || 'blandat', diff: Store.getSetting('armen-diff') || 'normal', gates: +Store.getSetting('armen-gates') === 4 ? 4 : 2 };
    const chip = (k, v, label, on) => `<button class="htchip ${on ? 'on' : ''}" data-k="${k}" data-v="${v}">${label}</button>`;
    app.innerHTML = `<button class="back">← Startsidan</button><h2>⚔️ Kunskapsarmén</h2>
      <p>Din armé springer mot ett monster. Vid varje port väljer du <b>rätt svar</b> – rätt port gör armén större, fel port gör den mindre. Efter ${WAVES} portar väntar monstret: är armén större än monstrets liv vinner du!</p>
      <p>Frågor: ${[['allman', '📚 Allmänbildning'], ['matte', '➗ Matte'], ['blandat', '🎲 Blandat'], ['kunskap', '🎯 Mina kunskaper']].map(([v, l]) => chip('mode', v, l, cfg.mode === v)).join(' ')}</p>
      ${cfg.mode === 'kunskap' ? '<p class="small">🎯 Börjar med sådant du <b>bevisat att du kan</b> (🟢), går vidare mot sådant du bara börjat lära dig (🟡) och slutar med sådant som är nytt för dig (🔴). Färgen visar om du <i>borde</i> kunna frågan.</p>' : ''}
      <p>Portar: ${chip('gates', 2, '2 portar', cfg.gates === 2)} ${chip('gates', 4, '4 portar (flerval)', cfg.gates === 4)}
        ${cfg.gates === 4 ? '<span class="small">– rätt svar i flervalsläget räknas som träning i kunskapskartan.</span>' : ''}</p>
      <p>Svårighet: ${Object.entries(DIFF).map(([v, d]) => chip('diff', v, `${d.name} (${d.secs} s)`, cfg.diff === v)).join(' ')}</p>
      <p><button class="btn" id="armgo">⚔️ Starta</button> <span class="small">Klicka på porten eller tryck ${cfg.gates === 4 ? '1–4' : '← →'}. Rekord: ${(Store.getSetting('armenrekord') || {})[`${cfg.mode}/${cfg.diff}/${cfg.gates}`] || '–'}</span></p>`;
    app.querySelector('.back').onclick = leave;
    app.querySelectorAll('.htchip').forEach(b => b.onclick = () => { Store.setSetting('armen-' + b.dataset.k, b.dataset.v); playArmen(); });
    app.querySelector('#armgo').onclick = () => run(cfg);
  }

  function run(cfg) {
    const D = DIFF[cfg.diff], boss = pickR(BOSSES), G = cfg.gates, K = cfg.mode === 'kunskap' ? buildK() : null;
    let n = 10, wave = 0, streak = 0, right = 0, locked = false, cur = null, to = null;
    const missed = [], learn = {}, byState = { green: [0, 0], yellow: [0, 0], red: [0, 0] }, dots = [];
    app.innerHTML = `<button class="back">← Avbryt</button><h2>⚔️ Kunskapsarmén</h2>
      <div class="bar"><span class="stat" id="aw"></span> <span class="stat" id="an"></span> <span class="stat" id="ast"></span> <span class="stat">${boss} liv ${D.hp}</span></div>
      <div class="armgoal" title="Armén mot monstrets liv"><span id="agb"></span></div><div class="armdots" id="ad"></div>
      <div class="armlane" id="lane"><div class="armroad"></div><div class="armq" id="aq"></div><div class="armgates" id="ag"></div><div class="armtime" id="atm"></div>
        <div class="armarmy" id="aa"></div><div class="armfx" id="afx"></div></div><div id="afb" class="small armfb"></div><div id="ares"></div>`;
    app.querySelector('.back').onclick = () => { clearTimeout(to); document.removeEventListener('keydown', onKey); leave(); };
    const lane = app.querySelector('#lane'), agates = app.querySelector('#ag');
    let gates = [];
    const fx = (txt, cls, x) => { const e = Object.assign(document.createElement('div'), { className: 'armfloat ' + cls, textContent: txt }); e.style.left = (x ?? 50) + '%'; app.querySelector('#afx').appendChild(e); setTimeout(() => e.remove(), 1400); };
    const armyX = side => (cur && cur.opts.length ? (side + 0.5) * 100 / cur.opts.length : 50);
    const army = (x = 50) => {
      const cnt = Math.min(36, Math.max(1, Math.round(Math.sqrt(n) * 2.4)));
      app.querySelector('#aa').style.left = x + '%';
      app.querySelector('#aa').innerHTML = `<span class="armtroops">${Array.from({ length: cnt }, (_, i) => `<i style="animation-delay:${(i % 7) * 0.07}s">🪖</i>`).join('')}</span><b>×${n}</b>`;
      app.querySelector('#an').textContent = `🪖 ${n}`; app.querySelector('#ast').textContent = streak >= 2 ? `🔥 ${streak} i rad` : '';
      app.querySelector('#aw').textContent = `Port ${Math.min(wave + 1, WAVES)}/${WAVES}`;
      const gb = app.querySelector('#agb'); gb.style.width = Math.min(100, n / D.hp * 100) + '%'; gb.classList.toggle('armgoalok', n >= D.hp);
    };
    const drawDots = () => { app.querySelector('#ad').innerHTML = Array.from({ length: WAVES }, (_, i) => `<span class="armdot ${dots[i] || (i === wave ? 'cur' : '')}"></span>`).join(''); };
    const onKey = e => { if (!document.body.contains(lane)) { document.removeEventListener('keydown', onKey); return; }
      const i = e.key === 'ArrowLeft' && G === 2 ? 0 : e.key === 'ArrowRight' && G === 2 ? 1 : +e.key - 1; if (i >= 0 && i < G) choose(i); };
    document.addEventListener('keydown', onKey);
    function next() {
      if (!lane.isConnected) { clearTimeout(to); document.removeEventListener('keydown', onKey); return; }
      if (wave >= WAVES) return fight();
      cur = K ? kunskapQ(wave, G, K) : cfg.mode === 'matte' ? mathQ(wave, G) : cfg.mode === 'allman' ? knowQ(G) : (wave % 2 ? mathQ(wave, G) : knowQ(G));
      locked = false;
      const st = cur.state && STATE[cur.state];
      const q = app.querySelector('#aq'); q.className = 'armq ' + (st ? st[2] : ''); q.innerHTML = `${st ? `<span class="armbadge">${st[0]} ${st[1]}</span><br>` : ''}<small>${esc(cur.sub)}</small><br><strong>${esc(cur.q)}</strong>`;
      agates.innerHTML = cur.opts.map((o, i) => `<button class="armgate ag${i}" data-i="${i}" style="left:${i * 100 / cur.opts.length + 1}%;width:${100 / cur.opts.length - 2}%;animation:armfall ${D.secs}s linear forwards"><span class="armkey">${i + 1}</span>${esc(o)}</button>`).join('');
      gates = [...agates.children]; gates.forEach((g, i) => g.onclick = () => choose(i));
      const tm = app.querySelector('#atm'); tm.style.animation = 'none'; void tm.offsetWidth; tm.style.animation = `armtimer ${D.secs}s linear forwards`;
      app.querySelector('#afb').textContent = ''; drawDots(); army(50);
      clearTimeout(to); to = setTimeout(() => choose(-1), D.secs * 1000);
    }
    function choose(i) {
      if (!lane.isConnected) { clearTimeout(to); document.removeEventListener('keydown', onKey); return; }
      if (locked || !cur) return; locked = true; clearTimeout(to);
      const ok = i === cur.ok;
      gates.forEach((g, k) => { g.style.animationPlayState = 'paused'; g.classList.add(k === cur.ok ? 'armok' : 'armbad'); });
      app.querySelector('#atm').style.animationPlayState = 'paused';
      if (cur.state) byState[cur.state][1]++;
      if (cur.src && G === 4 && i >= 0) (learn[cur.src.pk] ||= []).push({ key: cur.src.key, ok });
      const ax = i >= 0 ? armyX(i) : 50;
      if (ok) {
        streak++; right++; if (cur.state) byState[cur.state][0]++;
        const gain = Math.ceil(n * 0.35) + 4 + streak * 2; n += gain; dots[wave] = 'ok';
        app.querySelector('#afb').innerHTML = `✅ Rätt! <b>+${gain}</b> soldater${cur.why && cur.sub !== 'Matte' ? ` <span class="muted">– ${esc(cur.why.slice(0, 110))}</span>` : ''}`;
        army(ax); fx(`+${gain}`, 'armgood', ax); if (streak >= 3) fx(`🔥 ${streak} i rad!`, 'armstreak', 50);
        lane.classList.remove('armshake'); lane.classList.add('armpulse'); setTimeout(() => lane.classList.remove('armpulse'), 500);
        try { sfx(true, streak >= 3); confetti(app.querySelector('#aa'), 10 + Math.min(14, streak * 3)); } catch {}
      } else {
        streak = 0; const loss = Math.ceil(n * 0.35); n = Math.max(1, n - loss); missed.push(cur); dots[wave] = 'bad';
        app.querySelector('#afb').innerHTML = `❌ ${i < 0 ? 'För sent' : 'Fel'} – rätt var <b>${esc(cur.opts[cur.ok])}</b>. <b>−${loss}</b> soldater${cur.why && cur.sub !== 'Matte' ? ` <span class="muted">– ${esc(cur.why.slice(0, 110))}</span>` : ''}`;
        army(ax); fx(`−${loss}`, 'armbadfx', ax); lane.classList.add('armshake'); setTimeout(() => lane.classList.remove('armshake'), 500);
        try { sfx(false); } catch {}
      }
      wave++; drawDots(); setTimeout(next, ok ? 1000 : 1700);
    }
    function fight() {
      document.removeEventListener('keydown', onKey);
      const win = n >= D.hp, recs = Store.getSetting('armenrekord') || {}, key = `${cfg.mode}/${cfg.diff}/${G}`, nyrek = n > (recs[key] || 0);
      if (nyrek) { recs[key] = n; Store.setSetting('armenrekord', recs); }
      if (win && cfg.diff === 'svar') findEgg('monsterjagare');
      Object.entries(learn).forEach(([pk, arr]) => { try { Store.updateWords(pk, arr); } catch {} });
      Store.addAttempt({ quiz: 'bonus/armen/' + key, title: '⚔️ Kunskapsarmén', at: new Date().toISOString(), score: right, total: WAVES, secs: 0, missed: missed.map(m => ({ q: m.q, a: m.opts[m.ok] })) });
      const ratio = Math.min(1, n / D.hp);
      lane.className = 'armlane armfightlane';
      lane.innerHTML = `<div class="armroad"></div><div class="armbossbox" id="bb"><div class="armboss">${boss}</div><div class="armhp"><span id="hp"></span></div><small>Liv: ${D.hp}</small></div>
        <div class="armcharge" id="ac">${'🪖'.repeat(Math.min(14, Math.max(3, Math.round(Math.sqrt(n)))))}<b>×${n}</b></div><div class="armfx" id="afx"></div>`;
      app.querySelector('#afb').textContent = ''; app.querySelector('#ad').innerHTML = '';
      setTimeout(() => { lane.classList.add('armgo'); app.querySelector('#hp').style.width = (100 - ratio * 100) + '%'; fx(`−${Math.min(n, D.hp)}`, 'armbadfx armbig', 50); try { sfx(win, win); } catch {} }, 400);
      setTimeout(() => { lane.classList.add(win ? 'armwin' : 'armlose'); if (win) try { confetti(lane, 60); } catch {} }, 2300);
      const st = K ? `<p class="small">🟢 ${byState.green[0]}/${byState.green[1]} · 🟡 ${byState.yellow[0]}/${byState.yellow[1]} · 🔴 ${byState.red[0]}/${byState.red[1]} <span class="muted">(rätt / frågor: sådant du kunde · påbörjat · nytt)</span></p>` : '';
      setTimeout(() => {
        app.querySelector('#ares').innerHTML = `<div class="result"><strong>${win ? '🎉 Seger!' : '💀 Monstret vann'}</strong> Din armé: ${n} mot ${D.hp}. ${right} av ${WAVES} rätt.${nyrek ? ' 🏆 Nytt rekord!' : ''}
          ${st}${Object.keys(learn).length ? '<p class="small">📚 Dina flervalssvar räknades som träning i kunskapskartan.</p>' : ''}
          ${missed.length ? `<ul class="misslist">${missed.map(m => `<li>${m.state ? STATE[m.state][0] + ' ' : ''}<strong>${esc(m.q)}</strong> → ${esc(m.opts[m.ok])} <span class="small">${esc(m.why)}</span></li>`).join('')}</ul>` : ''}
          <p><button class="btn" id="armagain">Spela igen</button> <button class="link" id="armcfg">Ändra läge</button></p></div>`;
        app.querySelector('#armagain').onclick = () => run(cfg); app.querySelector('#armcfg').onclick = playArmen;
      }, 2700);
    }
    next();
  }
  window.playArmen = playArmen;

  // ---------- 🔍 Gömda saker ----------
  // Teman (banor): t = rätt saker [emoji, ledtråd, info], h = vilseledande saker ("red herrings") [emoji, varför det ser rätt ut men är fel, info].
  // Lägg till en bana genom att lägga till ett objekt i SCENES. Rätt klick: +10 och inforuta. Fel klick: −2 poäng/−3 s. Vilseledande klick: −5 poäng/−5 s och en förklaring.
  const SCENES = [
    { id: 'lab', name: 'Laboratoriet', icon: '🔬', bg: '#e8f4ff',
      t: [['🔬', 'Används för att se bakterier', 'Antonie van Leeuwenhoek såg bakterier i ett mikroskop på 1670-talet.'], ['🌡️', 'Mäter temperatur', 'Termometern mäter hur varmt eller kallt det är, i till exempel grader Celsius.'],
        ['🧲', 'Drar till sig järn', 'Magneter påverkar järn, nickel och kobolt. De flesta andra metaller, som aluminium och koppar, drar de inte till sig.'], ['🧪', 'Rakt glaskärl för små vätskemängder', 'Provrör är lätta att värma och blanda i och används överallt i kemi och biologi.'],
        ['🧬', 'Bär arvsmassan (DNA)', 'DNA är en dubbelspiral, upptäckt i sin form av Watson och Crick 1953 – med stor hjälp av Rosalind Franklins bilder.']],
      h: [['🔭', 'Ser ut som ett mikroskop, men…', 'Teleskopet är för det stora och avlägsna – stjärnor och planeter – inte för bakterier.'], ['⏲️', 'Visar siffror och mäter något', 'Timern mäter tid, inte temperatur.'],
        ['🔩', 'Är av järn – dras till magneten', 'Skruven är av järn och dras till en magnet, men den är inte själva magneten.'], ['⚗️', 'Glasvara för vätskor', 'Det här är en destillationskolv (alembik) med böjd hals – inte ett rakt provrör.'], ['🌀', 'Spiral, som DNA', 'Spiralen här är en virvel/cyklon, ingen dubbelspiral med arvsmassa.']] },
    { id: 'djur', name: 'Djungeln och savannen', icon: '🐘', bg: '#eaf7d8',
      t: [['🐘', 'Djuret med snabel', 'Elefantens snabel är en sammanvuxen näsa och överläpp som den kan både andas, dricka och gripa med.'], ['🦒', 'Världens högsta landdjur', 'Giraffer kan bli upp till cirka 5,5 meter höga.'],
        ['🐧', 'Fågeln som inte kan flyga och som lever på Antarktis', 'Kejsarpingvinen är den största pingvinen och häckar mitt i den antarktiska vintern.'], ['🦘', 'Pungdjuret som hoppar omkring', 'Kängurur hoppar på bakbenen och bär ungen i pungen. Stora arter kan hoppa över 50 km/h.'],
        ['🐙', 'Åtta armar och tre hjärtan', 'Bläckfiskar har tre hjärtan och blått blod.']],
      h: [['🐨', 'Pungdjur från Australien, precis som kängurun', 'Koalan är också ett pungdjur, men den klättrar i träd i stället för att hoppa.'], ['🦑', 'Havsdjur med armar, som bläckfisken', 'Bläckfisken har åtta armar. Det här är en kalmar: åtta armar plus två extra långa fångstarmar.'],
        ['🦆', 'Fågel, vit och svart som en pingvin?', 'Anden kan flyga och lever inte på Antarktis.'], ['🦓', 'Randig och hög som en giraff?', 'Zebran är betydligt lägre än giraffen – cirka 1,4 m i mankhöjd.']] },
    { id: 'hist', name: 'Historiska skatter', icon: '🏛️', bg: '#fbefd5',
      t: [['🗿', 'Stor stenstaty på Påskön', 'Moai-statyerna gjordes av Rapa Nui-folket och är upp till runt 10 meter höga.'], ['📜', 'Skriftrulle från antiken', 'Böcker var länge rullar av papyrus, och senare pergament.'],
        ['🏺', 'Gammal lerkruka som arkeologer gräver upp', 'Keramik överlever tusentals år, så skärvor hjälper arkeologer att datera platser.'], ['⚖️', 'Symbol för rättvisa', 'Vågen hålls av Justitia, rättvisans gudinna, ofta med ögonbindel.'], ['🏰', 'Europeisk medeltida borg', 'Borgar byggdes för att försvara mark och makt, ofta med torn, mur och vallgrav.']],
      h: [['🗽', 'Stor staty, precis som på Påskön?', 'Frihetsgudinnan står i New York och invigdes 1886 – en gåva från Frankrike.'], ['🏯', 'Borg, men…', 'Det här är ett japanskt slott, inte en europeisk medeltida borg.'], ['⚱️', 'Gammal kruka, nästan som lerkrukan', 'Urnor som den här användes ofta för aska efter kremering – ingen vanlig lerkruka.'], ['📃', 'Rullat papper, som en skriftrulle?', 'Det är ett modernt pappersark, ingen antik skriftrulle av papyrus.']] },
    { id: 'rymd', name: 'Rymden', icon: '🚀', bg: '#e6e6fa',
      t: [['🛰️', 'Cirkulerar runt jorden och skickar signaler', 'Sputnik 1 blev den första satelliten i omloppsbana 1957.'], ['🚀', 'Tar oss ut i rymden', 'Raketer måste upp i minst cirka 7,8 km/s för att hålla sig i bana runt jorden.'],
        ['🔭', 'Används för att titta på stjärnor', 'Teleskop samlar ljus. Galileo använde ett 1609–1610 för att se Jupiters månar.'], ['🪐', 'Planeten med de tydligaste ringarna', 'Saturnus ringar består mest av isbitar. Även Jupiter, Uranus och Neptunus har svaga ringar.'], ['☀️', 'Vår närmaste stjärna', 'Solen står cirka 150 miljoner km bort. Ljuset därifrån tar drygt åtta minuter.']],
      h: [['🛸', 'Något som flyger i rymden', 'Flygande tefat är inget som finns bekräftat – satelliter ser inte alls ut så.'], ['🌍', 'En planet, men har den ringar?', 'Jorden har inga ringar.'], ['⭐', 'Stjärna!', 'Det här är en symbol. Solen är en verklig stjärna – 150 miljoner km från oss.'], ['☄️', 'Rymdobjekt med svans', 'En komet är smutsig is som får en svans nära solen – inte en planet.']] },
  ];
  const FILL2 = ['🎈', '🧸', '🍕', '🎲', '🪁', '🧦', '🥨', '🎁', '🍩', '🧁', '🪀', '🧵', '🎒', '☂️', '👓', '🎩', '🥾', '🪑', '🛋️', '🧴', '🍔', '🍟', '🧃', '🍿', '🎧', '📷', '🎸', '🛹', '⚽', '🏀', '🎯', '🧩', '🪆', '🔔', '🕯️', '🧳', '🛒', '🧺', '🪣', '🧹', '🚲', '🚪', '🪞', '📎', '✂️', '🖍️', '🥁', '🎺', '🍎', '🍌', '🌵', '🍄', '🌻'];
  const decorPool = ['🌿', '🍂', '🪨', '🕸️', '🧱', '🪵', '💨', '🌫️', '✨', '🪶', '🐚', '🍃'];
  // Tecknade bakgrunder (SVG) i klara spelfärger – en per bana. Används som bräde i Gömda saker.
  const SVGS = {
    djur: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" preserveAspectRatio="none"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4aa8ff"/><stop offset="1" stop-color="#c4ecff"/></linearGradient>
      <pattern id="c" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#d98324"/><rect width="20" height="20" fill="#bf6a14"/><rect x="20" y="20" width="20" height="20" fill="#bf6a14"/></pattern></defs>
      <rect width="600" height="400" fill="url(#s)"/><circle cx="520" cy="70" r="38" fill="#ffd23f"/><circle cx="520" cy="70" r="50" fill="#ffd23f" opacity=".25"/>
      <g fill="#fff"><ellipse cx="90" cy="70" rx="48" ry="20"/><ellipse cx="125" cy="62" rx="34" ry="18"/><ellipse cx="300" cy="110" rx="56" ry="20"/><ellipse cx="335" cy="100" rx="36" ry="17"/></g>
      <ellipse cx="130" cy="330" rx="190" ry="110" fill="#2fb34a"/><ellipse cx="470" cy="340" rx="230" ry="120" fill="#46c95a"/><ellipse cx="330" cy="350" rx="170" ry="80" fill="#2a9d3c"/>
      <rect y="350" width="600" height="50" fill="url(#c)"/><rect y="344" width="600" height="12" fill="#3fbf3f"/>
      <g fill="#ff4d4d"><circle cx="60" cy="300" r="7"/><circle cx="420" cy="296" r="7"/><circle cx="560" cy="310" r="7"/></g><g fill="#ffe14d"><circle cx="200" cy="318" r="6"/><circle cx="500" cy="285" r="6"/></g></svg>`,
    lab: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" preserveAspectRatio="none"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26c6da"/><stop offset="1" stop-color="#b2f0f7"/></linearGradient>
      <pattern id="c" width="48" height="48" patternUnits="userSpaceOnUse"><rect width="48" height="48" fill="#ffffff"/><rect width="24" height="24" fill="#8fe3ee"/><rect x="24" y="24" width="24" height="24" fill="#8fe3ee"/></pattern></defs>
      <rect width="600" height="400" fill="url(#s)"/><g fill="#fff" opacity=".6"><circle cx="70" cy="90" r="26"/><circle cx="110" cy="150" r="14"/><circle cx="480" cy="80" r="32"/><circle cx="530" cy="150" r="16"/><circle cx="300" cy="60" r="18"/><circle cx="360" cy="120" r="10"/></g>
      <g fill="#ffd23f"><circle cx="40" cy="220" r="12"/><circle cx="560" cy="230" r="12"/></g><g fill="#ff5c8a"><circle cx="150" cy="240" r="9"/><circle cx="450" cy="210" r="9"/></g><g fill="#7c4dff"><circle cx="250" cy="200" r="8"/><circle cx="340" cy="250" r="8"/></g>
      <rect y="320" width="600" height="80" fill="url(#c)"/><rect y="312" width="600" height="10" fill="#0097a7"/></svg>`,
    hist: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" preserveAspectRatio="none"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a3c"/><stop offset="1" stop-color="#ffe9a0"/></linearGradient></defs>
      <rect width="600" height="400" fill="url(#s)"/><circle cx="300" cy="190" r="80" fill="#ffe14d"/><circle cx="300" cy="190" r="110" fill="#ffe14d" opacity=".3"/>
      <polygon points="60,330 150,190 240,330" fill="#e0a040"/><polygon points="150,190 240,330 190,330" fill="#c98a2c"/><polygon points="380,330 490,160 600,330" fill="#e0a040"/><polygon points="490,160 600,330 540,330" fill="#c98a2c"/>
      <ellipse cx="150" cy="380" rx="240" ry="70" fill="#f2c45e"/><ellipse cx="470" cy="390" rx="260" ry="70" fill="#e8b24a"/><rect y="350" width="600" height="50" fill="#f6d27a" opacity=".7"/>
      <g fill="#fff" opacity=".7"><ellipse cx="90" cy="70" rx="44" ry="14"/><ellipse cx="500" cy="60" rx="50" ry="15"/></g></svg>`,
    rymd: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" preserveAspectRatio="none"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1060"/><stop offset="1" stop-color="#4a2fb8"/></linearGradient></defs>
      <rect width="600" height="400" fill="url(#s)"/><g fill="#fff"><circle cx="40" cy="40" r="2.5"/><circle cx="120" cy="90" r="2"/><circle cx="210" cy="30" r="2.5"/><circle cx="300" cy="70" r="2"/><circle cx="380" cy="30" r="2.5"/><circle cx="470" cy="100" r="2"/><circle cx="560" cy="45" r="2.5"/><circle cx="80" cy="200" r="2"/><circle cx="250" cy="170" r="2"/><circle cx="430" cy="210" r="2.5"/><circle cx="540" cy="260" r="2"/><circle cx="150" cy="320" r="2"/><circle cx="330" cy="300" r="2.5"/><circle cx="480" cy="360" r="2"/></g>
      <g fill="#ffe14d"><polygon points="170,60 176,76 192,76 179,86 184,102 170,92 156,102 161,86 148,76 164,76"/><polygon points="420,150 424,160 435,160 426,167 430,178 420,171 410,178 414,167 405,160 416,160"/></g>
      <circle cx="480" cy="300" r="70" fill="#ff7a3c"/><ellipse cx="480" cy="300" rx="115" ry="22" fill="none" stroke="#ffd23f" stroke-width="10" transform="rotate(-18 480 300)"/><circle cx="460" cy="285" r="12" fill="#ff9a60"/>
      <circle cx="90" cy="300" r="42" fill="#3de0b4"/><circle cx="78" cy="290" r="9" fill="#7ff0d0"/><path d="M290 330a38 38 0 1 0 38 38a30 30 0 1 1-38-38z" fill="#fff3b0"/></svg>`,
  };
  const sceneBg = sc => SVGS[sc.id] ? `url('data:image/svg+xml;utf8,${encodeURIComponent(SVGS[sc.id]).replace(/\x27/g,"%27")}') center/100% 100% no-repeat, ${sc.bg}` : sc.bg;
  const gkey = e => [...e].map(c => c.codePointAt(0)).join('-');

  function playGomt(sceneId) {
    stopTimer();
    const sc = SCENES.find(s => s.id === sceneId);
    if (!sc) {
      const recs = Store.getSetting('gomtrekord'), R = recs && typeof recs === 'object' ? recs : {};
      app.innerHTML = '<button class="back">← Startsidan</button><h2>🔍 Gömda saker</h2><p>Hitta de rätta sakerna efter ledtrådarna. Men se upp för <b>vilseledande saker</b> som ser rätta ut! Fel klick ger minuspoäng.</p><div class="quizzes"></div>';
      app.querySelector('.back').onclick = leave;
      const box = app.querySelector('.quizzes');
      SCENES.forEach(s => box.appendChild(card(`<strong>${s.icon} ${s.name}</strong><small>${s.t.length} saker att hitta · ${s.h.length} vilseledande${R[s.id] ? ` · Rekord ${R[s.id]}` : ''}</small>`, () => playGomt(s.id))));
      return;
    }
    const gd = Store.getSetting('gomt-diff'), diff = gd === 'svar' || gd === 'kaos' ? gd : 'latt', nClutter = diff === 'kaos' ? 100 : diff === 'svar' ? 90 : 50;
    const used = new Set([...sc.t, ...sc.h].map(x => x[0])), others = SCENES.filter(s => s !== sc).flatMap(s => s.t.map(x => x[0]));
    // Rekvisita från andra banor får inte ligga bland sakerna om den kan förväxlas med en ledtråd – så bara neutrala saker används
    const clutter = shuffle(FILL2.filter(e => !used.has(e) && !others.includes(e))).slice(0, nClutter);
    const items = shuffle([...sc.t.map(x => ({ e: x[0], k: 't', x })), ...sc.h.map(x => ({ e: x[0], k: 'h', x })), ...clutter.map(e => ({ e, k: 'f' }))]);
    let left = 60, score = 0, done = false; const found = new Set(), hitH = new Set();
    app.innerHTML = `<button class="back">← Banor</button><h2>${sc.icon} ${sc.name}</h2>
      <p class="small">Hitta de ${sc.t.length} sakerna. <b>🪤 Vilseledande saker</b> kostar 5 poäng och 5 sekunder, andra fel kostar 2 poäng och 3 sekunder. Svårighet:
        <button class="htchip ${diff === 'latt' ? 'on' : ''}" data-d="latt">Lätt</button> <button class="htchip ${diff === 'svar' ? 'on' : ''}" data-d="svar">Svår (fler föremål)</button> <button class="htchip ${diff === 'kaos' ? 'on' : ''}" data-d="kaos" title="Bakgrundsbild med massor av dämpade föremål, mindre saker">🌫️ Kaos (bakgrundsbild)</button></p>
      <div class="bar"><span class="stat" id="gt">60 s</span> <span class="stat" id="gf">0/${sc.t.length}</span> <span class="stat" id="gs">0 p</span></div>
      <ul class="gclues">${sc.t.map(x => `<li id="gc-${gkey(x[0])}">${esc(x[1])}</li>`).join('')}</ul>
      <div class="gboard ${diff === 'kaos' ? 'kaos' : ''}" id="gb" style="background:${sceneBg(sc)}">${diff === 'kaos' ? '<div class="gdecor">' + Array.from({ length: 150 }, () => `<i style="left:${rr(0, 96)}%;top:${rr(0, 92)}%;font-size:${rr(18, 56)}px;transform:rotate(${rr(-60, 60)}deg)">${pickR(FILL2.concat(decorPool))}</i>`).join('') + '</div>' : ''}${items.map((o, i) => `<button class="gobj" data-i="${i}" style="left:${rr(2, 92)}%;top:${rr(2, 86)}%;font-size:${diff === 'kaos' ? rr(20, 32) : rr(24, 42)}px;transform:rotate(${rr(-35, 35)}deg)">${o.e}</button>`).join('')}</div>
      <div class="ginfo" id="gi">💡 Klicka på en sak – du får lära dig något om den.</div><div id="gres"></div>`;
    app.querySelector('.back').onclick = () => playGomt();
    app.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { Store.setSetting('gomt-diff', b.dataset.d); playGomt(sc.id); });
    const info = (cls, html) => { const g = app.querySelector('#gi'); g.className = 'ginfo ' + cls; g.innerHTML = html; };
    const upd = () => { app.querySelector('#gt').textContent = left + ' s'; app.querySelector('#gs').textContent = Math.max(0, score) + ' p'; app.querySelector('#gf').textContent = `${found.size}/${sc.t.length}`; };
    const end = ok => {
      if (done) return; done = true; stopTimer();
      if (ok) score += left; score = Math.max(0, score);
      const recs = Store.getSetting('gomtrekord'), R = recs && typeof recs === 'object' ? { ...recs } : {}, nyrek = score > (R[sc.id] || 0); if (nyrek) { R[sc.id] = score; Store.setSetting('gomtrekord', R); }
      Store.addAttempt({ quiz: 'bonus/gomt/' + sc.id, title: '🔍 Gömda saker: ' + sc.name, at: new Date().toISOString(), score: found.size, total: sc.t.length, secs: 60 - left, missed: sc.t.filter(x => !found.has(x[0])).map(x => ({ q: x[1], a: x[0] })) });
      app.querySelectorAll('.gobj').forEach(b => { const o = items[+b.dataset.i]; if (o.k === 't') b.classList.add('gshow'); b.disabled = true; });
      app.querySelector('#gres').innerHTML = `<div class="result"><strong>${ok ? '🎉 Allt hittat!' : '⏱️ Tiden är ute'}</strong> ${found.size} av ${sc.t.length} – <b>${score} poäng</b>${nyrek && score ? ' 🏆 Nytt rekord!' : ''}.${hitH.size ? ` Du gick på ${hitH.size} vilseledande.` : ''}
        <h4>De rätta sakerna</h4><ul class="misslist">${sc.t.map(x => `<li>${found.has(x[0]) ? '✅' : '❌'} ${x[0]} <b>${esc(x[1])}</b> <span class="small">– ${esc(x[2])}</span></li>`).join('')}</ul>
        <h4>De vilseledande</h4><ul class="misslist">${sc.h.map(x => `<li>${hitH.has(x[0]) ? '🪤' : '👀'} ${x[0]} <span class="small">${esc(x[2])}</span></li>`).join('')}</ul>
        <p><button class="btn" id="gagain">Spela igen</button> <button class="link" id="gother">Andra banor</button></p></div>`;
      app.querySelector('#gagain').onclick = () => playGomt(sc.id); app.querySelector('#gother').onclick = () => playGomt();
      app.querySelector('#gres').scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    app.querySelectorAll('.gobj').forEach(b => b.onclick = () => {
      if (done) return; const o = items[+b.dataset.i];
      if (o.k === 't') {
        if (found.has(o.e)) return; found.add(o.e); score += 10; b.classList.add('gfound'); document.getElementById('gc-' + gkey(o.e))?.classList.add('gdone');
        info('gok', `✅ <b>${o.e} ${esc(o.x[1])}</b><br>${esc(o.x[2])}`); try { sfx(true); } catch {}
        upd(); if (found.size === sc.t.length) end(true);
      } else if (o.k === 'h') {
        if (b.classList.contains('gtrap')) return; hitH.add(o.e); score -= 5; left = Math.max(0, left - 5); b.classList.add('gtrap');
        info('gbad', `🪤 <b>Vilseledande!</b> ${o.e} – ${esc(o.x[1])}<br>${esc(o.x[2])}  <b>(−5 p, −5 s)</b>`); try { sfx(false); } catch {}
        upd(); if (!left) end(false);
      } else {
        score -= 2; left = Math.max(0, left - 3); b.classList.add('gwrong'); setTimeout(() => b.classList.remove('gwrong'), 400);
        info('gmiss', `❌ ${o.e} är inget vi letar efter. <b>(−2 p, −3 s)</b>`); upd(); if (!left) end(false);
      }
    });
    app.querySelector('#gb').onclick = e => { if (done || diff !== 'kaos' || e.target.id !== 'gb') return; score -= 1; left = Math.max(0, left - 1); info('gmiss', '🌫️ Bara bakgrund. <b>(−1 p, −1 s)</b>'); upd(); if (!left) end(false); };
    timerId = setInterval(() => { left--; upd(); if (left <= 0) end(false); }, 1000);
  }
  window.playGomt = playGomt;

  // ---------- 🌟 Ett helt ämne grönt → bonus ----------
  function checkCleared() {
    try {
      if (!Profiles.active() || typeof knowledgeInventory !== 'function') return;
      const done = Store.getSetting('cleared') || [], inv = knowledgeInventory().filter(x => x.total >= 10 && x.known + x.due >= x.total && !done.includes(x.track.id));
      if (!inv.length) return;
      Store.setSetting('cleared', done.concat(inv.map(x => x.track.id)));
      const x = inv[0], locked = Object.keys(GAMES).filter(id => !have()[id]), gift = locked.length ? pickR(locked) : null;
      if (gift) unlock(gift); findEgg('omrade');
      modal(`<h3>🌟 Allt grönt i ${x.track.icon} ${esc(x.track.name)}!</h3><p>Du kan allt i ämnet – grattis! Det gav en bonus.</p>
        ${gift ? `<p><strong>${GAMES[gift].icon} ${GAMES[gift].name}</strong> är upplåst: ${esc(GAMES[gift].desc)}</p><p><button class="btn" id="bgo">Spela nu</button></p>` : '<p>🎁 Du har redan hittat alla bonusspel – nu har du bara äran kvar.</p>'}`);
      document.getElementById('bgo')?.addEventListener('click', () => { document.getElementById('eggpop')?.remove(); GAMES[gift].play(); });
    } catch (e) { console.warn('cleared', e); }
  }
  const after = window.gameAfterSave;
  window.gameAfterSave = function (...a) { if (after) after.apply(this, a); setTimeout(checkCleared, 2500); };

  // ---------- 🎁 Bonusspel på "Min utveckling" ----------
  const prog = window.showProgress;
  window.showProgress = function (...a) {
    const r = prog.apply(this, a), h = have(), ids = Object.keys(GAMES).filter(id => h[id]);
    const sec = Object.assign(document.createElement('div'), { className: 'eggs' });
    sec.innerHTML = `<h3>🎁 Bonusspel (${ids.length} av ${Object.keys(GAMES).length})</h3>` + (ids.length
      ? `<div class="egggrid">${ids.map(id => `<button class="egg found" data-b="${id}"><span>${GAMES[id].icon}</span><strong>${GAMES[id].name}</strong><small>${GAMES[id].desc} Klicka för att spela.</small></button>`).join('')}</div>`
      : '<p class="small">Inga hittade än. Leta runt på startsidan – eller klara av ett helt ämne.</p>');
    sec.querySelectorAll('[data-b]').forEach(b => b.onclick = () => GAMES[b.dataset.b].play());
    const eg = app.querySelector('.eggs'); eg ? eg.before(sec) : app.appendChild(sec);
    return r;
  };

  // ---------- 🔗 Hemliga länkar: #/bonus (lista) och #/bonus/armen, #/bonus/gomt, #/bonus/myntregn (startar direkt, kräver inget upplåst) ----------
  function showBonusList() {
    stopTimer();
    app.innerHTML = '<button class="back">← Startsidan</button><h2>🎁 Bonusspel</h2><p class="small">Hemlig sida – här kommer du åt bonusspelen direkt, utan att ha hittat dem. Direktlänkar: <code>#/bonus/armen</code>, <code>#/bonus/gomt</code>, <code>#/bonus/myntregn</code>.</p><div class="quizzes"></div>';
    app.querySelector('.back').onclick = () => { history.replaceState(null, '', location.pathname + location.search); showHome(); };
    const box = app.querySelector('.quizzes');
    Object.entries(GAMES).forEach(([id, g]) => box.appendChild(card('<strong>' + g.icon + ' ' + g.name + '</strong><small>' + g.desc + '</small>', () => { history.replaceState(null, '', '#/bonus/' + id); g.play(); })));
  }
  const bonusAt = h => String(h || '').match(/^#\/bonus(?:\/(\w+))?/);
  function followBonus(h) {
    const m = bonusAt(h); if (!m) return;   // adressen läses direkt – links.js skriver om den till startsidan
    if (!Profiles.active()) return setTimeout(() => followBonus(h), 300);
    const g = GAMES[m[1]]; g ? g.play() : showBonusList();
  }
  window.addEventListener('hashchange', e => { const h = new URL(e.newURL).hash; setTimeout(() => followBonus(h), 80); });
  { const h0 = (() => { try { return new URL(performance.getEntriesByType('navigation')[0].name).hash; } catch { return location.hash; } })(); setTimeout(() => followBonus(h0), 700); }
})();
