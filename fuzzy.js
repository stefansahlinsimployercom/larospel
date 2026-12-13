// 🔤 Stavningstolerans – delad rutin för alla motorer där man skriver in svar.
// Tre nivåer (inställning 'fuzzy' per spelare): strikt (som förut), snäll, mycket snäll.
// Regler: ord på högst 3 tecken och svar med siffror måste alltid vara exakta; toleransen växer med ordets längd;
// accentskillnader (ä/a, é/e) räknas som "nära". Använder norm() (game.js), Store.
window.Fuzzy = (() => {
  const LEVELS = { strikt: 'Strikt stavning', snall: 'Snäll stavning', mycket: 'Mycket snäll stavning' };
  const level = () => { const v = (typeof Store !== 'undefined' && Store.getSetting('fuzzy')) || 'strikt'; return LEVELS[v] ? v : 'strikt'; };
  // Hur många teckenfel som tillåts för ett svar av viss längd
  const allowed = (len, lvl) => lvl === 'snall' ? (len >= 10 ? 2 : len >= 5 ? 1 : 0) : lvl === 'mycket' ? (len >= 9 ? 3 : len >= 6 ? 2 : len >= 4 ? 1 : 0) : 0;
  // Utan accenter och med å/ä → a, ö → o, så att "jolgraan" och "julgran" jämförs på bokstäverna
  const loose = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/ø/g, 'o').replace(/æ/g, 'ae').replace(/ß/g, 'ss').replace(/\s+/g, ' ').trim();
  // Redigeringsavstånd där ombytta grannbokstäver (t.ex. "ie"/"ei") räknas som ett fel
  function dist(a, b) {
    const n = a.length, m = b.length; if (!n) return m; if (!m) return n;
    let p2 = null, p1 = Array.from({ length: m + 1 }, (_, j) => j);
    for (let i = 1; i <= n; i++) {
      const cur = [i];
      for (let j = 1; j <= m; j++) {
        let v = Math.min(p1[j] + 1, cur[j - 1] + 1, p1[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (p2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
        cur.push(v);
      }
      p2 = p1; p1 = cur;
    }
    return p1[m];
  }
  const exactOnly = s => /\d/.test(s) || [...s].length <= 3;
  // Bedöm ett svar mot ett antal godkända svar (en ruta). Returnerar { tier: 'exact' | 'near' | 'wrong', ans, d }
  function grade(input, answers, lvl = level(), fold = (typeof ansKey === 'function' ? ansKey : norm)) {
    const a = fold(String(input)); if (!a) return { tier: 'wrong', ans: null, d: 99 };
    let best = { tier: 'wrong', ans: null, d: 99 };
    for (const ans of [].concat(answers)) {
      const b = fold(String(ans));
      if (a === b) return { tier: 'exact', ans, d: 0 };
      if (lvl === 'strikt' || exactOnly(b)) continue;
      const la = loose(a), lb = loose(b), d = la === lb ? 0 : dist(la, lb);
      if (d <= allowed([...lb].length, lvl) && d < best.d) best = { tier: 'near', ans, d };
    }
    return best;
  }
  // Hitta det enda svaret i en lista som ligger närmast det man skrev (för skrivlistor där man skriver var som helst).
  // Jämför mot ALLA svar och kräver att det finns en tydlig vinnare – annars räknas inget (skydd mot falska träffar mellan riktiga ord).
  function nearest(input, keys, lvl = level(), fold = norm) {
    if (lvl === 'strikt') return null;
    const a = loose(fold(String(input))); if (!a || exactOnly(a)) return null;
    let bestD = 99, bestK = null, bestL = '', tie = false;
    for (const k of keys) {
      const b = loose(k); if (exactOnly(k)) continue;
      const d = a === b ? 0 : dist(a, b);
      if (d < bestD) { bestD = d; bestK = k; bestL = b; tie = false; } else if (d === bestD && b !== bestL) tie = true;   // samma ord med/utan accent är ingen oavgjord
    }
    if (!bestK || tie || bestD > allowed([...bestK].length, lvl)) return null;
    return { key: bestK, d: bestD };
  }
  // Facit med de bokstäver du missade understrukna i det rätta svaret
  function mark(input, ans) {
    const a = [...loose(norm(input))], b = [...ans];
    const n = a.length, m = b.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === loose(b[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const out = []; let i = 0, j = 0;
    while (j < m) { if (i < n && a[i] === loose(b[j])) { out.push(esc(b[j])); i++; j++; } else if (i < n && L[i + 1][j] >= L[i][j + 1]) i++; else { out.push('<u>' + esc(b[j]) + '</u>'); j++; } }
    return out.join('');
  }
  // Liten väljare för nivån (läggs i spelets verktygsrad). Sparas i inställningen 'fuzzy'.
  const picker = () => `<label class="small fuzzpick" title="Hur noga stavningen ska vara när du skriver svar">🔤 <select class="fuzzsel">${Object.entries(LEVELS).map(([k, v]) => `<option value="${k}" ${k === level() ? 'selected' : ''}>${v}</option>`).join('')}</select></label>`;
  const wire = (root, onChange) => root.querySelectorAll('.fuzzsel').forEach(s => s.onchange = () => { Store.setSetting('fuzzy', s.value); if (onChange) onChange(s.value); });
  return { LEVELS, level, allowed, dist, grade, nearest, mark, picker, wire };
})();
