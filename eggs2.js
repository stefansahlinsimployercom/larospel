// 🥚 Fler påskägg + dolda genvägar i startsidans bakgrund (skattkammaren i scenes.js, föremål med data-hit).
//   👑 kronan → Juju (hemlig väg in) · 🧰 kistan → minispelet Myntregn · 💎 🏆 🪙 ⚱️ → rolig trivia
//   Kalenderägg (π-dagen, skottdagen, julafton, nyår), snabbrekord i Multiklick och exakt rätt årtal i Tidslinje med årtal.
// Hittade ägg sparas som vanligt (eggs.js) och visas på "🏆 Min utveckling". Laddas efter eggs.js, scenes.js och juju-mode.js.
(() => {
  const TRIVIA = [
    'Kleopatra levde närmare månlandningen (1969) än bygget av Cheopspyramiden.',
    'Universitetet i Oxford är äldre än aztekernas rike.',
    'Bananer är bär – men jordgubbar är det inte.',
    'En vombat bajsar kuber, så att bajset inte rullar iväg.',
    'Bläckfiskar har tre hjärtan och blått blod.',
    'Ordet robot kommer från tjeckiskans robota: tvångsarbete.',
    'Sverige hade en 30 februari år 1712.',
    'Det finns fler möjliga schackpartier än atomer i det synliga universum.',
    'Eiffeltornet blir upp till 15 cm högre på sommaren när järnet värms upp.',
    'Hos räkor sitter hjärtat i huvudet.',
    'Honung som hittats i gamla egyptiska gravar har ansetts vara ätlig – honung går knappt att förstöra.',
  ];
  const trivia = () => TRIVIA[Math.floor(Math.random() * TRIVIA.length)];
  const pop = (html) => {
    document.getElementById('eggpop')?.remove();
    const d = Object.assign(document.createElement('div'), { id: 'eggpop', className: 'eggpop' });
    d.innerHTML = `<div class="eggbox">${html}<p><button class="btn" id="eggclose">Stäng</button></p></div>`;
    d.onclick = e => { if (e.target === d || e.target.id === 'eggclose') d.remove(); };
    document.body.appendChild(d);
  };

  // ---- Nya ägg ----
  const dateIs = (m, dd) => { const t = new Date(Store.now()); return t.getMonth() + 1 === m && t.getDate() === dd; };
  EGGS.push(
    { id: 'kronan', icon: '👑', name: 'Kronan', fact: 'Du hittade kronan i skattkammaren – och vägen till Juju.', test: () => false },
    { id: 'skattkista', icon: '🧰', name: 'Skattkistan', fact: 'Du öppnade den gamla kistan och hittade ett minispel: Myntregn.', test: () => false },
    { id: 'skattjagare', icon: '💎', name: 'Skattjägare', fact: 'Du klickade på tre olika skatter i bakgrunden på startsidan.', test: () => false },
    { id: 'pidag', icon: '🥧', name: 'π-dagen', fact: 'Du spelade den 14 mars, 3/14 – π-dagen! π ≈ 3,14159…', test: () => dateIs(3, 14) },
    { id: 'skottdag', icon: '🐸', name: 'Skottdagen', fact: 'Du spelade den 29 februari, en dag som bara finns vart fjärde år.', test: () => dateIs(2, 29) },
    { id: 'julafton', icon: '🎄', name: 'Julaftonsnörd', fact: 'Du spelade på julafton. Önskar dig en god jul!', test: () => dateIs(12, 24) },
    { id: 'nyar', icon: '🎆', name: 'Nyårslöfte', fact: 'Du började året med att lära dig något – bra start!', test: () => dateIs(1, 1) },
    { id: 'snabbis', icon: '⚡', name: 'Snabbtänkaren', fact: 'Alla rätt i ett Multiklick-rutnät (minst 20 rutor) på under en minut.',
      test: d => (d.attempts || []).some(a => String(a.quiz).startsWith('multi/') && a.total >= 20 && a.score === a.total && a.secs <= 60) },
    { id: 'prick', icon: '🎯', name: 'Prick!', fact: 'Du gissade exakt rätt årtal i Tidslinje med årtal.', test: () => false },
    { id: 'maneland', icon: '🌕', name: 'Ett litet steg', fact: 'Du prickade 1969 – året då Apollo 11 landade på månen.', test: () => false },
    { id: 'hastings', icon: '🏹', name: 'Slaget vid Hastings', fact: 'Du prickade 1066 – året då Vilhelm Erövraren vann vid Hastings.', test: () => false },
  );

  // Visa en liten bonus när ett ägg hittas första gången
  const bonusOf = {
    kronan: () => `<h3>👑 Kronan!</h3><p>Du hittade den dolda vägen till <strong>Juju</strong>.</p>`,
    skattkista: () => `<h3>🧰 Kistan öppnas!</h3><p>Där inne ligger ett minispel – <strong>Myntregn</strong>. Fånga så många mynt du kan på 20 sekunder.</p>`,
  };
  const baseFind = window.findEgg;
  window.findEgg = function (id) {
    const had = !!eggsFound()[id];
    baseFind.apply(this, arguments);
    if (!had && eggsFound()[id]) {
      const e = EGGS.find(x => x.id === id);
      setTimeout(() => pop(`${bonusOf[id] ? bonusOf[id]() : `<h3>${e.icon} ${esc(e.name)}</h3><p>${esc(e.fact)}</p>`}<p class="small">🎁 Bonus-trivia: ${esc(trivia())}</p>`), 900);
    }
  };

  // Den hemliga koden ger också en bonus: Myntregn
  window.eggExact = ev => { try { findEgg('prick'); if (ev.y === 1969) findEgg('maneland'); if (ev.y === 1066) findEgg('hastings'); } catch {} };

  // ---- Myntregn: ett litet extra spel ----
  function myntregn() {
    stopTimer();
    let score = 0, t = 20, alive = true;
    app.innerHTML = `<button class="back">← Startsidan</button><h2>🪙 Myntregn</h2><p>Fånga mynt genom att klicka på dem! 🪙 = 1 poäng, 💎 = 5 poäng. Du har 20 sekunder.</p>
      <div class="bar"><span class="stat" id="mrs">0 poäng</span> <span class="stat" id="mrt">20 s</span></div><div class="mrarea" id="mra"></div><div id="mrres"></div>`;
    app.querySelector('.back').onclick = () => { alive = false; stopTimer(); showHome(); };
    const area = app.querySelector('#mra');
    const spawn = () => {
      if (!alive) return;
      const gem = Math.random() < 0.12, c = document.createElement('button');
      c.className = 'mrcoin'; c.textContent = gem ? '💎' : '🪙'; c.style.left = (4 + Math.random() * 88) + '%'; c.style.animationDuration = (1.6 + Math.random() * 1.4) + 's';
      c.onclick = () => { score += gem ? 5 : 1; app.querySelector('#mrs').textContent = score + ' poäng'; c.remove(); };
      c.onanimationend = () => c.remove(); area.appendChild(c);
    };
    const sp = setInterval(spawn, 380);
    timerId = setInterval(() => {
      t--; const el = app.querySelector('#mrt'); if (el) el.textContent = t + ' s';
      if (t > 0) return;
      clearInterval(sp); stopTimer(); alive = false; area.innerHTML = '';
      const best = Math.max(+Store.getSetting('myntrekord') || 0, score), nyrekord = score > (+Store.getSetting('myntrekord') || 0);
      Store.setSetting('myntrekord', best);
      app.querySelector('#mrres').innerHTML = `<div class="result"><strong>Tiden är ute!</strong> ${score} poäng.${nyrekord && score ? ' 🏆 Nytt rekord!' : ` Rekord: ${best}.`}
        <p><button class="btn" id="mragain">Spela igen</button></p></div>`;
      app.querySelector('#mragain').onclick = myntregn;
    }, 1000);
    spawn();
  }
  window.playMyntregn = myntregn;

  // ---- Klick på föremål i startsidans bakgrund ----
  const seenHits = new Set();
  const hits = () => (document.getElementById('scene')?.dataset.name || '').startsWith('hem') && !document.body.classList.contains('playing') && app.querySelector('.tracks')
    ? [...document.querySelectorAll('#scene [data-hit]')] : [];
  const hitAt = (x, y) => hits().find(el => { const r = el.getBoundingClientRect(); return r.width && x >= r.left - 8 && x <= r.right + 8 && y >= r.top - 8 && y <= r.bottom + 8; });
  const interactive = t => t.closest && t.closest('a, button, input, select, textarea, label, summary, details, .card, .htchip, .tracks .card, h2, h3, p, table');
  document.addEventListener('click', e => {
    if (interactive(e.target) || !Profiles.active()) return;
    const el = hitAt(e.clientX, e.clientY); if (!el) return;
    act(el.dataset.hit, el.textContent);
  });
  const act = (k, txt) => {
    if (k === 'kronan') { findEgg('kronan'); const j = TRACKS.find(t => t.id === 'juju'); if (j) showTrack(j); return; }
    if (k === 'kista') { findEgg('skattkista'); return (window.playMyntregn || myntregn)(); }
    if (window.bonusHit && window.bonusHit(k)) return;
    seenHits.add(k); if (seenHits.size >= 3) findEgg('skattjagare');
    pop(`<h3>${esc(txt)} Skatt!</h3><p>${esc(trivia())}</p>`);
  };
  let mv = 0;
  document.addEventListener('mousemove', e => {
    const n = Date.now(); if (n - mv < 80) return; mv = n;
    document.body.classList.toggle('kronhover', !!hitAt(e.clientX, e.clientY) && !interactive(e.target));
  });

  // Skatträd: på telefon (och smala fönster) syns inte föremålen i bakgrunden, så de finns som en liten fast rad nere i hörnet på startsidan.
  const ORDER = ['kronan', 'kista', 'kruka', 'pokal', 'juvel', 'mynt'];
  function strip() {
    app.querySelector('.skattrad')?.remove();
    if (!Profiles.active() || !app.querySelector('.tracks') || document.body.classList.contains('playing')) return;
    const touch = matchMedia('(hover: none)').matches, seen = {};
    document.querySelectorAll('#scene [data-hit]').forEach(el => { const k = el.dataset.hit; if (seen[k]) return;
      const b = el.getBoundingClientRect(); seen[k] = { t: el.textContent, ok: !touch && b.width > 0 && b.left >= 0 && b.right <= innerWidth && b.top >= 0 && b.bottom <= innerHeight }; });
    const list = ORDER.filter(k => seen[k] && !seen[k].ok); if (!list.length) return;
    const d = Object.assign(document.createElement('div'), { className: 'skattrad', title: 'Gömda skatter – tryck!' });
    d.innerHTML = list.map(k => `<button type="button" data-k="${k}" aria-label="Skatt">${esc(seen[k].t)}</button>`).join('');
    d.onclick = e => { const b = e.target.closest('button'); if (b) act(b.dataset.k, seen[b.dataset.k].t); };
    app.appendChild(d);
  }
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(strip, 300); });

  // Är kronan synlig bredvid innehållet på den här skärmen? Annars behålls den diskreta 🌟-länken (t.ex. på telefon, där bakgrunden beskärs)
  const base = window.showHome;
  window.showHome = function () {
    const r = base.apply(this, arguments);
    setTimeout(() => {
      const c = document.querySelector('#scene [data-hit="kronan"]'), a = app.querySelector('.jujulink');
      if (!c || !a) return;
      const b = c.getBoundingClientRect(), ok = b.width > 0 && b.left >= 0 && b.right <= innerWidth && b.top >= 0 && b.bottom <= innerHeight && !(matchMedia('(hover: none)').matches);
      a.style.display = ok ? 'none' : '';
    }, 60);
    setTimeout(strip, 120); setTimeout(strip, 900);
    return r;
  };
})();
