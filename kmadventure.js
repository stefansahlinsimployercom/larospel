// 🏝️ Äventyrskartan – kunskapskartan som ett landskap att titta runt i.
// Varje ämne är en ö: storleken = hur mycket som finns att lära, grönskan = hur mycket du kan,
// dimman lättar när du lär dig mer, träd = saker du kan, berg = saker kvar, 🔁-fyr = dags att repetera,
// ⛵ = där du spelade senast. Dra för att titta runt, + / − för att zooma, klicka på en ö för att öva.
// Valet mellan äventyrskarta och rutnät sparas (setting kmView). Lindar showKnowledgeMap() i knowledgemap.js.
(() => {
  if (typeof showKnowledgeMap !== 'function') return;
  const T = (sv, en) => { try { return localStorage.getItem('larospel-ui-lang') === 'en' ? en : sv; } catch { return sv; } };
  const base = showKnowledgeMap;

  // Frö per ämne, så att varje ö alltid ser likadan ut
  const seeded = str => { let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296; };
  // Mjuk ö-kontur (Catmull-Rom → Bézier) runt (cx, cy)
  function blob(cx, cy, r, rnd, n = 13, wob = .3) {
    const p = Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, rr = r * (1 - wob / 2 + wob * rnd()); return [cx + rr * Math.cos(a), cy + rr * Math.sin(a) * .78]; });
    let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`;
    for (let i = 0; i < n; i++) {
      const p0 = p[(i - 1 + n) % n], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n];
      d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
    }
    return d + 'Z';
  }
  const mix = (a, b, t) => '#' + [0, 2, 4].map(i => Math.round(parseInt(a.substr(i + 1, 2), 16) * (1 - t) + parseInt(b.substr(i + 1, 2), 16) * t).toString(16).padStart(2, '0')).join('');

  function lastTrackId() {
    try { const at = Store.attempts(); for (let i = at.length - 1; i >= 0; i--) { const q = at[i].quiz || ''; if (q) return q.split('/')[0]; } } catch {}
    return null;
  }

  function landscape(inv) {
    const max = Math.max(1, ...inv.map(x => x.total)), N = inv.length;
    const cols = Math.max(3, Math.ceil(Math.sqrt(N * 1.5))), CW = 250, CH = 230;
    const W = cols * CW + 120, H = Math.ceil(N / cols) * CH + 140;
    const last = lastTrackId();
    const isl = inv.map((x, k) => {
      const rnd = seeded(x.track.id), row = Math.floor(k / cols), col = k % cols;
      const cx = 60 + col * CW + CW / 2 + (row % 2 ? CW / 4 : -CW / 8) + (rnd() - .5) * 50;
      const cy = 70 + row * CH + CH / 2 + (rnd() - .5) * 40;
      const r = 42 + 58 * Math.sqrt(x.total / max);
      const pct = x.total ? (x.known + x.due) / x.total : 0;
      return { x, k, rnd, cx, cy, r, pct };
    });
    // Sjövägar mellan grannöar (i spelordning)
    const routes = isl.slice(1).map((b, i) => { const a = isl[i]; const mx = (a.cx + b.cx) / 2, my = (a.cy + b.cy) / 2 - 30; return `<path d="M${a.cx},${a.cy} Q${mx},${my} ${b.cx},${b.cy}" class="kmaroute"/>`; }).join('');
    const islands = isl.map(({ x, k, rnd, cx, cy, r, pct }) => {
      const land = mix('#b9a67a', '#3f9b4f', Math.min(1, pct * 1.3));
      const knownN = x.known + x.due, left = x.total - knownN;
      const spots = (count, rr) => Array.from({ length: count }, () => { const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * rr; return [cx + d * Math.cos(a), cy + d * Math.sin(a) * .7]; });
      const trees = spots(Math.min(14, Math.ceil(knownN / Math.max(1, x.total / 14))), r * .62)
        .map(([tx, ty]) => `<g class="kmatree"><rect x="${(tx - 1.2).toFixed(1)}" y="${ty.toFixed(1)}" width="2.4" height="6" fill="#6b4a2b"/><circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="5.5" fill="#2e7d32"/></g>`).join('');
      const mounts = spots(Math.min(5, Math.ceil(left / Math.max(1, x.total / 5))), r * .55)
        .map(([mx, my]) => `<path d="M${(mx - 11).toFixed(1)},${(my + 8).toFixed(1)} L${mx.toFixed(1)},${(my - 12).toFixed(1)} L${(mx + 11).toFixed(1)},${(my + 8).toFixed(1)}Z" fill="#8d8a84"/><path d="M${(mx - 4).toFixed(1)},${(my - 4.5).toFixed(1)} L${mx.toFixed(1)},${(my - 12).toFixed(1)} L${(mx + 4).toFixed(1)},${(my - 4.5).toFixed(1)}Z" fill="#fff"/>`).join('');
      const fog = 1 - pct;
      const clouds = fog > .05 ? `<g class="kmafog" opacity="${(fog * .5).toFixed(2)}">${[[-.45, -.3, .4], [.35, -.35, .36], [.1, .3, .42], [-.5, .3, .3], [.55, .2, .32]].map(([dx, dy, s]) =>
        `<ellipse cx="${(cx + dx * r).toFixed(1)}" cy="${(cy + dy * r).toFixed(1)}" rx="${(r * s).toFixed(1)}" ry="${(r * s * .55).toFixed(1)}"/>`).join('')}</g>` : '';
      const beacon = x.due ? `<text x="${(cx + r * .75).toFixed(1)}" y="${(cy - r * .45).toFixed(1)}" font-size="20" class="kmabeacon">🔁</text>` : '';
      const ship = x.track.id === last ? `<text x="${(cx - r - 26).toFixed(1)}" y="${(cy + r * .5).toFixed(1)}" font-size="26" class="kmaship">⛵</text>` : '';
      const label = `${x.track.name} · ${Math.round(pct * 100)}%`;
      return `<g class="kmaisle" data-k="${k}" tabindex="0" role="button" aria-label="${esc(label)}">
        <title>${esc(x.track.name)}: ${T('du kan', 'you know')} ${knownN} ${T('av', 'of')} ${x.total}${x.due ? ` · 🔁 ${x.due} ${T('att repetera', 'to review')}` : ''}</title>
        <path d="${blob(cx, cy + 4, r + 10, seeded(x.track.id + 's'))}" fill="#9fd3e6" opacity=".7"/>
        <path d="${blob(cx, cy, r + 4, seeded(x.track.id + 'b'))}" fill="#ecd9a3"/>
        <path d="${blob(cx, cy, r, seeded(x.track.id + 'l'))}" fill="${land}"/>
        ${mounts}${trees}${clouds}
        <text x="${cx.toFixed(1)}" y="${(cy + 9).toFixed(1)}" text-anchor="middle" font-size="${Math.round(22 + r / 5)}">${x.track.icon}</text>
        <text x="${cx.toFixed(1)}" y="${(cy + r * .78 + 22).toFixed(1)}" text-anchor="middle" class="kmalabel">${esc(label)}</text>
        ${beacon}${ship}</g>`;
    }).join('');
    const compass = `<g transform="translate(${W - 70},70)" class="kmacompass"><circle r="34" fill="#fffdf6" stroke="#2b3a55" stroke-width="2"/>
      <path d="M0,-28 L7,0 L0,28 L-7,0Z" fill="#2b3a55"/><path d="M0,-28 L7,0 L-7,0Z" fill="#c0392b"/><text y="-36" text-anchor="middle" font-size="13" font-weight="700">N</text></g>`;
    const waves = `<pattern id="kmawave" width="80" height="40" patternUnits="userSpaceOnUse"><path d="M5 22 q10 -8 20 0 t20 0" stroke="#ffffff" stroke-opacity=".45" fill="none" stroke-width="2"/><path d="M45 6 q8 -6 16 0" stroke="#ffffff" stroke-opacity=".3" fill="none" stroke-width="1.5"/></pattern>`;
    return { W, H, svg: `<svg class="kmasvg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"><defs>${waves}
      <radialGradient id="kmasea" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#5fb3d9"/><stop offset="1" stop-color="#2d6f9e"/></radialGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#kmasea)"/><rect x="-80" width="${W + 80}" height="${H}" fill="url(#kmawave)" class="kmawaves"/>
      ${routes}${islands}${compass}</svg>` };
  }

  window.showKnowledgeMap = function (...a) {
    const r = base.apply(this, a);
    const grid = app.querySelector('.kmgrid'); if (!grid) return r;
    const view = Store.getSetting('kmView') || 'adv';
    const bar = document.createElement('div');
    bar.className = 'kmaview';
    bar.innerHTML = `<button class="btn ${view === 'adv' ? '' : 'secondary'}" data-v="adv">🏝️ ${T('Äventyrskarta', 'Adventure map')}</button>
      <button class="btn ${view === 'grid' ? '' : 'secondary'}" data-v="grid">▦ ${T('Rutnät', 'Grid')}</button>`;
    grid.before(bar);
    bar.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { Store.setSetting('kmView', b.dataset.v); showKnowledgeMap(); });
    if (view !== 'adv') return r;
    const inv = knowledgeInventory(), L = landscape(inv);
    grid.style.display = 'none';
    const wrap = document.createElement('div');
    wrap.className = 'kmawrap';
    wrap.innerHTML = `<div class="kmahint small">${T('🖱️ Dra för att titta runt · klicka på en ö för att öva · 🌳 = saker du kan, ⛰️ = kvar att utforska, ☁️ dimman lättar när du lär dig, 🔁 = dags att repetera, ⛵ = där du var senast',
      '🖱️ Drag to look around · click an island to practise · 🌳 = things you know, ⛰️ = left to explore, ☁️ the fog lifts as you learn, 🔁 = time to review, ⛵ = where you were last')}</div>
      <div class="kmazoom"><button class="btn secondary" data-z="1.25" title="${T('Zooma in', 'Zoom in')}">＋</button><button class="btn secondary" data-z="0.8" title="${T('Zooma ut', 'Zoom out')}">－</button></div>
      <div class="kmascroll">${L.svg}</div>`;
    grid.after(wrap);
    const sc = wrap.querySelector('.kmascroll'), svg = wrap.querySelector('svg');
    let z = Math.max(.6, Math.min(1, (sc.clientWidth || 800) / L.W * 1.35));
    const setZ = v => { z = Math.max(.35, Math.min(2.5, v)); svg.style.width = (L.W * z) + 'px'; svg.style.height = (L.H * z) + 'px'; };
    setZ(z);
    wrap.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { const cx = sc.scrollLeft + sc.clientWidth / 2, cy = sc.scrollTop + sc.clientHeight / 2, f = +b.dataset.z; setZ(z * f); sc.scrollLeft = cx * f - sc.clientWidth / 2; sc.scrollTop = cy * f - sc.clientHeight / 2; });
    // Dra för att panorera (mus och finger), utan att ett drag räknas som klick
    let drag = null, moved = false;
    sc.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, l: sc.scrollLeft, t: sc.scrollTop }; moved = false; });
    sc.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 5) { moved = true; sc.classList.add('dragging'); } sc.scrollLeft = drag.l - dx; sc.scrollTop = drag.t - dy; });
    const end = () => { drag = null; sc.classList.remove('dragging'); };
    sc.addEventListener('pointerup', end); sc.addEventListener('pointerleave', end);
    const go = el => showTrack(inv[+el.dataset.k].track);
    wrap.querySelectorAll('.kmaisle').forEach(g => {
      g.addEventListener('click', () => { if (!moved) go(g); });
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(g); } });
    });
    // Börja vid skeppet (där du var senast), annars i mitten
    const ship = svg.querySelector('.kmaship');
    requestAnimationFrame(() => {
      if (ship) { const b = ship.getBBox(); sc.scrollLeft = b.x * z - sc.clientWidth / 2; sc.scrollTop = b.y * z - sc.clientHeight / 2; }
    });
    return r;
  };
})();
