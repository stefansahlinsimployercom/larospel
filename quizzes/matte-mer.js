// Matte, fler steg i färdighetsträdet: bråk (gånger och delat), kombinatorik och betingad sannolikhet,
// linjens ekvation, talet e, rymdgeometri (volym och ytarea), och en ny gren: linjär algebra (vektorer, matriser,
// determinant, egenvärden och egenvektorer). Alla steg har "🔓 Vad kan jag lösa?" – gärna med oväntade tillämpningar.
// Laddas efter matte.js och matte-algebra2.js. Svaren är tal (som i resten av trädet); task.html visar matriser snyggt.
(() => {
  const m = (window.TRACKS || []).find(t => t.id === 'matte'); if (!m) return;
  const br = id => m.branches.find(b => b.id === id);
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const coin = () => Math.random() < 0.5;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const red = (n, d) => { const g = gcd(n, d); return [n / g, d / g]; };
  const N = n => (n < 0 ? '−' + -n : String(n));                       // −3 med riktigt minustecken
  const dec = (x, d = 2) => x.toFixed(d).replace('.', ',');
  const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
  const nPk = (n, k) => { let p = 1; for (let i = 0; i < k; i++) p *= n - i; return p; };
  const nCk = (n, k) => nPk(n, k) / fact(k);
  const PI = Math.PI, tolR = (x, f = 0.01) => Math.max(0.5, Math.abs(x) * f);   // π = 3,14 eller knappen – båda godkänns

  // Matriser och vektorer: text för loggen, html för uppgiftsrutan
  const mtxT = M => '[' + M.map(row => row.map(N).join(' ')).join('; ') + ']';
  const mtxH = M => `<table class="mtx">${M.map(row => `<tr>${row.map(v => `<td>${N(v)}</td>`).join('')}</tr>`).join('')}</table>`;
  const vecT = v => '(' + v.map(N).join(', ') + ')';
  const mul = (A, B) => A.map(row => B[0].map((_, j) => row.reduce((s, a, k) => s + a * B[k][j], 0)));

  // ---------- Aritmetik: bråk ----------
  br('aritmetik').nodes.push(
    {
      id: 'ar-brak2', name: 'Bråk gånger bråk', req: ['ar-brak'],
      desc: 'Täljare gånger täljare, nämnare gånger nämnare – och förkorta. 2/3 · 3/4 = 6/12 = 1/2. Tips: förkorta korsvis innan du multiplicerar.',
      gen: () => {
        if (coin()) {
          const a = r(1, 5), b = r(a + 1, 9), c = r(1, 5), d = r(c + 1, 9), [p, q] = red(a * c, b * d);
          return { text: `${a}/${b} · ${c}/${d} = □/${q} (förkortat). □ = ?`, answer: p };
        }
        const k = r(2, 9), a = r(1, 4), b = r(a + 1, 7), [p, q] = red(k * a, b);
        return q === 1 ? { text: `${k} · ${a}/${b} = ?`, answer: p } : { text: `${k} · ${a}/${b} = □/${q} (förkortat). □ = ?`, answer: p };
      },
    },
    {
      id: 'ar-brak3', name: 'Bråk delat med bråk', req: ['ar-brak2'],
      desc: 'Att dela med ett bråk är att gånga med det upp-och-nedvända: 3/4 ÷ 1/2 = 3/4 · 2/1 = 3/2. "Hur många halvor ryms i tre fjärdedelar?" – en och en halv.',
      gen: () => {
        const k = r(0, 2);
        if (k === 0) { const n = r(2, 6), d = r(2, 8); return { text: `Hur många ${d === 2 ? 'halvor' : `1/${d}`} ryms i ${n}? (${n} ÷ 1/${d})`, answer: n * d }; }
        const b = r(2, 9), a = r(1, b - 1), d = r(2, 9), c = r(1, d - 1), [p, q] = red(a * d, b * c);
        if (q === 1) return { text: `${a}/${b} ÷ ${c}/${d} = ?`, answer: p };
        return { text: `${a}/${b} ÷ ${c}/${d} = □/${q} (förkortat). □ = ?`, answer: p };
      },
    },
  );

  // ---------- Sannolikhet: kombinatorik och betingad sannolikhet ----------
  br('sannolikhet').nodes.push(
    {
      id: 'sa4', name: 'Multiplikationsprincipen', req: ['sa1'],
      desc: 'Flera val efter varandra: multiplicera antalet möjligheter. 3 tröjor och 4 byxor ger 3 · 4 = 12 klädslar.',
      gen: () => {
        const k = r(0, 2);
        if (k === 0) { const a = r(2, 6), b = r(2, 6); return { text: `${a} tröjor och ${b} byxor: hur många olika klädslar?`, answer: a * b }; }
        if (k === 1) { const a = r(2, 4), b = r(3, 6), c = r(2, 4); return { text: `Menyn: ${a} förrätter, ${b} varmrätter, ${c} efterrätter. Hur många olika trerättersmiddagar?`, answer: a * b * c }; }
        const n = r(2, 4); return { text: `En kod med ${n} siffror (0–9, samma siffra får upprepas). Hur många koder finns?`, answer: 10 ** n };
      },
    },
    {
      id: 'sa5', name: 'Permutationer (ordningen spelar roll)', req: ['sa4'],
      desc: 'n saker i rad kan ordnas på n! = n · (n − 1) · … · 1 sätt. Bara de k första platserna: n · (n − 1) · … (k faktorer).',
      gen: () => {
        if (coin()) { const n = r(3, 7); return { text: `På hur många sätt kan ${n} personer ställa sig i en kö? (${n}!)`, answer: fact(n) }; }
        const n = r(5, 10), k = coin() ? 3 : 2;
        return { text: `${n} löpare tävlar. På hur många sätt kan ${k === 3 ? 'guld, silver och brons' : 'guld och silver'} delas ut?`, answer: nPk(n, k) };
      },
    },
    {
      id: 'sa6', name: 'Kombinationer (ordningen spelar ingen roll)', req: ['sa5'],
      desc: 'Välj k av n utan ordning: (n över k) = n! / (k! · (n − k)!). Dela permutationerna med k! – samma grupp räknades k! gånger.',
      gen: () => {
        const n = r(4, 10), k = r(2, Math.min(4, n - 1));
        const t = pick([`Välj ${k} spelare av ${n} till ett lag`, `Välj ${k} pizzapålägg av ${n}`, `Ta med ${k} av dina ${n} böcker på semestern`, `Välj ${k} personer av ${n} till en kommitté`]);
        return { text: `${t} (ordningen spelar ingen roll). Antal sätt?`, answer: nCk(n, k) };
      },
    },
    {
      id: 'sa7', name: 'Betingad sannolikhet', req: ['sa2'],
      desc: 'P(A | B) = P(A och B) / P(B) – sannolikheten för A när du redan vet att B hänt. Titta bara på de fall där B är sant. Svara i procent, avrunda till heltal.',
      gen: () => {
        const k = r(0, 2);
        if (k === 0) {
          const tot = 10 * r(10, 30), B = 10 * r(3, tot / 10 - 2), AB = r(Math.round(B / 5), Math.round(B * 4 / 5));
          return { text: `Av ${tot} elever cyklar ${B} till skolan. ${AB} av cyklisterna går i nian. P(nian | cyklar) i %?`, answer: Math.round(100 * AB / B), tol: 1 };
        }
        if (k === 1) return pick([
          { text: 'Dra två kort ur en kortlek utan att lägga tillbaka. Första var hjärter. P(andra också hjärter) i %?', answer: Math.round(100 * 12 / 51), tol: 1 },
          { text: 'Två tärningar. Summan är 8. P(minst en sexa | summan 8) i %?', answer: 40, tol: 1 },
          { text: 'Familj med två barn, minst ett är en flicka. P(båda är flickor) i %?', answer: 33, tol: 1 },
        ]);
        const pA = r(2, 8) * 10, pAB = r(1, pA / 10 - 1) * 10;
        return { text: `P(regn) = ${pA} % och P(regn och åska) = ${pAB} %. P(åska | regn) i %?`, answer: Math.round(100 * pAB / pA), tol: 1 };
      },
    },
    {
      id: 'sa8', name: 'Bayes: positivt test', req: ['sa7'],
      desc: 'Ett positivt test betyder mindre än man tror när det man testar för är ovanligt. Tänk 10 000 personer: hur många är sjuka och testar positivt, hur många friska testar ändå positivt? P(sjuk | positiv) = sanna positiva / alla positiva. Svara i procent, avrunda till heltal.',
      gen: () => {
        const prev = pick([0.5, 1, 2, 5, 10]), sens = pick([90, 95, 99]), fp = pick([1, 2, 5, 10]);
        const sick = 10000 * prev / 100, tp = sick * sens / 100, fpos = (10000 - sick) * fp / 100;
        return { text: `${dec(prev, prev % 1 ? 1 : 0)} % har sjukdomen. Testet hittar ${sens} % av de sjuka men ger falskt larm hos ${fp} % av de friska. Du testar positivt – P(sjuk) i %?`, answer: Math.round(100 * tp / (tp + fpos)), tol: 1 };
      },
    },
  );

  // ---------- Analys: linjens ekvation och talet e ----------
  br('analys').nodes.splice(1, 0,
    {
      id: 'an-lin1', name: 'Linjens ekvation y = kx + m', req: ['an0'],
      desc: 'k är lutningen (hur mycket y ökar när x ökar med 1), m är var linjen skär y-axeln (y när x = 0).',
      gen: () => {
        const k = r(-4, 4) || 1, mm = r(-6, 6), t = `y = ${k === 1 ? '' : k === -1 ? '−' : N(k)}x${mm ? (mm < 0 ? ' − ' + -mm : ' + ' + mm) : ''}`, q = r(0, 2);
        if (q === 0) return { text: `${t}. Var skär linjen y-axeln? (y = ?)`, answer: mm };
        if (q === 1) { const x = r(-3, 5); return { text: `${t}. Vad är y när x = ${N(x)}?`, answer: k * x + mm }; }
        return { text: `${t}. Var skär linjen x-axeln? (x = ?, en decimal räcker)`, answer: -mm / k, tol: 0.05 };
      },
    },
    {
      id: 'an-lin2', name: 'Ekvationen ur två punkter', req: ['an-lin1'],
      desc: 'Räkna först k = Δy / Δx. Sätt sedan in en av punkterna i y = kx + m och lös ut m.',
      gen: () => {
        const k = r(-4, 4) || 2, mm = r(-8, 8), x1 = r(-4, 2), x2 = x1 + r(1, 4);
        return { text: `Linjen genom (${N(x1)}, ${N(k * x1 + mm)}) och (${N(x2)}, ${N(k * x2 + mm)}). m = ?`, answer: mm };
      },
    },
    {
      id: 'an-lin3', name: 'Parallella, vinkelräta och skärningspunkter', req: ['an-lin2'],
      desc: 'Parallella linjer har samma k. Vinkelräta linjer: k₁ · k₂ = −1. Skärningspunkt: sätt uttrycken lika och lös ut x.',
      gen: () => {
        const q = r(0, 2);
        if (q === 0) { const k = pick([2, -2, 4, -4, 0.5, -0.5, 1, -1]); return { text: `En linje är vinkelrät mot y = ${k === 1 ? '' : k === -1 ? '−' : dec(k, k % 1 ? 1 : 0).replace('-', '−')}x + 3. Dess k = ? (decimaltal går bra)`, answer: -1 / k, tol: 0.01 }; }
        if (q === 1) { const k = r(-4, 4) || 3, x = r(1, 3), y = r(-5, 8); return { text: `En linje är parallell med y = ${N(k)}x − 1 och går genom (${x}, ${N(y)}). m = ?`, answer: y - k * x }; }
        const x = r(-4, 5), k1 = r(1, 4), k2 = -r(1, 4), m1 = r(-6, 6), m2 = (k1 - k2) * x + m1;
        return { text: `Var skär y = ${k1 === 1 ? '' : k1}x${m1 ? (m1 < 0 ? ' − ' + -m1 : ' + ' + m1) : ''} och y = ${k2 === -1 ? '−' : N(k2)}x${m2 ? (m2 < 0 ? ' − ' + -m2 : ' + ' + m2) : ''}? x = ?`, answer: x };
      },
    },
  );
  br('analys').nodes.push(
    {
      id: 'an-e1', name: 'Talet e', req: ['ar-pot', 'an1'],
      desc: 'e ≈ 2,718 är vad (1 + 1/n)ⁿ närmar sig när n växer – ränta på ränta som räknas oändligt ofta. Det speciella: eˣ är sin egen derivata, och ln är "baklänges-e": ln(eᵃ) = a.',
      gen: () => {
        const q = r(0, 3);
        if (q === 0) { const n = pick([1, 2, 10, 100, 1000]); return { text: `(1 + 1/${n})^${n} = ? (två decimaler)`, answer: (1 + 1 / n) ** n, tol: 0.006 }; }
        if (q === 1) { const a = r(-5, 9); return { text: `ln(e^${a < 0 ? '(' + N(a) + ')' : a}) = ?`, answer: a }; }
        if (q === 2) { const c = r(2, 9), x = pick([0, 0, 1]); return { text: `f(x) = ${c}eˣ. f′(${x}) = ? ${x ? '(två decimaler, e ≈ 2,718)' : ''}`, answer: c * Math.exp(x), tol: x ? 0.02 : 0 }; }
        return { text: 'e med två decimaler = ?', answer: Math.E, tol: 0.006 };
      },
    },
    {
      id: 'an-e2', name: 'e i verkligheten: tillväxt och sönderfall', req: ['an-e1'],
      desc: 'Kontinuerlig tillväxt: N = N₀ · e^(r·t). Fördubblingstid = ln 2 / r ≈ 0,693 / r ("70-regeln": 70 / procent). Sönderfall: N = N₀ · e^(−k·t).',
      gen: () => {
        const q = r(0, 2);
        if (q === 0) { const p = pick([2, 3, 5, 7, 10]); return { text: `Något växer kontinuerligt med ${p} % per år. Fördubblingstid i år? (en decimal)`, answer: Math.log(2) / (p / 100), tol: 0.15 }; }
        if (q === 1) { const N0 = 100 * r(1, 9), p = pick([2, 4, 5, 10]), t = pick([5, 10, 20]); return { text: `${N0} bakterier, tillväxt ${p} % per timme kontinuerligt (e^(${dec(p / 100, 2)}·t)). Hur många efter ${t} timmar? (heltal)`, answer: N0 * Math.exp(p / 100 * t), tol: Math.max(1, N0 * Math.exp(p / 100 * t) * 0.005) }; }
        const T = pick([5, 8, 10, 30]), n = r(1, 3); return { text: `Halveringstiden är ${T} år. Hur många procent finns kvar efter ${T * n} år?`, answer: 100 / 2 ** n, tol: 0.5 };
      },
    },
  );

  // ---------- Geometri: rymdgeometri ----------
  br('geometri').nodes.push(
    {
      id: 'ge7', name: 'Volym: rätblock och kil', req: ['ge2'],
      desc: 'Volym = basytan · höjden (eller längden). Rätblock: l · b · h. En kil (prisma med triangel som bas): (b · h / 2) · l.',
      gen: () => {
        if (coin()) { const l = r(2, 12), b = r(2, 9), h = r(2, 9); return { text: `Rätblock ${l} × ${b} × ${h} cm. Volym i cm³?`, answer: l * b * h }; }
        const b = 2 * r(1, 6), h = r(2, 9), l = r(3, 15);
        return { text: `En kil: triangeln har basen ${b} cm och höjden ${h} cm, kilen är ${l} cm lång. Volym i cm³?`, answer: b * h / 2 * l };
      },
    },
    {
      id: 'ge8', name: 'Ytarea: lådor och kuber', req: ['ge7'],
      desc: 'Ytarea = summan av alla sidoytor – tänk dig att du vecklar ut kartongen. Rätblock: 2(lb + lh + bh). Kub: 6s².',
      gen: () => {
        if (coin()) { const s = r(2, 12); return { text: `En kub med sidan ${s} cm. Ytarea i cm²?`, answer: 6 * s * s }; }
        const l = r(2, 10), b = r(2, 8), h = r(2, 8); return { text: `En låda ${l} × ${b} × ${h} cm (med lock). Ytarea i cm²?`, answer: 2 * (l * b + l * h + b * h) };
      },
    },
    {
      id: 'ge9', name: 'Cylindern', req: ['ge3', 'ge7'],
      desc: 'V = π r² h (cirkelns area gånger höjden). Mantelarea = 2π r h (rulla ut den – en rektangel). Hela ytarean = 2π r² + 2π r h. Avrunda till heltal (π ≈ 3,14 går bra).',
      gen: () => {
        const rr = r(1, 8), h = r(2, 15), q = r(0, 2);
        if (q === 0) { const v = PI * rr * rr * h; return { text: `Cylinder r = ${rr} cm, h = ${h} cm. Volym i cm³?`, answer: v, tol: tolR(v) }; }
        if (q === 1) { const a = 2 * PI * rr * h; return { text: `Cylinder r = ${rr} cm, h = ${h} cm. Mantelarea i cm²?`, answer: a, tol: tolR(a) }; }
        const a = 2 * PI * rr * rr + 2 * PI * rr * h; return { text: `En burk: r = ${rr} cm, h = ${h} cm, med lock och botten. Hela ytarean i cm²?`, answer: a, tol: tolR(a) };
      },
    },
    {
      id: 'ge10', name: 'Kon och pyramid', req: ['ge9'],
      desc: 'Spetsiga kroppar rymmer exakt en tredjedel av motsvarande "rak" kropp: V = basytan · h / 3. Kon: π r² h / 3. Pyramid: b · l · h / 3.',
      gen: () => {
        if (coin()) { const rr = r(1, 6), h = 3 * r(1, 5), v = PI * rr * rr * h / 3; return { text: `Glasstrut (kon): r = ${rr} cm, h = ${h} cm. Volym i cm³?`, answer: v, tol: tolR(v) }; }
        const b = r(2, 10), l = r(2, 10), h = 3 * r(1, 5); return { text: `Pyramid med rektangulär bas ${b} × ${l} m och höjden ${h} m. Volym i m³?`, answer: b * l * h / 3 };
      },
    },
    {
      id: 'ge11', name: 'Klotet (sfären)', req: ['ge9'],
      desc: 'V = 4π r³ / 3 och ytarean A = 4π r² – exakt fyra gånger en storcirkels area. Avrunda till heltal.',
      gen: () => {
        const rr = r(1, 9);
        if (coin()) { const v = 4 * PI * rr ** 3 / 3; return { text: `Ett klot med radien ${rr} cm. Volym i cm³?`, answer: v, tol: tolR(v) }; }
        const a = 4 * PI * rr * rr; return { text: `En boll med radien ${rr} cm. Ytarea i cm²?`, answer: a, tol: tolR(a) };
      },
    },
  );

  // ---------- Ny gren: Linjär algebra ----------
  const eig = () => {   // A = P D P⁻¹ med heltal: egenvektorer (1, t) och (1, t ± 1), egenvärden l1 ≠ l2
    const t = r(-3, 3), s = t + (coin() ? 1 : -1);
    let l1 = r(-3, 6), l2 = r(-3, 6); if (l1 === l2) l2 = l1 + r(1, 3);
    const P = [[1, 1], [t, s]], det = s - t, Pi = [[s / det, -1 / det], [-t / det, 1 / det]];
    const A = mul(mul(P, [[l1, 0], [0, l2]]), Pi).map(row => row.map(v => Math.round(v)));
    return { A, t, l1, l2 };
  };
  m.branches.push({
    id: 'linalg', name: 'Linjär algebra', icon: '🔲',
    nodes: [
      {
        id: 'la1', name: 'Vektorer', req: ['ar-neg'],
        desc: 'En vektor är en pil: (x, y). Addera komponent för komponent; gånger ett tal gångrar båda. Längden |(a, b)| = √(a² + b²).',
        gen: () => {
          const q = r(0, 2), u = [r(-5, 5), r(-5, 5)], v = [r(-5, 5), r(-5, 5)];
          if (q === 0) { const i = r(0, 1); return { text: `u = ${vecT(u)}, v = ${vecT(v)}. ${i ? 'y' : 'x'}-komponenten i u + v?`, answer: u[i] + v[i] }; }
          if (q === 1) { const c = r(2, 4), i = r(0, 1); return { text: `u = ${vecT(u)}. ${i ? 'y' : 'x'}-komponenten i ${c}u − v där v = ${vecT(v)}?`, answer: c * u[i] - v[i] }; }
          const [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]); return { text: `Längden av vektorn ${vecT([coin() ? a : -a, coin() ? b : -b])}?`, answer: c };
        },
      },
      {
        id: 'la2', name: 'Skalärprodukt', req: ['la1'],
        desc: 'u · v = u₁v₁ + u₂v₂ (+ u₃v₃). Blir den 0 är vektorerna vinkelräta.',
        gen: () => {
          const n = coin() ? 2 : 3, u = Array.from({ length: n }, () => r(-5, 6)), v = Array.from({ length: n }, () => r(-5, 6));
          return { text: `${vecT(u)} · ${vecT(v)} = ?`, answer: u.reduce((s, x, i) => s + x * v[i], 0) };
        },
      },
      {
        id: 'la3', name: 'Matris gånger vektor', req: ['la2'],
        desc: 'Steg: ta rad 1 i matrisen "gånger" vektorn (skalärprodukt) – det blir första talet. Rad 2 gånger vektorn blir andra talet.',
        gen: () => {
          const A = [[r(-4, 5), r(-4, 5)], [r(-4, 5), r(-4, 5)]], v = [r(-4, 5), r(-4, 5)], i = r(0, 1), res = A[i][0] * v[0] + A[i][1] * v[1];
          return { text: `A = ${mtxT(A)}, v = ${vecT(v)}. ${i ? 'Andra' : 'Första'} talet i Av?`, html: `<div class="mtxq">A = ${mtxH(A)} &nbsp; v = ${mtxH(v.map(x => [x]))}</div><div>${i ? 'Andra' : 'Första'} talet i <strong>Av</strong>?</div>`, answer: res };
        },
      },
      {
        id: 'la4', name: 'Matris gånger matris', req: ['la3'],
        desc: 'Elementet på rad i, kolumn j i AB = rad i i A gånger kolumn j i B (skalärprodukt). Antalet kolumner i A måste vara lika med antalet rader i B. AB är oftast inte lika med BA!',
        gen: () => {
          const big = coin(), A = big ? [[r(-3, 4), r(-3, 4), r(-3, 4)], [r(-3, 4), r(-3, 4), r(-3, 4)]] : [[r(-4, 5), r(-4, 5)], [r(-4, 5), r(-4, 5)]];
          const B = big ? [[r(-3, 4), r(-3, 4)], [r(-3, 4), r(-3, 4)], [r(-3, 4), r(-3, 4)]] : [[r(-4, 5), r(-4, 5)], [r(-4, 5), r(-4, 5)]];
          const C = mul(A, B), i = r(0, 1), j = r(0, 1);
          return { text: `A = ${mtxT(A)}, B = ${mtxT(B)}. Elementet på rad ${i + 1}, kolumn ${j + 1} i AB?`, html: `<div class="mtxq">A = ${mtxH(A)} &nbsp; B = ${mtxH(B)}</div><div>Elementet på <strong>rad ${i + 1}, kolumn ${j + 1}</strong> i AB?<br><small>Rad ${i + 1} i A gånger kolumn ${j + 1} i B</small></div>`, answer: C[i][j] };
        },
      },
      {
        id: 'la5', name: 'Determinant', req: ['la4'],
        desc: 'det [a b; c d] = ad − bc. Determinanten är hur mycket matrisen förstorar arean. Är den 0 trycker matrisen ihop planet till en linje – och har ingen invers.',
        gen: () => {
          const A = [[r(-5, 6), r(-5, 6)], [r(-5, 6), r(-5, 6)]];
          return { text: `det ${mtxT(A)} = ?`, html: `<div class="mtxq">det ${mtxH(A)} = ?</div>`, answer: A[0][0] * A[1][1] - A[0][1] * A[1][0] };
        },
      },
      {
        id: 'la6', name: 'Egenvärden', req: ['la5'],
        desc: 'Egenvärden λ löser det(A − λI) = 0. För 2×2: λ² − (spåret)·λ + det = 0, där spåret = a + d. Steg: räkna spår och determinant, lös andragradsekvationen. Kontroll: λ₁ + λ₂ = spåret, λ₁ · λ₂ = det.',
        gen: () => {
          const { A, l1, l2 } = eig(), big = coin();
          return { text: `A = ${mtxT(A)}. Det ${big ? 'största' : 'minsta'} egenvärdet?`, html: `<div class="mtxq">A = ${mtxH(A)}</div><div>Det <strong>${big ? 'största' : 'minsta'}</strong> egenvärdet?</div>`, answer: big ? Math.max(l1, l2) : Math.min(l1, l2) };
        },
      },
      {
        id: 'la7', name: 'Egenvektorer', req: ['la6'],
        desc: 'En egenvektor v pekar åt samma håll efter multiplikationen: Av = λv. Steg: ställ upp (A − λI)v = 0 och läs av första raden: (a − λ)·1 + b·y = 0 → y.',
        gen: () => {
          const { A, t, l1 } = eig();
          return { text: `A = ${mtxT(A)} har egenvärdet ${N(l1)}. Egenvektorn (1, y): y = ?`, html: `<div class="mtxq">A = ${mtxH(A)}</div><div>λ = ${N(l1)} är ett egenvärde. Egenvektorn <strong>(1, y)</strong>: y = ?</div>`, answer: t };
        },
      },
    ],
  });

  // ---------- 🔓 Vad kan jag lösa? (även de tidigare algebrastegen) ----------
  const U = (title, problems, example) => ({ title, problems, example });
  const UNL = {
    'ar-brak2': U('Recept, ritningar och rabatter på rabatter', ['Tre fjärdedelar av ett halvt recept', '"Ytterligare 1/3 av på redan halva priset" – vad betalar du egentligen?', 'Sannolikheter i flera steg är bråk gånger bråk'], 'Halva priset och sedan 1/3 rabatt till: 1/2 · 2/3 = 1/3 av ursprungspriset – inte 1/6!'),
    'ar-brak3': U('Hur många ryms?', ['Hur många 3/4-litersflaskor kan fyllas ur 6 liter?', 'Notvärden i musik: hur många åttondelar på en halvnot?', 'Varför "dela med en halv" dubblar'], '6 ÷ 3/4 = 6 · 4/3 = 8 flaskor.'),
    sa4: U('Räkna möjligheter utan att lista dem', ['Hur säker är en PIN-kod?', 'Hur många olika outfits ger garderoben?', 'Varför registreringsskyltar räcker till miljontals bilar'], 'Svenska skyltar ABC 123: 26³ · 10³ ≈ 17,6 miljoner (minus förbjudna kombinationer).'),
    sa5: U('Ordningar och placeringar', ['Bordsplaceringar på ett kalas', 'Varför en kortlek nästan säkert aldrig blandats i samma ordning förut', 'Hur många sätt att packa en spellista'], '52! ≈ 8 · 10⁶⁷ – fler ordningar än det finns atomer på jorden. Din blandning är troligen unik i historien.'),
    sa6: U('Lotto, lag och kombinationer', ['Chansen att vinna på Lotto', 'Hur många matcher spelas i en serie där alla möter alla?', 'Hur många handskakningar på en fest?'], 'Lotto 7 av 35: (35 över 7) = 6 724 520 rader – att köpa en rad ger chansen 1 på 6,7 miljoner.'),
    sa7: U('Ny information ändrar oddsen', ['Väderprognoser: risken för åska om det regnar', 'Monty Hall: byt dörr!', 'Försäkringar och risk efter ålder'], 'Monty Hall: du väljer en av tre dörrar, programledaren öppnar en tom. Byter du vinner du med 2/3 – för hans val ger information.'),
    sa8: U('Bayes – det mest kontraintuitiva i vardagen', ['Vad ett positivt medicinskt test egentligen betyder', 'Varför spamfilter fungerar', 'Varför larm på flygplatser oftast är falska'], 'Sjukdom hos 1 %, test 99 % träffsäkert och 1 % falsklarm: ett positivt svar betyder bara 50 % risk att du är sjuk.'),
    'an-lin1': U('Allt med fast + rörlig kostnad är en linje', ['Taxi: startavgift (m) + pris per km (k)', 'Celsius till Fahrenheit: F = 1,8C + 32', 'Mobilabonnemang, elpris, löner med provision'], 'Celsius → Fahrenheit är en linje med k = 1,8 och m = 32. Var korsar den y = x? Vid −40 – där är grader lika i båda!'),
    'an-lin2': U('Hitta regeln bakom två mätningar', ['Taxametern: två resor räcker för att lista ut startavgift och km-pris', 'Hur snabbt fylls badkaret?', 'Sambandet mellan skostorlek och fotlängd'], 'En taxiresa på 5 km kostade 145 kr och en på 10 km 220 kr. k = 75/5 = 15 kr/km och m = 70 kr i startavgift.'),
    'an-lin3': U('När kommer man ikapp?', ['Brytpunkten där två abonnemang kostar lika', 'När hinner cyklisten ikapp den som gick?', 'Vinkelräta gator och ritningar'], 'Två linjer som skär varandra = två planer som kostar lika just där. Till vänster vinner den ena, till höger den andra.'),
    'an-e1': U('Ränta på ränta i det oändliga', ['Varför banker räknar effektiv ränta', 'Varför eˣ dyker upp i nästan alla naturlagar', 'Sannolikheten att ingen får sin egen julklapp vid julklappslek ≈ 1/e ≈ 37 %'], 'Hemlig tomte med många deltagare: chansen att ingen drar sig själv närmar sig 1/e ≈ 36,8 %.'),
    'an-e2': U('Tillväxt och sönderfall', ['Hur länge tar det att fördubbla sparpengarna? (70-regeln)', 'C-14-datering av ben och trä', 'Smittspridning och koffein i blodet'], 'Koffein har en halveringstid på cirka 5 timmar: kaffet klockan 15 är till en fjärdedel kvar vid 01.'),
    ge7: U('Hur mycket ryms?', ['Hur mycket jord behövs till pallkragen?', 'Hur mycket vatten rymmer poolen?', 'Hur mycket betong går åt till en ramp?'], 'En pallkrage 120 × 80 × 20 cm rymmer 192 liter jord – nästan fyra stora säckar.'),
    ge8: U('Hur mycket material går åt?', ['Hur mycket presentpapper behövs?', 'Varför stora djur fryser mindre (mindre yta per volym)', 'Hur mycket färg till ett helt rum'], 'Hälften så stor kub har en fjärdedel av ytan men bara en åttondel av volymen – därför svalnar små kaffekoppar fortare.'),
    ge9: U('Burkar, rör och tankar', ['Varför burkar ofta är ungefär lika höga som breda (minst plåt per volym)', 'Hur mycket vatten rymmer ett rör?', 'Hur mycket papper är det på en toarulle?'], 'En läskburk på 33 cl med r = 3,3 cm måste vara ungefär 9,6 cm hög.'),
    ge10: U('Strutar och tak', ['Hur mycket glass ryms i struten?', 'Hur mycket sand är det i en sandhög?', 'Cheopspyramidens volym'], 'Cheopspyramiden: 230 × 230 m bas, 146 m hög → cirka 2,6 miljoner m³ sten.'),
    ge11: U('Bollar, planeter och bubblor', ['Hur mycket luft ryms i en fotboll?', 'Varför såpbubblor är runda (minst yta för volymen)', 'Jordens yta och volym'], 'Dubbla radien på en ballong ger 8 gånger så mycket luft – därför blir det så jobbigt att blåsa upp den sista biten.'),
    la1: U('Riktning och styrka', ['Vind och ström: vart driver båten?', 'Krafter i fysiken', 'Rörelse i dataspel – varje figur har en hastighetsvektor'], 'Båten styr 5 km/h norrut men strömmen är 2 km/h österut: (2, 5) – den driver snett.'),
    la2: U('Likhet mellan saker', ['Rekommendationer: hur lika är två användares smak?', 'Arbete i fysik = kraft · sträcka', 'Ljus i 3D-grafik: hur mycket lutar ytan mot lampan?'], 'Spotify och Netflix jämför "smakvektorer" – skalärprodukten (cosinuslikhet) säger hur lika två personer är.'),
    la3: U('Flytta, vrid och skala', ['Varje rotation i ett dataspel är en matris gånger en vektor', 'Bildfilter och färgkorrigering', 'Byta koordinatsystem på en karta'], 'Vrid 90°: [0 −1; 1 0] · (x, y) = (−y, x). Så snurrar spelfigurer.'),
    la4: U('Flera steg i ett', ['Kombinera rotation och förstoring till en enda matris', 'Hur många vägar med två byten mellan stationer?', 'Neuronnät i AI är mest matrismultiplikationer'], 'ChatGPT och andra språkmodeller gör i princip bara enorma matrismultiplikationer – miljarder per ord.'),
    la5: U('Area, volym och om det går att lösa', ['Har ekvationssystemet en entydig lösning?', 'Arean av en parallellogram eller triangel från koordinater', 'Speglar matrisen bilden? (negativ determinant)'], 'Triangel med hörn i (0,0), (4,1), (1,3): arean = |det [4 1; 1 3]| / 2 = 11/2 = 5,5.'),
    la6: U('Det som inte ändrar riktning', ['Googles ursprungliga PageRank är en egenvektor', 'Vilka frekvenser får en bro att svänga (resonans)?', 'Befolkningsmodeller: vart går fördelningen i längden?'], 'Tacoma Narrows-bron 1940 svängde i en egenfrekvens tills den rasade.'),
    la7: U('Huvudriktningar i data', ['Ansiktsigenkänning med "egenansikten"', 'PCA: hitta det viktigaste i stora datamängder', 'Långsiktigt läge i en Markovkedja (väder, trafik)'], 'Modell: soligt i morgon om soligt i dag 80 %, om regn 40 %. Egenvektorn för λ = 1 ger på sikt ⅔ soliga dagar.'),
    al6: U('Huvudräkning med kvadrater', ['31² = 900 + 60 + 1 = 961 i huvudet', 'Varför 1 m² större åt varje håll blir mer än man tror', 'Förenkla uttryck i fysikformler'], '(a + b)² ≠ a² + b²: ett 10 × 10-rum som blir 11 × 11 får 21 m² till – inte 2.'),
    al7: U('Snabba produkter', ['48 · 52 = 50² − 2² = 2 496 i huvudet', 'Faktorisera skillnader mellan kvadrater', 'Rationalisera nämnare med rötter'], '99 · 101 = 100² − 1 = 9 999.'),
    al8: U('Hitta nollställen', ['Förenkla bråk med polynom', 'Lösa andragradsekvationer utan formel', 'Var en kastbana slår i marken'], 'x² − 5x + 6 = (x − 2)(x − 3) – summan 5, produkten 6.'),
    al9: U('Roten ur i praktiken', ['Kvadratisk tomt med given area – hur lång är sidan?', 'Fallhöjd: hur lång tid tar det att falla?', 'Hur långt bort syns horisonten?'], 'En kvadratisk tomt på 900 m² har sidan √900 = 30 m.'),
    al10: U('När blir det noll?', ['När landar en boll?', 'Vid vilket pris blir vinsten noll?', 'Var korsar en kurva x-axeln?'], 'Bollens höjd h = t(20 − 5t): den landar när t = 4 s.'),
    al11: U('Kastbanor och optimering', ['Bromssträcka vid olika hastigheter', 'Största möjliga inhägnad med en given mängd staket', 'Gyllene snittet: x² = x + 1 → x ≈ 1,618'], 'Gyllene snittet är lösningen till x² − x − 1 = 0 – och förhållandet mellan Fibonaccital närmar sig det.'),
    al12: U('Volymer och kurvor av tredje graden', ['Vilken sidlängd ger en låda med en viss volym?', 'Hur ändras volymen när alla mått ökar?', 'Kurvor i datorgrafik (Bézierkurvor)'], 'Varje bokstav i typsnitten på din skärm ritas med tredjegradskurvor.'),
  };
  m.branches.flatMap(b => b.nodes).forEach(n => { if (UNL[n.id] && !n.unlocks) n.unlocks = UNL[n.id]; });
  window.MATTE_MER_UNLOCKS = UNL;
})();
