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
function drawScore(tpl, strokes, tf) {   // tf = { s, dx, dy }: mallen skalas kring mitten (50,50) och flyttas innan den jämförs (läge 3)
  const mv = tf ? (p => [50 + (p[0] - 50) * tf.s + tf.dx, 50 + (p[1] - 50) * tf.s + tf.dy]) : (p => p);
  const shapeP = sh => shapePoints(sh).map(mv);
  const T = tpl.shapes.flatMap(shapeP);
  const D = strokes.flatMap(st => { const out = []; st.forEach((p, i) => { if (!i) return out.push(p); const q = st[i - 1], d = Math.hypot(p[0] - q[0], p[1] - q[1]), n = Math.max(1, Math.ceil(d / 1.5)); for (let k = 1; k <= n; k++) out.push([q[0] + (p[0] - q[0]) * k / n, q[1] + (p[1] - q[1]) * k / n]); }); return out; });
  if (D.length < 5) return { score: 0, cover: 0, prec: 0 };
  const dist = (p, set) => Math.sqrt(set.reduce((m, q) => Math.min(m, (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2), Infinity));
  const w = d => (d <= 2 ? 1 : d >= 5 ? 0 : (5 - d) / 3);
  const cover = T.reduce((s, p) => s + w(dist(p, D)), 0) / T.length, prec = D.reduce((s, p) => s + w(dist(p, T)), 0) / D.length;
  // Varje form ska finnas med: andelen former som är minst hälften täckta drar ned poängen om något saknas
  const hit = tpl.shapes.filter(sh => { const P = shapeP(sh); return P.reduce((s, p) => s + w(dist(p, D)), 0) / P.length >= 0.5; }).length / tpl.shapes.length;
  const score = cover * Math.sqrt(prec) * (0.4 + 0.6 * hit);
  return { score: Math.round(100 * score), cover: Math.round(100 * cover), prec: Math.round(100 * prec) };
}

// Läge 3 (fritt): man vet inte exakt var på pappret mallen ligger, så mallen flyttas och skalas (lika i x och y – proportionerna räknas fortfarande)
// till det läge som passar teckningen bäst, och poängen räknas där. Snabbt eftersom avstånden slås upp i färdigräknade avståndskartor
// (avstånd till teckningen respektive till mallen) i stället för att mätas punkt för punkt för varje prövat läge.
function drawFit(tpl, strokes) {
  const dense = (pts, step) => pts.flatMap((p, i) => { if (!i) return [p]; const q = pts[i - 1], d = Math.hypot(p[0] - q[0], p[1] - q[1]), n = Math.max(1, Math.ceil(d / step)); return [...Array(n)].map((_, k) => [q[0] + (p[0] - q[0]) * (k + 1) / n, q[1] + (p[1] - q[1]) * (k + 1) / n]); });
  const T = tpl.shapes.flatMap(sh => shapePoints(sh, 2));
  const D = strokes.flatMap(st => dense(st, 2));
  if (D.length < 5) return null;
  const R = 1, LO = -60, N = 221;   // avståndskarta över -60…160 i steg om 1
  const field = pts => {
    const f = new Float32Array(N * N);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let m = Infinity; const px = LO + x * R, py = LO + y * R; for (let i = 0; i < pts.length; i++) { const d = (px - pts[i][0]) ** 2 + (py - pts[i][1]) ** 2; if (d < m) m = d; } f[y * N + x] = Math.sqrt(m); }
    return f;
  };
  const FD = field(D), FT = field(T);
  const at = (f, x, y) => { const gx = Math.round((x - LO) / R), gy = Math.round((y - LO) / R); return gx < 0 || gy < 0 || gx >= N || gy >= N ? 99 : f[gy * N + gx]; };
  const w = d => (d <= 2 ? 1 : d >= 5 ? 0 : (5 - d) / 3);
  const Ts = T.filter((_, i) => i % 2 === 0), Ds = D.filter((_, i) => i % 2 === 0);
  const val = (s, dx, dy) => {
    let c = 0, pr = 0;
    for (const p of Ts) c += w(at(FD, 50 + (p[0] - 50) * s + dx, 50 + (p[1] - 50) * s + dy));
    for (const q of Ds) pr += w(s * at(FT, 50 + (q[0] - dx - 50) / s, 50 + (q[1] - dy - 50) / s));   // avstånd till den flyttade mallen = s × avstånd till originalet från motsvarande punkt
    return (c / Ts.length) * Math.sqrt(pr / Ds.length);
  };
  let best = { v: val(1, 0, 0), s: 1, dx: 0, dy: 0 };
  const tryit = (s, dx, dy) => { const v = val(s, dx, dy); if (v > best.v) best = { v, s, dx, dy }; };
  for (let s = 0.5; s <= 1.81; s += 0.05) for (let dx = -36; dx <= 36; dx += 2) for (let dy = -36; dy <= 36; dy += 2) tryit(s, dx, dy);
  const c = { ...best };
  for (let s = c.s - 0.05; s <= c.s + 0.051; s += 0.01) for (let dx = c.dx - 2; dx <= c.dx + 2.01; dx += 0.5) for (let dy = c.dy - 2; dy <= c.dy + 2.01; dy += 0.5) tryit(s, dx, dy);
  return { s: best.s, dx: best.dx, dy: best.dy };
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
  let fitTf = null;   // läge 3: mallens placering efter anpassning
  const paintTemplate = (color, w) => { g.strokeStyle = color; g.lineWidth = w; tpl.shapes.forEach(s => { const p = pathOf(s).map(q => fitTf ? [50 + (q[0] - 50) * fitTf.s + fitTf.dx, 50 + (q[1] - 50) * fitTf.s + fitTf.dy] : q); g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x * S, y * S) : g.moveTo(x * S, y * S))); g.stroke(); }); };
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
    done = true;
    if (mode === 'fritt') fitTf = drawFit(tpl, strokes);
    paint();
    const r = drawScore(tpl, strokes, fitTf), best = Store.getSetting('draw-best') || {};
    const rec = (best[tpl.id] || {})[mode] == null || r.score > best[tpl.id][mode];
    if (rec) { best[tpl.id] = { ...(best[tpl.id] || {}), [mode]: r.score }; Store.setSetting('draw-best', best); }
    Store.updateWords(`rita/${mode}`, [{ key: tpl.id, ok: r.score >= 70 }]);
    Store.addAttempt({ quiz: `rita/${mode}`, title: `${tpl.icon} ${tpl.name} (${DRAW_MODES[mode]})`, at: new Date().toISOString(), score: r.score, total: 100, secs: 0, missed: [] });
    const nextMode = mode === 'spara' ? 'punkter' : mode === 'punkter' ? 'fritt' : null;
    app.querySelector('#dmsg').innerHTML = `<div class="result"><strong>${r.score >= 85 ? '🎨 Snyggt!' : r.score >= 70 ? '👍 Bra!' : '✏️ Övning ger färdighet'}</strong> ${r.score} %
      <br><span class="small">Mallen i rött ligger ovanpå${fitTf && (Math.abs(fitTf.dx) > 1 || Math.abs(fitTf.dy) > 1 || Math.abs(fitTf.s - 1) > 0.03) ? ' – flyttad och storleksanpassad till din teckning, så att det bara är formen och proportionerna som räknas, inte exakt var på rutan du ritade' : ''}. Du täckte ${r.cover} % av mallen och ${r.prec} % av dina streck låg rätt.${rec ? ' 🏆 Nytt rekord i det här läget!' : ''}</span>
      <br><button class="btn" id="dagain">🔁 Rita igen</button>${nextMode && r.score >= 70 ? ` <button class="btn" id="dnext">Nästa steg: ${DRAW_MODES[nextMode]} →</button>` : ''}</div>`;
    app.querySelector('#dagain').onclick = () => playDraw(track, tpl, mode, onBack);
    const nb = app.querySelector('#dnext'); if (nb) nb.onclick = () => playDraw(track, tpl, nextMode, onBack);
    app.querySelector('#ddone').textContent = '🔁 Rita igen';
    aiBlock(r.score);
  };

  // 🤖 Bedömning av Claude (eller annan AI): bild med teckning + mall sida vid sida och en färdig fråga att klistra in i en chatt.
  // Betyget skrivs in här (eller hela svaret klistras in – raden "BETYG: 75" hittas av sig själv) och ersätter den programmatiska poängen om det är högre.
  function aiBlock(progScore) {
    const box = app.querySelector('#dmsg'); if (!box) return;
    const W = 600, H = 600, out = document.createElement('canvas'); out.width = W * 2 + 30; out.height = H + 40;
    const o = out.getContext('2d'); o.fillStyle = '#fff'; o.fillRect(0, 0, out.width, out.height);
    o.fillStyle = '#333'; o.font = 'bold 22px sans-serif'; o.fillText('Min teckning', 10, 28); o.fillText('Mall: ' + tpl.name, W + 40, 28);
    o.strokeStyle = '#999'; o.strokeRect(0, 40, W, H);
    o.save(); o.beginPath(); o.rect(0, 40, W, H); o.clip(); o.strokeStyle = '#2b3a55'; o.lineWidth = 5; o.lineCap = o.lineJoin = 'round';   // bara mina streck, utan mallen ovanpå
    strokes.forEach(st => { o.beginPath(); st.forEach(([x, y], i) => (i ? o.lineTo(x * S, 40 + y * S) : o.moveTo(x * S, 40 + y * S))); o.stroke(); }); o.restore();
    o.fillStyle = '#fff'; o.fillRect(W + 30, 40, W, H); o.strokeRect(W + 30, 40, W, H);
    o.strokeStyle = '#2b3a55'; o.lineWidth = 5; o.lineCap = o.lineJoin = 'round';
    tpl.shapes.forEach(sh => { const p = pathOf(sh); o.beginPath(); p.forEach(([x, y], i) => (i ? o.lineTo(W + 30 + x * S, 40 + y * S) : o.moveTo(W + 30 + x * S, 40 + y * S))); o.stroke(); });
    const place = mode === 'fritt' ? 'Placering och storlek på pappret ska INTE räknas – bara formen och proportionerna.' : 'Placeringen ska följa mallen.';
    const prompt = `Bedöm min teckning av "${tpl.name}" (ritspel, läge: ${DRAW_MODES[mode]}). Bilden visar min teckning till vänster och mallen till höger. ${place}
Ge en poäng 0–100 i steg om 5: form och proportioner 50 %, att alla delar finns med 30 %, igenkännbarhet 20 %. Var konsekvent och rättvis: 70 betyder godkänt, 90+ nästan perfekt.
Svara med högst två meningar om vad som är bra och vad som kan bli bättre, och avsluta med en sista rad exakt i formen: BETYG: <heltal>`;
    box.insertAdjacentHTML('beforeend', `<div class="rnote small" id="aibox"><strong>🤖 Be en AI bedöma</strong> – 1) kopiera bilden, 2) kopiera frågan, 3) klistra in båda i en chatt med Claude, 4) skriv in betyget här.
      <br><button class="btn secondary" id="aiimg">📋 Kopiera bilden</button> <button class="btn secondary" id="aidl">⬇️ Ladda ner bilden</button> <button class="btn secondary" id="aitxt">📝 Kopiera frågan</button>
      <br><input id="aigrade" placeholder="Betyg 0–100 (eller klistra in hela svaret)" size="34"> <button class="btn" id="aisave">Spara betyget</button> <span id="aimsg" class="muted"></span></div>`);
    const msg = t => { const e = app.querySelector('#aimsg'); if (e) e.textContent = t; };
    app.querySelector('#aiimg').onclick = () => out.toBlob(async b => { try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': b })]); msg('✅ Bilden är kopierad – klistra in den i chatten.'); } catch { msg('Kunde inte kopiera – använd Ladda ner bilden i stället.'); } });
    app.querySelector('#aidl').onclick = () => out.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `rita-${tpl.id}.png`; a.click(); });
    app.querySelector('#aitxt').onclick = async () => { try { await navigator.clipboard.writeText(prompt); msg('✅ Frågan är kopierad.'); } catch { msg('Kunde inte kopiera frågan.'); } };
    app.querySelector('#aisave').onclick = () => {
      const txt = app.querySelector('#aigrade').value, m = /BETYG\s*:?\s*(\d{1,3})/i.exec(txt) || /(\d{1,3})\s*%?\s*$/.exec(txt.trim()) || /(\d{1,3})/.exec(txt);
      const sc = m ? Math.min(100, parseInt(m[1], 10)) : NaN; if (!Number.isFinite(sc)) return msg('Skriv ett tal mellan 0 och 100.');
      const best = Store.getSetting('draw-best') || {}, cur = (best[tpl.id] || {})[mode];
      if (cur == null || sc > cur) { best[tpl.id] = { ...(best[tpl.id] || {}), [mode]: sc }; Store.setSetting('draw-best', best); }
      Store.updateWords(`rita/${mode}`, [{ key: tpl.id, ok: sc >= 70 }]);
      Store.addAttempt({ quiz: `rita/${mode}`, title: `${tpl.icon} ${tpl.name} (${DRAW_MODES[mode]}, AI-bedömd)`, at: new Date().toISOString(), score: sc, total: 100, secs: 0, missed: [] });
      app.querySelector('#aisave').disabled = true;
      msg(sc >= 70 ? `🎉 Sparat: ${sc} % – godkänt (kod: ${progScore} %).` : `Sparat: ${sc} % – inte godkänt än (kod: ${progScore} %). Rita igen!`);
    };
  }
  paint();
}
