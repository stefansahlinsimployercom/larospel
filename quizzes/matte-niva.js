// Svårighetsnivåer (1 lätt, 2 mellan, 3 svår) för några centrala steg. Nivån styrs av antal rätt i rad (se levelFor i math.js).
// Ingen omskrivning av generatorerna: vi drar uppgifter ur den vanliga generatorn och behåller den första som får rätt nivå.
// Texterna är skrivna från minnet och inte källkontrollerade.
(() => {
  const m = (window.TRACKS || []).find(t => t.id === 'matte'); if (!m) return;
  const all = m.branches.flatMap(b => b.nodes), node = id => all.find(n => n.id === id);
  const lvl = s => (s <= 0 ? 1 : s === 1 ? 2 : 3);
  const minus = t => ((t.text || '').split('=')[0].match(/−/g) || []).length;
  const SCORE = {
    al3: t => { const a = t.eq.L.x, b = t.eq.L.k, c = t.eq.R.k; return (a >= 5) + (b < 0) + (Math.abs(c) > 20); },
    al4: t => { const L = t.eq.L, R = t.eq.R; return (L.x >= 6) + (R.x >= 4) + (R.k > 25); },
    al5: t => { const e = t.eq; return (e.L.m >= 4) + (e.L.ik < 0) + (t.answer > 8); },
    'ar-brak2': t => { const two = /\/\d+ · \d+\//.test(t.text); return !two ? 0 : t.answer < 4 ? 1 : 2; },
    al8: t => Math.min(2, minus(t)),
  };
  Object.keys(SCORE).forEach(id => {
    const n = node(id); if (!n || !n.gen || n.genLevel) return;
    const orig = n.gen, score = SCORE[id];
    n.genLevel = L => { let t; for (let i = 0; i < 60; i++) { t = orig(); let ok = false; try { ok = lvl(score(t)) === L; } catch (e) { ok = true; } if (ok) return t; } return t; };
  });
})();
