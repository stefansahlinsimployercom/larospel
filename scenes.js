// Bakgrunder per sida – ritade med SVG ur några få regler och slump, så de ser lite olika ut varje gång.
// Inga bildfiler: allt är text. setScene('hem' | ämnets id | null) anropas från showHome/showTrack.
// Rörelse bara som långsamma CSS-animationer, och aldrig för den som valt "minska rörelse".

const SCENES = (() => {
  const W = 1200, H = 800;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const svg = (inner, defs = '') => `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
  const scatter = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  // Startsidan: ett valv som håller på att öppna sig – ljus strömmar ut ur springan
  function hem() {
    const cx = rnd(780, 900), cy = rnd(380, 440), R = 260, open = rnd(18, 30);
    const bolts = scatter(16, i => { const a = (i / 16) * Math.PI * 2; return `<circle cx="${cx + Math.cos(a) * (R - 22)}" cy="${cy + Math.sin(a) * (R - 22)}" r="7" fill="#9aa6b8"/>`; });
    const spokes = scatter(6, i => { const a = (i / 6) * 180; return `<rect x="${cx - 4}" y="${cy - 70}" width="8" height="140" rx="4" fill="#8592a6" transform="rotate(${a} ${cx} ${cy})"/>`; });
    const dust = scatter(40, () => `<circle cx="${rnd(cx - 420, cx - 40)}" cy="${rnd(cy - 260, cy + 260)}" r="${rnd(1, 3)}" fill="#ffe7a3" opacity="${rnd(.2, .7)}" class="sc-twinkle" style="animation-delay:${rnd(0, 6)}s"/>`);
    return svg(`
      <path d="M${cx - 30} ${cy - R} L${cx - 30} ${cy + R} L${cx - 700} ${cy + 520} L${cx - 700} ${cy - 520} Z" fill="url(#glow)" opacity=".55"/>
      <circle cx="${cx}" cy="${cy}" r="${R + 30}" fill="none" stroke="#c9d1dd" stroke-width="18"/>
      <g transform="translate(${open} 0) skewY(${-open / 6})" transform-origin="${cx + R} ${cy}">
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="#dfe4ec" stroke="#aab4c3" stroke-width="6"/>
        <circle cx="${cx}" cy="${cy}" r="${R - 55}" fill="none" stroke="#c3cbd8" stroke-width="3"/>
        ${bolts}
        <g class="sc-spin" style="transform-origin:${cx}px ${cy}px">${spokes}<circle cx="${cx}" cy="${cy}" r="26" fill="#7d8aa0"/></g>
      </g>
      ${dust}`,
      `<linearGradient id="glow" x1="1" x2="0"><stop offset="0" stop-color="#ffd96b"/><stop offset="1" stop-color="#ffd96b" stop-opacity="0"/></linearGradient>`);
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

  return { hem, geografi, sprak, historia, matte, fysik, zoologi, matlagning, bygg, bluff,
    grammatik: sprak, grannsprak: sprak, vadvisste: historia, fulknep: bluff, meningar: sprak, hurvetvi: fysik, rita: matte, biologi: zoologi, kroppen: zoologi, mekanik: bygg, skamt: bluff, smalltalk: matlagning, spelteori: bluff, algoritmer: matte, webb: bygg, kemi: fysik, ekonomi: matte, samhalle: historia, konturer: geografi, celler: zoologi, vardagsmatte: matte, kedjor: bygg, felsokning: bygg, uppskatta: matte, hogrelagre: geografi };
})();

function setScene(name) {
  let bg = document.getElementById('scene');
  if (!bg) { bg = Object.assign(document.createElement('div'), { id: 'scene' }); bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg); }
  if (bg.dataset.name === (name || '')) return;            // samma sida – låt bakgrunden vara kvar
  bg.dataset.name = name || '';
  bg.innerHTML = SCENES[name] ? SCENES[name]() : '';
  document.body.classList.toggle('has-scene', !!SCENES[name]);
}
