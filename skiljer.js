// 🔀 Bara ord som skiljer sig – filter i ordträningen (alla språkpar).
// Idén: om du kan svenska och vill lära dig danska ska du inte lägga tid på de 50–90 % som nästan är likadana (hus/hus, bok/bog),
// utan på de som är helt andra ord (korv/pølse, flicka/pige). Filtret mäter hur lika två ord är (redigeringsavstånd på ord utan accenter,
// med ä/æ, ö/ø/oe, å/aa och kyrilliska bokstäver omskrivna) och tar bort de som liknar varandra för det valda språkparet.
// Nivåer: 'ganska' (ordet skiljer sig tydligt) och 'helt' (nästan inga gemensamma bokstäver). Sparas i inställningen 'diffLevel'.
// Funkar för alla par i spåren med languages (t.ex. spanska ↔ portugisiska, svenska ↔ danska, holländska ↔ tyska, ryska ↔ polska).
// Laddas efter game.js (som anropar diffWords/diffUI/diffWire/diffNote om de finns).
(() => {
  const CYR = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'z', з: 'z', и: 'i', й: 'j', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'c', ш: 's', щ: 's', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'u', я: 'a', і: 'i', ї: 'i', є: 'e' };
  const LEVELS = { '': ['Alla ord', 0], ganska: ['Bara ord som skiljer sig tydligt', 0.45], helt: ['Bara helt olika ord', 0.65] };
  const fold = s => String(s).toLowerCase().split('|')[0].replace(/[а-яёіїє]/g, c => CYR[c]).normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/ø/g, 'o').replace(/æ/g, 'ae').replace(/ł/g, 'l').replace(/ß/g, 'ss').replace(/aa/g, 'a').replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ph/g, 'f').replace(/[^a-z]/g, '');
  const lev = (a, b) => {
    const n = a.length, m = b.length; let p = Array.from({ length: m + 1 }, (_, j) => j);
    for (let i = 1; i <= n; i++) { const c = [i]; for (let j = 1; j <= m; j++) c.push(Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))); p = c; }
    return p[m];
  };
  // 0 = identiska, 1 = inget gemensamt. Bästa paret bland alternativen (snedstreck).
  const distance = (x, y) => {
    const A = String(x).split('/').map(fold).filter(Boolean), B = String(y).split('/').map(fold).filter(Boolean);
    if (!A.length || !B.length) return 1;
    let best = 1; A.forEach(a => B.forEach(b => { const r = lev(a, b) / Math.max(a.length, b.length); if (r < best) best = r; })); return best;
  };
  const level = () => { const v = Store.getSetting('diffLevel'); return LEVELS[v] ? v : ''; };
  window.diffOn = () => level() !== '';
  const cache = new Map();
  // Orden i en kategori som skiljer sig för språkparet (alla ord om filtret är av). Skriftsystem utan latinsk omskrivning (kinesiska) filtreras inte.
  window.diffWords = (track, cat, from, to) => {
    const lv = level(); if (!lv || from === 'zh' || to === 'zh') return cat.words;
    const key = track.id + '|' + cat.id + '|' + from + to + lv + cat.words.length;
    if (!cache.has(key)) cache.set(key, cat.words.filter(w => !(w[from] && w[to]) || distance(w[from], w[to]) >= LEVELS[lv][1]));
    return cache.get(key);
  };
  window.diffUI = () => `<label class="check" title="Hoppa över ord som liknar varandra på de två språken – träna bara det som verkligen skiljer sig">🔀 Ord som skiljer sig: <select id="difflvl">${Object.entries(LEVELS).map(([k, v]) => `<option value="${k}" ${k === level() ? 'selected' : ''}>${v[0]}</option>`).join('')}</select></label>`;
  window.diffWire = (root, rerender) => { const s = root.querySelector('#difflvl'); if (s) s.onchange = () => { Store.setSetting('diffLevel', s.value); rerender(); }; };
  window.diffNote = (track, from, to, box) => {
    if (!diffOn()) return;
    let all = 0, kept = 0;
    track.categories.forEach(c => { if (!c.words.every(w => w[from] && w[to])) return; all += c.words.length; kept += window.diffWords(track, c, from, to).length; });
    if (!all) return;
    const p = document.createElement('p'); p.className = 'small muted';
    p.textContent = `🔀 ${kept} av ${all} ord (${Math.round(100 * kept / all)} %) skiljer sig för det här språkparet – resten är dolda.`;
    box.prepend(p);
  };
})();
