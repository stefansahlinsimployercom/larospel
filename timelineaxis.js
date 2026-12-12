// Historia: 📏 Tidslinje med årtal – klicka på en riktig tidslinje där du tror att händelsen hör hemma.
// Poäng efter hur nära du hamnar, räknat i procent av tidslinjens längd (så det fungerar för både antiken och 1900-talet).
// Laddas efter histapprox.js. Använder EV_MODES, evKey, evPair, selectEvents, shuffle, fmtYear, evInfoHtml, infoBtn, Store, esc, stopTimer.
const AXIS_ROUND = 8;
(() => {   // lägg läget före den gamla tidslinjen (som blir expertläge)
  if (typeof EV_MODES !== 'object') return;
  const all = Object.entries(EV_MODES); Object.keys(EV_MODES).forEach(k => delete EV_MODES[k]);
  all.forEach(([k, v]) => {
    if (k === 'tidslinje') { EV_MODES.axel = '📏 Tidslinje med årtal'; EV_MODES[k] = '↕️ Tidslinje – ordna (expert)'; } else EV_MODES[k] = v;
  });
  if (!EV_MODES.axel) EV_MODES.axel = '📏 Tidslinje med årtal';
})();

// Nivåer: andel av tidslinjens längd
const AXIS_LV = [
  { max: 0.02, p: 10, c: 'ap0', t: '🎯 Mitt i prick!' }, { max: 0.05, p: 7, c: 'ap1', t: '🟢 Nära' },
  { max: 0.10, p: 4, c: 'ap2', t: '🟡 Ganska nära' }, { max: 0.20, p: 1, c: 'ap3', t: '🟠 Rätt trakt' }, { max: Infinity, p: 0, c: 'ap4', t: '🔴 Långt bort' },
];

const AXIS_BONUS = 5;   // pluspoäng för exakt rätt årtal
const AXIS_STEPS = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000];
const AXIS_MINOR = { 1: 0, 2: 1, 5: 1, 10: 2, 20: 5, 25: 5, 50: 10, 100: 20, 200: 50, 250: 50, 500: 100, 1000: 200, 2000: 500 };
const axisStep = (lo, hi) => AXIS_STEPS.find(s => (hi - lo) / s <= 8) || 2000;
function axisTicks(lo, hi) {
  const step = axisStep(lo, hi), ticks = [];
  for (let y = Math.ceil(lo / step) * step; y <= hi; y += step) ticks.push(y);
  return ticks;
}
// Små streck mellan årtalen (utan siffror) så att skalan blir finare
function axisMinorTicks(lo, hi) {
  const step = axisStep(lo, hi), m = AXIS_MINOR[step] || 0, out = [];
  if (!m) return out;
  for (let y = Math.ceil(lo / m) * m; y <= hi; y += m) if (y % step !== 0) out.push(y);
  return out;
}
// Zoomsteg (1–3): efter varje klick zoomas tidslinjen in 5 gånger kring gissningen så att man kan finjustera. Strängare poäng vid zoom.
const axisZoomSteps = () => { const z = parseInt(Store.getSetting('ev-zoom'), 10); return z >= 1 && z <= 3 ? z : 2; };

function playTimelineAxis(track, cat, onlyUnknown, onBack) {
  stopTimer();
  const { events, note } = selectEvents(track, cat, 'axel', onlyUnknown, 1);
  const nRound = typeof evCountFor === 'function' ? (evCountFor('axel') || events.length) : AXIS_ROUND;
  const items = shuffle(events).slice(0, nRound), ZN = axisZoomSteps();
  const ys = cat.events.map(e => e.y), lo0 = Math.min(...ys), hi0 = Math.max(...ys), pad = Math.max(5, Math.round((hi0 - lo0) * 0.06));
  const lo = lo0 - pad, hi = hi0 + pad, span = hi - lo;
  const pos = y => ((y - lo) / span) * 100;
  const title = `${cat.icon} ${cat.name}: Tidslinje med årtal`;
  const res = [];
  let i = 0;
  app.innerHTML = `<button class="back">← Tillbaka</button><h2>${title}${note} <small class="lvl" id="axsc"></small></h2>
    <p class="small">Klicka (eller tryck) på tidslinjen där du tror att händelsen hör hemma. Poängen beror på hur långt ifrån du hamnar – i förhållande till hela tidslinjen.${ZN > 1 ? ` Efter varje klick zoomas tidslinjen in så att du kan finjustera (${ZN} steg; strängare poäng). Ändra under "Zoomsteg" på ämnessidan.` : ''}</p>
    <div class="dots" id="dots"></div><div id="axstage"></div>`;
  app.querySelector('.back').onclick = onBack;
  const stage = app.querySelector('#axstage');
  const dots = () => app.querySelector('#dots').innerHTML = items.map((_, k) => `<span class="fdot ${k < res.length && res[k].bonus ? 'fstar ' : ''}${k < res.length ? res[k].lv.c : k === i ? 'cur' : ''}"></span>`).join('');
  const pts = () => res.reduce((s, r) => s + r.lv.p + r.bonus, 0);
  const axisHtml = (a = lo, b = hi, marks = '') => { const p = y => ((y - a) / (b - a)) * 100; return `<div class="axis" id="axis" role="img" aria-label="Tidslinje">
    <div class="axisline"></div>${axisMinorTicks(a, b).map(t => `<span class="axminor" style="left:${p(t)}%"></span>`).join('')}${axisTicks(a, b).map(t => `<span class="axtick" style="left:${p(t)}%"><i></i><b>${esc(fmtYear(t))}</b></span>`).join('')}
    <div class="axmarks" id="axmarks">${marks}</div></div>`; };
  function show() {
    dots();
    const ev = items[i];
    let wlo = lo, whi = hi, level = 1, cur = null;
    stage.innerHTML = `<div class="geo-ask"><strong>${esc(ev.e)}</strong></div><div class="small axhint" id="axhint">${ZN > 1 ? `Steg 1 av ${ZN}: klicka ungefär var den hör hemma` : ''}</div><div id="axslot"></div><div id="axfeed"></div>`;
    const slot = stage.querySelector('#axslot');
    const draw = (marks = '') => {
      slot.innerHTML = axisHtml(wlo, whi, marks);
      const axis = slot.querySelector('#axis');
      axis.onclick = ev2 => { if (res.length > i) return; click(ev2, axis); };
    };
    const hint = () => { const h = stage.querySelector('#axhint'); if (h) h.innerHTML = level < ZN || cur !== null ? `Steg ${level} av ${ZN}: ${level < ZN ? 'klicka ungefär var den hör hemma' : 'finjustera – klicka där du tror att den ligger'}${level > 1 ? ' <button class="btn" id="axdone" type="button">✔ Klar med gissningen</button>' : ''}` : ''; const b = stage.querySelector('#axdone'); if (b) b.onclick = () => finalize(cur); };
    function click(e, axis) {
      const r = axis.getBoundingClientRect(), g = Math.round(wlo + ((e.clientX - r.left) / r.width) * (whi - wlo));
      if (level < ZN) {   // zooma in 5 gånger kring gissningen (håll fönstret inom hela tidslinjen)
        cur = g; level++;
        const w = Math.max((whi - wlo) / 5, Math.min(whi - wlo, 12));
        let a = g - w / 2, b = g + w / 2;
        if (a < lo) { b += lo - a; a = lo; } if (b > hi) { a -= b - hi; b = hi; }
        wlo = Math.max(lo, Math.round(a)); whi = Math.min(hi, Math.round(b));
        draw(`<span class="axguess" style="left:${((g - wlo) / (whi - wlo)) * 100}%" title="Din gissning hittills">▼</span>`); hint(); return;
      }
      cur = g; finalize(g);
    }
    function finalize(g) {
      if (res.length > i) return;
      wlo = lo; whi = hi; level = ZN;
      draw(); stage.querySelector('#axhint').innerHTML = '';
      const axis = slot.querySelector('#axis');
      axis.onclick = null;
      const frac = Math.abs(g - ev.y) / span, lv = AXIS_LV.find(l => frac <= l.max / ZN), d = Math.abs(g - ev.y);
      const bonus = d === 0 ? AXIS_BONUS : 0;   // ⭐ exakt rätt år
      res.push({ ev, g, d, lv, bonus });
      if (bonus && window.eggExact) window.eggExact(ev);
      const m = stage.querySelector('#axmarks');
      m.innerHTML = `<span class="axguess" style="left:${pos(Math.min(hi, Math.max(lo, g)))}%" title="Din gissning">▼</span><span class="axright ${lv.c}" style="left:${pos(ev.y)}%" title="Rätt år">●</span>`;
      app.querySelector('#axsc').textContent = `${pts()} p`;
      stage.querySelector('#axfeed').innerHTML = `<div class="rnote ${lv.c}"><strong>${bonus ? '⭐ Exakt rätt år!' : lv.t} +${lv.p} p${bonus ? ` +${bonus} bonus` : ''}</strong> – rätt år: <strong>${esc(fmtYear(ev.y))}</strong>, du valde ca ${esc(fmtYear(g))} ${d ? `(${d} år ${g < ev.y ? 'för tidigt' : 'för sent'}).` : ''}
        ${infoBtn(ev.e, evInfoHtml(ev))}<br><button class="btn" id="axnext">${i + 1 < items.length ? 'Nästa →' : 'Se resultatet →'}</button></div>`;
      if (typeof juice === 'function') juice(lv.p >= 7 || bonus > 0, stage.querySelector('.geo-ask'), 0);
      const nb = stage.querySelector('#axnext'); nb.focus();
      nb.onclick = () => { i++; i < items.length ? show() : finish(); };
    }
    draw();
  }
  function finish() {
    dots();
    const base = res.reduce((s, r) => s + r.lv.p, 0), bonus = res.reduce((s, r) => s + r.bonus, 0), total = base + bonus, max = 10 * items.length;
    const share = base / max, grade = share >= 0.8 ? 'ap0' : share >= 0.6 ? 'ap1' : share >= 0.4 ? 'ap2' : share >= 0.2 ? 'ap3' : 'ap4';
    // Mitt i prick (inom 2 % av tidslinjen, strängare vid zoom) räknas som att du kan händelsen
    const hits = res.filter(r => r.lv.p === 10), stars = res.filter(r => r.bonus);
    Store.updateWords(evPair(track, 'axel'), res.map(r => ({ key: evKey(cat, r.ev), ok: r.lv.p === 10 })));
    Store.addAttempt({ quiz: `${track.id}/${cat.id}/axel`, title, at: new Date().toISOString(), score: total, total: max, secs: 0,
      missed: res.filter(r => r.lv.p < 10).map(r => ({ q: r.ev.e, a: fmtYear(r.ev.y) })) });
    // Statistik om hela rundan
    const ds = res.map(r => r.d).sort((a, b) => a - b), avg = Math.round(ds.reduce((s, d) => s + d, 0) / ds.length), med = ds[Math.floor(ds.length / 2)];
    const early = res.filter(r => r.g < r.ev.y).length, late = res.filter(r => r.g > r.ev.y).length;
    const closest = res.reduce((a, b) => (b.d < a.d ? b : a)), farthest = res.reduce((a, b) => (b.d > a.d ? b : a));
    const bias = early > late * 1.5 && early >= 3 ? `Du hamnar oftast för <strong>tidigt</strong> (${early} av ${res.length}).` : late > early * 1.5 && late >= 3 ? `Du hamnar oftast för <strong>sent</strong> (${late} av ${res.length}).` : '';
    const pct = Math.round(avg / span * 100);
    const titleTxt = share >= 0.9 ? '🕰️ Tidsresenär' : share >= 0.75 ? '🏛️ Historiker' : share >= 0.55 ? '📜 Bra känsla för tiden' : share >= 0.35 ? '🧭 På rätt väg' : '🌱 Här finns mycket att upptäcka';
    // Rekord: bästa totalpoäng för just den här kategorin, antalet händelser och zoomnivån (olika upplägg jämförs inte med varandra)
    const rk = `${track.id}/${cat.id}/${items.length}/${ZN}`, recs = Store.getSetting('axrec') || {}, prev = recs[rk];
    const isRec = !prev || total > prev.pts;
    if (isRec) { recs[rk] = { pts: total, avg, at: new Date().toISOString() }; Store.setSetting('axrec', recs); }
    const recTxt = isRec ? (prev ? `🏆 <strong>Nytt rekord!</strong> (förra: ${prev.pts} p)` : '🏆 <strong>Första resultatet på det här upplägget – rekordet är satt!</strong>') : `Rekord på det här upplägget: <strong>${prev.pts} p</strong>`;
    const yrs = n => `${n} år`;
    stage.innerHTML = `<div class="result ${grade}"><strong>${total} poäng</strong> av ${max}${bonus ? ` <span title="Exakt rätt årtal ger ${AXIS_BONUS} bonuspoäng">(inkl. ${bonus} bonus ⭐)</span>` : ''} · ${hits.length} mitt i prick${stars.length ? ` · ${'⭐'.repeat(Math.min(stars.length, 8))} ${stars.length} exakt` : ''}</div>
      <div class="axstats"><p><strong>${titleTxt}</strong> – ${recTxt}</p>
        <p class="small">Du låg i snitt <strong>${yrs(avg)}</strong> fel (${pct} % av tidslinjen), mittvärdet var ${yrs(med)}. ${bias}<br>
        Närmast: ${esc(closest.ev.e)} (${closest.d ? yrs(closest.d) + ' fel' : '⭐ exakt'}). Längst bort: ${esc(farthest.ev.e)} (${yrs(farthest.d)}).</p></div>
      <ul class="aplist">${res.map(r => `<li><span class="apdot ${r.lv.c}"></span> ${r.bonus ? '⭐ ' : ''}${esc(r.ev.e)} – <strong>${esc(fmtYear(r.ev.y))}</strong> <span class="small">(du: ca ${esc(fmtYear(r.g))}${r.d ? `, ${yrs(r.d)} ${r.g < r.ev.y ? 'för tidigt' : 'för sent'}` : ', exakt!'})</span> ${infoBtn(r.ev.e, evInfoHtml(r.ev))}</li>`).join('')}</ul>
      <p><button class="btn" id="axagain">Spela igen</button></p>`;
    stage.querySelector('#axagain').onclick = () => playTimelineAxis(track, cat, onlyUnknown, onBack);
    if (isRec && typeof juice === 'function') try { juice(true, stage.querySelector('.result'), 0); } catch {}
  }
  show();
}
