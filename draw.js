// Rita med former – tre lägen: 1 Rita över mallen · 2 Bara hjälppunkter · 3 Fritt, och lägg sedan mallen ovanpå.
// Poäng: hur mycket av mallen dina streck täcker och hur mycket av dina streck som ligger rätt (beräknas i webbläsaren).
// Mallarna är bara former och koordinater (quizzes/rita.js). Använder Store, KNOWN_AT, esc, card, stopTimer.

const DRAW_MODES = { spara: '1. Rita över mallen', punkter: '2. Bara hjälppunkter', fritt: '3. Fritt – jämför sedan' };
// Gör om en form till punkter (koordinater 0–100) längs konturen
function shapePoints(s, step = 1.5) {
  const pts = [], seg = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(d / step)); for (let i = 0; i <= n; i++) pts.push([a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]); };
  const arc = (cx, cy, rx, ry, a0, a1) => { const n = Math.max(8, Math.ceil(Math.abs(a1 - a0) * Math.PI / 180 * Math.max(rx, ry) / step)); for (let i = 0; i <= n; i++) { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); } };
  if (s.t === 'circle') arc(s.c[0], s.c[1], s.r, s.r, 0, 360);
  if (s.t === 'ellipse') arc(s.c[0], s.c[1], s.rx, s.ry, 0, 360);
  if (s.t === 'arc') arc(s.c[0], s.c[1], s.r, s.r, s.a0, s.a1);
  if (s.t === 'line') seg(s.p[0], s.p[1]);
  if (s.t === 'poly') { for (let i = 1; i < s.p.length; i++) seg(s.p[i - 1], s.p[i]); if (s.closed) seg(s.p[s.p.length - 1], s.p[0]); }
  return pts;
}
// Nyckelpunkter (för läge 2): hörn, mittpunkter och några punkter på cirklarna
function keyPoints(s) {
  if (s.t === 'circle' || s.t === 'ellipse') { const rx = s.rx || s.r, ry = s.ry || s.r; return [[s.c[0] - rx, s.c[1]], [s.c[0] + rx, s.c[1]], [s.c[0], s.c[1] - ry], [s.c[0], s.c[1] + ry]]; }
  if (s.t === 'arc') return [0, .5, 1].map(f => { const a = (s.a0 + (s.a1 - s.a0) * f) * Math.PI / 180; return [s.c[0] + s.r * Math.cos(a), s.c[1] + s.r * Math.sin(a)]; });
  return s.p;
}
// Poäng (skärpt 2026-12-05): strecken samplas om jämnt (annars väger långsamma streck för mycket),
// avståndet graderas (≤ 2 enheter av 100 = fullt, sedan linjärt ned till 0 vid 5) och poängen = täckning × √precision:
// ett enda rätt placerat streck ger hög precision men liten täckning – alltså lågt. Klotter överallt ger låg precision.
// Saknas hela former (masten, ett hjul …) dras poängen ned ytterligare.
function drawScore(tpl, strokes) {
  const T = tpl.shapes.flatMap(s => shapePoints(s));
  const D = strokes.flatMap(st => { const out = []; st.forEach((p, i) => { if (!i) return out.push(p); const q = st[i - 1], d = Math.hypot(p[0] - q[0], p[1] - q[1]), n = Math.max(1, Math.ceil(d / 1.5)); for (let k = 1; k <= n; k++) out.push([q[0] + (p[0] - q[0]) * k / n, q[1] + (p[1] - q[1]) * k / n]); }); return out; });
  if (D.length < 5) return { score: 0, cover: 0, prec: 0 };
  const dist = (p, set) => Math.sqrt(set.reduce((m, q) => Math.min(m, (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2), Infinity));
  const w = d => (d <= 2 ? 1 : d >= 5 ? 0 : (5 - d) / 3);
  const cover = T.reduce((s, p) => s + w(dist(p, D)), 0) / T.length, prec = D.reduce((s, p) => s + w(dist(p, T)), 0) / D.length;
  // Varje form ska finnas med: andelen former som är minst hälften täckta drar ned poängen om något saknas
  const hit = tpl.shapes.filter(sh => { const P = shapePoints(sh); return P.reduce((s, p) => s + w(dist(p, D)), 0) / P.length >= 0.5; }).length / tpl.shapes.length;
  const score = cover * Math.sqrt(prec) * (0.4 + 0.6 * hit);
  return { score: Math.round(100 * score), cover: Math.round(100 * cover), prec: Math.round(100 * prec) };
}

function showDrawTrack(track) {
  stopTimer();
  const best = Store.getSetting('draw-best') || {};
  app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2>
    <p class="legend">Nästan allt man ritar är byggt av enkla former – cirklar, ovaler, linjer och trianglar – på rätt ställen och i rätt proportioner. Då behöver du inte se bilden framför dig: du följer reglerna. Börja med att rita över mallen, sedan med bara hjälppunkter och till sist fritt.</p>
    <div class="quizzes"></div>`;
  app.querySelector('.back').onclick = showHome;
  let lastCat = null;
  track.templates.forEach(t => {
    const b = best[t.id] || {};
    const cat = t.cat || 'Grunderna';
    if (cat !== lastCat && track.templates.some(x => x.cat)) { lastCat = cat; app.querySelector('.quizzes').insertAdjacentHTML('beforeend', `<h3 style="grid-column:1/-1;margin:10px 0 0">${esc(cat)}</h3>`); }
    app.querySelector('.quizzes').appendChild(card(`<strong>${t.icon} ${t.name}</strong><small>${Object.keys(DRAW_MODES).map((m, i) => `${i + 1}: ${b[m] != null ? b[m] + ' %' : '–'}`).join(' · ')}</small>`,
      () => playDraw(track, t, b.spara >= 70 ? (b.punkter >= 70 ? 'fritt' : 'punkter') : 'spara', () => showDrawTrack(track))));
  });
}

function playDraw(track, tpl, mode, onBack) {
  stopTimer();
  app.innerHTML = `<button class="back">← ${track.name}</button><h2>${tpl.icon} ${tpl.name}</h2>
    <div class="modes">${Object.entries(DRAW_MODES).map(([k, n]) => `<button data-dm="${k}" class="${k === mode ? 'active' : ''}">${n}</button>`).join('')}</div>
    <p class="rnote small">📏 ${esc(tpl.tip)}</p>
    <div class="drawwrap"><canvas id="dcv" width="600" height="600"></canvas></div>
    <p><button class="btn" id="ddone">✅ Klar – jämför med mallen</button> <button class="btn secondary" id="dclear">🧽 Sudda</button> <button class="btn secondary" id="dundo" title="Ctrl+Z">↩ Ångra</button> <button class="btn secondary" id="dredo" title="Ctrl+Y">↪ Gör om</button></p>
    <div id="dmsg"></div>`;
  app.querySelector('.back').onclick = onBack;
  app.querySelectorAll('[data-dm]').forEach(b => b.onclick = () => playDraw(track, tpl, b.dataset.dm, onBack));
  const cv = app.querySelector('#dcv'), g = cv.getContext('2d'), S = cv.width / 100;
  let strokes = [], cur = null, done = false;
  // Ångra/gör om: varje ändring (nytt streck, ångra, sudda) sparar en ögonblicksbild. Ctrl+Z ångrar, Ctrl+Y (eller Ctrl+Skift+Z) gör om.
  let past = [], future = [];
  const snap = () => { past.push(strokes.slice()); if (past.length > 200) past.shift(); future = []; };
  const undo = () => { if (done || !past.length) return; future.push(strokes.slice()); strokes = past.pop(); cur = null; paint(); };
  const redo = () => { if (done || !future.length) return; past.push(strokes.slice()); strokes = future.pop(); cur = null; paint(); };
  const pathOf = s => shapePoints(s, 1);
  const paintTemplate = (color, w) => { g.strokeStyle = color; g.lineWidth = w; tpl.shapes.forEach(s => { const p = pathOf(s); g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x * S, y * S) : g.moveTo(x * S, y * S))); g.stroke(); }); };
  function paint() {
    g.clearRect(0, 0, cv.width, cv.height);
    g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height);
    g.strokeStyle = '#eef1f6'; g.lineWidth = 1; for (let i = 10; i < 100; i += 10) { g.beginPath(); g.moveTo(i * S, 0); g.lineTo(i * S, cv.height); g.moveTo(0, i * S); g.lineTo(cv.width, i * S); g.stroke(); }
    if (mode === 'spara' && !done) paintTemplate('#c9d3e6', 10);
    if (mode === 'punkter' && !done) { g.fillStyle = '#7a8fb8'; tpl.shapes.flatMap(keyPoints).forEach(([x, y]) => { g.beginPath(); g.arc(x * S, y * S, 6, 0, 7); g.fill(); }); }
    g.strokeStyle = '#2b3a55'; g.lineWidth = 5; g.lineCap = g.lineJoin = 'round';
    strokes.forEach(st => { g.beginPath(); st.forEach(([x, y], i) => (i ? g.lineTo(x * S, y * S) : g.moveTo(x * S, y * S))); g.stroke(); });
    if (done) paintTemplate('rgba(220,60,60,.75)', 4);
  }
  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100]; };
  cv.addEventListener('pointerdown', e => { if (done) return; cv.setPointerCapture(e.pointerId); snap(); cur = [pos(e)]; strokes.push(cur); paint(); e.preventDefault(); });
  cv.addEventListener('pointermove', e => { if (!cur) return; cur.push(pos(e)); paint(); e.preventDefault(); });
  const end = () => { cur = null; };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  app.querySelector('#dclear').onclick = () => { if (done || !strokes.length) return; snap(); strokes = []; paint(); };
  app.querySelector('#dundo').onclick = undo;
  app.querySelector('#dredo').onclick = redo;
  const onKey = e => {
    if (!document.body.contains(cv)) return document.removeEventListener('keydown', onKey);   // spelet är stängt
    if (/^(INPUT|TEXTAREA|SELECT)$/.test((e.target || {}).tagName) || !(e.ctrlKey || e.metaKey) || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === 'z' && !e.shiftKey) { e.preventDefault(); undo(); } else if (k === 'y' || (k === 'z' && e.shiftKey)) { e.preventDefault(); redo(); }
  };
  document.addEventListener('keydown', onKey);
  app.querySelector('#ddone').onclick = () => {
    if (done) return playDraw(track, tpl, mode, onBack);
    done = true; paint();
    const r = drawScore(tpl, strokes), best = Store.getSetting('draw-best') || {};
    const rec = (best[tpl.id] || {})[mode] == null || r.score > best[tpl.id][mode];
    if (rec) { best[tpl.id] = { ...(best[tpl.id] || {}), [mode]: r.score }; Store.setSetting('draw-best', best); }
    Store.updateWords(`rita/${mode}`, [{ key: tpl.id, ok: r.score >= 70 }]);
    Store.addAttempt({ quiz: `rita/${mode}`, title: `${tpl.icon} ${tpl.name} (${DRAW_MODES[mode]})`, at: new Date().toISOString(), score: r.score, total: 100, secs: 0, missed: [] });
    const nextMode = mode === 'spara' ? 'punkter' : mode === 'punkter' ? 'fritt' : null;
    app.querySelector('#dmsg').innerHTML = `<div class="result"><strong>${r.score >= 85 ? '🎨 Snyggt!' : r.score >= 70 ? '👍 Bra!' : '✏️ Övning ger färdighet'}</strong> ${r.score} %
      <br><span class="small">Mallen i rött ligger ovanpå. Du täckte ${r.cover} % av mallen och ${r.prec} % av dina streck låg rätt.${rec ? ' 🏆 Nytt rekord i det här läget!' : ''}</span>
      <br><button class="btn" id="dagain">🔁 Rita igen</button>${nextMode && r.score >= 70 ? ` <button class="btn" id="dnext">Nästa steg: ${DRAW_MODES[nextMode]} →</button>` : ''}</div>`;
    app.querySelector('#dagain').onclick = () => playDraw(track, tpl, mode, onBack);
    const nb = app.querySelector('#dnext'); if (nb) nb.onclick = () => playDraw(track, tpl, nextMode, onBack);
    app.querySelector('#ddone').textContent = '🔁 Rita igen';
  };
  paint();
}
