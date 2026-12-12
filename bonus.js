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
  const OBJ = [['🐘', 'Djuret med snabel'], ['🦒', 'Världens högsta landdjur'], ['🐧', 'Flygudugliga fågeln som lever på Antarktis'], ['🦘', 'Pungdjuret som hoppar omkring i Australien'], ['🐢', 'Reptilen med skal som kan bli över 150 år'],
    ['🦉', 'Nattfågeln som är symbol för visdom'], ['🐝', 'Insekten som gör honung'], ['🕷️', 'Åttabent djur som spinner nät'], ['🦈', 'Havets topprovdjur med många rader tänder'], ['🐙', 'Har åtta armar och tre hjärtan'],
    ['🧲', 'Drar till sig järn'], ['🔭', 'Används för att titta på stjärnor'], ['🔬', 'Används för att se bakterier'], ['⏳', 'Mäter tid med sand'], ['🧭', 'Visar åt vilket håll norr är'], ['🔑', 'Öppnar ett lås'],
    ['🎻', 'Stråkinstrument med fyra strängar'], ['🥁', 'Slagverk du slår på'], ['🎺', 'Blåsinstrument av bleck'], ['🗽', 'Staty som hälsar välkommen till New York'], ['🌋', 'Berg som kan spy lava'], ['🌵', 'Växt som klarar öknen'],
    ['🍄', 'Svamp med hatt'], ['🌻', 'Blomman som följer solen'], ['🍎', 'Frukten som sägs ha fått Newton att fundera över gravitationen'], ['🍌', 'Gul böjd frukt som botaniskt är ett bär'], ['🧊', 'Fruset vatten'], ['⚓', 'Håller fartyget på plats'],
    ['✈️', 'Färdmedel som bröderna Wright först flög 1903'], ['🚀', 'Tar oss ut i rymden'], ['🛰️', 'Cirkulerar runt jorden och skickar signaler'], ['🧬', 'Bär arvsmassan: DNA'], ['🦴', 'Det finns 206 av dem i en vuxen människa'],
    ['🫀', 'Pumpar blodet runt i kroppen'], ['🧠', 'Där tankarna bildas'], ['🦷', 'Kroppens hårdaste vävnad'], ['🏺', 'Gammal lerkruka som arkeologer gräver upp'], ['📜', 'Skriftrulle från antiken'], ['🗿', 'Stor stenstaty på Påskön'],
    ['⚖️', 'Symbol för rättvisa'], ['🏰', 'Medeltida borg'], ['🎭', 'Teaterns masker'], ['📐', 'Linjal för att rita räta vinklar'], ['🧮', 'Gammal räknehjälp med kulor på pinnar'], ['🔋', 'Lagrar energi i din mobil'],
    ['🧪', 'Provrör för experiment'], ['🧯', 'Släcker bränder'], ['🪐', 'Planeten med ringar'], ['🌙', 'Jordens följeslagare på natthimlen'], ['☀️', 'Vår närmaste stjärna'], ['🌈', 'Uppstår när solljus bryts i regndroppar'],
    ['❄️', 'Har alltid sex armar'], ['🌊', 'Havsvåg som kan bli enorm efter en jordbävning'], ['🦖', 'Tyrannosaurus rex'], ['💡', 'Lyser när det finns ström'], ['🎹', 'Instrument med svarta och vita tangenter']];
  const FILL = ['🎈', '🧸', '🍕', '🎲', '🪁', '🧦', '🥨', '🎁', '🍩', '🧁', '🪀', '🧵', '🎒', '☂️', '👓', '🎩', '🥾', '🪑', '🛋️', '🧴'];
  function playGomt() {
    stopTimer();
    const targets = shuffle(OBJ.slice()).slice(0, 6), tset = new Set(targets.map(t => t[0]));
    const clutter = shuffle(OBJ.filter(o => !tset.has(o[0])).map(o => o[0]).concat(FILL)).slice(0, 62);
    const items = shuffle(targets.map(t => t[0]).concat(clutter));
    let left = 60, found = new Set(), done = false;
    app.innerHTML = `<button class="back">← Startsidan</button><h2>🔍 Gömda saker</h2><p class="small">Hitta föremålen som ledtrådarna beskriver. Fel klick kostar 3 sekunder.</p>
      <div class="bar"><span class="stat" id="gt">60 s</span> <span class="stat" id="gf">0/6</span></div>
      <ul class="gclues">${targets.map(t => `<li id="gc-${[...t[0]].map(c => c.codePointAt(0)).join('-')}">${esc(t[1])}</li>`).join('')}</ul>
      <div class="gboard" id="gb">${items.map(e => `<button class="gobj" data-e="${e}" style="left:${rr(2, 92)}%;top:${rr(2, 86)}%;font-size:${rr(24, 42)}px;transform:rotate(${rr(-35, 35)}deg)">${e}</button>`).join('')}</div><div id="gres"></div>`;
    app.querySelector('.back').onclick = leave;
    const end = ok => {
      if (done) return; done = true; stopTimer();
      const score = found.size * 10 + (found.size === 6 ? left : 0), recs = Store.getSetting('gomtrekord') || 0, nyrek = score > recs; if (nyrek) Store.setSetting('gomtrekord', score);
      Store.addAttempt({ quiz: 'bonus/gomt', title: '🔍 Gömda saker', at: new Date().toISOString(), score: found.size, total: 6, secs: 60 - left, missed: targets.filter(t => !found.has(t[0])).map(t => ({ q: t[1], a: t[0] })) });
      app.querySelector('#gres').innerHTML = `<div class="result"><strong>${ok ? '🎉 Allt hittat!' : '⏱️ Tiden är ute'}</strong> ${found.size} av 6 – ${score} poäng${nyrek && score ? ' 🏆 Nytt rekord!' : ''}.
        <p><button class="btn" id="gagain">Spela igen</button></p></div>`; app.querySelector('#gagain').onclick = playGomt;
      app.querySelectorAll('.gobj').forEach(b => { if (tset.has(b.dataset.e)) b.classList.add('gshow'); b.disabled = true; });
    };
    app.querySelectorAll('.gobj').forEach(b => b.onclick = () => {
      if (done) return; const e = b.dataset.e;
      if (tset.has(e)) { if (found.has(e)) return; found.add(e); b.classList.add('gfound'); document.getElementById('gc-' + [...e].map(c => c.codePointAt(0)).join('-'))?.classList.add('gdone');
        app.querySelector('#gf').textContent = found.size + '/6'; if (found.size === 6) end(true); }
      else { left = Math.max(0, left - 3); b.classList.add('gwrong'); setTimeout(() => b.classList.remove('gwrong'), 400); app.querySelector('#gt').textContent = left + ' s'; if (!left) end(false); }
    });
    timerId = setInterval(() => { left--; const el = app.querySelector('#gt'); if (el) el.textContent = left + ' s'; if (left <= 0) end(false); }, 1000);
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
