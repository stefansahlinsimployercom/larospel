// 🔀 Ordna ämnen: dra ett ämne in i ett annat för att göra det till underämne – eller till zonen längst upp för att göra det till huvudämne.
// Fungerar även med tryck (mobil): tryck på ämnet du vill flytta, sedan på ämnet det ska ligga i (eller på zonen).
// Valet sparas i webbläsaren (home-parent). "📋 Kopiera" ger ordningen som text så att den kan läggas in som standard i hometools.js.
// Laddas efter hometools.js. Använder window.TRACK_PARENT (samma objekt som hometools.js), showHome, showTrack, TRACKS.
(() => {
  const P = window.TRACK_PARENT; if (!P) return;
  const KEY = 'home-parent', BASE = { ...P };
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const save = o => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch {} };
  const apply = o => Object.entries(o).forEach(([id, p]) => { if (p) P[id] = p; else delete P[id]; });
  apply(load());
  const T = id => (window.TRACKS || []).find(t => t.id === id);
  const lget = (k, d) => { try { return localStorage.getItem('home-' + k) || d; } catch { return d; } };
  const lset = (k, v) => { try { localStorage.setItem('home-' + k, v); } catch {} };
  let mode = false, picked = null, saved = null;

  function reparent(id, target) {
    if (!id || id === target) return;
    if (target) {
      if (P[target]) target = P[target];                 // släpp på ett underämne = bli syskon till det
      if (target === id) return;
    }
    const o = load();
    const kids = Object.keys(P).filter(k => P[k] === id);
    if (target) { P[id] = target; o[id] = target; kids.forEach(k => { P[k] = target; o[k] = target; }); }   // egna underämnen följer med upp
    else { delete P[id]; o[id] = ''; }
    save(o); flash(target ? `${T(id)?.name} ligger nu i ${T(target)?.name}` : `${T(id)?.name} är nu ett eget huvudämne`);
    picked = null; window.showHome();
  }
  function flash(msg) { if (typeof gameToast === 'function') gameToast(msg); }

  function enter() {
    mode = true; saved = { group: lget('group', ''), all: lget('all', '') }; lset('group', ''); lset('all', '1'); window.showHome();
  }
  function leave() { mode = false; picked = null; lset('group', saved?.group || ''); lset('all', saved?.all || ''); window.showHome(); }

  function wire() {
    const bar = app.querySelector('#hometools'); if (!bar) return;
    if (!app.querySelector('#hoorder')) {
      const b = document.createElement('button'); b.id = 'hoorder'; b.className = 'htchip'; b.textContent = mode ? '✅ Klar med ordnandet' : '🔀 Ordna ämnen';
      b.onclick = () => (mode ? leave() : enter()); bar.appendChild(b);
    }
    if (!mode) return;
    const main = app.querySelector('.tracks'), cards = [...app.querySelectorAll('.tracks .card[data-tid]')];
    app.querySelector('#hozone')?.remove();
    const zone = document.createElement('div'); zone.id = 'hozone'; zone.className = 'hozone';
    zone.innerHTML = `⬆ <strong>Släpp här</strong> (eller tryck här när ett ämne är valt) för att göra det till <strong>eget huvudämne</strong>
      <span class="hobtns"><button class="htchip" id="hocopy">📋 Kopiera ordningen</button> <button class="htchip" id="horeset">↺ Återställ</button></span>
      <div class="small">Dra ett ämne på ett annat för att lägga det inuti. På mobil: tryck på ämnet, sedan på målet.</div>`;
    main.insertAdjacentElement('beforebegin', zone);
    zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('over'); });
    zone.addEventListener('dragleave', () => zone.classList.remove('over'));
    zone.addEventListener('drop', e => { e.preventDefault(); reparent(e.dataTransfer.getData('text/plain'), ''); });
    zone.addEventListener('click', e => { if (e.target.closest('button')) return; if (picked) reparent(picked, ''); });
    zone.querySelector('#hocopy').onclick = () => {
      const out = Object.keys(P).sort().map(k => `${k}: '${P[k]}'`).join(', ');
      (navigator.clipboard?.writeText(`{ ${out} }`) || Promise.reject()).then(() => flash('Ordningen kopierad – klistra in den till mig om den ska bli standard'), () => prompt('Kopiera:', `{ ${out} }`));
    };
    zone.querySelector('#horeset').onclick = () => { if (!confirm('Återställa alla ämnen till standardordningen?')) return; save({}); Object.keys(P).forEach(k => delete P[k]); Object.assign(P, BASE); picked = null; window.showHome(); };
    cards.forEach(c => {
      const id = c.dataset.tid; c.classList.add('hoc'); c.draggable = true;
      c.classList.toggle('hopicked', id === picked);
      const par = P[id] && T(P[id]); if (par && !c.querySelector('.hopar')) c.insertAdjacentHTML('beforeend', `<div class="hopar small">↳ del av ${par.icon} ${par.name}</div>`);
      c.addEventListener('dragstart', e => { e.dataTransfer.setData('text/plain', id); e.dataTransfer.effectAllowed = 'move'; c.classList.add('hodrag'); });
      c.addEventListener('dragend', () => c.classList.remove('hodrag'));
      c.addEventListener('dragover', e => { e.preventDefault(); c.classList.add('hoover'); });
      c.addEventListener('dragleave', () => c.classList.remove('hoover'));
      c.addEventListener('drop', e => { e.preventDefault(); e.stopPropagation(); reparent(e.dataTransfer.getData('text/plain'), id); });
    });
  }
  // I ordnaläget öppnar ett tryck på ett kort inte ämnet utan väljer det / lägger valt ämne i det
  document.addEventListener('click', e => {
    if (!mode) return; const c = e.target.closest('.tracks .card[data-tid]'); if (!c) return;
    e.stopPropagation(); e.preventDefault();
    const id = c.dataset.tid;
    if (!picked) { picked = id; app.querySelectorAll('.card.hoc').forEach(x => x.classList.toggle('hopicked', x.dataset.tid === picked)); return; }
    if (picked === id) { picked = null; app.querySelectorAll('.card.hopicked').forEach(x => x.classList.remove('hopicked')); return; }
    reparent(picked, id);
  }, true);

  const orig = window.showHome; if (typeof orig !== 'function') return;
  window.showHome = function () { const r = orig.apply(this, arguments); try { wire(); } catch (e) { console.warn('homeorder', e); } return r; };
  window.TRACK_PARENT_BASE = BASE;
})();
