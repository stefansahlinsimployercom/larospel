// ⏱️ Tidslinjerna jämförda (typ 'timecmp'): alla händelsespår (type 'events') som lager på en gemensam tidsaxel.
//  • Jämför: välj epok och lager, klicka på en punkt (eller dra reglaget) och se vad som hände samtidigt i alla lager.
//  • Gissa: "Vilken händelse hände ungefär samtidigt?" – 10 frågor, rekord via Store.addAttempt (quiz 'tidsjamforelse').
// Laddas efter game.js/minne.js. Wrappar showTrackPage.
(() => {
  const ERAS = [
    ['Allt', -5000, 2100], ['Forntid och antiken', -3000, 500], ['Medeltiden', 500, 1500], ['1500–1800', 1500, 1800],
    ['1800–1914', 1800, 1914], ['1914–1945', 1914, 1945], ['1945–idag', 1945, 2025],
  ];
  const COLORS = ['#e4572e', '#2e86ab', '#3bb273', '#a05eb5', '#f08a24', '#c2185b', '#00897b', '#6d4c41', '#7cb342', '#5c6bc0', '#d4a017', '#546e7a'];
  const yr = y => (y < 0 ? `${-y} f.Kr.` : `${y}`);
  const layersAll = () => (window.TRACKS || []).filter(t => t.type === 'events' && (t.categories || []).some(c => (c.events || []).length))
    .map((t, i) => ({ id: t.id, name: t.name, icon: t.icon, color: COLORS[i % COLORS.length], ev: t.categories.flatMap(c => (c.events || []).map(e => ({ e: e.e, y: e.y, more: e.more, cat: c.name, layer: t.id }))) }));
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function showTimeCmp(track) {
    const L = layersAll();
    const defaults = ['historia', 'omradehist', 'kulturtid', 'svenskpolitik', 'filosofitid', 'vetupp', 'efterkrig', 'krigshist'];
    const st = { era: 3, on: new Set(L.filter(l => defaults.includes(l.id)).map(l => l.id)), focus: null, mode: 'se' };
    const range = () => ({ lo: ERAS[st.era][1], hi: ERAS[st.era][2] });
    const render = () => (st.mode === 'se' ? viewCompare() : viewGuess());

    app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${esc(track.name)}</h2>
      <p class="legend">${esc(track.home)}</p>
      <div class="modes"><button data-m="se">📊 Jämför</button><button data-m="gissa">🎯 Gissa: vad hände samtidigt?</button></div><div id="tcbody"></div>`;
    app.querySelector('.back').onclick = showHome;
    app.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { st.mode = b.dataset.m; app.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('active', x === b)); render(); });
    app.querySelector('[data-m="se"]').classList.add('active');
    const body = app.querySelector('#tcbody');

    function viewCompare() {
      const { lo, hi } = range(); const act = L.filter(l => st.on.has(l.id));
      if (st.focus == null || st.focus < lo || st.focus > hi) st.focus = Math.round((lo + hi) / 2);
      const W = 1000, PAD = 90, rowH = 26, H = act.length * rowH + 44, xOf = y => PAD + (y - lo) / (hi - lo) * (W - PAD - 14);
      const span = hi - lo, step = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000].find(s => span / s <= 10) || 1000;
      let ticks = ''; for (let t = Math.ceil(lo / step) * step; t <= hi; t += step) ticks += `<line x1="${xOf(t)}" x2="${xOf(t)}" y1="14" y2="${H - 22}" stroke="#ddd"/><text x="${xOf(t)}" y="${H - 6}" font-size="12" text-anchor="middle" fill="#666">${yr(t)}</text>`;
      const rows = act.map((l, i) => {
        const y0 = 20 + i * rowH, dots = l.ev.filter(e => e.y >= lo && e.y <= hi).map(e => `<circle cx="${xOf(e.y)}" cy="${y0 + 8}" r="5" fill="${l.color}" fill-opacity=".65" data-y="${e.y}" data-l="${l.id}" data-e="${esc(e.e)}" style="cursor:pointer"><title>${esc(e.e)} (${yr(e.y)})</title></circle>`).join('');
        return `<text x="4" y="${y0 + 12}" font-size="12" fill="#333">${esc(l.icon)} ${esc(l.name.slice(0, 12))}</text><line x1="${PAD}" x2="${W - 14}" y1="${y0 + 8}" y2="${y0 + 8}" stroke="#eee"/>${dots}`;
      }).join('');
      body.innerHTML = `
        <div class="langbar"><span>Epok:</span> ${ERAS.map((e, i) => `<button class="chip${i === st.era ? ' active' : ''}" data-era="${i}">${e[0]}</button>`).join(' ')}</div>
        <div class="langbar"><span>Lager:</span> ${L.map(l => `<label class="check" style="margin-right:.6rem"><input type="checkbox" data-l="${l.id}" ${st.on.has(l.id) ? 'checked' : ''}> <span style="color:${l.color}">●</span> ${esc(l.icon)} ${esc(l.name.length > 28 ? l.name.slice(0, 27) + '…' : l.name)}</label>`).join('')}</div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;background:#fafafa;border:1px solid #ddd;border-radius:8px">${ticks}${rows}<line id="tcfocus" x1="${xOf(st.focus)}" x2="${xOf(st.focus)}" y1="8" y2="${H - 22}" stroke="#222" stroke-width="2"/></svg>
        <p>🔎 Fokusår: <strong id="tcyr">${yr(st.focus)}</strong> <input type="range" id="tcslide" min="${lo}" max="${hi}" step="1" value="${st.focus}" style="width:60%"> ± <select id="tcw"><option>10</option><option selected>25</option><option>50</option><option>100</option></select> år</p>
        <div id="tclist"></div>`;
      const list = () => {
        const w = +body.querySelector('#tcw').value, f = st.focus;
        body.querySelector('#tcyr').textContent = yr(f);
        const x = xOf(f); body.querySelector('#tcfocus').setAttribute('x1', x); body.querySelector('#tcfocus').setAttribute('x2', x);
        const cols = act.map(l => ({ l, ev: l.ev.filter(e => Math.abs(e.y - f) <= w).sort((a, b) => a.y - b.y).slice(0, 8) })).filter(c => c.ev.length);
        body.querySelector('#tclist').innerHTML = cols.length ? cols.map(c => `<div class="card" style="margin:.4rem 0;padding:.6rem .8rem;border-left:5px solid ${c.l.color}"><strong>${esc(c.l.icon)} ${esc(c.l.name)}</strong><ul style="margin:.3rem 0 0 1rem">${c.ev.map(e => `<li><strong>${yr(e.y)}</strong> – ${esc(e.e)}${e.more ? `<br><small>${esc(e.more)}</small>` : ''}</li>`).join('')}</ul></div>`).join('') : '<p><em>Inget i de valda lagren runt det här året – flytta reglaget eller slå på fler lager.</em></p>';
      };
      body.querySelectorAll('[data-era]').forEach(b => b.onclick = () => { st.era = +b.dataset.era; st.focus = null; viewCompare(); });
      body.querySelectorAll('input[data-l]').forEach(b => b.onchange = () => { b.checked ? st.on.add(b.dataset.l) : st.on.delete(b.dataset.l); viewCompare(); });
      body.querySelector('#tcslide').oninput = e => { st.focus = +e.target.value; list(); };
      body.querySelector('#tcw').onchange = list;
      body.querySelectorAll('circle[data-y]').forEach(c => c.onclick = () => { st.focus = +c.dataset.y; body.querySelector('#tcslide').value = st.focus; list(); });
      list();
    }

    function viewGuess() {
      const pool = L.filter(l => l.ev.length > 5); const ROUNDS = 10, TOL = 15;
      let n = 0, score = 0;
      const make = () => {
        for (let k = 0; k < 60; k++) {
          const la = pool[Math.floor(Math.random() * pool.length)], ea = la.ev[Math.floor(Math.random() * la.ev.length)];
          const others = pool.filter(l => l !== la), near = others.flatMap(l => l.ev.filter(e => Math.abs(e.y - ea.y) <= TOL && e.e !== ea.e).map(e => ({ ...e, ln: l.name, li: l.icon })));
          const far = others.flatMap(l => l.ev.filter(e => Math.abs(e.y - ea.y) >= 150).map(e => ({ ...e, ln: l.name, li: l.icon })));
          if (!near.length || far.length < 3) continue;
          const ok = near[Math.floor(Math.random() * near.length)], bad = shuffle(far.slice()).filter((e, i, a) => a.findIndex(z => z.e === e.e) === i).slice(0, 3);
          return { la, ea, ok, opts: shuffle([ok, ...bad]) };
        }
      };
      const ask = () => {
        if (n >= ROUNDS) {
          Store.addAttempt({ quiz: 'tidsjamforelse', title: '⏱️ Vad hände samtidigt?', at: new Date().toISOString(), score, total: ROUNDS, secs: 0, missed: [] });
          const prev = Store.attempts().filter(a => a.quiz === 'tidsjamforelse').slice(0, -1).map(a => a.score);
          body.innerHTML = `<div class="result"><strong>Klart!</strong> ${score} av ${ROUNDS} rätt. ${prev.length && score <= Math.max(...prev) ? `(Bästa: ${Math.max(...prev)})` : '🏆 Nytt rekord!'}</div><p><button class="btn" id="again">Spela igen</button></p>`;
          body.querySelector('#again').onclick = viewGuess; return;
        }
        const q = make(); if (!q) { body.innerHTML = '<p>Kunde inte skapa fler frågor.</p>'; return; }
        n++;
        body.innerHTML = `<p><small>Fråga ${n} av ${ROUNDS} · rätt: ${score}</small></p>
          <div class="card" style="padding:.8rem;border-left:5px solid ${q.la.color}"><small>${esc(q.la.icon)} ${esc(q.la.name)}</small><br><strong>${esc(q.ea.e)}</strong> <span>(${yr(q.ea.y)})</span></div>
          <p>Vilken av dessa hände <strong>ungefär samtidigt</strong> (inom ${TOL} år)?</p>
          <div class="quizzes" id="tco">${q.opts.map((o, i) => `<button class="card" data-i="${i}"><strong>${esc(o.e)}</strong><small>${esc(o.li)} ${esc(o.ln)}</small></button>`).join('')}</div><div id="tcfb"></div>`;
        body.querySelectorAll('#tco button').forEach(b => b.onclick = () => {
          const o = q.opts[+b.dataset.i], right = o === q.ok; if (right) score++;
          body.querySelectorAll('#tco button').forEach(x => { x.disabled = true; const oo = q.opts[+x.dataset.i]; x.insertAdjacentHTML('beforeend', `<small>${yr(oo.y)}</small>`); x.style.outline = oo === q.ok ? '3px solid #3bb273' : (x === b ? '3px solid #e4572e' : ''); });
          body.querySelector('#tcfb').innerHTML = `<p>${right ? '✅ Rätt!' : '❌ Det var:'} <strong>${esc(q.ok.e)}</strong> (${yr(q.ok.y)}) – ${yr(q.ea.y)} ligger ${Math.abs(q.ok.y - q.ea.y)} år ifrån.</p><p><button class="btn" id="nx">${n >= ROUNDS ? 'Se resultat' : 'Nästa'}</button></p>`;
          body.querySelector('#nx').onclick = ask;
        });
      };
      ask();
    }
    render();
  }

  const orig = window.showTrackPage; if (typeof orig !== 'function') return;
  window.showTrackPage = function (track) { if (track && track.type === 'timecmp') { if (typeof stopTimer === 'function') stopTimer(); return showTimeCmp(track); } return orig.apply(this, arguments); };
})();
