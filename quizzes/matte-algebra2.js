// Matte › Algebra, fortsättning: kvadreringsreglerna, konjugatregeln, faktorisering, x² = a,
// nollproduktmetoden, andragradsekvationer (pq-formeln) och tredjegradsekvationer.
// Svaren är ett tal (som i resten av trädet) – vid två lösningar frågar uppgiften efter en av dem.
(() => {
  const m = (window.TRACKS || []).find(t => t.id === 'matte'); if (!m) return;
  const al = m.branches.find(b => b.id === 'algebra' || /algebra/i.test(b.name)); if (!al) return;
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const coin = () => Math.random() < 0.5;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const sg = (n, first) => (n < 0 ? (first ? '−' : ' − ') + -n : (first ? '' : ' + ') + n);       // +3 → " + 3", −3 → " − 3"
  const co = (n, v, first) => (n === 0 ? '' : (n < 0 ? (first ? '−' : ' − ') : first ? '' : ' + ') + (Math.abs(n) === 1 ? '' : Math.abs(n)) + v);
  const poly2 = (p, q) => `x²${co(p, 'x')}${q ? sg(q) : ''}`;
  const SUP3 = '³';

  al.nodes.push(
    {
      id: 'al6', name: 'Kvadreringsreglerna', req: ['al5'],
      desc: '(a + b)² = a² + 2ab + b² och (a − b)² = a² − 2ab + b². Mittentermen är dubbla produkten – den glöms ofta!',
      gen: () => {
        const a = r(2, 9), plus = coin(), k = r(0, 2);
        const lhs = `(x ${plus ? '+' : '−'} ${a})²`;
        if (k === 0) return { text: `${lhs} = x² ${plus ? '+' : '−'} □x + ${a * a}. □ = ?`, answer: 2 * a };
        if (k === 1) return { text: `${lhs} = x² ${plus ? '+' : '−'} ${2 * a}x + □. □ = ?`, answer: a * a };
        const x = r(1, 6); return { text: `${lhs} när x = ${x}?`, answer: (plus ? x + a : x - a) ** 2 };
      },
    },
    {
      id: 'al7', name: 'Konjugatregeln', req: ['al6'],
      desc: '(a + b)(a − b) = a² − b². Knep i huvudräkning: 51 · 49 = (50 + 1)(50 − 1) = 2500 − 1 = 2499.',
      gen: () => {
        const k = r(0, 2);
        if (k === 0) { const a = r(2, 12); return { text: `(x + ${a})(x − ${a}) = x² − □. □ = ?`, answer: a * a }; }
        if (k === 1) { const a = r(2, 12); return { text: `x² − ${a * a} = (x + □)(x − □). □ = ?`, answer: a }; }
        const base = pick([20, 30, 40, 50, 60, 70, 80, 90, 100]), d = r(1, 4);
        return { text: `${base + d} · ${base - d} = ? (använd konjugatregeln)`, answer: base * base - d * d };
      },
    },
    {
      id: 'al8', name: 'Faktorisera', req: ['al7'],
      desc: 'x² + px + q = (x + a)(x + b) där a + b = p och a · b = q. Leta två tal som ger rätt summa och produkt.',
      gen: () => {
        let a = r(-7, 7), b = r(1, 8); if (!a) a = 2; if (coin()) b = -b;
        return { text: `${poly2(a + b, a * b)} = (x${sg(a)})(x ${b < 0 ? '−' : '+'} □). □ = ?`, answer: Math.abs(b) };
      },
    },
    {
      id: 'al9', name: 'x² = a', req: ['al4'],
      desc: 'x² = 49 har två lösningar: x = 7 och x = −7. Ta roten ur – och glöm inte minuslösningen.',
      gen: () => {
        const x = r(2, 12), k = r(0, 2);
        if (k === 0) return { text: `x² = ${x * x}. Den positiva lösningen?`, answer: x };
        if (k === 1) return { text: `x² = ${x * x}. Den negativa lösningen?`, answer: -x };
        const c = r(2, 5); return { text: `${c}x² = ${c * x * x}. Den positiva lösningen?`, answer: x };
      },
    },
    {
      id: 'al10', name: 'Nollproduktmetoden', req: ['al8', 'al9'],
      desc: 'Om A · B = 0 måste A = 0 eller B = 0. (x − 3)(x + 5) = 0 ger x = 3 eller x = −5. Bryt ut x: x² − 6x = 0 → x(x − 6) = 0.',
      gen: () => {
        const k = r(0, 1);
        if (k === 0) {
          const a = r(-9, 9) || 4; let b = r(-9, 9) || -2; if (b === a) b = a + 3;
          const big = coin();
          return { text: `(x${sg(-a)})(x${sg(-b)}) = 0. Den ${big ? 'största' : 'minsta'} lösningen?`, answer: big ? Math.max(a, b) : Math.min(a, b) };
        }
        const a = (r(2, 9)) * (coin() ? 1 : -1);
        return { text: `x²${co(-a, 'x')} = 0. Den lösning som inte är 0?`, answer: a };
      },
    },
    {
      id: 'al11', name: 'Andragradsekvationer (pq-formeln)', req: ['al10'],
      desc: 'x² + px + q = 0 ger x = −p/2 ± √((p/2)² − q). Är talet under roten negativt finns inga reella lösningar. Kolla gärna: summan av lösningarna = −p, produkten = q.',
      gen: () => {
        let a = r(-8, 8), b = r(-8, 8); if (a === b) b = a + 2;
        const k = r(0, 2), p = -(a + b), q = a * b;
        if (k === 0) return { text: `${poly2(p, q)} = 0. Den största lösningen?`, answer: Math.max(a, b) };
        if (k === 1) return { text: `${poly2(p, q)} = 0. Den minsta lösningen?`, answer: Math.min(a, b) };
        // med en koefficient framför x² – dela först
        const c = r(2, 3);
        return { text: `${c}x²${co(c * p, 'x')}${q ? sg(c * q) : ''} = 0. Den största lösningen? (dela först med ${c})`, answer: Math.max(a, b) };
      },
    },
    {
      id: 'al12', name: 'Tredjegradsekvationer', req: ['al11', 'ar-pot'],
      desc: 'x³ = 27 ger x = 3 (tredjeroten – bara en reell lösning). Saknas konstantterm: bryt ut x och lös andragradsekvationen som blir kvar. En faktor (x − a) betyder lösningen x = a.',
      gen: () => {
        const k = r(0, 3);
        if (k === 0) { const x = r(-5, 5) || 2; return { text: `x${SUP3} = ${sg(x ** 3, true)}. x = ?`, answer: x }; }
        if (k === 1) { const x = r(2, 9); return { text: `x${SUP3} − ${x * x}x = 0. Den största lösningen?`, answer: x }; }
        if (k === 2) {
          let a = r(-6, 6), b = r(-6, 6); if (a === b) b = a + 1; if (!a) a = 3; if (!b) b = -2;
          return { text: `x(${poly2(-(a + b), a * b)}) = 0. Den största lösningen?`, answer: Math.max(a, b, 0) };
        }
        const a = r(1, 6) * (coin() ? 1 : -1), b = r(2, 7);
        return { text: `(x${sg(-a)})(x² − ${b * b}) = 0. Den minsta lösningen?`, answer: Math.min(a, -b) };
      },
    },
  );
})();
