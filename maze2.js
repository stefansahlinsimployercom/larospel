// 🧭 Politisk labyrint 2: vägarna förgrenar sig på riktigt. Det finns 10 avvägningar men varje väg går genom 7 –
// vilka och i vilken ordning beror på dina val (övre gången tar nästa i listan, undre den sista som är kvar).
// Kartan ritas som en labyrint: din väg, sidogångar du inte tog och några återvändsgränder.
// Laddas efter civics.js och quizzes/samhalle*.js. Ersätter playMaze, mazeResult, mazeVec, mazeRank och mazeMapSvg.
(() => {
  const s = (window.TRACKS || []).find(t => t.id === 'samhalle'); if (!s || !s.maze) return;
  const M = s.maze;
  if (M.forks.length === 7) {
    M.forks.push(
      { e: '🚆', sit: 'Zorbias landsbygd tappar invånare. Ska staten bygga ett dyrt tåg ut till byarna?', opts: [
        { t: 'Ja – bygg tåget med skattepengar så att byarna lever.', cost: 'Dyrt – pengarna kunde gått till annat.', fx: { m: 1, i: 0.5, g: 0.3 } },
        { t: 'Nej – låt folk flytta dit jobben finns.', cost: 'Byar och traditioner dör ut.', fx: { m: -1, f: 0.3 } } ] },
      { e: '📱', sit: 'Lärarna klagar på att eleverna sitter med mobilen hela dagarna.', opts: [
        { t: 'Förbjud mobiler i alla skolor.', cost: 'Mindre frihet för skolor och familjer att välja själva.', fx: { i: 1, f: -0.3 } },
        { t: 'Låt varje skola och familj bestämma.', cost: 'Vissa skolor gör inget alls.', fx: { i: -1 } } ] },
      { e: '🏘️', sit: 'Bostäderna i huvudstaden har blivit för dyra.', opts: [
        { t: 'Staten bygger hyresrätter och reglerar hyrorna.', cost: 'Långa köer och mindre privat byggande.', fx: { m: 1, i: 0.5 } },
        { t: 'Släpp byggreglerna så att det byggs mer.', cost: 'Höga priser ett tag och en stad som förändras snabbt.', fx: { m: -1, f: 0.5, g: -0.3 } } ] },
    );
    const extra = { 'Liberalism': '111', 'Socialdemokrati och socialism': '000', 'Konservatism': '000', 'Grön ideologi': '000', 'Libertarianism': '111' };
    M.ideas.forEach(id => { id.p += extra[id.n] || '000'; });
  }
  const STEPS = 7;
  // Vilka avvägningar möter man? Första är alltid 🍌. Sedan: övre gången (0) → nästa kvar i listan, undre (1) → sista kvar.
  const seq = choices => {
    const left = M.forks.map((_, k) => k).slice(1), out = [0];
    for (let j = 0; j < Math.min(choices.length, STEPS - 1); j++) out.push(choices[j] ? left.pop() : left.shift());
    return out;
  };
  window.mazeSeq = seq;
  const ideaChoices = id => { const c = []; for (let j = 0; j < STEPS; j++) c.push(+id.p[seq(c)[j]]); return c; };
  window.mazeVec = (M2, choices) => {
    const sum = {}, cnt = {}, fs = seq(choices);
    choices.forEach((c, j) => Object.entries(M.forks[fs[j]].opts[c].fx).forEach(([d, v]) => { sum[d] = (sum[d] || 0) + v; cnt[d] = (cnt[d] || 0) + Math.abs(v); }));
    return Object.fromEntries(M.dims.map(d => [d.id, cnt[d.id] ? sum[d.id] / cnt[d.id] : 0]));
  };
  window.mazeRank = (M2, choices) => { const fs = seq(choices); return M.ideas.map(id => ({ id, same: choices.filter((c, j) => +id.p[fs[j]] === c).length })).sort((a, b) => b.same - a.same); };

  // ---- Kartan ----
  const COL = ['#2f6db5', '#c0392b', '#a0782e', '#2e8b57', '#d68910'];
  let seed = 1; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  window.mazeMapSvg = (M2, choices, done) => {
    const DX = 74, DY = 34, X0 = 30, W = X0 + DX * STEPS + 150, H = 300, Y0 = H / 2;
    const pos = cs => { let y = Y0; const p = [[X0, Y0]]; cs.forEach((c, j) => { y += c ? DY : -DY; p.push([X0 + DX * (j + 1), Math.max(18, Math.min(H - 18, y))]); }); return p; };
    // gång med räta vinklar: först halva vägen åt höger, sedan upp/ner, sedan resten
    const elbow = (a, b) => { const mx = (a[0] + b[0]) / 2; return `M${a[0]},${a[1]} H${mx} V${b[1]} H${b[0]}`; };
    const mine = pos(choices);
    let floor = '', lines = '';
    // återvändsgränder och sidogångar – samma utseende för samma väg (seed från valen)
    seed = 7 + choices.reduce((a, c, j) => a + (c + 1) * (j + 3) * 31, 0);
    for (let j = 0; j < STEPS; j++) {
      const a = mine[Math.min(j, mine.length - 1)];
      if (j < choices.length) {
        const other = [a[0] + DX, Math.max(18, Math.min(H - 18, a[1] + (choices[j] ? -DY : DY)))];
        floor += `<path d="${elbow(a, other)}"/>`;
        // den icke valda gången fortsätter en bit och slingrar sig
        const t = [other[0] + DX * 0.45, other[1] + (rnd() < 0.5 ? -1 : 1) * DY * 0.8];
        floor += `<path d="M${other[0]},${other[1]} H${t[0]} V${t[1]}"/>`;
        lines += `<text x="${t[0]}" y="${t[1] + 4}" text-anchor="middle" font-size="11" fill="#9aa">?</text>`;
      }
      // en blindgång här och där
      if (rnd() < 0.6) { const bx = X0 + DX * j + DX * 0.5, by = Y0 + (rnd() - 0.5) * H * 0.8; floor += `<path d="M${bx},${by} h${(rnd() < 0.5 ? -1 : 1) * 22} v${(rnd() < 0.5 ? -1 : 1) * 26}"/>`; }
    }
    for (let j = 0; j < mine.length - 1; j++) floor += `<path d="${elbow(mine[j], mine[j + 1])}"/>`;
    const exitX = X0 + DX * STEPS + 40;
    let g = `<rect width="${W}" height="${H}" rx="14" fill="#23262f"/>`;
    // golv: bred mörk kant (väggar) + ljusare gång
    g += `<g fill="none" stroke-linecap="square" stroke-linejoin="miter"><g stroke="#3a3f4d" stroke-width="22">${floor}</g><g stroke="#565d6e" stroke-width="14">${floor}</g></g>`;
    // idétraditionernas vägar
    if (done) M.ideas.forEach((id, i) => {
      const p = pos(ideaChoices(id)).map(([x, y]) => [x, y + (i - 2) * 2.5]);
      g += `<path d="${p.slice(1).map((b, k) => elbow(p[k], b)).join(' ')} H${exitX - 10}" fill="none" stroke="${COL[i % COL.length]}" stroke-width="2.5" stroke-opacity=".9"/>`;
      g += `<text x="${exitX}" y="${p[p.length - 1][1] + 5}" font-size="12" fill="#fff">${id.e}</text>`;
    });
    // din väg
    if (mine.length > 1) g += `<path d="${mine.slice(1).map((b, k) => elbow(mine[k], b)).join(' ')}${done ? ` H${exitX - 10}` : ''}" fill="none" stroke="#ffcf4a" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`;
    const fs = seq(choices);
    mine.slice(0, Math.min(mine.length, STEPS)).forEach(([x, y], j) => { if (fs[j] != null) g += `<text x="${x}" y="${y - 10}" text-anchor="middle" font-size="15">${M.forks[fs[j]].e}</text>`; });
    const [hx, hy] = mine[mine.length - 1];
    if (!done) g += `<text x="${hx}" y="${hy + 7}" text-anchor="middle" font-size="18">🧍</text>`;
    g += `<text x="${X0 - 14}" y="${Y0 + 5}" font-size="14">🚪</text>` + lines;
    return `<div class="mzmap"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Karta över labyrinten">${g}</svg>
      <div class="small">🟡 = din väg · ? = gångar du inte valde – där väntar andra avvägningar${done ? ' · färgade linjer = vägen varje idétradition hade gått' : ' · ⬆️ övre gången / ⬇️ undre gången'}</div></div>`;
  };

  // ---- Spelet ----
  window.playMaze = function (track, choices, memory = {}) {
    stopTimer();
    const k = choices.length;
    if (k >= STEPS) return window.mazeResult(track, choices);
    const fs = seq(choices), fi = fs[k], f = M.forks[fi];
    app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>🧭 Politisk labyrint <small class="lvl">${k + 1}/${STEPS}</small></h2>
      <p class="legend small">Inga svar är fel. Varje val kostar något – det är just därför det är politik. Dina val avgör vilka gångar – och vilka avvägningar – du möter härnäst.</p>
      ${k ? `<div class="mzpath">${choices.map((c, j) => `<button class="chip" data-j="${j}" title="Gå tillbaka hit">${M.forks[fs[j]].e} ${esc(M.forks[fs[j]].opts[c].t)}</button>`).join('<span>→</span>')}</div>` : ''}
      ${window.mazeMapSvg(M, choices, false)}
      <div class="stsit"><span class="small">I Zorbia</span><div>${f.e} ${esc(f.sit)}</div></div>
      <div class="vopts col">${[0, 1].map(o => `<button class="vopt ${memory[fi] === o ? 'picked' : ''}" data-o="${o}"><span class="small">${o ? '⬇️ Undre gången' : '⬆️ Övre gången'}${memory[fi] === o ? ' · ditt förra val' : ''}</span><br>${esc(f.opts[o].t)}<br><span class="small">Du avstår: ${esc(f.opts[o].cost)}</span></button>`).join('')}</div>`;
    app.querySelector('.back').onclick = () => showCivics(track);
    app.querySelectorAll('.mzpath .chip').forEach(b => b.onclick = () => window.playMaze(track, choices.slice(0, +b.dataset.j), memory));
    app.querySelectorAll('.vopt').forEach(b => b.onclick = () => window.playMaze(track, [...choices, +b.dataset.o], { ...memory, [fi]: +b.dataset.o }));
  };
  const origResult = window.mazeResult;
  window.mazeResult = function (track, choices, prev) {
    origResult(track, choices, prev);
    // Listan "byt ett val": rätt avvägning för varje steg, och ett byte tar dig in i en ny gång
    const fs = seq(choices), memory = Object.fromEntries(choices.map((c, j) => [fs[j], c]));
    app.querySelectorAll('.mzstep').forEach((row, j) => {
      const f = M.forks[fs[j]], o = f.opts[choices[j]];
      row.querySelector('span').innerHTML = `${f.e} ${esc(o.t)} <span class="small">(du avstod: ${esc(o.cost)})</span>`;
      const b = row.querySelector('button'); b.textContent = '🔀 Ta andra gången';
      b.onclick = () => {
        // Följ den nya gången: avvägningar du redan svarat på fylls i, nya får du svara på
        const c = [...choices.slice(0, j), 1 - choices[j]];
        while (c.length < STEPS) { const fi = seq(c)[c.length]; if (memory[fi] == null) break; c.push(memory[fi]); }
        c.length >= STEPS ? window.mazeResult(track, c, prev || window.mazeRank(M, choices)[0].id.n) : window.playMaze(track, c, { ...memory, [fs[j]]: 1 - choices[j] });
        window.scrollTo(0, 0);
      };
    });
    // Baklänges: idétraditionens egen väg
    app.querySelectorAll('.mzideas .chip').forEach(b => b.onclick = () => {
      const id = M.ideas[+b.dataset.i], ic = ideaChoices(id), ifs = seq(ic);
      app.querySelector('#mzrev').innerHTML = `<div class="stammo"><div><strong>${id.e} ${esc(id.n)}</strong> – ”${esc(id.d)}”</div>
        <ol>${ic.map((c, j) => { const f = M.forks[ifs[j]]; return `<li>${f.e} ${esc(f.opts[c].t)} ${memory[ifs[j]] === c ? '✅' : memory[ifs[j]] == null ? '<span class="small">(en gång du aldrig gick)</span>' : ''}</li>`; }).join('')}</ol>
        <div class="small">✅ = samma val som du gjorde. Idétraditionen går delvis andra gångar än du – och möter då andra avvägningar.</div></div>`;
    });
  };
  const civ = window.showCivics;
  if (typeof civ === 'function') window.showCivics = function (track) {
    const r = civ.apply(this, arguments);
    const c = [...app.querySelectorAll('.card')].find(x => /Politisk labyrint/.test(x.textContent));
    if (c) { c.querySelector('small').textContent = `${M.forks.length} avvägningar, ${STEPS} på varje väg – dina val avgör vilka gångar du går → vilken idétradition hamnar du närmast?`; c.onclick = () => window.playMaze(track, []); }
    return r;
  };
})();
