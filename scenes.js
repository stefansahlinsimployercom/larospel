// Bakgrunder per sida – ritade med SVG ur några få regler och slump, så de ser lite olika ut varje gång.
// Inga bildfiler: allt är text. setScene('hem' | ämnets id | null) anropas från showHome/showTrack.
// Rörelse bara som långsamma CSS-animationer, och aldrig för den som valt "minska rörelse".

// 🔓 Valvet på startsidan öppnas mer ju mer av spelet man kan (0–1). Riktig andel är liten i ett så stort spel, så kurvan är en kvadratrot: 1 % kunskap ≈ 16 % öppet.
// Testa utseendet: lägg till #vault25 (25 %), #vault0, #vault100 i adressen (eller ?vault=60). #vault utan siffra går tillbaka till riktig andel.
const vaultFrom = h => { const m = String(h || '').match(/vault=?(\d*)/); return m ? (m[1] === '' ? 'real' : Math.min(100, +m[1]) / 100) : undefined; };
window.vaultOverride = (() => { try { const nav = new URL(performance.getEntriesByType('navigation')[0].name); const v = vaultFrom(nav.hash || nav.search); return v === 'real' ? null : v; } catch { return null; } })();
let vaultCache = { t: 0, p: 0.06 };
function vaultP() {
  if (window.vaultOverride != null) return window.vaultOverride;
  try {
    if (typeof Profiles === 'undefined' || !Profiles.active() || typeof kmTotals !== 'function') return 0.06;
    if (Date.now() - vaultCache.t < 10000) return vaultCache.p;
    const t = kmTotals(), p = Math.min(1, Math.sqrt(t.known / Math.max(1, t.total)) * 1.6);
    vaultCache = { t: Date.now(), p: Math.max(0.04, p) }; return vaultCache.p;
  } catch { return 0.06; }
}
window.addEventListener('hashchange', e => { const v = vaultFrom(new URL(e.newURL).hash); if (v === undefined) return; window.vaultOverride = v === 'real' ? null : v; if (typeof setScene === 'function') setScene('hem', true); });
const SCENES = (() => {
  const W = 1200, H = 800;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const svg = (inner, defs = '') => `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
  const scatter = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  // Startsidan: skattkammarens valvdörr står på glänt – guld, ädelstenar och gnistor glimmar i springan
  function hem() {
    const p = vaultP(), cx = rnd(980, 1040), cy = rnd(360, 420), R = 220, open = Math.round(8 + p * 165 + rnd(0, 6));
    const bricks = scatter(14, i => scatter(11, j => `<rect x="${j * 120 - (i % 2) * 60}" y="${i * 60}" width="116" height="56" rx="6" fill="${pick(['#8a5a2b', '#93622f', '#7d5126', '#9a6833'])}" opacity=".55"/>`));
    const coins = scatter(Math.round(12 + p * 100), () => { const x = rnd(10, W - 10), y = rnd(H - 150, H - 50);
      return `<ellipse cx="${x}" cy="${y}" rx="${rnd(14, 22)}" ry="${rnd(6, 9)}" fill="${pick(['#ffd23f', '#f7b801', '#ffe066'])}" stroke="#c98a00" stroke-width="2"/>`; });
    const gems = scatter(Math.round(4 + p * 26), () => { const x = rnd(10, W - 10), y = rnd(H - 160, H - 60), r = rnd(10, 18), c = pick(['#e63946', '#2ec4b6', '#7b2cbf', '#3a86ff', '#06d6a0']);
      return `<polygon points="${x},${y - r} ${x + r},${y} ${x},${y + r} ${x - r},${y}" fill="${c}" stroke="#fff" stroke-width="2" class="sc-twinkle" style="animation-delay:${rnd(0, 5)}s"/>`; });
    const bolts = scatter(16, i => { const v = (i / 16) * Math.PI * 2; return `<circle cx="${cx + Math.cos(v) * (R - 22)}" cy="${cy + Math.sin(v) * (R - 22)}" r="9" fill="#ffe066" stroke="#a86b00" stroke-width="2"/>`; });
    const treasure = scatter(Math.round(p * 9), () => `<text x="${cx - R * 0.7 + rnd(0, R * 1.2)}" y="${cy + 40 + rnd(0, R * 0.7)}" font-size="${rnd(40, 70)}">${pick(['💎', '👑', '🏆', '🪙', '💰', '📿'])}</text>`);
    const spokes = scatter(3, i => `<rect x="${cx - 7}" y="${cy - 80}" width="14" height="160" rx="7" fill="#a86b00" transform="rotate(${i * 60} ${cx} ${cy})"/>`);
    const sparks = scatter(Math.round(18 + p * 60), () => `<path d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z" fill="#fff4b0" transform="translate(${rnd(0, W)} ${rnd(0, H)}) scale(${rnd(.6, 1.8)})" class="sc-twinkle" style="animation-delay:${rnd(0, 6)}s"/>`);
    const torch = x => `<g transform="translate(${x} ${cy - 200})"><rect x="-8" y="0" width="16" height="70" rx="4" fill="#5b3a1a"/><ellipse cx="0" cy="-12" rx="22" ry="34" fill="url(#flame)" class="sc-float"/></g>`;
    return svg(`
      <rect width="${W}" height="${H}" fill="url(#cave)"/>${bricks}
      <rect width="${W}" height="${H}" fill="url(#vign)"/>
      ${torch(rnd(150, 260))}${torch(cx + R + 90)}
      <path d="M${cx - 20} ${cy - R} L${cx - 20} ${cy + R} L${cx - 760} ${cy + 560} L${cx - 760} ${cy - 560} Z" fill="url(#glow)" opacity="${(0.22 + 0.4 * p).toFixed(2)}"/>
      <text x="${rnd(20, 90)}" y="${rnd(300, 420)}" font-size="96" data-hit="kista">🧰</text><text x="${rnd(30, 110)}" y="${rnd(520, 600)}" font-size="70" data-hit="kruka">⚱️</text>
      ${coins}${gems}
      <text x="${rnd(30, 120)}" y="${rnd(160, 240)}" font-size="70" data-hit="kronan">👑</text><text x="${cx - 60}" y="${H - 90}" font-size="60" data-hit="juvel">💎</text><text x="${rnd(150, 400)}" y="${H - 90}" font-size="60" data-hit="pokal">🏆</text><text x="${rnd(500, 750)}" y="${H - 80}" font-size="56" data-hit="mynt">🪙</text>
      <circle cx="${cx}" cy="${cy}" r="${R + 34}" fill="none" stroke="#6b4a1f" stroke-width="26"/>
      <circle cx="${cx}" cy="${cy}" r="${R + 8}" fill="url(#inner)" opacity="${(0.12 + 0.88 * p).toFixed(2)}"/>${treasure}
      <g transform="translate(${open} 0) skewY(${-Math.min(open / 6, 16)})" transform-origin="${cx + R} ${cy}">
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#door)" stroke="#8a5a00" stroke-width="8"/>
        <circle cx="${cx}" cy="${cy}" r="${R - 60}" fill="none" stroke="#c98a00" stroke-width="5"/>
        ${bolts}
        <g class="sc-spin" style="transform-origin:${cx}px ${cy}px">${spokes}<circle cx="${cx}" cy="${cy}" r="30" fill="#ffd23f" stroke="#8a5a00" stroke-width="4"/></g>
      </g>
      ${sparks}`,
      `<radialGradient id="inner"><stop offset="0" stop-color="#fff7c2"/><stop offset=".6" stop-color="#ffd23f"/><stop offset="1" stop-color="#8a5a00"/></radialGradient>
       <linearGradient id="glow" x1="1" x2="0"><stop offset="0" stop-color="#ffd23f"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></linearGradient>
       <linearGradient id="cave" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3d9a4"/><stop offset="1" stop-color="#e0b56a"/></linearGradient>
       <radialGradient id="vign" r=".8"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#4a2c0a" stop-opacity=".45"/></radialGradient>
       <radialGradient id="door" cx=".4" cy=".35"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".6" stop-color="#e9b949"/><stop offset="1" stop-color="#b8860b"/></radialGradient>
       <radialGradient id="flame" cy=".7"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#ff9f1c"/><stop offset="1" stop-color="#e63946" stop-opacity="0"/></radialGradient>`);
  }

  // Skattkarta: pergament, prickad stig mellan öar och ett rött kryss
  function skattkarta() {
    const isl = () => { const x = rnd(80, W - 80), y = rnd(80, H - 80), r = rnd(50, 120);
      const pts = Array.from({ length: 10 }, (_, i) => { const v = i / 10 * Math.PI * 2, rr = r * rnd(.7, 1.2); return `${x + Math.cos(v) * rr},${y + Math.sin(v) * rr * .7}`; }).join(' ');
      return `<polygon points="${pts}" fill="#c9b27a" stroke="#8a6d3b" stroke-width="3"/>`; };
    const pts = Array.from({ length: 6 }, () => [rnd(80, W - 80), rnd(80, H - 80)]);
    const path = 'M' + pts.map(q => q.join(' ')).join(' L');
    const [ex, ey] = pts[pts.length - 1];
    return svg(`<rect width="${W}" height="${H}" fill="#e9d3a0"/><rect width="${W}" height="${H}" filter="url(#paper2)" opacity=".5"/>
      ${scatter(12, () => `<path d="M${rnd(0, W)} ${rnd(0, H)} q20 -10 40 0 t40 0" fill="none" stroke="#3a86ff" stroke-width="3" opacity=".45"/>`)}
      ${scatter(4, isl)}
      <path d="${path}" fill="none" stroke="#8a2b1a" stroke-width="5" stroke-dasharray="4 14" stroke-linecap="round" class="sc-dash"/>
      <g stroke="#d62828" stroke-width="12" stroke-linecap="round"><line x1="${ex - 28}" y1="${ey - 28}" x2="${ex + 28}" y2="${ey + 28}"/><line x1="${ex + 28}" y1="${ey - 28}" x2="${ex - 28}" y2="${ey + 28}"/></g>
      ${scatter(8, () => `<text x="${rnd(0, W)}" y="${rnd(40, H)}" font-size="${rnd(36, 60)}" opacity=".6">${pick(['🏴‍☠️', '⛵', '🦜', '🌴', '🐙', '🧭', '🗝️'])}</text>`)}`,
      `<filter id="paper2"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" seed="${Math.floor(rnd(1, 999))}"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .35  0 0 0 0 .15  0 0 0 .6 0"/></filter>`);
  }
  // Havsdjupet: blågrönt ljus, bubblor, fiskar och tång
  function hav() {
    const weed = () => { const x = rnd(0, W), h = rnd(120, 320);
      return `<path d="M${x} ${H} q30 ${-h / 3} 0 ${-h / 1.5} t0 ${-h / 3}" fill="none" stroke="${pick(['#2a9d8f', '#40916c', '#52b788'])}" stroke-width="${rnd(8, 16)}" stroke-linecap="round" opacity=".8" class="sc-float"/>`; };
    return svg(`<rect width="${W}" height="${H}" fill="url(#sea)"/>
      ${scatter(6, () => `<path d="M${rnd(0, W)} 0 l${rnd(-80, 80)} ${H} l${rnd(60, 140)} 0 Z" fill="#fff" opacity=".07"/>`)}
      ${scatter(14, weed)}
      ${scatter(40, () => `<circle cx="${rnd(0, W)}" cy="${rnd(0, H)}" r="${rnd(3, 14)}" fill="none" stroke="#e0fbfc" stroke-width="2" opacity=".7" class="sc-float" style="animation-delay:${rnd(0, 8)}s"/>`)}
      ${scatter(12, () => `<text x="${rnd(0, W)}" y="${rnd(60, H - 40)}" font-size="${rnd(34, 70)}" opacity=".85" class="sc-float" style="animation-delay:${rnd(0, 8)}s">${pick(['🐠', '🐟', '🐡', '🦑', '🐢', '🦀', '🐚', '🪼', '🐳'])}</text>`)}`,
      `<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#90e0ef"/><stop offset="1" stop-color="#0096c7"/></linearGradient>`);
  }
  // Rymden: ljus pastellrymd (så att texten syns) med stjärnor, planeter och en raket
  function rymd() {
    const planet = () => { const x = rnd(60, W - 60), y = rnd(60, H - 60), r = rnd(30, 90), c = pick(['#ff6b6b', '#ffd166', '#06d6a0', '#a06cd5', '#4cc9f0']);
      return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>${Math.random() < .5 ? `<ellipse cx="${x}" cy="${y}" rx="${r * 1.7}" ry="${r * .35}" fill="none" stroke="#fff" stroke-width="4" opacity=".7" transform="rotate(-20 ${x} ${y})"/>` : ''}`; };
    return svg(`<rect width="${W}" height="${H}" fill="url(#space)"/>
      ${scatter(220, () => `<circle cx="${rnd(0, W)}" cy="${rnd(0, H)}" r="${rnd(1, 3.2)}" fill="${pick(['#7b2cbf', '#3a86ff', '#ffb703'])}" opacity="${rnd(.4, .9)}" class="sc-twinkle" style="animation-delay:${rnd(0, 6)}s"/>`)}
      ${scatter(3, planet)}
      ${scatter(5, () => `<text x="${rnd(0, W)}" y="${rnd(60, H)}" font-size="${rnd(40, 70)}" class="sc-float" style="animation-delay:${rnd(0, 8)}s">${pick(['🚀', '🛸', '🛰️', '☄️', '👩‍🚀', '🌙'])}</text>`)}`,
      `<radialGradient id="space" cx=".3" cy=".3" r="1"><stop offset="0" stop-color="#f1ecff"/><stop offset=".6" stop-color="#cdd3ff"/><stop offset="1" stop-color="#a9b4f5"/></radialGradient>`);
  }
  // Djungeln: lager av stora blad i starka gröna toner, lianer och djur
  function djungel() {
    const leaf = () => { const x = rnd(-50, W + 50), y = rnd(-50, H + 50), s2 = rnd(1, 2.6);
      return `<path d="M0 0 C 30 -50 110 -50 150 0 C 110 50 30 50 0 0 Z M0 0 L150 0" fill="${pick(['#2d6a4f', '#40916c', '#52b788', '#74c69d', '#1b4332'])}" stroke="#081c15" stroke-opacity=".3" transform="translate(${x} ${y}) rotate(${rnd(0, 360)}) scale(${s2})"/>`; };
    return svg(`<rect width="${W}" height="${H}" fill="#d8f3dc"/>${scatter(45, leaf)}
      ${scatter(6, () => { const x = rnd(0, W); return `<path d="M${x} 0 q40 200 -10 400 t20 400" fill="none" stroke="#6b4423" stroke-width="6" opacity=".7"/>`; })}
      ${scatter(9, () => `<text x="${rnd(0, W)}" y="${rnd(60, H)}" font-size="${rnd(40, 70)}">${pick(['🦜', '🐒', '🐸', '🦋', '🐍', '🐆', '🌺', '🦥'])}</text>`)}`);
  }
  // Konfetti: glada färger och serpentiner
  function konfetti() {
    const cs = ['#ff006e', '#fb5607', '#ffbe0b', '#8338ec', '#3a86ff', '#06d6a0'];
    return svg(`<rect width="${W}" height="${H}" fill="#fff7e6"/>
      ${scatter(140, () => { const x = rnd(0, W), y = rnd(0, H); return `<rect x="${x}" y="${y}" width="${rnd(8, 18)}" height="${rnd(4, 9)}" fill="${pick(cs)}" transform="rotate(${rnd(0, 180)} ${x} ${y})" class="sc-float" style="animation-delay:${rnd(0, 8)}s"/>`; })}
      ${scatter(10, () => { const x = rnd(0, W), y = rnd(0, H); return `<path d="M${x} ${y} q30 -30 60 0 t60 0 t60 0" fill="none" stroke="${pick(cs)}" stroke-width="5" stroke-linecap="round"/>`; })}
      ${scatter(8, () => `<text x="${rnd(0, W)}" y="${rnd(60, H)}" font-size="${rnd(40, 64)}">${pick(['🎈', '🎉', '🎊', '😂', '🥳', '🎭'])}</text>`)}`);
  }

  // Geografi: gradnät, kompassros och flyglinjer mellan slumpade punkter
  function geografi() {
    const lines = scatter(13, i => `<line x1="0" y1="${i * 64}" x2="${W}" y2="${i * 64}" stroke="#9cc3d9" stroke-width="1"/>`) +
      scatter(19, i => `<line x1="${i * 66}" y1="0" x2="${i * 66}" y2="${H}" stroke="#9cc3d9" stroke-width="1"/>`);
    const pts = Array.from({ length: 7 }, () => [rnd(60, W - 60), rnd(60, H - 60)]);
    const routes = pts.slice(1).map((p, i) => { const a = pts[i], mx = (a[0] + p[0]) / 2, my = Math.min(a[1], p[1]) - rnd(60, 160);
      return `<path d="M${a[0]} ${a[1]} Q${mx} ${my} ${p[0]} ${p[1]}" fill="none" stroke="#e08a4c" stroke-width="2" stroke-dasharray="6 8" class="sc-dash"/>`; }).join('');
    const dots = pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#e08a4c"/>`).join('');
    const cx = rnd(120, 220), cy = rnd(H - 220, H - 120);
    const rose = scatter(8, i => `<path d="M${cx} ${cy} L${cx - (i % 2 ? 10 : 16)} ${cy - (i % 2 ? 50 : 90)} L${cx} ${cy - (i % 2 ? 60 : 105)} L${cx + (i % 2 ? 10 : 16)} ${cy - (i % 2 ? 50 : 90)} Z" fill="${i % 2 ? '#bcd6e6' : '#6d9fbf'}" transform="rotate(${i * 45} ${cx} ${cy})"/>`);
    return svg(`<rect width="${W}" height="${H}" fill="#eaf4f9"/>${lines}${routes}${dots}<g opacity=".8">${rose}</g>
      <text x="${cx}" y="${cy - 118}" text-anchor="middle" font-size="26" fill="#6d9fbf" font-weight="700">N</text>`);
  }

  // Språk: bokstäver och tecken från många skriftsystem som svävar runt
  function sprak() {
    const glyphs = 'A ß é ñ ç Ж Ф Я 字 语 爱 α β Ω ش ع א ש अ क ü ø å ç ¿ ¡ ю 日 本 ㄱ 한'.split(' ');
    const colors = ['#7a6fd0', '#4f9fd1', '#d0708f', '#4fae8a', '#d39a3f'];
    return svg(`<rect width="${W}" height="${H}" fill="#f5f3fc"/>` + scatter(46, () => {
      const s = rnd(28, 96), x = rnd(0, W), y = rnd(40, H);
      return `<g transform="rotate(${rnd(-25, 25)} ${x} ${y})"><text x="${x}" y="${y}" font-size="${s}" fill="${pick(colors)}" opacity="${rnd(.2, .45)}" font-family="serif" class="sc-float" style="animation-delay:${rnd(0, 8)}s">${pick(glyphs)}</text></g>`;
    }));
  }

  // Historia: pergament (brusfilter), en tidslinje och utspridda föremål från olika epoker
  function historia() {
    const icons = ['🏛️', '⚔️', '🏰', '📜', '⚓', '👑', '🕯️', '🔭', '⚙️', '🗿', '🛡️', '⏳'];
    const y = rnd(H * .55, H * .7);
    const ticks = scatter(12, i => `<line x1="${80 + i * 95}" y1="${y - 12}" x2="${80 + i * 95}" y2="${y + 12}" stroke="#a5835a" stroke-width="3"/>`);
    return svg(`<rect width="${W}" height="${H}" fill="#f3e6cc"/><rect width="${W}" height="${H}" filter="url(#paper)" opacity=".45"/>
      <rect width="${W}" height="${H}" fill="url(#edge)"/>
      <line x1="60" y1="${y}" x2="${W - 60}" y2="${y}" stroke="#a5835a" stroke-width="4"/>${ticks}
      ${scatter(16, () => `<text x="${rnd(40, W - 60)}" y="${rnd(60, H - 40)}" font-size="${rnd(30, 60)}" opacity="${rnd(.12, .25)}">${pick(icons)}</text>`)}`,
      `<filter id="paper"><feTurbulence type="fractalNoise" baseFrequency="${rnd(.6, .9)}" numOctaves="3" seed="${Math.floor(rnd(1, 999))}"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .42  0 0 0 0 .25  0 0 0 .5 0"/></filter>
       <radialGradient id="edge" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#6b4a22" stop-opacity=".25"/></radialGradient>`);
  }

  // Matte: rutat papper med svaga formler och en kurva
  function matte() {
    const f = ['a² + b² = c²', 'π r²', 'x = (−b ± √D) / 2a', 'f′(x)', '∫ f(x) dx', 'y = kx + m', '3 · 4 = 12', '½ b h', 'Σ', '√2', '∞', 'sin v'];
    const grid = scatter(26, i => `<line x1="0" y1="${i * 32}" x2="${W}" y2="${i * 32}" stroke="#bcd0e8"/>`) + scatter(38, i => `<line x1="${i * 32}" y1="0" x2="${i * 32}" y2="${H}" stroke="#bcd0e8"/>`);
    const a = rnd(60, 140), k = rnd(.006, .012), ph = rnd(0, 6);
    const curve = Array.from({ length: 61 }, (_, i) => { const x = i * 20; return `${i ? 'L' : 'M'}${x} ${H / 2 + a * Math.sin(x * k + ph)}`; }).join(' ');
    return svg(`<rect width="${W}" height="${H}" fill="#f7fbff"/>${grid}<path d="${curve}" fill="none" stroke="#5b8fd6" stroke-width="3" opacity=".5"/>`
      + scatter(14, () => `<text x="${rnd(20, W - 200)}" y="${rnd(40, H - 20)}" font-size="${rnd(22, 40)}" fill="#3d5a80" opacity=".22" font-family="serif" font-style="italic">${pick(f)}</text>`));
  }
  // Fysik: atomer med elektronbanor och vågor
  function fysik() {
    const atom = () => { const x = rnd(80, W - 80), y = rnd(80, H - 80), r = rnd(40, 90);
      return `<g opacity=".35">${[0, 60, 120].map(a => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r / 3}" fill="none" stroke="#7a5cc4" stroke-width="2" transform="rotate(${a} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y}" r="7" fill="#d0708f"/></g>`; };
    const wave = y => `<path d="${Array.from({ length: 61 }, (_, i) => `${i ? 'L' : 'M'}${i * 20} ${y + 18 * Math.sin(i * .5)}`).join(' ')}" fill="none" stroke="#4f9fd1" stroke-width="2" opacity=".3"/>`;
    return svg(`<rect width="${W}" height="${H}" fill="#f4f2fb"/>${scatter(5, atom)}${wave(rnd(100, 300))}${wave(rnd(500, 700))}`);
  }
  // Zoologi: blad och tassavtryck
  function zoologi() {
    const leaf = () => { const x = rnd(0, W), y = rnd(0, H), r = rnd(0, 360), s2 = rnd(.6, 1.6);
      return `<path d="M0 0 C 30 -40 90 -40 120 0 C 90 40 30 40 0 0 Z" fill="${pick(['#7fb77e', '#5e9e62', '#a3c98a'])}" opacity=".3" transform="translate(${x} ${y}) rotate(${r}) scale(${s2})"/>`; };
    return svg(`<rect width="${W}" height="${H}" fill="#f1f8ee"/>${scatter(30, leaf)}${scatter(10, () => `<text x="${rnd(0, W)}" y="${rnd(40, H)}" font-size="34" opacity=".18">${pick(['🐾', '🦉', '🦋', '🐞', '🐢'])}</text>`)}`);
  }
  // Matlagning: rutig duk och utspridda råvaror
  function matlagning() {
    const tiles = scatter(15, i => scatter(23, j => (i + j) % 2 ? '' : `<rect x="${j * 54}" y="${i * 54}" width="54" height="54" fill="#f2b8b0" opacity=".35"/>`));
    return svg(`<rect width="${W}" height="${H}" fill="#fff8f4"/>${tiles}${scatter(16, () => `<text x="${rnd(0, W)}" y="${rnd(40, H)}" font-size="${rnd(30, 56)}" opacity=".3">${pick(['🥚', '🧈', '🌾', '🧀', '🍅', '🥛', '🧅', '🫓'])}</text>`)}`);
  }
  // Bygg, kedjor, felsökning: ritning (blueprint) med kugghjul och mått
  function bygg() {
    const grid = scatter(26, i => `<line x1="0" y1="${i * 32}" x2="${W}" y2="${i * 32}" stroke="#ffffff22"/>`) + scatter(38, i => `<line x1="${i * 32}" y1="0" x2="${i * 32}" y2="${H}" stroke="#ffffff22"/>`);
    const gear = () => { const x = rnd(80, W - 80), y = rnd(80, H - 80), r = rnd(30, 70);
      return `<g opacity=".4" class="sc-spin" style="transform-origin:${x}px ${y}px;animation-duration:${rnd(40, 90)}s"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="${r / 3} ${r / 5}"/><circle cx="${x}" cy="${y}" r="${r / 3}" fill="none" stroke="#fff" stroke-width="2"/></g>`; };
    return svg(`<rect width="${W}" height="${H}" fill="#2f5d8c"/>${grid}${scatter(6, gear)}<rect x="${rnd(100, 600)}" y="${rnd(100, 400)}" width="${rnd(200, 400)}" height="${rnd(120, 260)}" fill="none" stroke="#fff" stroke-width="2" opacity=".35" stroke-dasharray="10 6"/>`);
  }
  // Bluffkollen: förstoringsglas och frågetecken
  function bluff() {
    return svg(`<rect width="${W}" height="${H}" fill="#f7f5ef"/>${scatter(30, () => `<text x="${rnd(0, W)}" y="${rnd(40, H)}" font-size="${rnd(30, 90)}" fill="${pick(['#b5893c', '#8a6d3b', '#c44'])}" opacity="${rnd(.08, .2)}" font-family="serif" transform="rotate(${rnd(-20, 20)} ${rnd(0, W)} ${rnd(0, H)})">${pick(['?', '!', '?', '🔍', '❓'])}</text>`)}`);
  }

  return { hem, geografi, sprak, historia, matte, fysik, zoologi, matlagning, bygg, bluff, skattkarta, hav, rymd, djungel, konfetti,
    grammatik: sprak, grannsprak: sprak, vadvisste: skattkarta, fulknep: bluff, meningar: sprak, hurvetvi: skattkarta, rita: matte, biologi: djungel, kroppen: zoologi, mekanik: bygg, skamt: konfetti, smalltalk: konfetti, spelteori: konfetti, algoritmer: matte, webb: bygg, kemi: rymd, ekonomi: matte, samhalle: historia, konturer: skattkarta, celler: hav, vardagsmatte: matte, kedjor: bygg, felsokning: bygg, uppskatta: matte, hogrelagre: rymd };
})();

function setScene(name) {
  let bg = document.getElementById('scene');
  if (!bg) { bg = Object.assign(document.createElement('div'), { id: 'scene' }); bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg); }
  if (bg.dataset.name === (name || '')) return;            // samma sida – låt bakgrunden vara kvar
  bg.dataset.name = name || '';
  bg.innerHTML = SCENES[name] ? SCENES[name]() : '';
  document.body.classList.toggle('has-scene', !!SCENES[name]);
}
