// 🧪 Periodiska systemet (typ 'periodic'): Utforska, Var ligger?, Vilket ämne?, Vilken familj?
// Data: window.ELEMENTS (quizzes/periodiska-data.js). Rekord per läge via Store.addAttempt (quiz 'periodiska/<läge>').
// Wrappar showTrackPage. Ingen animationstimer.
(() => {
  const FAM = {
    alkali: ['Alkalimetaller', '#ffb3a7'], jord: ['Jordalkalimetaller', '#ffd89b'], overgang: ['Övergångsmetaller', '#b9d7f5'],
    post: ['Övriga metaller', '#c9e4c5'], halvmetall: ['Halvmetaller', '#d9d0f0'], icke: ['Reaktiva icke-metaller', '#fff3a8'],
    halogen: ['Halogener', '#f7c6e0'], adel: ['Ädelgaser', '#b5ece6'], lantanoid: ['Lantanoider', '#e6d3b3'], aktinoid: ['Aktinoider', '#f0c4b0'],
  };
  const ROUNDS = 10;
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const norm = s => String(s).trim().toLowerCase().replace(/\s+/g, '');
  const CSS = `<style>
  .pt-grid{display:grid;grid-template-columns:repeat(18,minmax(0,1fr));gap:2px;margin:.6rem 0;max-width:1000px}
  .pt-cell{aspect-ratio:1/1;border:1px solid rgba(0,0,0,.35);border-radius:3px;color:#111;font:inherit;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;min-width:0;line-height:1.05;overflow:hidden}
  .pt-cell b{font-size:clamp(.55rem,1.9vw,1.05rem)}
  .pt-cell small{font-size:clamp(.35rem,1.1vw,.62rem);opacity:.8}
  .pt-cell.plain{background:#fff}
  .pt-cell.hit{outline:3px solid #1b7a2f;outline-offset:-2px}
  .pt-cell.miss{outline:3px solid #b00020;outline-offset:-2px}
  .pt-cell.mark{outline:3px solid #111;outline-offset:-2px;background:#fff200!important}
  .pt-cell:focus-visible{outline:3px solid #0b57d0;outline-offset:1px}
  .pt-gap{grid-column:1/-1;height:6px}
  .pt-leg{display:flex;flex-wrap:wrap;gap:.3rem .6rem;font-size:.85rem;margin:.4rem 0}
  .pt-leg i{display:inline-block;width:.9rem;height:.9rem;border:1px solid #555;border-radius:2px;vertical-align:-2px;margin-right:.25rem}
  .pt-q{font-size:1.2rem;font-weight:700;margin:.6rem 0}
  .pt-opts{display:flex;flex-wrap:wrap;gap:.5rem;margin:.5rem 0}
  .pt-opts button{padding:.6rem 1rem;min-height:44px;border:2px solid #555;border-radius:8px;background:#fff;color:#111;font:inherit;cursor:pointer}
  .pt-opts button.ok{background:#c8f0cf;border-color:#1b7a2f}.pt-opts button.bad{background:#ffd0d0;border-color:#b00020}
  </style>`;

  function showPeriodic(track) {
    const E = window.ELEMENTS || [];
    const at = (r, c) => E.find(e => e.row === r && e.col === c);
    const best = m => Math.max(0, ...Store.attempts().filter(a => a.quiz === 'periodiska/' + m).map(a => a.score));
    const MODES = [['utforska', '🗺️ Utforska'], ['var', '📍 Var ligger?'], ['vilket', '🔤 Vilket ämne?'], ['familj', '👪 Vilken familj?']];
    let mode = 'utforska';

    app.innerHTML = `${CSS}<button class="back">← Alla ämnen</button><h2>${track.icon} ${esc(track.name)}</h2>
      <p class="legend">${esc(track.home)}</p><div class="modes">${MODES.map(m => `<button data-m="${m[0]}">${m[1]}</button>`).join('')}</div><div id="ptbody"></div>`;
    app.querySelector('.back').onclick = showHome;
    const body = app.querySelector('#ptbody');
    const setMode = m => { mode = m; app.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('active', b.dataset.m === m)); ({ utforska, var: varLigger, vilket, familj })[m](); };
    app.querySelectorAll('[data-m]').forEach(b => b.onclick = () => setMode(b.dataset.m));

    // Tabell. opts: {colored, showName(el)->bool, label(el)->html}
    const gridHtml = (opts = {}) => {
      const colored = opts.colored !== false; let h = '<div class="pt-grid" role="grid">';
      for (let r = 1; r <= 10; r++) {
        if (r === 8) { h += '<div class="pt-gap"></div>'; continue; }
        for (let c = 1; c <= 18; c++) {
          const el = at(r, c);
          if (!el) { h += '<div></div>'; continue; }
          h += `<button class="pt-cell${colored ? '' : ' plain'}" data-z="${el.z}" style="${colored ? `background:${FAM[el.fam][1]}` : ''}" aria-label="${esc(el.sv)} (${esc(el.sym)})"><b>${opts.label ? opts.label(el) : esc(el.sym)}</b>${opts.small === false ? '' : `<small>${el.z}</small>`}</button>`;
        }
      }
      return h + '</div>';
    };
    const legend = () => `<div class="pt-leg">${Object.keys(FAM).map(k => `<span><i style="background:${FAM[k][1]}"></i>${FAM[k][0]}</span>`).join('')}</div>`;
    const cells = () => [...body.querySelectorAll('.pt-cell')];
    const cellOf = z => body.querySelector(`.pt-cell[data-z="${z}"]`);
    const E_ = z => E.find(e => e.z === +z);

    function utforska() {
      body.innerHTML = `${legend()}${gridHtml()}<div class="card" id="ptinfo" style="padding:.7rem 1rem"><em>Klicka på ett ämne i tabellen.</em></div>`;
      cells().forEach(c => c.onclick = () => {
        const el = E_(c.dataset.z);
        body.querySelector('#ptinfo').innerHTML = `<strong style="font-size:1.2rem">${esc(el.sym)} – ${esc(el.sv)}</strong> (nr ${el.z})<br>Familj: ${FAM[el.fam][0]}<br>${esc(el.fact)}`;
      });
    }

    // Gemensam rundhantering
    function finish(m, title, score, extra = '') {
      const prev = Store.attempts().filter(a => a.quiz === 'periodiska/' + m).map(a => a.score);
      Store.addAttempt({ quiz: 'periodiska/' + m, title, at: new Date().toISOString(), score, total: ROUNDS, secs: 0, missed: [] });
      const rec = !prev.length || score > Math.max(...prev);
      body.innerHTML = `<div class="result"><strong>Klart!</strong> ${score} av ${ROUNDS} rätt. ${rec ? '🏆 Nytt rekord!' : `(Bästa: ${Math.max(...prev)})`}</div><p><button class="btn" id="again">Spela igen</button></p>`;
      body.querySelector('#again').onclick = () => setMode(m === 'var' ? 'var' : m);
    }

    function varLigger() {
      const LV = [['De 36 första', E.filter(e => e.z <= 36), false], ['Alla ämnen', E, false], ['Bara symbol', E, true]];
      body.innerHTML = `<p>Svårighet: ${LV.map((l, i) => `<button class="chip" data-lv="${i}">${l[0]}</button>`).join(' ')}</p><p>Bästa: ${best('var')}/${ROUNDS}</p>`;
      body.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => play(LV[+b.dataset.lv]));
      function play([, pool, symOnly]) {
        const qs = shuffle(pool.slice()).slice(0, ROUNDS); let n = 0, score = 0, done = false;
        const ask = () => {
          done = false; const el = qs[n];
          body.innerHTML = `<p>Fråga ${n + 1} av ${ROUNDS} · ${score} rätt</p><div class="pt-q">Var ligger ${symOnly ? `<b>${esc(el.sym)}</b>` : `${esc(el.sv)} (${esc(el.sym)})`}?</div><div id="fb" aria-live="polite"></div>${gridHtml({ colored: false, label: () => '', small: false })}`;
          cells().forEach(c => c.onclick = () => {
            if (done) return; done = true; const ok = +c.dataset.z === el.z; if (ok) score++;
            c.classList.add(ok ? 'hit' : 'miss'); cellOf(el.z).classList.add('hit');
            body.querySelector('#fb').innerHTML = ok ? '✅ Rätt!' : `❌ Det var här: ${esc(el.sv)} (${esc(el.sym)}) ligger i markerad ruta. Du klickade på ${esc(E_(c.dataset.z).sv)}.`;
            cellOf(el.z).innerHTML = `<b>${esc(el.sym)}</b>`;
            body.querySelector('#fb').insertAdjacentHTML('afterend', `<p><button class="btn" id="nx">${n + 1 >= ROUNDS ? 'Se resultat' : 'Nästa'}</button></p>`);
            body.querySelector('#nx').onclick = () => { n++; n >= ROUNDS ? finish('var', '🧪 Var ligger? (' + (symOnly ? 'bara symbol' : pool.length > 36 ? 'alla' : '36 första') + ')', score) : ask(); };
          });
        };
        ask();
      }
    }

    function vilket() {
      const qs = shuffle(E.slice()).slice(0, ROUNDS); let n = 0, score = 0;
      const ask = () => {
        const el = qs[n];
        body.innerHTML = `<p>Fråga ${n + 1} av ${ROUNDS} · ${score} rätt · Bästa: ${best('vilket')}/${ROUNDS}</p><div class="pt-q">Vilket ämne är markerat? Skriv namn eller symbol.</div>${gridHtml({ colored: false, label: () => '', small: false })}
          <form id="f" autocomplete="off"><input id="ans" type="text" aria-label="Svar" style="font:inherit;padding:.5rem;min-height:44px" autofocus> <button class="btn" type="submit">Svara</button></form><div id="fb" aria-live="polite"></div>`;
        cellOf(el.z).classList.add('mark');
        const inp = body.querySelector('#ans'); inp.focus();
        body.querySelector('#f').onsubmit = ev => {
          ev.preventDefault();
          if (body.querySelector('#nx')) { body.querySelector('#nx').click(); return; }
          const a = norm(inp.value); if (!a) return;
          const ok = a === norm(el.sym) || a === norm(el.sv); if (ok) score++;
          cellOf(el.z).innerHTML = `<b>${esc(el.sym)}</b>`;
          body.querySelector('#fb').innerHTML = `${ok ? '✅ Rätt!' : '❌ Det var'} <strong>${esc(el.sv)} (${esc(el.sym)})</strong>. ${esc(el.fact)}<p><button class="btn" id="nx" type="button">${n + 1 >= ROUNDS ? 'Se resultat' : 'Nästa'}</button></p>`;
          inp.disabled = true;
          body.querySelector('#nx').onclick = () => { n++; n >= ROUNDS ? finish('vilket', '🧪 Vilket ämne?', score) : ask(); };
          body.querySelector('#nx').focus();
        };
      };
      ask();
    }

    function familj() {
      const qs = shuffle(E.slice()).slice(0, ROUNDS); let n = 0, score = 0;
      const ask = () => {
        const el = qs[n], keys = Object.keys(FAM);
        const opts = shuffle([el.fam, ...shuffle(keys.filter(k => k !== el.fam)).slice(0, 3 + Math.floor(Math.random() * 3))]);
        body.innerHTML = `<p>Fråga ${n + 1} av ${ROUNDS} · ${score} rätt · Bästa: ${best('familj')}/${ROUNDS}</p><div class="pt-q">Vilken familj tillhör ${esc(el.sv)} (${esc(el.sym)})?</div>
          <div class="pt-opts">${opts.map(k => `<button data-k="${k}">${FAM[k][0]}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`;
        body.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
          if (body.querySelector('#nx')) return; const ok = b.dataset.k === el.fam; if (ok) score++;
          b.classList.add(ok ? 'ok' : 'bad'); body.querySelector(`[data-k="${el.fam}"]`).classList.add('ok');
          body.querySelector('#fb').innerHTML = `${ok ? '✅ Rätt!' : '❌ Det var ' + FAM[el.fam][0].toLowerCase() + '.'} ${esc(el.fact)}<p><button class="btn" id="nx">${n + 1 >= ROUNDS ? 'Se resultat' : 'Nästa'}</button></p>`;
          body.querySelector('#nx').onclick = () => { n++; n >= ROUNDS ? finish('familj', '🧪 Vilken familj?', score) : ask(); };
        });
      };
      ask();
    }

    setMode('utforska');
  }

  const orig = window.showTrackPage; if (typeof orig !== 'function') return;
  window.showTrackPage = function (track) { if (track && track.type === 'periodic') { if (typeof stopTimer === 'function') stopTimer(); return showPeriodic(track); } return orig.apply(this, arguments); };
})();
