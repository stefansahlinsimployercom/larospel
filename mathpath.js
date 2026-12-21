// Matte: (1) "Din väg" – en rad överst på uppgiftssidan med grenens alla steg: klara ✅, pågående 🔥 x/5, nästa ▶ och låsta 🔒.
// Uppdateras direkt när du klarar ett steg, så att du ser hur långt du kommit utan att gå tillbaka till trädet.
// (2) Låsta steg i trädet går att klicka på: en ruta förklarar exakt vad som krävs och leder till steget du ska börja med.
// Laddas efter math.js. Använder allNodes, mathState, isUnlocked, nodeName, MATH_GOAL, mathRecord, esc, app.
(() => {
  let cur = null;   // { track, node, back } för sidan som visas

  // Alla ej klara förkrav, djupast först (det man ska börja med står först)
  function missing(track, node, seen = new Set()) {
    const out = [];
    node.req.forEach(id => {
      if (seen.has(id) || mathState(id).done) return; seen.add(id);
      const n = allNodes(track).find(x => x.id === id); if (!n) return;
      out.push(...missing(track, n, seen), n);
    });
    return out;
  }
  window.mathMissing = missing;

  function pathHtml(track, node) {
    const br = track.branches.find(b => b.nodes.includes(node)); if (!br) return '';
    const chips = br.nodes.map(n => {
      const st = mathState(n.id), here = n === node, open = isUnlocked(n);
      const icon = n.soon ? '⏳' : st.done ? '✅' : here ? `🔥 ${Math.min(st.streak, MATH_GOAL)}/${MATH_GOAL}` : open ? '▶' : '🔒';
      const why = n.soon ? 'Kommer snart' : !open ? 'Kräver: ' + n.req.filter(r => !mathState(r).done).map(r => nodeName(track, r)).join(', ') : st.done ? 'Klart' : here ? 'Du är här' : 'Öppet – nästa att ta';
      return `<button type="button" class="mpchip ${st.done ? 'done' : ''} ${here ? 'here' : ''} ${!open || n.soon ? 'locked' : ''}" data-id="${esc(n.id)}" ${here ? 'disabled' : ''} title="${esc(why)}">${icon} ${esc(n.name)}</button>`;
    }).join('<span class="mparrow">→</span>');
    const done = br.nodes.filter(n => mathState(n.id).done).length;
    return `<div class="mathpath"><div class="small"><strong>Din väg i ${br.icon} ${esc(br.name)}:</strong> ${done} av ${br.nodes.length} steg klara · ${MATH_GOAL} rätt i rad klarar ett steg</div><div class="mpchips">${chips}</div></div>`;
  }
  function refresh() {
    if (!cur) return;
    const el = app.querySelector('.mathpath'); if (!el) return;
    el.outerHTML = pathHtml(cur.track, cur.node);
  }
  ['playSteps', 'playQuick', 'playStory'].forEach(name => {
    const orig = window[name]; if (typeof orig !== 'function') return;
    window[name] = function (track, node, onBack) {
      const r = orig.apply(this, arguments);
      if (track && node && track.branches) {
        cur = { track, node, back: onBack };
        const h = app.querySelector('h2');
        if (h && !app.querySelector('.mathpath')) h.insertAdjacentHTML('afterend', pathHtml(track, node));
      }
      return r;
    };
  });
  // Stegen i "Din väg" går att klicka på: öppna steget och få en tillbaka-knapp hit. Låsta steg visar vad som krävs.
  document.addEventListener('click', e => {
    const b = e.target.closest('.mpchip[data-id]'); if (!b || !cur) return;
    const target = allNodes(cur.track).find(n => n.id === b.dataset.id); if (!target || target === cur.node) return;
    if (target.soon || !isUnlocked(target)) {
      const need = missing(cur.track, target);
      showInfo(target.soon ? target.name : target.name + ' är låst', target.soon ? '<p>Det här steget är inte byggt än – det kommer senare.</p>'
        : `<p>Klara de här stegen i ordning (klart = ${MATH_GOAL} rätt i rad):</p><ol>${need.map(n => `<li>${isUnlocked(n) ? '▶' : '🔒'} ${esc(n.name)}</li>`).join('')}</ol><p class="small">Kan du redan det? Gör 🧭 inplaceringstestet i trädet för att hoppa över steg.</p>`);
      return;
    }
    openNode(cur.track, target, cur.node, cur.back || (() => showMathTree(cur.track)));
  });
  const rec = window.mathRecord;
  if (typeof rec === 'function') window.mathRecord = function () { const r = rec.apply(this, arguments); try { refresh(); } catch {} return r; };

  // Låst steg: förklaringsruta överst i trädet
  window.mathLockInfo = function (track, node) {
    app.querySelector('.lockinfo')?.remove();
    const need = missing(track, node), start = need.find(n => isUnlocked(n) && !n.soon);
    const box = document.createElement('div');
    box.className = 'lockinfo';
    box.innerHTML = node.soon ? `<strong>⏳ ${esc(node.name)}</strong> är inte byggt än – det kommer senare.`
      : `<strong>🔒 ${esc(node.name)} är låst</strong><p>Så öppnar du det – klara de här stegen i ordning (ett steg är klart när du fått ${MATH_GOAL} rätt i rad):</p>
        <ol>${need.map(n => `<li>${isUnlocked(n) ? '▶' : '🔒'} ${esc(n.name)} <span class="small">(${esc(track.branches.find(b => b.nodes.includes(n))?.name || '')})</span></li>`).join('')}</ol>
        ${start ? `<button class="btn" id="lkgo">Börja med ${esc(start.name)} →</button> ` : ''}<button class="btn secondary" id="lkclose">Stäng</button>
        <p class="small">Kan du redan det här? Gör 🧭 inplaceringstestet högst upp för att hoppa över steg.</p>`;
    const tree = app.querySelector('.tree');
    (tree || app).insertAdjacentElement('beforebegin', box);
    box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    box.querySelector('#lkclose')?.addEventListener('click', () => box.remove());
    box.querySelector('#lkgo')?.addEventListener('click', () => {
      const mode = Store.getSetting(track.id + '-mode') || 'steg', back = () => showMathTree(track);
      (mode === 'steg' && nodeHasSteps(start) ? playSteps : playQuick)(track, start, back);
    });
  };
})();
