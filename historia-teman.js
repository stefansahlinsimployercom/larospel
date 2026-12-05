// Historia: varje kategorikort får en egen bakgrund som passar ämnet – kronor för Sverige, kolonner för antiken,
// borgar för medeltiden, stjärnor för rymden, notlinjer för musiken, kakel (azulejos) för Portugal och Brasilien …
// Motiven är små SVG:er (ingen bild laddas ner). Lindar showEventsTrack i history.js.
(() => {
  if (typeof showEventsTrack !== 'function') return;
  const svg = (w, h, body, op = .38) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'><g opacity='${op}'>${body}</g></svg>`)}")`;
  const crown = (x, y, c) => `<path d='M${x} ${y + 14} l2 -12 l6 7 l5 -9 l5 9 l6 -7 l2 12 z' fill='${c}'/>`;
  const column = x => `<rect x='${x}' y='22' width='10' height='50' fill='#c9b48a'/><rect x='${x - 3}' y='18' width='16' height='5' fill='#b39b6c'/><rect x='${x - 3}' y='72' width='16' height='5' fill='#b39b6c'/>`;
  const star = (x, y, r) => `<circle cx='${x}' cy='${y}' r='${r}' fill='#fff'/>`;
  const gear = (x, y, r, c) => `<g transform='translate(${x} ${y})' fill='${c}'>${Array.from({ length: 8 }, (_, i) => `<rect x='-3' y='${-r - 5}' width='6' height='8' transform='rotate(${i * 45})'/>`).join('')}<circle r='${r}'/><circle r='${r / 2.5}' fill='#fff'/></g>`;
  const TH = {
    sverige: ['linear-gradient(135deg,#e8f1fb,#fdf6d8)', svg(120, 80, crown(14, 20, '#e2b007') + crown(50, 12, '#e2b007') + crown(86, 20, '#e2b007') + `<rect y='58' width='120' height='8' fill='#2f6db5' opacity='.5'/>`)],
    antiken: ['linear-gradient(135deg,#faf3e3,#efe2c3)', svg(140, 90, `<path d='M10 18 L70 2 L130 18 Z' fill='#b39b6c'/>` + [18, 44, 70, 96, 122].map(x => column(x - 5)).join(''))],
    medeltid: ['linear-gradient(135deg,#eceef2,#d9dde4)', svg(140, 90, `<path d='M10 90 V30 h12 v-10 h10 v10 h12 v-10 h10 v10 h12 V90 Z M80 90 V40 h10 v-10 h10 v10 h10 v-10 h10 v10 h10 V90 Z' fill='#8a8f9a'/><path d='M30 90 v-22 a8 8 0 0 1 16 0 v22z' fill='#5c616b'/><path d='M66 8 v14 l14 -5 z' fill='#c0392b'/><line x1='66' y1='8' x2='66' y2='30' stroke='#5c616b' stroke-width='2'/>`)],
    modern: ['linear-gradient(135deg,#e6f3f7,#f3f8e9)', svg(100, 100, `<circle cx='50' cy='50' r='40' fill='none' stroke='#3a7ca5' stroke-width='3'/><ellipse cx='50' cy='50' rx='16' ry='40' fill='none' stroke='#3a7ca5' stroke-width='2'/><line x1='10' y1='50' x2='90' y2='50' stroke='#3a7ca5' stroke-width='2'/><path d='M16 32 h68 M16 68 h68' stroke='#3a7ca5' stroke-width='1.5'/>`)],
    upptack: ['linear-gradient(135deg,#eef0fb,#f8f1e4)', svg(110, 90, `<circle cx='34' cy='28' r='3' fill='#7a6ad8'/><circle cx='60' cy='14' r='2' fill='#7a6ad8'/><circle cx='90' cy='30' r='3' fill='#7a6ad8'/><path d='M20 80 L70 40 l8 8 L28 88 z' fill='#8d6e4a'/><circle cx='74' cy='44' r='9' fill='#c9a86a'/>`)],
    uppfinn: ['linear-gradient(135deg,#f3f0ea,#e7ecef)', svg(110, 90, gear(36, 40, 16, '#9aa3ad') + gear(74, 58, 11, '#c2884a'))],
    nobel: ['linear-gradient(135deg,#fdf6dc,#f6e7b5)', svg(90, 100, `<path d='M30 0 L45 40 L60 0' fill='#2f6db5'/><circle cx='45' cy='60' r='28' fill='#e2b007'/><circle cx='45' cy='60' r='20' fill='none' stroke='#fff6cc' stroke-width='3'/>`)],
    sekel20: ['linear-gradient(135deg,#eceff4,#dfe6ee)', svg(140, 80, `<path d='M0 80 V50 h14 V30 h12 v20 h10 V20 h14 v60 M58 80 V40 h18 V80 M84 80 V10 h16 v70 M108 80 V45 h14 v-15 h10 v50' fill='#7b8794'/><rect x='88' y='18' width='4' height='4' fill='#ffd76a'/><rect x='94' y='30' width='4' height='4' fill='#ffd76a'/>`)],
    sporthist: ['linear-gradient(135deg,#eaf6ec,#e4eefb)', svg(140, 70, ['#2f6db5', '#222', '#c0392b', '#e2b007', '#2e8b57'].map((c, i) => `<circle cx='${30 + i * 20}' cy='${i % 2 ? 40 : 26}' r='14' fill='none' stroke='${c}' stroke-width='4'/>`).join(''))],
    rymden: ['linear-gradient(135deg,#1d2440,#3b3170)', svg(120, 90, star(10, 12, 1.5) + star(40, 30, 1) + star(70, 8, 2) + star(100, 25, 1.2) + star(20, 60, 1) + star(55, 75, 1.6) + star(110, 70, 1) + `<circle cx='86' cy='54' r='14' fill='#f0c36d'/><ellipse cx='86' cy='54' rx='24' ry='6' fill='none' stroke='#f7dfa3' stroke-width='2'/>`, .85), true],
    musik: ['linear-gradient(135deg,#fbeef4,#efeafb)', svg(140, 80, [20, 30, 40, 50, 60].map(y => `<line x1='0' y1='${y}' x2='140' y2='${y}' stroke='#9b8bb8' stroke-width='1.2'/>`).join('') + `<ellipse cx='40' cy='50' rx='7' ry='5' fill='#5b3f8c'/><line x1='46' y1='50' x2='46' y2='14' stroke='#5b3f8c' stroke-width='2'/><ellipse cx='80' cy='40' rx='7' ry='5' fill='#5b3f8c'/><line x1='86' y1='40' x2='86' y2='6' stroke='#5b3f8c' stroke-width='2'/><path d='M86 6 q12 6 6 18' stroke='#5b3f8c' stroke-width='2' fill='none'/><ellipse cx='112' cy='55' rx='7' ry='5' fill='#5b3f8c'/><line x1='118' y1='55' x2='118' y2='20' stroke='#5b3f8c' stroke-width='2'/>`)],
    lusofon: ['linear-gradient(135deg,#e9f1fb,#f4f8fd)', svg(60, 60, `<rect width='60' height='60' fill='#f7fbff'/><path d='M30 4 Q44 30 30 56 Q16 30 30 4Z M4 30 Q30 16 56 30 Q30 44 4 30Z' fill='#2a5ea8' opacity='.75'/><circle cx='30' cy='30' r='6' fill='#e2b007'/><rect width='60' height='60' fill='none' stroke='#2a5ea8' stroke-width='2'/>`, .3)],
  };
  // Kategorier med liknande tema
  Object.assign(TH, { sverige2: TH.sverige, antiken2: TH.antiken, varlden2: TH.modern });

  const decorate = track => {
    app.querySelectorAll('.quizzes .card').forEach(c => {
      const name = c.querySelector('strong')?.textContent || '';
      const cat = track.categories.find(k => name.includes(k.name));
      const th = cat && TH[cat.id];
      if (!th || c.dataset.theme) return;
      c.dataset.theme = cat.id;
      c.classList.add('themed');
      if (th[2]) c.classList.add('dark');
      c.style.backgroundImage = `${th[1]}, ${th[0]}`;
    });
  };
  const base = showEventsTrack;
  window.showEventsTrack = function (track, ...a) {
    const r = base.call(this, track, ...a);
    if (track.id === 'historia') {
      decorate(track);
      const box = app.querySelector('.quizzes');
      if (box) new MutationObserver(() => decorate(track)).observe(box, { childList: true });
    }
    return r;
  };
})();
