// Matte, runda 13: huvudräkning och snabbräkning, rötter och exponenter, logaritmer, mer linjär algebra
// (matriser, inverser, avbildningar, vektorer, Markovkedjor, egenvärden), trigonometri, mer analys,
// komplexa tal, funktioner, talföljder samt några luckor i statistik, sannolikhet, ränta och likformighet.
// Laddas efter matte-mer2.js. Alla svar är tal (heltal, eller decimaltal med komma) – som i resten av trädet.
(() => {
  const m = (window.TRACKS || []).find(t => t.id === 'matte'); if (!m) return;
  const br = id => m.branches.find(b => b.id === id);
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const coin = () => Math.random() < 0.5;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const nz = (a, b) => { let v = 0; while (!v) v = r(a, b); return v; };
  const shuf = a => a.map(v => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const lcm = (a, b) => a / gcd(a, b) * b;
  const z = x => x || 0;                                                  // gör −0 till 0
  const rd = (x, d = 9) => z(Math.round(x * 10 ** d) / 10 ** d);
  const N = n => (n < 0 ? '−' + -n : String(n));
  const SUPD = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
  const sup = n => String(n).replace(/[0-9-]/g, c => SUPD[c]);
  const sub = n => String(n).replace(/\d/g, c => '₀₁₂₃₄₅₆₇₈₉'[c]);
  const G = n => (Math.abs(n) >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : String(n));
  const D = x => String(rd(x, 6)).replace('.', ',');
  const isP = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  // polynom: pol([2, −3, 5]) → "2x² − 3x + 5"
  const pol = cs => {
    const n = cs.length - 1; let s = '';
    cs.forEach((c, i) => {
      if (!c) return;
      const p = n - i, a = Math.abs(c), body = p === 0 ? String(a) : (a === 1 ? '' : a) + 'x' + (p > 1 ? sup(p) : '');
      s += s ? (c < 0 ? ' − ' : ' + ') + body : (c < 0 ? '−' : '') + body;
    });
    return s || '0';
  };
  const cx = (a, b) => `${a === 0 ? '' : N(a) + ' '}${a === 0 ? (b < 0 ? '−' : '') : b < 0 ? '− ' : '+ '}${Math.abs(b) === 1 ? '' : Math.abs(b)}i`;

  // matriser och vektorer
  const mtxT = M => '[' + M.map(row => row.map(N).join(' ')).join('; ') + ']';
  const mtxH = M => `<table class="mtx">${M.map(row => `<tr>${row.map(v => `<td>${N(v)}</td>`).join('')}</tr>`).join('')}</table>`;
  const vecT = v => '(' + v.map(N).join(', ') + ')';
  const rm = (R, C, lo, hi) => Array.from({ length: R }, () => Array.from({ length: C }, () => r(lo, hi)));
  const mv = (A, v) => A.map(row => row.reduce((s, a, k) => s + a * v[k], 0));
  const det2 = A => A[0][0] * A[1][1] - A[0][1] * A[1][0];
  const det3 = A => A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]);
  const rank = M => {
    const A = M.map(x => x.slice()), R = A.length, C = A[0].length; let rk = 0;
    for (let c = 0; c < C && rk < R; c++) {
      let p = -1; for (let i = rk; i < R; i++) if (Math.abs(A[i][c]) > 1e-9) { p = i; break; }
      if (p < 0) continue;
      [A[rk], A[p]] = [A[p], A[rk]];
      for (let i = rk + 1; i < R; i++) { const f = A[i][c] / A[rk][c]; for (let j = c; j < C; j++) A[i][j] -= f * A[rk][j]; }
      rk++;
    }
    return rk;
  };
  // items: [[namn, matris, ärVektor?], …] + frågan → { text, html }
  const mq = (items, q) => ({
    text: items.map(([n, M, v]) => `${n} = ${v ? vecT(M) : mtxT(M)}`).join(', ') + '. ' + q,
    html: `<div class="mtxq">${items.map(([n, M, v]) => `${n} = ${mtxH(v ? M.map(x => [x]) : M)}`).join(' &nbsp; ')}</div><div>${q}</div>`,
  });
  const T = (id, name, req, desc, gen) => ({ id, name, req, desc, gen });
  const addTo = (id, nodes) => { const b = br(id); if (b) b.nodes.push(...nodes); };
  const addBranch = (after, b) => { const i = m.branches.findIndex(x => x.id === after); m.branches.splice(i < 0 ? m.branches.length : i + 1, 0, b); };

  // =====================================================================================
  // 🧠 Huvudräkning
  // =====================================================================================
  addBranch('aritmetik', {
    id: 'huvud', name: 'Huvudräkning', icon: '🧠',
    nodes: [
      T('ar-tabell2', 'Multiplikation 11–20', ['ar-tabell'],
        'Tabellen fortsätter till 20 · 20. Dela upp: 14 · 17 = 14 · 10 + 14 · 7 = 140 + 98 = 238. Eller räkna (10 + 4) · (10 + 7) = 100 + 70 + 40 + 28. Ju oftare du tränar, desto fler produkter bara "sitter".',
        () => { const a = r(11, 20), b = r(11, 20); return { text: `${a} · ${b}`, answer: a * b }; }),
      T('hu-gange', 'Tiotal gånger ensiffrigt', ['ar-tabell'],
        'Dela upp tvåsiffriga tal i tiotal och ental: 27 · 6 = 20 · 6 + 7 · 6 = 120 + 42 = 162. Räkna tiotalen först – då har du redan det mesta av svaret.',
        () => { const a = r(12, 29), b = r(3, 9); return { text: `${a} · ${b}`, answer: a * b }; }),
      T('hu-div2', 'Division med större tal', ['ar-div'],
        'Fråga dig: hur många gånger ryms divisorn? 288 / 12: 10 gånger blir 120, 20 gånger 240, 24 gånger 288. Använd multiplikation baklänges och dela upp i delar: 288 = 240 + 48, och 240 / 12 = 20, 48 / 12 = 4.',
        () => {
          if (coin()) { const b = r(11, 20), q = r(5, 20); return { text: `${b * q} / ${b}`, answer: q }; }
          const b = r(3, 9), q = r(12, 60); return { text: `${b * q} / ${b}`, answer: q };
        }),
      T('hu-rest', 'Division med rest', ['hu-div2'],
        'Alla divisioner går inte jämnt. 47 / 6: 6 går 7 gånger (6 · 7 = 42) och det blir 5 över. Kvoten är 7 och resten är 5. Kontroll: 7 · 6 + 5 = 47. Resten är alltid mindre än divisorn.',
        () => {
          const b = r(3, 12), q = r(4, 30), rest = r(1, b - 1), a = b * q + rest;
          return coin() ? { text: `${a} / ${b}: hur många hela gånger ryms ${b} i ${a}? (kvoten)`, answer: q } : { text: `${a} / ${b}: vad blir resten?`, answer: rest };
        }),
      T('hu-kvadrat', 'Kvadrater upp till 25', ['ar-tabell2', 'ar-pot'],
        'Kvadrater är byggstenar för mycket annat. Lär dig 11²–25² utantill – t.ex. 13² = 169, 15² = 225, 17² = 289, 25² = 625. Tips: n² = (n − 1)² + (n − 1) + n, så 14² = 13² + 13 + 14 = 196.',
        () => { const n = r(11, 25); return { text: `${n}²`, answer: n * n }; }),
      T('hu-trick', 'Knep: ×11, ×9, ×5, ×25, ×50, ×99', ['ar-tabell2'],
        '×11: lägg talet och ett tiotal-skifte: 23 · 11 = 230 + 23 = 253. ×9: gånger 10 minus talet: 7 · 9 = 70 − 7. ×5: gånger 10, dela med 2. ×25: dela med 4, gånger 100. ×50: halvera, gånger 100. ×99: gånger 100 minus talet.',
        () => {
          const t = r(0, 5);
          if (t === 0) { const a = r(12, 99); return { text: `${a} · 11`, answer: a * 11 }; }
          if (t === 1) { const a = r(12, 70); return { text: `${a} · 9`, answer: a * 9 }; }
          if (t === 2) { const a = r(12, 98); return { text: `${a} · 5`, answer: a * 5 }; }
          if (t === 3) { const a = 4 * r(3, 30); return { text: `${a} · 25`, answer: a * 25 }; }
          if (t === 4) { const a = 2 * r(6, 49); return { text: `${a} · 50`, answer: a * 50 }; }
          const a = r(3, 25); return { text: `${a} · 99`, answer: a * 99 };
        }),
      T('hu-fem', 'Kvadrat på tal som slutar på 5', ['hu-kvadrat'],
        'Ett tal som slutar på 5: ta tiotalet n, räkna n · (n + 1) och sätt 25 efter. 35²: 3 · 4 = 12 → 1225. 85²: 8 · 9 = 72 → 7225. Det funkar eftersom (10n + 5)² = 100n(n + 1) + 25.',
        () => { const n = 10 * r(1, 9) + 5; return { text: `${n}²`, answer: n * n }; }),
      T('hu-konj', 'Konjugatknepet: 47 · 53', ['hu-kvadrat'],
        'Ligger två tal lika långt från ett "runt" tal gäller (m − d)(m + d) = m² − d². 47 · 53 = 50² − 3² = 2500 − 9 = 2491. Ett av de snyggaste huvudräkningsknepen – det är konjugatregeln från algebran.',
        () => {
          const big = r(0, 3) === 0, mm = big ? pick([15, 25, 35, 45]) : 10 * r(2, 9), d = r(1, big ? 4 : 6);
          return { text: `${mm - d} · ${mm + d}`, answer: mm * mm - d * d };
        }),
      T('hu-overslag', 'Överslagsräkning', ['hu-gange'],
        'Avrunda först, räkna sedan: 48 · 31 ≈ 50 · 30 = 1 500. Överslag används för att kolla att ett svar är rimligt – om kalkylatorn säger 14 880 vet du direkt att det är fel eller rätt storleksordning. Här ska du avrunda exakt enligt anvisningen.',
        () => {
          if (coin()) {
            let a, b; do { a = r(12, 98); } while (a % 10 === 5); do { b = r(12, 98); } while (b % 10 === 5);
            return { text: `Avrunda båda talen till närmaste tiotal: ${a} · ${b} ≈ ?`, answer: Math.round(a / 10) * 10 * (Math.round(b / 10) * 10) };
          }
          const ok = () => { let x; do { x = r(120, 980); } while (x % 100 >= 45 && x % 100 <= 55); return x; };
          const a = ok(), b = ok(), c = ok();
          return { text: `Avrunda till närmaste hundratal: ${a} + ${b} + ${c} ≈ ?`, answer: [a, b, c].reduce((s, x) => s + Math.round(x / 100) * 100, 0) };
        }),
      T('hu-proc', 'Procent i huvudet', ['ar-proc'],
        '10 % = dela med 10. 5 % = hälften av 10 %. 15 % = 10 % + 5 %. 25 % = en fjärdedel. 30 % = 3 · 10 %. Exempel: 15 % av 80 → 10 % är 8, 5 % är 4, alltså 12. Bygg upp valfri procent av 10 %-bitar.',
        () => { const p = pick([5, 10, 15, 20, 25, 30, 50]), x = 20 * r(1, 20); return { text: `${p} % av ${x}`, answer: x * p / 100 }; }),
      T('hu-brak', 'Bråk med olika nämnare', ['ar-brak2'],
        'För att addera eller subtrahera bråk behövs gemensam nämnare: MGM av nämnarna. 1/2 + 1/3 = 3/6 + 2/6 = 5/6. Förläng varje bråk så att nämnarna blir lika, räkna sedan bara täljarna.',
        () => {
          for (;;) {
            const b = r(2, 8), d = r(2, 8); if (b === d) continue;
            const L = lcm(b, d), a = r(1, b - 1), c = r(1, d - 1), plus = coin(), x = a * L / b, y = c * L / d;
            if (!plus && x <= y) continue;
            return { text: `${a}/${b} ${plus ? '+' : '−'} ${c}/${d} = □/${L}. □ = ?`, answer: plus ? x + y : x - y };
          }
        }),
      T('hu-std', 'Tiopotenser och standardform', ['ar-pot'],
        'Gånger 10, 100, 1 000 flyttar decimaltecknet åt höger, delat med flyttar det åt vänster. Standardform skriver ett tal som a · 10ⁿ med 1 ≤ a < 10: 45 000 000 = 4,5 · 10⁷ och 0,00042 = 4,2 · 10⁻⁴. Exponenten n är hur många steg decimaltecknet flyttats.',
        () => {
          const t = r(0, 4);
          if (t === 0) { const a10 = r(11, 999), k = r(1, 3); return { text: `${D(a10 / 10)} · ${10 ** k}`, answer: rd(a10 * 10 ** k / 10) }; }
          if (t === 1) { const k = r(1, 3), a = k === 3 ? 10 * r(1, 99) : r(2, 999); return { text: `${a} / ${10 ** k}`, answer: rd(a / 10 ** k) }; }
          if (t === 2) { const a10 = r(11, 99), n = r(3, 9); return { text: `${D(a10 / 10)} · 10${sup(n)} = ?`, answer: a10 * 10 ** (n - 1) }; }
          if (t === 3) { const a10 = r(11, 99), n = r(3, 9); return { text: `Skriv ${G(a10 * 10 ** (n - 1))} som a · 10ⁿ där 1 ≤ a < 10. n = ?`, answer: n }; }
          const a10 = r(11, 99), n = r(2, 6);
          return { text: `Skriv 0,${'0'.repeat(n - 1)}${a10} som a · 10ⁿ där 1 ≤ a < 10. n = ?`, answer: -n };
        }),
      T('hu-delbar', 'Delbarhet', ['ar-div'],
        'Delbar med 3 (eller 9): siffersumman är delbar med 3 (eller 9). Med 4: de två sista siffrorna bildar ett tal delbart med 4. Med 6: delbart med både 2 och 3. Med 5 slutar talet på 0 eller 5. Med 11: alternerande siffersumma. Kolla delbarhet utan att dela!',
        () => {
          const k = pick([3, 4, 6, 9]);
          for (let i = 0; i < 500; i++) {
            const xs = []; while (xs.length < 4) { const x = r(100, 999); if (!xs.includes(x)) xs.push(x); }
            const ok = xs.filter(x => x % k === 0);
            if (ok.length === 1) return { text: `Vilket av talen är delbart med ${k}: ${xs.join(', ')}?`, answer: ok[0] };
          }
          return { text: 'Vilket av talen är delbart med 3: 100, 101, 102, 104?', answer: 102 };
        }),
      T('hu-prim', 'Primtal', ['hu-delbar'],
        'Ett primtal har exakt två delare: 1 och sig själv (2, 3, 5, 7, 11, 13 …). 1 är inget primtal. Kolla om n är ett primtal genom att prova alla primtal upp till √n. Primtal är byggstenarna i alla tal: 60 = 2 · 2 · 3 · 5.',
        () => {
          const t = r(0, 2);
          if (t === 0) {
            const pr = pick([11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]);
            const comps = shuf([21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93, 99, 111, 119, 133]).slice(0, 3);
            return { text: `Vilket av talen är ett primtal: ${shuf([pr, ...comps]).join(', ')}?`, answer: pr };
          }
          if (t === 1) { const n = pick([10, 20, 30, 50, 100]); let c = 0; for (let i = 2; i <= n; i++) if (isP(i)) c++; return { text: `Hur många primtal finns det mellan 1 och ${n}?`, answer: c }; }
          const p = pick([7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89]); let n = p + 1; while (!isP(n)) n++;
          return { text: `Vilket är nästa primtal efter ${p}?`, answer: n };
        }),
      T('hu-sgd', 'SGD och MGM', ['hu-prim'],
        'SGD = största gemensamma delare (störst tal som delar båda): SGD(24, 36) = 12 – används för att förkorta bråk. MGM = minsta gemensamma multipel (minsta tal båda går in i): MGM(6, 8) = 24 – används för gemensam nämnare. Samband: SGD · MGM = a · b.',
        () => {
          if (coin()) { let x, y; do { x = r(2, 9); y = r(2, 9); } while (gcd(x, y) !== 1); const g = r(2, 9); return { text: `Största gemensamma delare (SGD) till ${g * x} och ${g * y}?`, answer: g }; }
          let a, b; do { a = r(2, 12); b = r(2, 12); } while (a === b);
          return { text: `Minsta gemensamma multipel (MGM) till ${a} och ${b}?`, answer: lcm(a, b) };
        }),
      T('hu-talsys', 'Binära och hexadecimala tal', ['ar-pot'],
        'Binärt använder bara 0 och 1 och är datorns språk. Platsvärdena är 1, 2, 4, 8, 16 …: 1011₂ = 8 + 2 + 1 = 11. Hexadecimalt har 16 siffror (0–9, A–F där A = 10 … F = 15) och varje hex-siffra motsvarar fyra bitar: 2F₁₆ = 2 · 16 + 15 = 47.',
        () => {
          const t = r(0, 2);
          if (t === 0) { const n = r(5, 63); return { text: `${n.toString(2)}${sub(2)} = ? (decimalt)`, answer: n }; }
          if (t === 1) { const n = r(5, 31); return { text: `${n} i binär form (skriv bara ettor och nollor)?`, answer: +n.toString(2) }; }
          const n = r(16, 255); return { text: `${n.toString(16).toUpperCase()}${sub(16)} (hexadecimalt) = ? (decimalt)`, answer: n };
        }),
    ],
  });

  // =====================================================================================
  // √ Rötter och exponenter, 📉 Logaritmer
  // =====================================================================================
  const PFX = [['kilo', 'k', 3], ['mega', 'M', 6], ['giga', 'G', 9], ['tera', 'T', 12], ['milli', 'm', -3], ['mikro', 'µ', -6], ['nano', 'n', -9]];
  addBranch('algebra', {
    id: 'rotexp', name: 'Rötter och exponenter', icon: '√',
    nodes: [
      T('rx-kvrot', 'Kvadratrötter', ['ar-pot'],
        'Roten ur är potensens motsats: √49 = 7 eftersom 7² = 49. Lär dig kvadraterna till 30² utantill (t.ex. 17² = 289, 23² = 529) – då kan du snabbt gå åt andra hållet.',
        () => { const n = r(2, 30); return { text: `√${n * n}`, answer: n }; }),
      T('rx-uppskatta', 'Uppskatta kvadratrötter', ['rx-kvrot'],
        'Hitta de närmaste kvadraterna: 50 ligger mellan 7² = 49 och 8² = 64, mycket nära 49, så √50 ≈ 7,1. Rimlighetskoll: ligger √x närmare det lägre eller det högre heltalet? Bra utan kalkylator.',
        () => {
          if (coin()) { let x; do { x = r(2, 400); } while (Math.abs(Math.sqrt(x) % 1 - 0.5) < 0.12); return { text: `√${x} ≈ ? (avrundat till närmaste heltal)`, answer: Math.round(Math.sqrt(x)) }; }
          let x; do { x = r(2, 400); } while (Number.isInteger(Math.sqrt(x)));
          return { text: `√${x} ligger mellan två heltal. Vilket är det mindre?`, answer: Math.floor(Math.sqrt(x)) };
        }),
      T('rx-kubrot', 'Kubikrötter', ['rx-kvrot'],
        'Kubikroten ∛x är det tal som tre gånger multiplicerat med sig själv blir x: ∛27 = 3 eftersom 3³ = 27. Till skillnad från kvadratrot går den även att ta av negativa tal: ∛(−8) = −2. Kuberna 2³ = 8, 3³ = 27, 4³ = 64, 5³ = 125, 6³ = 216, 10³ = 1 000.',
        () => {
          const n = r(2, 12);
          return coin() ? { text: `∛${G(n ** 3)}`, answer: n } : { text: `∛(−${G((n % 7 + 2) ** 3)})`, answer: -(n % 7 + 2) };
        }),
      Object.assign(T('rx-lagar', 'Exponentlagar', ['ar-pot'],
        'Samma bas: aᵐ · aⁿ = aᵐ⁺ⁿ (exponenterna adderas), aᵐ / aⁿ = aᵐ⁻ⁿ (de subtraheras) och (aᵐ)ⁿ = aᵐⁿ (de multipliceras). Exempel: 2⁵ · 2³ = 2⁸ = 256. Lagarna gäller bara när basen är densamma.',
        () => {
          const GS = (q, answer, h) => ({ q, answer, h });
          const ex = (L, a, R) => `<div class="eqline">${L} = ${a}<sup class="qm">?</sup></div><div class="small">Vilket tal ska stå som exponent, alltså uppe till höger där frågetecknet är?</div>`;
          const t = r(0, 3), a = pick([2, 3, 5, 7, 10]);
          if (t === 0) {
            const p = r(2, 9), q = r(2, 9), L = `${a}<sup>${p}</sup> · ${a}<sup>${q}</sup>`;
            return { text: `${a}${sup(p)} · ${a}${sup(q)} = ${a}^? (exponenten ?)`, html: ex(L, a), answer: p + q, guided: [
              GS(`${a}${sup(p)} betyder att ${a} står ${p} gånger i en multiplikation. ${a}${sup(q)} betyder ${q} gånger. När vi multiplicerar dem med varandra står ${a} totalt hur många gånger?`, p + q, [`Räkna alla ${a}:n: ${p} stycken från första och ${q} stycken från andra.`, `${p} + ${q}. Regeln: samma bas, <strong>lägg ihop</strong> exponenterna.`]),
            ] };
          }
          if (t === 1) {
            const q = r(2, 6), p = q + r(1, 7), L = `${a}<sup>${p}</sup> / ${a}<sup>${q}</sup>`;
            return { text: `${a}${sup(p)} / ${a}${sup(q)} = ${a}^? (exponenten ?)`, html: ex(L, a), answer: p - q, guided: [
              GS(`${a}${sup(p)} är ${p} stycken ${a} gånger varandra, och ${a}${sup(q)} är ${q} stycken. När vi delar förkortas lika många ${a}:n bort uppe och nere. Hur många ${a}:n blir kvar uppe?`, p - q, [`Ta bort ${q} stycken från de ${p}.`, `${p} − ${q}. Regeln: samma bas vid division, <strong>dra ifrån</strong> exponenterna.`]),
            ] };
          }
          if (t === 2) {
            const p = r(2, 5), q = r(2, 5), L = `(${a}<sup>${p}</sup>)<sup>${q}</sup>`;
            return { text: `(${a}${sup(p)})${sup(q)} = ${a}^? (exponenten ?)`, html: ex(L, a), answer: p * q, guided: [
              GS(`(${a}${sup(p)})${sup(q)} betyder att vi tar ${a}${sup(p)} och multiplicerar det med sig självt ${q} gånger. Varje ${a}${sup(p)} innehåller ${p} stycken ${a}. Hur många ${a}:n totalt med ${q} sådana grupper?`, p * q, [`${q} grupper med ${p} i varje.`, `${q} · ${p}. Regeln: en potens upphöjd till en potens, <strong>multiplicera</strong> exponenterna.`]),
            ] };
          }
          const b = pick([2, 3]); for (;;) { const k = r(2, 5), p = r(2, 5), q = r(2, 4); if (p + q - k >= 0) return { text: `(${b}${sup(p)} · ${b}${sup(q)}) / ${b}${sup(k)} = ?`, answer: b ** (p + q - k), guided: [
            GS(`Börja med parentesen: ${b}${sup(p)} · ${b}${sup(q)} = ${b}^?. Exponenterna adderas. Vad blir exponenten?`, p + q, `${p} + ${q}.`),
            GS(`Nu står det ${b}${sup(p + q)} / ${b}${sup(k)}. Vid division dras exponenterna ifrån varandra: ${p + q} − ${k} = ?`, p + q - k, `Dra ifrån ${k}.`),
            GS(`Nu återstår ${b}${sup(p + q - k)}. Räkna ut det talet: ${b} multiplicerat med sig självt ${p + q - k} gånger = ?`, b ** (p + q - k), p + q - k === 0 ? 'Upphöjt till noll blir 1.' : `Multiplicera steg för steg: ${b} · ${b}${p + q - k > 2 ? ' · …' : ''}.`),
          ] }; }
        }), { use: { idea: 'En potens är en förkortning: 2⁴ betyder 2 · 2 · 2 · 2 (fyra tvåor). Lagarna handlar bara om att räkna hur många gånger basen står i multiplikationen.', gives: 'Du kan förenkla stora tal utan att skriva ut dem och förstår hur datorminne (2¹⁰ = 1 024), tiopotenser och räntor på ränta fungerar.', when: 'Du har samma bas på flera ställen: gånger = lägg ihop exponenterna, delat = dra ifrån, potens av potens = multiplicera.' } }),
      T('rx-neg', 'Nollte och negativa exponenter', ['rx-lagar'],
        'a⁰ = 1 för alla a ≠ 0 (aⁿ / aⁿ = 1). Negativ exponent betyder "ett genom": a⁻ⁿ = 1 / aⁿ, alltså 2⁻³ = 1/8 och 10⁻² = 0,01. Exponentlagarna gäller fortfarande: 3⁻² · 3⁴ = 3² = 9.',
        () => {
          const t = r(0, 3);
          if (t === 0) { const a = pick([2, 3, 4, 5, 10]), n = r(1, 4); return { text: `${a}${sup(-n)} = 1/□. □ = ?`, answer: a ** n }; }
          if (t === 1) { const n = r(1, 2); return { text: `10${sup(-n)} = ? (decimaltal)`, answer: rd(10 ** -n) }; }
          if (t === 2) { const a = r(2, 9), b = r(2, 9); return { text: `${a}⁰ + ${b}¹ = ?`, answer: 1 + b }; }
          const a = pick([2, 3]), p = r(1, 3), q = p + r(2, 4); return { text: `${a}${sup(-p)} · ${a}${sup(q)} = ?`, answer: a ** (q - p) };
        }),
      T('rx-brakexp', 'Bråkexponenter', ['rx-neg', 'rx-kubrot'],
        'En bråkexponent är en rot: a^(1/n) = n:te roten ur a. 8^(1/3) = ∛8 = 2 och 16^(1/2) = 4. Täljaren är en vanlig potens: a^(p/n) = (a^(1/n))ᵖ, så 16^(3/4) = (⁴√16)³ = 2³ = 8. Ta först roten, sedan potensen.',
        () => { const n = pick([2, 3, 4]), b = r(2, n === 2 ? 12 : n === 3 ? 6 : 4), p = r(1, 3); return { text: `${b ** n}^(${p}/${n}) = ?`, answer: b ** p }; }),
      T('rx-forenkla', 'Förenkla rötter: √72 = 6√2', ['rx-kvrot'],
        'Plocka ut kvadrater ur roten: √72 = √(36 · 2) = √36 · √2 = 6√2. Regeln √(a · b) = √a · √b låter dig dra ut perfekta kvadrater. Multiplicera rötter: √2 · √8 = √16 = 4.',
        () => {
          if (coin()) { const mm = pick([2, 3, 5, 6, 7, 10]), k = r(2, 7); return { text: `√${k * k * mm} = a√${mm}. a = ?`, answer: k }; }
          const mm = pick([2, 3, 5]), s = r(1, 4), t = r(1, 4); return { text: `√${mm * s * s} · √${mm * t * t} = ?`, answer: mm * s * t };
        }),
      T('rx-rationalisera', 'Rationalisera nämnaren', ['rx-forenkla'],
        'Man vill helst inte ha en rot i nämnaren. Förläng med roten: 6/√2 = 6 · √2 / (√2 · √2) = 6√2 / 2 = 3√2. Det funkar eftersom √k · √k = k. Så gör man också för att jämföra eller räkna vidare på uttrycken för hand.',
        () => { const k = pick([2, 3, 5, 6, 7]), a = r(1, 6); return { text: `${a * k}/√${k} = a√${k}. a = ?`, answer: a }; }),
      T('rx-tvapot', 'Tvåpotenser och datorminne', ['ar-pot'],
        'Datorer räknar i två: 2¹⁰ = 1 024 (ungefär tusen), 2²⁰ = 1 048 576 (ungefär en miljon). Därför är 1 KiB 1 024 byte. Lär dig 2, 4, 8, 16, 32, 64, 128, 256, 512, 1 024 – de dyker upp överallt: färgdjup, bildstorlekar och minnesadresser.',
        () => {
          const t = r(0, 2);
          if (t === 0) { const n = r(1, 16); return { text: `2${sup(n)} = ?`, answer: 2 ** n }; }
          if (t === 1) { const n = r(4, 20); return { text: `2^□ = ${G(2 ** n)}. □ = ?`, answer: n }; }
          const n = r(3, 10); return { text: `Hur många olika värden kan ett ${n}-bitars tal anta?`, answer: 2 ** n };
        }),
      T('rx-prefix', 'Tiopotenser och prefix', ['rx-neg'],
        'Prefix är förkortade tiopotenser: kilo 10³, mega 10⁶, giga 10⁹, tera 10¹²; milli 10⁻³, mikro 10⁻⁶, nano 10⁻⁹. 5 GB är 5 · 10⁹ byte och 7 mm är 0,007 m. Med prefix och tiopotenser slipper man räkna nollor.',
        () => {
          const t = r(0, 2);
          if (t === 0) { const [nm, , e] = pick(PFX); return { text: `${nm} betyder 10^□. □ = ?`, answer: e }; }
          const unit = pick(['m', 'g', 'W', 's']);
          if (t === 1) { const [, s, e] = pick(PFX.filter(p => p[2] > 0)), x = r(2, 9); return { text: `${x} ${s}${unit} = □ ${unit}`, answer: x * 10 ** e }; }
          const [, s, e] = pick(PFX.filter(p => p[2] < 0 && p[2] > -7)), x = r(2, 99);
          return { text: `${x} ${unit} = □ ${s}${unit}`, answer: x * 10 ** -e };
        }),
    ],
  });

  addBranch('rotexp', {
    id: 'logaritmer', name: 'Logaritmer', icon: '📉',
    nodes: [
      T('lg-10', 'Tiologaritmen', ['rx-neg'],
        'Logaritmen svarar på frågan "vilken exponent?": log₁₀(1 000) = 3 eftersom 10³ = 1 000. log utan bas betyder bas 10. Det är antalet nollor i en tiopotens: log 100 = 2, log 0,01 = −2, log 1 = 0.',
        () => { const n = r(-3, 6); return { text: `log₁₀(${n < 0 ? D(10 ** n) : G(10 ** n)})`, answer: n }; }),
      T('lg-2', 'Tvålogaritmen', ['lg-10', 'rx-tvapot'],
        'log₂(x) frågar: "hur många gånger måste jag dubbla 1 för att nå x?" log₂(8) = 3 eftersom 2³ = 8. log₂ används i datorvetenskap: antal bitar för att numrera x saker är log₂(x) uppåt avrundat.',
        () => { const n = r(-2, 10); return { text: `log₂(${n < 0 ? D(2 ** n) : G(2 ** n)})`, answer: n }; }),
      T('lg-b', 'Logaritm med godtycklig bas', ['lg-2'],
        'log_b(x) = y betyder att bᵞ = x. Alltså log₃(81) = 4 eftersom 3⁴ = 81. Två regler som alltid gäller: log_b(1) = 0 (b⁰ = 1) och log_b(b) = 1 (b¹ = b).',
        () => { const b = r(3, 9), n = r(0, 4); return { text: `log${sub(b)}(${G(b ** n)})`, answer: n }; }),
      T('lg-bas', 'Vilken bas?', ['lg-b'],
        'Ibland söker man basen: log_b(125) = 3 betyder b³ = 125, alltså b = ∛125 = 5. Skriv om logaritmen som en potens och använd rötter eller prova dig fram med tabellen över kvadrater, kuber och tvåpotenser.',
        () => { const b = r(2, 10), n = r(2, 4); return { text: `Om log med basen b av ${G(b ** n)} är ${n} (log_b(${G(b ** n)}) = ${n}) – vad är basen b?`, answer: b }; }),
      T('lg-lagar', 'Logaritmlagar', ['lg-b', 'rx-lagar'],
        'Eftersom logaritmer är exponenter blir multiplikation addition: log(a · b) = log a + log b. Division blir subtraktion: log(a / b) = log a − log b. Potens blir multiplikation: log(aⁿ) = n · log a. Det är exponentlagarna i ny förklädnad – och sättet man räknade före miniräknare (räknesticka).',
        () => {
          const t = r(0, 2), b = pick([2, 3, 5, 10]);
          if (t === 0) {
            const n = r(2, 5), tot = b ** n, divs = []; for (let d = 2; d < tot; d++) if (tot % d === 0) divs.push(d);
            const x = pick(divs); return { text: `log${sub(b)}(${x}) + log${sub(b)}(${tot / x}) = ?`, answer: n };
          }
          if (t === 1) { const n = r(1, 4), d = pick([2, 3, 4, 5, 6, 7]); return { text: `log${sub(b)}(${G(d * b ** n)}) − log${sub(b)}(${d}) = ?`, answer: n }; }
          const j = r(1, 3), k = r(2, 5); return { text: `log${sub(b)}(${b ** j}${sup(k)}) = ?`, answer: j * k };
        }),
      T('lg-losa', 'Lösa exponentialekvationer', ['lg-b'],
        'Ska du lösa 2ˣ = 64 tar du logaritmen: x = log₂(64) = 6. Står det en faktor framför, dela först: 3 · 2ˣ = 96 → 2ˣ = 32 → x = 5. Står det x + något i exponenten, lös ut hela exponenten och flytta sedan över.',
        () => {
          const t = r(0, 2), b = pick([2, 3, 5, 10]);
          if (t === 0) { const x = r(1, 6); return { text: `${b}^x = ${G(b ** x)}. x = ?`, answer: x }; }
          if (t === 1) { const x = r(1, 5), c = pick([2, 3, 5, 7]); return { text: `${c} · ${b}^x = ${G(c * b ** x)}. x = ?`, answer: x }; }
          const x = r(1, 5), s = r(1, 4); return { text: `${b}^(x + ${s}) = ${G(b ** (x + s))}. x = ?`, answer: x };
        }),
      T('lg-siffror', 'Antal siffror i ett tal', ['lg-lagar'],
        'Ett tal N har ⌊log₁₀ N⌋ + 1 siffror (⌊ ⌋ = avrunda nedåt). 1 000 har log 3 och 4 siffror. Med log 2 ≈ 0,301 ser du hur stort 2¹⁰⁰ är: 100 · 0,301 = 30,1 → 31 siffror – utan att räkna ut talet!',
        () => {
          const t = r(0, 2);
          if (t === 0) { const L = r(11, 95) / 10; return { text: `log₁₀(N) = ${D(L)}. Hur många siffror har N?`, answer: Math.floor(L) + 1 }; }
          const dig = (b, n) => (BigInt(b) ** BigInt(n)).toString().length;
          for (;;) {
            if (t === 1) { const n = r(10, 100); if (dig(2, n) === Math.floor(n * 0.301) + 1 && dig(2, n) === Math.floor(n * 0.30103) + 1) return { text: `Med log 2 ≈ 0,301: hur många siffror har 2${sup(n)}?`, answer: dig(2, n) }; }
            else { const n = r(10, 60); if (dig(3, n) === Math.floor(n * 0.477) + 1 && dig(3, n) === Math.floor(n * 0.4771) + 1) return { text: `Med log 3 ≈ 0,477: hur många siffror har 3${sup(n)}?`, answer: dig(3, n) }; }
          }
        }),
      T('lg-uppskatta', 'Uppskatta logaritmer i huvudet', ['lg-lagar'],
        'Med bara log 2 ≈ 0,30 och log 3 ≈ 0,48 kan du hitta de flesta logaritmer: log 6 = log 2 + log 3 ≈ 0,78, log 8 = 3 · 0,30 = 0,90, log 5 = log(10/2) = 1 − 0,30 = 0,70, log 600 = log 6 + 2 ≈ 2,78. Svaret räknas rätt om du är inom 0,03.',
        () => {
          for (;;) {
            const a = r(0, 6), b = r(0, 3), c = r(0, 2), v = 2 ** a * 3 ** b * 5 ** c;
            if (v < 4 || v > 5000 || v === 10 || v === 100 || v === 1000) continue;
            return { text: `Uppskatta log₁₀(${G(v)}) med log 2 ≈ 0,30, log 3 ≈ 0,48 (två decimaler).`, answer: Math.log10(v), tol: 0.03 };
          }
        }),
      T('lg-ln', 'Naturliga logaritmen ln', ['lg-lagar', 'an-e1'],
        'ln är logaritmen med basen e ≈ 2,718. ln(e²) = 2, ln(1) = 0, ln(e) = 1. ln och eˣ är varandras motsatser: e^(ln 7) = 7. Naturliga logaritmen dyker upp i sönderfall, tillväxt och sannolikhetslära.',
        () => {
          const t = r(0, 4), n = r(2, 6);
          if (t === 0) return { text: `ln(e${sup(n)}) = ?`, answer: n };
          if (t === 1) return { text: `ln(1/e${sup(n)}) = ?`, answer: -n };
          if (t === 2) { const a = r(2, 9); return { text: `e^(ln ${a}) = ?`, answer: a }; }
          if (t === 3) { const a = r(2, 5), k = r(2, 3); return { text: `e^(${k} · ln ${a}) = ?`, answer: a ** k }; }
          return { text: `ln 1 + ln e + ln(e${sup(n)}) = ?`, answer: 1 + n };
        }),
      T('lg-dubbl', 'Fördubbling och halvering', ['lg-losa'],
        'Tillväxt med fast procent har en fast fördubblingstid. 72-regeln: fördubblingstiden är ungefär 72 / p år vid p % ränta (6 % → 12 år). Efter k fördubblingar är det 2ᵏ gånger så mycket – och k = log₂(faktorn). Halveringstid fungerar likadant åt andra hållet.',
        () => {
          const t = r(0, 3);
          if (t === 0) { const p = pick([3, 4, 6, 8, 9, 12, 18, 24]); return { text: `Pengar växer med ${p} % per år. Ungefär hur många år tar det att fördubblas (72-regeln)?`, answer: 72 / p, tol: 0.6 }; }
          if (t === 1) { const T0 = r(2, 5), k = r(2, 6); return { text: `Fördubblingstiden är ${T0} timmar. Hur många gånger fler bakterier efter ${T0 * k} timmar?`, answer: 2 ** k }; }
          if (t === 2) { const T0 = r(2, 6), k = r(2, 5); return { text: `Fördubblingstiden är ${T0} år. Hur många år tar det att bli ${2 ** k} gånger så stort?`, answer: T0 * k }; }
          const T0 = r(2, 8), k = r(2, 5), a = r(1, 9) * 2 ** k; return { text: `Halveringstiden är ${T0} år. Från ${a} mg – hur många mg återstår efter ${T0 * k} år?`, answer: a / 2 ** k };
        }),
      T('lg-tillamp', 'Logaritmiska skalor: pH, decibel, Richter', ['lg-losa', 'lg-10'],
        'När storheter varierar enormt använder man logaritmiska skalor: varje steg är gånger 10. pH = −log₁₀[H⁺]. Decibel = 10 · log₁₀(effektkvot). Richterskalan: varje magnitudsteg är 10 gånger större utslag. En skala på 1–10 kan då täcka en miljardfaldig skillnad.',
        () => {
          const t = r(0, 3);
          if (t === 0) { const n = r(1, 13); return { text: `[H⁺] = 10${sup(-n)} mol/l. pH = −log₁₀[H⁺] = ?`, answer: n }; }
          if (t === 1) { const k = r(2, 10); return { text: `Ett ljud är 10${sup(k)} gånger starkare än hörtröskeln. Decibel = 10 · log₁₀(förhållandet) = ? dB`, answer: 10 * k }; }
          if (t === 2) { const d = r(2, 4), a = r(3, 6); return { text: `Jordbävning med magnitud ${a + d} jämfört med magnitud ${a}: hur många gånger större är utslaget på seismometern?`, answer: 10 ** d }; }
          const d = r(2, 4), a = r(2, 6); return { text: `Lösning med pH ${a} jämfört med pH ${a + d}: hur många gånger mer H⁺-joner har den med lägre pH?`, answer: 10 ** d };
        }),
    ],
  });

  // =====================================================================================
  // 📐 Linjär algebra (utökar grenen 'linalg')
  // =====================================================================================
  const TF = [['spegling i x-axeln', [[1, 0], [0, -1]]], ['spegling i y-axeln', [[-1, 0], [0, 1]]], ['spegling i linjen y = x', [[0, 1], [1, 0]]],
    ['rotation 90° moturs', [[0, -1], [1, 0]]], ['rotation 90° medurs', [[0, 1], [-1, 0]]], ['rotation 180°', [[-1, 0], [0, -1]]]];
  addTo('linalg', [
    T('la-add', 'Matrisaddition och skalär gånger matris', ['la3'],
      'Matriser av samma storlek adderas element för element: [1 2; 3 4] + [0 1; 1 0] = [1 3; 4 4]. Ett tal gånger en matris multiplicerar alla element: 3 · [1 2; 3 4] = [3 6; 9 12]. Så blandar man t.ex. två bilder (matriser av pixlar) eller skalar en transformation.',
      () => {
        const C = coin() ? 2 : 3, A = rm(2, C, -5, 6), B = rm(2, C, -5, 6), i = r(0, 1), j = r(0, C - 1);
        if (coin()) return { ...mq([['A', A], ['B', B]], `Elementet på rad ${i + 1}, kolumn ${j + 1} i A + B?`), answer: A[i][j] + B[i][j] };
        const k = r(2, 4); return { ...mq([['A', A], ['B', B]], `Elementet på rad ${i + 1}, kolumn ${j + 1} i ${k}A − B?`), answer: k * A[i][j] - B[i][j] };
      }),
    T('la-transp', 'Transponat', ['la-add'],
      'Transponatet Aᵀ får man genom att spegla matrisen i diagonalen: rader blir kolumner. Element (i, j) i Aᵀ är element (j, i) i A. En 2×3-matris blir 3×2. Transponering används överallt när man räknar skalärprodukter med matriser: u · v = uᵀv.',
      () => {
        const R = r(2, 3), C = r(2, 3), A = rm(R, C, -6, 7), i = r(0, C - 1), j = r(0, R - 1);
        return { ...mq([['A', A]], `Elementet på rad ${i + 1}, kolumn ${j + 1} i Aᵀ (transponatet)?`), answer: A[j][i] };
      }),
    T('la-spar', 'Spår', ['la-transp'],
      'Spåret är summan av diagonalelementen: tr [1 2; 3 4] = 1 + 4 = 5. Spåret är lika med summan av egenvärdena, och tr(A + B) = tr(A) + tr(B). Det är ett enkelt tal som sammanfattar matrisen och dyker upp i fysik och statistik.',
      () => {
        const t = r(0, 2);
        if (t === 0) { const n = r(2, 3), A = rm(n, n, -6, 8); return { ...mq([['A', A]], 'Spåret av A (summan av diagonalen)?'), answer: A.reduce((s, row, i) => s + row[i], 0) }; }
        if (t === 1) { const l = [r(-3, 6), r(-3, 6), r(-3, 6)]; return { text: `En 3×3-matris har egenvärdena ${N(l[0])}, ${N(l[1])} och ${N(l[2])}. Vad är spåret?`, answer: l[0] + l[1] + l[2] }; }
        const A = rm(2, 2, -4, 6), B = rm(2, 2, -4, 6); return { ...mq([['A', A], ['B', B]], 'Spåret av A + B?'), answer: A[0][0] + A[1][1] + B[0][0] + B[1][1] };
      }),
    T('la-id', 'Enhetsmatris och nollmatris', ['la4'],
      'Enhetsmatrisen I har ettor på diagonalen och nollor annars: I · A = A · I = A, precis som 1 är neutralt för multiplikation. Nollmatrisen 0 har bara nollor: A + 0 = A. Inversen A⁻¹ definieras av A · A⁻¹ = I.',
      () => {
        const t = r(0, 2);
        if (t === 0) { const A = rm(2, 2, -5, 6), k = r(2, 5), i = r(0, 1), j = r(0, 1); return { ...mq([['A', A]], `I är enhetsmatrisen. Elementet på rad ${i + 1}, kolumn ${j + 1} i A·I + ${k}·I?`), answer: A[i][j] + (i === j ? k : 0) }; }
        if (t === 1) { const v = [r(-6, 8), r(-6, 8), r(-6, 8)], i = r(0, 2); return { ...mq([['v', v, true]], `I är 3×3-enhetsmatrisen. ${['x', 'y', 'z'][i]}-komponenten i I·v?`), answer: v[i] }; }
        const n = r(2, 3), A = rm(n, n, -5, 6); return { ...mq([['A', A]], `Summan av alla element i matrisen A − A + I (I är ${n}×${n}-enhetsmatrisen)?`), answer: n };
      }),
    T('la-inv', 'Invers till 2×2-matris', ['la5', 'la-id'],
      'Inversen A⁻¹ "ångrar" A: A · A⁻¹ = I. För [a b; c d] gäller A⁻¹ = 1/(ad − bc) · [d −b; −c a]: byt plats på a och d, byt tecken på b och c, dela allt med determinanten. Är determinanten 0 finns ingen invers.',
      () => {
        for (;;) {
          const A = rm(2, 2, -4, 5), d = det2(A); if (![1, -1, 2, -2, 4, -4, 5, -5].includes(d)) continue;
          const inv = [[A[1][1] / d, -A[0][1] / d], [-A[1][0] / d, A[0][0] / d]], i = r(0, 1), j = r(0, 1);
          return { ...mq([['A', A]], `Elementet på rad ${i + 1}, kolumn ${j + 1} i A⁻¹ (heltal eller decimaltal)?`), answer: rd(inv[i][j]) };
        }
      }),
    T('la-invlos', 'Lösa Ax = b med invers', ['la-inv', 'al-sys2'],
      'Ett ekvationssystem kan skrivas som en enda matrisekvation Ax = b. Multiplicera från vänster med inversen: x = A⁻¹b. Det är samma lösning som med substitution eller Gauss – men matrisformen fungerar för tusentals ekvationer och är det datorer använder.',
      () => {
        for (let i = 0; i < 3000; i++) {
          const A = rm(2, 2, -3, 4), d = det2(A); if (d !== 1 && d !== -1) continue;
          const x = [r(-4, 4), r(-4, 4)], b = mv(A, x), k = r(0, 1);
          return { ...mq([['A', A], ['b', b, true]], `Lös Ax = b med x = A⁻¹b. Vad är ${k ? 'x₂' : 'x₁'}?`), answer: x[k] };
        }
        return { ...mq([['A', [[1, 1], [0, 1]]], ['b', [3, 1], true]], 'Lös Ax = b med x = A⁻¹b. Vad är x₁?'), answer: 2 };
      }),
    T('la-det3', 'Determinant 3×3 (Sarrus)', ['la5'],
      'Sarrus regel: skriv de två första kolumnerna en gång till på högersidan. Addera produkterna längs de tre diagonalerna nedåt höger och subtrahera produkterna längs de tre diagonalerna uppåt höger. Determinanten är volymen av den parallellepiped de tre kolumnerna spänner upp.',
      () => { const A = rm(3, 3, -3, 4); return { ...mq([['A', A]], 'det A = ?'), answer: z(det3(A)) }; }),
    T('la-avb', 'Linjära avbildningar: spegla, skala, vrida', ['la3'],
      'Varje matris är en transformation av planet. [1 0; 0 −1] speglar i x-axeln, [0 −1; 1 0] roterar 90° moturs, [k 0; 0 k] förstorar k gånger. Kolumnerna visar vart (1, 0) och (0, 1) hamnar. Så byggs all 2D- och 3D-grafik: en kedja av matriser gånger koordinaterna.',
      () => {
        const v = [nz(-6, 6), nz(-6, 6)], i = r(0, 1);
        if (r(0, 3) === 0) { const k = r(2, 4); return { ...mq([['A', [[k, 0], [0, k]]], ['v', v, true]], `A skalar med faktor ${k}. Vilken ${i ? 'y' : 'x'}-koordinat får punkten v efter avbildningen Av?`), answer: z(mv([[k, 0], [0, k]], v)[i]) }; }
        const [nm, A] = pick(TF);
        return { ...mq([['A', A], ['v', v, true]], `A är en ${nm}. Vilken ${i ? 'y' : 'x'}-koordinat får punkten v efter avbildningen Av?`), answer: z(mv(A, v)[i]) };
      }),
    T('la-kryss', 'Kryssprodukt i rummet', ['la2'],
      'Kryssprodukten u × v av två vektorer i R³ är en ny vektor som är vinkelrät mot båda: (u₂v₃ − u₃v₂, u₃v₁ − u₁v₃, u₁v₂ − u₂v₁). Dess längd är arean av parallellogrammet som u och v spänner upp. Skiljer sig från skalärprodukten, som ger ett tal.',
      () => {
        if (r(0, 3) === 0) { const a = r(-4, 4), b = r(-4, 4), c = r(-4, 4), d = r(-4, 4); return { text: `u = (${N(a)}, ${N(b)}, 0), v = (${N(c)}, ${N(d)}, 0). Arean av parallellogrammet som u och v spänner upp (|u × v|)?`, answer: Math.abs(a * d - b * c) }; }
        const u = rm(1, 3, -4, 4)[0], v = rm(1, 3, -4, 4)[0], c = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], k = r(0, 2);
        return { text: `u = ${vecT(u)}, v = ${vecT(v)}. ${['x', 'y', 'z'][k]}-komponenten i u × v?`, answer: z(c[k]) };
      }),
    T('la-vinkel', 'Vinkelräta vektorer och vinkeln mellan dem', ['la2', 'ge6'],
      'u · v = |u| · |v| · cos θ. Därför är vektorerna vinkelräta precis när u · v = 0, och parallella när cos θ = ±1. Vinkeln hittar du ur cos θ = (u · v) / (|u| · |v|). Så mäter datorgrafik hur mycket en yta lutar mot ljuset.',
      () => {
        if (coin()) {
          const a = nz(-5, 5), b = nz(-5, 5), t = nz(-3, 3);
          return { text: `u = ${vecT([a, b])} och v = (k, ${N(a * t)}) är vinkelräta (u · v = 0). k = ?`, answer: z(-b * t) };
        }
        const th = pick([0, 60, 90, 120, 180]), A = r(2, 6), B = 2 * r(1, 4);
        return { text: `|u| = ${A}, |v| = ${B} och u · v = ${N(z(Math.round(A * B * Math.cos(th * Math.PI / 180))))}. Vinkeln mellan u och v i grader?`, answer: th };
      }),
    T('la-proj', 'Projektion av vektor på vektor', ['la-vinkel'],
      'Projektionen av u på v är "skuggan" av u längs v: proj = (u · v) / (v · v) · v. Skuggan är en multipel av v; resten av u är vinkelrät mot v. Projektioner används i minsta kvadratmetoden (anpassa en linje till data) och i ljud- och bildkomprimering.',
      () => {
        let v; do { v = [r(-3, 3), r(-3, 3)]; } while (!v[0] && !v[1]);
        const t = nz(-3, 3), s = r(-3, 3), u = [t * v[0] - s * v[1], t * v[1] + s * v[0]], k = r(0, 1);
        return { text: `u = ${vecT(u)}, v = ${vecT(v)}. Projektionen av u på v är (u · v)/(v · v) · v. Vilken ${k ? 'y' : 'x'}-komponent har den?`, answer: z(t * v[k]) };
      }),
    T('la-beroende', 'Linjärt beroende och oberoende', ['la-vinkel'],
      'Vektorer är linjärt beroende om någon av dem går att bygga av de andra (en vektor är en multipel av en annan i planet; i rummet ligger tre vektorer i samma plan). Annars är de oberoende. Det avgör om vektorerna spänner upp hela rummet och om en matris går att invertera.',
      () => {
        if (coin()) { const a = nz(-4, 4), b = nz(-4, 4), t = nz(-3, 3); return { text: `Vektorerna ${vecT([a, b])} och (${N(a * t)}, k) är parallella (linjärt beroende). k = ?`, answer: z(b * t) }; }
        const u = [1, nz(-3, 3), nz(-3, 3)], v = [0, 1, nz(-3, 3)], p = nz(-3, 3), q = nz(-3, 3);
        return { text: `u = ${vecT(u)}, v = ${vecT(v)} och w = (${N(p)}, ${N(p * u[1] + q)}, k). Vilket k gör att u, v och w är linjärt beroende (w = p·u + q·v)?`, answer: z(p * u[2] + q * v[2]) };
      }),
    T('la-rang', 'Rang', ['la-beroende', 'la8'],
      'Rangen är antalet linjärt oberoende rader (eller kolumner). Rang 3 för en 3×3-matris betyder att den är inverterbar; rang 2 betyder att tre dimensioner trycks ihop till ett plan. Tips: eliminera som i Gauss och räkna raderna som inte blir nollrader. Rangen avslöjar hur mycket "riktig information" en datamängd innehåller.',
      () => {
        for (let it = 0; it < 5000; it++) {
          let M, want;
          if (coin()) {
            want = r(1, 3); const b1 = rm(1, 3, -3, 3)[0], b2 = rm(1, 3, -3, 3)[0];
            if (want === 1) M = [nz(-3, 3), nz(-3, 3), nz(-3, 3)].map(t => b1.map(x => t * x));
            else if (want === 2) { const p = nz(-2, 2), q = nz(-2, 2); M = [b1, b2, b1.map((x, i) => p * x + q * b2[i])]; }
            else M = rm(3, 3, -3, 3);
          } else {
            want = r(1, 2); const b1 = rm(1, 3, -3, 3)[0];
            M = want === 1 ? [b1, b1.map(x => x * nz(-3, 3))] : rm(2, 3, -3, 3);
          }
          if (rank(M) === want && M.every(row => row.some(x => x))) return { ...mq([['A', M]], 'Rangen av A?'), answer: want };
        }
        return { ...mq([['A', [[1, 2, 3], [2, 4, 6]]]], 'Rangen av A?'), answer: 1 };
      }),
    T('la-markov', 'Markovkedja: ett steg', ['la3', 'ar-proc'],
      'En Markovkedja beskriver något som byter tillstånd med givna sannolikheter. Skriv övergångarna som en matris P (kolumnerna summerar till 1) och fördelningen som en vektor x. Nästa steg är P · x. Ex: efter sol blir det sol 80 %, efter regn sol 40 %; är chansen för sol idag 50 % blir den i morgon 0,8 · 50 + 0,4 · 50 = 60 %.',
      () => {
        const a = 10 * r(5, 9), b = 10 * r(1, 5), p = 10 * r(1, 9), ans = (a * p + b * (100 - p)) / 100;
        if (coin()) return { text: `Efter en solig dag är det soligt igen ${a} % av gångerna, efter en regnig dag soligt ${b} %. Idag är chansen för sol ${p} %. Chansen för sol i morgon (i procent)?`, answer: ans };
        return { text: `Varje månad stannar ${a} % av operatör A:s kunder kvar och ${b} % av operatör B:s kunder byter till A. Nu har A ${p} % av marknaden (B resten). A:s marknadsandel nästa månad (procent)?`, answer: ans };
      }),
    T('la-eigtd', 'Egenvärden från spår och determinant', ['la6'],
      'För en 2×2-matris löser egenvärdena λ² − (spår)·λ + det = 0. Två sambanden hjälper direkt: λ₁ + λ₂ = spåret och λ₁ · λ₂ = determinanten. Känner du spår och determinant hittar du egenvärdena (och tvärtom) utan att röra matrisen.',
      () => {
        const l1 = r(-4, 8), l2 = r(-4, 8), tr = l1 + l2, dt = l1 * l2, t = r(0, 2);
        if (t === 0) return { text: `En 2×2-matris har spår ${N(tr)} och determinant ${N(dt)}. Vilket är det största egenvärdet? (Ledtråd: λ² − spår·λ + det = 0)`, answer: Math.max(l1, l2) };
        if (t === 1) return { text: `Egenvärdena till en 2×2-matris är ${N(l1)} och ${N(l2)}. Vad är determinanten?`, answer: z(dt) };
        return { text: `Egenvärdena till en 2×2-matris är ${N(l1)} och ${N(l2)}. Vad är spåret?`, answer: tr };
      }),
    T('la-diagpot', 'Potenser av diagonalmatris', ['la-eigtd', 'ar-pot'],
      'En diagonalmatris är lätt att upphöja: [a 0; 0 b]ⁿ = [aⁿ 0; 0 bⁿ] – bara diagonalen upphöjs. Därför diagonaliserar man matriser (A = P·D·P⁻¹ ⇒ Aⁿ = P·Dⁿ·P⁻¹) för att räkna ut långsiktigt beteende: befolkning efter 50 år, Fibonaccital, Markovkedjor.',
      () => {
        const a = r(2, 3), b = r(2, 4), n = r(2, 5), D2 = [[a, 0], [0, b]];
        if (coin()) { const k = r(0, 1); return { ...mq([['D', D2]], `Vilket tal står på rad ${k + 1}, kolumn ${k + 1} i D${sup(n)}?`), answer: [a, b][k] ** n }; }
        const v = [r(1, 5), r(1, 5)], k = r(0, 1);
        return { ...mq([['D', D2], ['v', v, true]], `${k ? 'Andra' : 'Första'} talet i D${sup(n)}·v?`), answer: [a, b][k] ** n * v[k] };
      }),
  ]);

  // =====================================================================================
  // 〰 Trigonometri
  // =====================================================================================
  const EXACT = [['sin', 0, 0], ['sin', 30, 0.5], ['sin', 90, 1], ['sin', 150, 0.5], ['sin', 210, -0.5], ['sin', 270, -1], ['cos', 0, 1], ['cos', 60, 0.5], ['cos', 90, 0], ['cos', 120, -0.5], ['cos', 180, -1], ['cos', 300, 0.5], ['tan', 45, 1], ['tan', 0, 0], ['tan', 135, -1]];
  addBranch('geometri', {
    id: 'trig', name: 'Trigonometri', icon: '🔺',
    nodes: [
      T('tr-rad', 'Grader och radianer', ['ge6'],
        'Ett varv är 360° = 2π radianer, ett halvt varv 180° = π rad. Omvandla: gånger π/180 (grader → rad) eller 180/π (rad → grader). 90° = π/2, 60° = π/3, 45° = π/4, 30° = π/6. Radianer är det naturliga måttet i matematik och fysik.',
        () => {
          const t = r(0, 2);
          if (t === 0) { const d = pick([30, 45, 60, 90, 180]); return { text: `${d}° = π/□ radianer. □ = ?`, answer: 180 / d }; }
          if (t === 1) { const n = pick([2, 3, 4, 6, 9, 12]); return { text: `π/${n} rad = □°`, answer: 180 / n }; }
          const k = pick([0.5, 1, 1.5, 2, 2.5, 3]); return { text: `${D(k)}π rad = □°`, answer: 180 * k };
        }),
      T('tr-exakt', 'Exakta värden: enhetscirkeln', ['tr-rad'],
        'På enhetscirkeln (radie 1) är cos v x-koordinaten och sin v y-koordinaten för punkten vid vinkeln v. Därför: sin 30° = ½, cos 60° = ½, sin 90° = 1, cos 90° = 0, cos 180° = −1 och tan v = sin v / cos v (tan 45° = 1). Se vinkeln som en punkt på cirkeln så kommer tecknet av sig självt.',
        () => { const [f, v, a] = pick(EXACT); return { text: `${f} ${v}° = ? (decimaltal)`, answer: a }; }),
      T('tr-ident', 'Trigonometriska identiteter', ['tr-exakt'],
        'Pythagoras på enhetscirkeln ger sin²v + cos²v = 1 – gäller för alla vinklar. Dessutom tan v = sin v / cos v och dubbla vinkeln: sin 2v = 2 sin v cos v, cos 2v = cos²v − sin²v. Med dem kan man förenkla uttryck och lösa trig-ekvationer utan kalkylator.',
        () => {
          const t = r(0, 3), [s, c] = pick(t < 2 ? [[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] : [[0.6, 0.8], [0.8, 0.6]]);
          if (t === 0) { const a = r(1, 99); return { text: `sin²v = ${D(a / 100)}. cos²v = ?`, answer: rd(1 - a / 100, 4) }; }
          if (t === 1) return { text: `sin v = ${D(s)} och v ligger i första kvadranten. cos v = ?`, answer: c };
          if (t === 2) return { text: `sin v = ${D(s)} och cos v = ${D(c)}. sin 2v = 2 sin v cos v = ?`, answer: rd(2 * s * c, 4) };
          return { text: `sin v = ${D(s)} och cos v = ${D(c)}. cos 2v = cos²v − sin²v = ?`, answer: rd(c * c - s * s, 4) };
        }),
      T('tr-sats', 'Sinussatsen', ['tr-exakt', 'ge5'],
        'I en godtycklig triangel gäller a / sin A = b / sin B = c / sin C – sidan delat med sinus för motstående vinkel är densamma för alla tre sidor. Känner du en sida och dess motstående vinkel plus ytterligare en vinkel eller sida hittar du resten. Används i lantmäteri och navigering.',
        () => {
          if (coin()) { const a = 2 * r(1, 8); return { text: `Triangel med vinkel A = 30° mitt emot a = ${a} och vinkel B = 90° mitt emot b. Sinussatsen ger b = ? (sin 30° = 0,5)`, answer: 2 * a }; }
          const a = 3 * r(1, 6); return { text: `Sinussatsen: a / sin A = b / sin B. Om sin A = 0,6 och sin B = 0,8 och a = ${a}, vad är b?`, answer: a * 4 / 3 };
        }),
      T('tr-cos', 'Cosinussatsen', ['tr-sats'],
        'Cosinussatsen: c² = a² + b² − 2ab · cos C. För C = 90° försvinner sista termen och det är Pythagoras. Den ger tredje sidan när du har två sidor och vinkeln mellan dem. Med C = 60° är cos C = ½ och c² = a² + b² − ab, med C = 120° är cos C = −½ och c² = a² + b² + ab.',
        () => {
          const [a, b, C, c] = pick([[3, 8, 60, 7], [5, 8, 60, 7], [7, 15, 60, 13], [3, 5, 120, 7], [5, 16, 120, 19], [7, 8, 120, 13]]), k = r(1, 3);
          return { text: `Triangel med sidorna a = ${a * k} och b = ${b * k} och vinkeln C = ${C}° mellan dem. Tredje sidan c = ? (cos ${C}° = ${C === 60 ? '0,5' : '−0,5'})`, answer: c * k };
        }),
    ],
  });

  // =====================================================================================
  // 📈 Analys, 📊 Statistik, 🎲 Sannolikhet, 🧮 Aritmetik, 📐 Geometri – luckor
  // =====================================================================================
  addTo('analys', [
    T('an-poly', 'Derivata av polynom i flera steg', ['an1'],
      'Derivera term för term: xⁿ → n·xⁿ⁻¹, en konstant försvinner. f(x) = 2x³ − 3x² + x − 5 → f′(x) = 6x² − 6x + 1. Sätt in x-värdet i f′ för lutningen där. Derivera f′ en gång till får du andraderivatan f″ – hur snabbt lutningen ändras (acceleration om f är läge).',
      () => {
        const a = nz(-3, 3), b = r(-4, 4), c = r(-5, 5), d = r(-6, 6), x0 = r(-2, 3);
        if (coin()) return { text: `f(x) = ${pol([a, b, c, d])}. f′(${N(x0)}) = ?`, answer: z(3 * a * x0 * x0 + 2 * b * x0 + c) };
        return { text: `f(x) = ${pol([a, b, c, d])}. Andraderivatan f″(${N(x0)}) = ?`, answer: z(6 * a * x0 + 2 * b) };
      }),
    T('an-prod', 'Produktregeln', ['an-poly'],
      'Derivatan av en produkt är inte produkten av derivatorna: (u · v)′ = u′ · v + u · v′. För f(x) = (x² + 1)(x + 3): u = x² + 1, v = x + 3 → f′ = 2x · (x + 3) + (x² + 1) · 1. Du kan alltid kontrollera genom att multiplicera ihop först och derivera efter.',
      () => {
        const a = nz(-3, 3), p = r(-4, 4), b = nz(-3, 3), q = r(-4, 4), x0 = r(-2, 3);
        return { text: `f(x) = (${pol([a, 0, p])})(${pol([b, q])}). f′(${N(x0)}) = ?`, answer: z(2 * a * x0 * (b * x0 + q) + (a * x0 * x0 + p) * b) };
      }),
    T('an-prim', 'Primitiv funktion', ['an1'],
      'Integrering är derivering baklänges. En primitiv funktion F till f har F′ = f: xⁿ får primitiv xⁿ⁺¹/(n + 1). Till 6x² hör F(x) = 2x³ (+ en konstant C, eftersom den försvinner vid derivering). Kontrollera alltid genom att derivera svaret.',
      () => {
        const n = r(1, 4), j = nz(-4, 5), c = j * (n + 1);
        return { text: `f(x) = ${pol([c, ...Array(n).fill(0)])}. En primitiv funktion är F(x) = k · x${sup(n + 1)}. k = ?`, answer: j };
      }),
    T('an-int', 'Integral = area under kurvan', ['an-prim', 'ar-pot'],
      'Den bestämda integralen ∫ₐᵇ f(x) dx = F(b) − F(a) är arean under kurvan (med tecken). Exempel: ∫₀³ 2x dx = [x²]₀³ = 9 − 0 = 9. Så beräknar man area, tillryggalagd sträcka ur en hastighetskurva, total energi och mycket mer.',
      () => {
        const n = r(1, 3), j = r(1, 4), c = j * (n + 1), b = r(1, 4);
        if (coin()) return { text: `∫ från 0 till ${b} av ${pol([c, ...Array(n).fill(0)])} dx = ?`, answer: j * b ** (n + 1) };
        return { text: `∫ från 1 till ${b + 1} av ${pol([c, ...Array(n).fill(0)])} dx = ?`, answer: j * ((b + 1) ** (n + 1) - 1) };
      }),
  ]);

  addTo('statistik', [
    T('st-std', 'Standardavvikelse', ['st3', 'rx-kvrot'],
      'Standardavvikelsen s mäter hur långt värdena i snitt ligger från medelvärdet. Steg: 1) medelvärdet, 2) varje värdes avvikelse i kvadrat, 3) medelvärdet av kvadraterna (variansen), 4) roten ur. För 2, 4, 6, 8: medel 5, avvikelser² 9, 1, 1, 9 → varians 5 → s ≈ 2,2. Här dividerar vi med n (hela populationen).',
      () => {
        for (let i = 0; i < 4000; i++) {
          const xs = Array.from({ length: 4 }, () => r(1, 15)), sum = xs.reduce((s, x) => s + x, 0); if (sum % 4) continue;
          const mean = sum / 4, v = xs.reduce((s, x) => s + (x - mean) ** 2, 0) / 4, s = Math.sqrt(v);
          if (Number.isInteger(s) && s > 0) return { text: `Värdena ${xs.join(', ')} är hela populationen. Standardavvikelsen (dela med n = 4)?`, answer: s };
        }
        return { text: 'Värdena 2, 4, 4, 4, 5, 5, 7, 9 är hela populationen. Standardavvikelsen (dela med n = 8)?', answer: 2 };
      }),
    T('st-normal', 'Normalfördelning: 68–95–99,7', ['st-std'],
      'Många mätningar (längd, mätfel, provresultat) följer en klockkurva. I en normalfördelning ligger ca 68 % inom ±1 standardavvikelse från medelvärdet, 95 % inom ±2 och 99,7 % inom ±3. z-värdet z = (x − medel) / s säger hur många s ett värde ligger från snittet. Det är därför ett värde över +2 s är ovanligt: bara ca 2,5 % är högre.',
      () => {
        const mu = 10 * r(5, 20), s = pick([2, 4, 5, 10]), t = r(0, 4);
        if (t === 0) return { text: `Medelvärde ${mu}, standardavvikelse ${s}. Hur många procent ligger mellan ${mu - s} och ${mu + s}?`, answer: 68 };
        if (t === 1) return { text: `Medelvärde ${mu}, standardavvikelse ${s}. Hur många procent ligger mellan ${mu - 2 * s} och ${mu + 2 * s}?`, answer: 95 };
        if (t === 2) return { text: `Medelvärde ${mu}, standardavvikelse ${s}. Hur många procent ligger över ${mu + 2 * s}? (95 % ligger inom ±2 s, resten delas lika)`, answer: 2.5 };
        if (t === 3) return { text: `Medelvärde ${mu}, standardavvikelse ${s}. Hur många procent ligger över ${mu + s}? (68 % inom ±1 s)`, answer: 16 };
        const zz = pick([-3, -2, -1.5, -1, 0.5, 1, 1.5, 2, 2.5, 3]); return { text: `Medelvärde ${mu}, standardavvikelse ${s}. Vilket z-värde har ${D(mu + zz * s)}? (z = (x − medel) / s)`, answer: zz };
      }),
  ]);

  addTo('sannolikhet', [
    T('sa-pascal', 'Pascals triangel och binomialkoefficienter', ['sa6'],
      'Pascals triangel: varje tal är summan av de två ovanför (1, 1 | 1, 2, 1 | 1, 3, 3, 1 | …). Rad n innehåller koefficienterna i (a + b)ⁿ och talen nCk. Raden summerar till 2ⁿ. Ex: (x + 1)⁴ = x⁴ + 4x³ + 6x² + 4x + 1, så koefficienten för x² är 6.',
      () => {
        const t = r(0, 2), n = r(3, 8);
        const C = (nn, k) => { let p = 1; for (let i = 1; i <= k; i++) p = p * (nn - k + i) / i; return Math.round(p); };
        if (t === 0) { const k = r(1, n - 1); return { text: `Pascals triangel, rad n = ${n} (översta raden är n = 0). Vilket tal står på plats k = ${k} (första talet är k = 0)?`, answer: C(n, k) }; }
        if (t === 1) { const nn = r(3, 10); return { text: `Hur mycket summerar rad n = ${nn} i Pascals triangel till?`, answer: 2 ** nn }; }
        const k = r(1, n - 1), n2 = r(3, 5), k2 = r(1, n2 - 1); void k; return { text: `Koefficienten för x${sup(k2)} i (x + 2)${sup(n2)}?`, answer: C(n2, k2) * 2 ** (n2 - k2) };
      }),
    T('sa-venn', 'Mängdlära och Venndiagram', ['sa1'],
      'Mängder kan överlappa. Unionen A ∪ B är alla i A eller B, snittet A ∩ B alla i båda. Formeln |A ∪ B| = |A| + |B| − |A ∩ B| undviker att räkna de som är i båda två gånger. Ex: 18 spelar fotboll, 15 simmar, 8 gör båda → 18 + 15 − 8 = 25 gör minst en.',
      () => {
        const both = r(2, 10), a = both + r(2, 12), b = both + r(2, 12), un = a + b - both, tot = un + r(0, 10), t = r(0, 3);
        if (t === 0) return { text: `${a} elever spelar fotboll, ${b} simmar, ${both} gör båda. Hur många gör minst en av sporterna?`, answer: un };
        if (t === 1) return { text: `|A| = ${a}, |B| = ${b} och |A ∪ B| = ${un}. Hur stort är snittet |A ∩ B|?`, answer: both };
        if (t === 2) return { text: `I en klass med ${tot} elever spelar ${a} fotboll, ${b} simmar och ${both} gör båda. Hur många gör ingen av sporterna?`, answer: tot - un };
        return { text: `${a} elever spelar fotboll, ${b} simmar, ${both} gör båda. Hur många spelar bara fotboll?`, answer: a - both };
      }),
  ]);

  addTo('aritmetik', [
    T('ar-procback', 'Procentuell förändring baklänges', ['ar-proc'],
      'Efter en höjning med 25 % är priset 1,25 gånger det gamla. Vill du hitta det gamla priset dividerar du: nytt / 1,25. Det är inte "dra bort 25 %"! (Räkna: 150 − 25 % = 112,50, men 120 + 25 % = 150.) Och förändringen i procent är (nytt − gammalt) / gammalt.',
      () => {
        const o = 20 * r(2, 30), t = r(0, 2);
        if (t === 0) { const p = pick([10, 20, 25, 50]); return { text: `Efter en prishöjning på ${p} % kostar varan ${o * (100 + p) / 100} kr. Vad kostade den före?`, answer: o }; }
        if (t === 1) { const p = pick([10, 20, 25, 40]); return { text: `Efter en rabatt på ${p} % kostar varan ${o * (100 - p) / 100} kr. Vad var ordinarie pris?`, answer: o }; }
        const p = pick([10, 20, 25, 50]), up = coin(), n = o * (100 + (up ? p : -p)) / 100;
        return { text: `Priset ${up ? 'steg' : 'sjönk'} från ${o} kr till ${n} kr. Hur många procent ${up ? 'ökade' : 'minskade'} det?`, answer: p };
      }),
    T('ar-ranta', 'Ränta och ränta på ränta', ['ar-proc', 'ar-pot'],
      'Med ränta på ränta multipliceras beloppet med förändringsfaktorn (1 + r) varje år: efter n år är det K · (1 + r)ⁿ. 1 000 kr till 10 % i 2 år: 1 000 · 1,1² = 1 210 kr – mer än 1 200 med enkel ränta. Små skillnader i ränta ger stora skillnader efter många år.',
      () => {
        if (r(0, 3) === 0) { const k = 1000 * r(1, 9), p = pick([2, 5, 10]); return { text: `Du sätter in ${G(k)} kr med ${p} % ränta (en gång per år). Hur mycket är räntan efter ett år?`, answer: k * p / 100 }; }
        const [p, n, mult] = pick([[10, 2, 100], [10, 3, 1000], [20, 2, 100], [20, 3, 1000], [50, 2, 100], [5, 2, 400], [100, 3, 100]]), k = mult * r(1, 4);
        return { text: `${G(k)} kr står i ${n} år med ${p} % ränta per år (ränta på ränta). Hur mycket finns efter ${n} år?`, answer: rd(k * (1 + p / 100) ** n, 4) };
      }),
  ]);

  addTo('geometri', [
    T('ge-likf', 'Likformighet och skala', ['ge4'],
      'Likformiga figurer har samma form men olika storlek. Alla längder skalas med samma faktor k, areor med k² och volymer med k³. Dubbla längden → 4 gånger arean, 8 gånger volymen. Kartor har skala: 1 : 50 000 betyder att 1 cm på kartan är 50 000 cm = 500 m i verkligheten.',
      () => {
        const t = r(0, 2);
        if (t === 0) { const sc = pick([10000, 20000, 25000, 50000, 100000]), cm = r(2, 9); return { text: `Karta i skala 1 : ${G(sc)}. ${cm} cm på kartan är hur många km i verkligheten?`, answer: rd(cm * sc / 100000, 4) }; }
        if (t === 1) { const k = pick([2, 3, 4, 1.5, 2.5]), s = 2 * r(1, 6), s2 = 2 * r(1, 6); return { text: `Två likformiga trianglar: en sida på ${s} i den lilla motsvarar ${s * k} i den stora. Vad motsvarar sidan ${s2} i den lilla?`, answer: s2 * k }; }
        const k = r(2, 5);
        if (coin()) { const a = r(2, 9); return { text: `En figur har arean ${a} cm². Alla längder görs ${k} gånger så stora. Ny area (cm²)?`, answer: a * k * k }; }
        return { text: `Alla längder i en kropp görs ${k} gånger så stora. Hur många gånger större blir volymen?`, answer: k ** 3 };
      }),
  ]);

  // =====================================================================================
  // 🧩 Tal och funktioner: komplexa tal, funktioner, talföljder
  // =====================================================================================
  const IP = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  addBranch('analys', {
    id: 'tal', name: 'Tal och funktioner', icon: '🧩',
    nodes: [
      T('fu-varde', 'Funktioner: värdet f(x)', ['al3', 'ar-pot'],
        'En funktion f ger precis ett värde f(x) för varje x. "f(x) = 2x² − 3x + 1" är en maskin: stoppa in x = −2 och räkna 2·(−2)² − 3·(−2) + 1 = 8 + 6 + 1 = 15. Tänk på parenteser runt negativa tal så att kvadraten tar hela talet.',
        () => {
          const x0 = r(-3, 4);
          if (coin()) { const a = nz(-3, 3), b = r(-5, 5), c = r(-6, 6); return { text: `f(x) = ${pol([a, b, c])}. f(${N(x0)}) = ?`, answer: z(a * x0 * x0 + b * x0 + c) }; }
          const a = nz(-4, 4), b = r(-6, 6); return { text: `f(x) = ${pol([a, b])}. f(${N(x0)}) = ?`, answer: z(a * x0 + b) };
        }),
      T('fu-samm', 'Sammansatta funktioner', ['fu-varde'],
        'f(g(x)) betyder: räkna g först, stoppa sedan resultatet i f. Med f(x) = 2x + 3 och g(x) = x² − 1: f(g(3)) = f(8) = 19, men g(f(3)) = g(9) = 80 – ordningen spelar roll! Läs inifrån och ut.',
        () => {
          const a = nz(-3, 3), b = r(-5, 5), c = r(-4, 4), x0 = r(-3, 4);
          if (coin()) return { text: `f(x) = ${pol([a, b])} och g(x) = ${pol([1, 0, c])}. f(g(${N(x0)})) = ?`, answer: z(a * (x0 * x0 + c) + b) };
          return { text: `f(x) = ${pol([a, b])} och g(x) = ${pol([1, 0, c])}. g(f(${N(x0)})) = ?`, answer: z((a * x0 + b) ** 2 + c) };
        }),
      T('fu-inv', 'Inversa funktioner', ['fu-samm', 'lg-losa'],
        'Inversen f⁻¹ ångrar f: f⁻¹(f(x)) = x. Lös ut x ur y = f(x). Till f(x) = 3x − 4 hör f⁻¹(y) = (y + 4)/3, så f⁻¹(11) = 5. Till x² (x ≥ 0) hör roten, och till 2ˣ hör log₂ – logaritmen är exponentialfunktionens invers.',
        () => {
          const t = r(0, 2);
          if (t === 0) { const a = nz(-4, 4), b = r(-6, 6), x = r(-4, 6); return { text: `f(x) = ${pol([a, b])}. f⁻¹(${N(a * x + b)}) = ?`, answer: x }; }
          if (t === 1) { const c = r(-5, 5), x = r(1, 9); return { text: `f(x) = ${pol([1, 0, c])} för x ≥ 0. f⁻¹(${N(x * x + c)}) = ?`, answer: x }; }
          const n = r(1, 9); return { text: `f(x) = 2^x. f⁻¹(${G(2 ** n)}) = ?`, answer: n };
        }),
      T('fo-arit', 'Aritmetiska talföljder och summor', ['al3'],
        'I en aritmetisk talföljd ökar termerna med samma differens d: aₙ = a₁ + (n − 1)·d. Summan av n termer är n · (a₁ + aₙ)/2 – medelvärdet av första och sista gånger antalet. Gauss löste 1 + 2 + … + 100 på så sätt: 100 · 101 / 2 = 5 050.',
        () => {
          const t = r(0, 3), a1 = r(-5, 10), d = nz(-5, 6);
          if (t === 0) { const n = r(5, 20); return { text: `Talföljden ${N(a1)}, ${N(a1 + d)}, ${N(a1 + 2 * d)}, … Vilket tal är term nummer ${n}?`, answer: z(a1 + (n - 1) * d) }; }
          if (t === 1) { const n = r(4, 12); return { text: `Summan av de ${n} första termerna i ${N(a1)}, ${N(a1 + d)}, ${N(a1 + 2 * d)}, …?`, answer: z(n * (2 * a1 + (n - 1) * d) / 2) }; }
          if (t === 2) { const n = r(10, 100); return { text: `1 + 2 + 3 + … + ${n} = ?`, answer: n * (n + 1) / 2 }; }
          const p = r(2, 5), q = p + r(2, 5); return { text: `I en aritmetisk följd är a${sub(p)} = ${N(a1 + (p - 1) * d)} och a${sub(q)} = ${N(a1 + (q - 1) * d)}. Differensen d = ?`, answer: d };
        }),
      T('fo-geo', 'Geometriska talföljder och summor', ['fo-arit', 'ar-pot'],
        'I en geometrisk följd multipliceras varje term med samma kvot q: aₙ = a₁·qⁿ⁻¹. Summan av n termer är a₁(qⁿ − 1)/(q − 1). Är |q| < 1 går även oändligt många termer att summera: a₁ / (1 − q). Så räknar man ränta på ränta, avbetalningar och bollen som studsar lägre och lägre.',
        () => {
          const t = r(0, 2);
          if (t === 0) { const a1 = r(1, 5), q = pick([2, 3, -2]), n = r(4, 7); return { text: `Talföljden ${N(a1)}, ${N(a1 * q)}, ${N(a1 * q * q)}, … Vilket tal är term nummer ${n}?`, answer: a1 * q ** (n - 1) }; }
          if (t === 1) { const a1 = r(1, 5), q = pick([2, 3]), n = r(3, 6); return { text: `Summan av de ${n} första termerna i ${a1}, ${a1 * q}, ${a1 * q * q}, …?`, answer: a1 * (q ** n - 1) / (q - 1) }; }
          const [nu, de] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]]), a1 = (de - nu) * r(1, 6);
          return { text: `Första termen ${a1}, kvoten ${nu}/${de}. Vad blir summan av alla (oändligt många) termer?`, answer: a1 * de / (de - nu) };
        }),
      T('ko-i', 'Komplexa tal: i', ['ar-pot', 'ar-neg'],
        'Det finns inget reellt tal vars kvadrat är −1, så vi hittar på ett: den imaginära enheten i med i² = −1. Potenserna upprepas i en cykel om fyra: i, −1, −i, 1, i, … Dela exponenten med 4 och titta på resten: i⁴³ = i³ = −i.',
        () => {
          const n = r(2, 80), p = IP[n % 4], k = r(0, 1);
          return { text: `${k ? 'Imaginärdelen' : 'Realdelen'} av i${sup(n)}?`, answer: z(p[k]) };
        }),
      T('ko-rak', 'Räkna med komplexa tal', ['ko-i', 'al6'],
        'Ett komplext tal är a + bi. Addera: realdelar för sig, imaginärdelar för sig. Multiplicera som parenteser och byt i² mot −1: (2 + 3i)(1 − i) = 2 − 2i + 3i − 3i² = 2 + i + 3 = 5 + i. Komplexa tal beskriver svängningar i elektronik och ljud (växelström).',
        () => {
          const a = nz(-5, 5), b = nz(-5, 5), c = nz(-5, 5), d = nz(-5, 5), k = r(0, 1), t = r(0, 2);
          const name = k ? 'Imaginärdelen' : 'Realdelen', A = `(${cx(a, b)})`, B = `(${cx(c, d)})`;
          if (t === 0) return { text: `${name} av ${A} + ${B}?`, answer: [a + c, b + d][k] };
          if (t === 1) return { text: `${name} av ${A} − ${B}?`, answer: [a - c, b - d][k] };
          return { text: `${name} av ${A} · ${B}?`, answer: z([a * c - b * d, a * d + b * c][k]) };
        }),
      T('ko-belopp', 'Belopp och konjugat', ['ko-rak', 'ge4'],
        'Beloppet |a + bi| = √(a² + b²) är avståndet från origo i det komplexa talplanet – Pythagoras! Konjugatet a − bi har motsatt imaginärdel, och z · z̄ = a² + b² = |z|² är alltid ett reellt tal. Det används för att dividera komplexa tal.',
        () => {
          const [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]), sa = coin() ? a : -a, sb = coin() ? b : -b, t = r(0, 2);
          if (t === 0) return { text: `|${cx(sa, sb)}| = ?`, answer: c };
          if (t === 1) return { text: `(${cx(sa, sb)}) · (${cx(sa, -sb)}) = ?`, answer: c * c };
          return { text: `|${cx(sa, sb)}|² = ?`, answer: c * c };
        }),
    ],
  });

  // =====================================================================================
  // 🔓 Vad kan jag lösa?
  // =====================================================================================
  const U = (title, problems, example) => ({ title, problems, example });
  const UNL = {
    'ar-tabell2': U('Snabbare butik, snabbare mejl', ['Hur mycket kostar 14 burkar à 17 kr?', 'Rutor i ett rum: 16 · 18 plattor', 'Överslag i fikakön utan mobilen'], '13 · 17 = 13 · 10 + 13 · 7 = 130 + 91 = 221 – det går fortare i huvudet än att leta efter mobilen.'),
    'hu-gange': U('Priser och mängder i huvudet', ['Tre biljetter à 79 kr', 'Fem lådor med 24 flaskor i varje', 'Veckolön: 38 kr/h · 6 h'], '24 · 7 = 20 · 7 + 4 · 7 = 140 + 28 = 168.'),
    'hu-div2': U('Dela rättvist', ['Dela 288 kr på 12 personer', 'Hur många 15-minuters pass ryms i 5 timmar?', 'Snittpris per styck'], '288 / 12 = 24: 12 · 24 = 240 + 48 = 288.'),
    'hu-rest': U('Det som blir över', ['Hur många bilar behövs för 23 personer med 5 platser/bil?', 'Veckodagar: vilken dag blir det om 100 dagar?', 'Klockan: vad är klockan 50 timmar efter 14.00?'], '100 dagar = 14 veckor + 2 dagar: samma veckodag plus två. Resten räknar vi i varje klocka och kalender.'),
    'hu-kvadrat': U('Kvadrater, areor och Pythagoras', ['Hur stor är en kvadratisk yta med sidan 17 m?', 'Pythagoras: 12² + 16² = 20²', 'Beräkna fallhöjd och sträckor snabbt'], 'En tomt på 23 · 23 m: 23² = 529 m² – dela upp som 20² + 2·20·3 + 3² = 400 + 120 + 9.'),
    'hu-trick': U('Mästare i kassan', ['Räkna moms och rabatter snabbt', '48 · 25 = 1 200 (en fjärdedel av 4 800)', '37 · 11 = 407 utan penna'], '25 · 36 = 36 / 4 · 100 = 900. Rätt dividerat och uppflyttat – inga tabeller behövs.'),
    'hu-fem': U('Fem-knepet', ['Arean av ett kvadratiskt rum på 35 · 35', 'Dubbelkolla en kalkylator-siffra', 'Imponera på en kompis'], '75² = 7 · 8 = 56, sedan 25: 5 625. Det går på två sekunder.'),
    'hu-konj': U('Konjugatregeln i praktiken', ['48 · 52 = 2 496 i huvudet', 'Förenkla skillnader av kvadrater', 'Rationalisera nämnare med rötter'], '47 · 53 = 50² − 3² = 2 500 − 9 = 2 491.'),
    'hu-overslag': U('Rimlighetskoll av alla svar', ['Är en kalkylatorsumma rimlig?', 'Budgetera för en resa utan exakta tal', 'Upptäck fel i en faktura'], 'Kvittot visar 487 + 312 + 195 = 1 094? Överslag: 500 + 300 + 200 = 1 000 – nära, svaret är rimligt (exakt 994 – ett knappfel!).'),
    'hu-proc': U('Rea, dricks och moms', ['Dricks på 15 % av 240 kr', 'Rea 25 %: vad kostar tröjan?', 'Moms på 25 %: hur mycket är det av priset?'], '15 % av 240 → 10 % = 24, 5 % = 12, tillsammans 36 kr.'),
    'hu-brak': U('Matlagning och musik', ['Hur mycket är 1/2 dl + 1/3 dl?', 'Notvärden: 3/4 + 1/8 taktslag', 'Dela upp arbete: 1/3 + 1/4 av en uppgift'], '1/2 + 1/3 = 3/6 + 2/6 = 5/6 – nästan en hel deciliter.'),
    'hu-std': U('Stora och små tal', ['Avstånd i universum, storlek på celler', 'Läsa av vetenskapliga siffror (t.ex. 3 · 10⁸ m/s)', 'Kalkylatorns "E"-notation'], 'Ljusets hastighet 299 792 458 m/s ≈ 3,0 · 10⁸ m/s. Ljuset från solen tar 1,5 · 10¹¹ / 3 · 10⁸ ≈ 500 s.'),
    'hu-delbar': U('Förkorta och kolla utan kalkylator', ['Kan 252 delas lika på 9 personer?', 'Förkorta bråk snabbare', 'Kontrollsiffror i personnummer och ISBN bygger på delbarhet'], '252: siffersumma 2 + 5 + 2 = 9 → delbar med 9. 252 / 9 = 28.'),
    'hu-prim': U('Kryptering och nycklar', ['Hur webben skyddar kreditkort (RSA)', 'Varför 17 pinnar inte kan delas jämnt', 'Hitta alla delare till ett tal'], 'RSA-kryptering bygger på att det är lätt att multiplicera två stora primtal men nästan omöjligt att faktorisera produkten.'),
    'hu-sgd': U('Förkorta och synkronisera', ['Förkorta 24/36 till 2/3', 'När syns två blinkande ljus samtidigt (MGM)?', 'Hur många lika stora plattor ryms i golvet?'], 'Två lampor blinkar var 6:e och var 8:e sekund: de blinkar samtidigt vart MGM(6, 8) = 24:e sekund.'),
    'hu-talsys': U('Datorns språk', ['Färgkoder i webbdesign: #FF8800', 'IP-adresser och subnät', 'Hur många olika färger rymmer 8 bitar?'], 'Färgen #FF8800: röd FF = 255, grön 88 = 136, blå 00 = 0 – i orange. Hex är bara en kortskrift för binära data.'),
    'rx-kvrot': U('Sidor, avstånd och fall', ['Sidan i en kvadratisk tomt på 400 m²', 'Pythagoras i praktiken', 'Hur lång tid tar ett fall från 20 m? (t = √(2h/g))'], 'En kvadratisk tomt på 625 m² har sidan √625 = 25 m.'),
    'rx-uppskatta': U('Rimlighet utan kalkylator', ['Ungefär hur lång är diagonalen i ett 6 × 6 m-rum?', 'Är √200 ungefär 14?', 'Snabb koll av ett mätvärde'], '√200 ligger mellan 14 (196) och 15 (225), närmare 14 – svaret ≈ 14,1.'),
    'rx-kubrot': U('Volym och sidlängd', ['Hur lång är sidan i en kub som rymmer 125 liter?', 'Skala upp en modell: volym ×8 betyder längd ×2', 'Densitet och ytor i naturen'], 'En kub på 1 000 cm³ har sidan ∛1000 = 10 cm. Dubbel sida ger 8 gånger volymen.'),
    'rx-lagar': U('Räkna med potenser smidigt', ['Förenkla 2¹⁰ · 2⁻³', 'Stora tal i fysik: 10⁸ · 10⁻⁵', 'Förenkla uttryck i fysikformler'], '10⁸ · 10⁻⁵ = 10³ = 1 000 – utan att skriva ut en enda nolla.'),
    'rx-neg': U('Små tal och storleksordningar', ['Hur stor är en nanometer (10⁻⁹ m)?', 'Sannolikheter som 2⁻¹⁰ (tio slantsinglingar efter varandra)', 'Skriva 0,001 som tiopotens'], 'Chansen att få klave tio gånger i rad: 2⁻¹⁰ = 1/1 024 ≈ 0,1 %.'),
    'rx-brakexp': U('Rötter som potenser', ['Tillväxt: 2^(1/2) är faktorn per halvår om ett år ger faktor 2', 'Kvadratroten på räknaren som ^0,5', 'Skalningslagar i biologi (ämnesomsättning ~ massa^(3/4))'], 'Om något fördubblas på ett år växer det med faktorn 2^(1/12) ≈ 1,059 per månad – det är också förhållandet mellan två halvtoner på ett piano.'),
    'rx-forenkla': U('Exakta svar med rötter', ['Diagonalen i en kvadrat med sidan 6: √72 = 6√2', 'Exakta svar i geometri', 'Förenkla rötter före beräkning'], 'Kvadratens diagonal = sidan · √2. För sidan 6 blir den 6√2 ≈ 8,49.'),
    'rx-rationalisera': U('Snyggare exakta svar', ['Förenkla 6/√2 = 3√2', 'Jämföra rotuttryck för hand', 'Förenkla svar i trigonometri'], '1/√2 = √2/2 ≈ 0,71: därför skrivs sin 45° ofta som √2/2.'),
    'rx-tvapot': U('Hur datorer lagrar saker', ['Hur många färger har en 24-bitars bild?', 'Hur många olika lösenord med 8 tecken (bits)?', 'Varför 1 KiB = 1 024 byte'], 'Med 8 bitar per färgkanal: 256 nivåer. Tre kanaler ger 256³ ≈ 16,8 miljoner färger.'),
    'rx-prefix': U('Enhetsprefix', ['Hur många byte är 3,5 GB?', 'Hur många mikrometer är 0,02 mm?', 'Vad betyder 5 GHz på en dator?'], '5 GHz = 5 · 10⁹ svängningar per sekund; varje svängning tar 0,2 ns (2 · 10⁻¹⁰ s).'),
    'lg-10': U('Storlek på tal', ['Hur många gånger större är 1 000 000 än 1 000?', 'Hur många siffror har ett tal?', 'pH och Richterskalan'], 'log 1 000 000 = 6: en miljon har sex nollor.'),
    'lg-2': U('Bitar och binärt', ['Hur många bitar behövs för att numrera 1 000 saker?', 'Hur många frågor (ja/nej) behövs för att hitta ett tal mellan 1 och 1 024?', 'Binärsökning i en sorterad lista'], 'Gissa ett tal mellan 1 och 1 024: tio ja/nej-frågor räcker eftersom log₂(1 024) = 10.'),
    'lg-b': U('Vilken exponent?', ['Hur många gånger tredubblas något tills det är 243?', 'Hur många mellanled i ett träd med 4 grenar per nod?', 'Antal siffror i andra talsystem'], '3⁵ = 243, alltså log₃(243) = 5.'),
    'lg-bas': U('Hitta tillväxtfaktorn', ['Vilken faktor per steg växer 1 → 64 på 3 steg?', 'Basen i ett talsystem', 'Räkna ut skalning i modeller'], 'Om 3 steg ger faktor 64 växer det med 64^(1/3) = 4 per steg.'),
    'lg-lagar': U('Multiplikation blir addition', ['Räknestickan: addera längder i stället för att multiplicera tal', 'Förenkla uttryck med logaritmer', 'Stora produkter (som fakulteter) i datorer'], 'log(4) + log(25) = log(100) = 2: multiplikationen 4 · 25 blev en addition. Räknestickan som tog människan till månen byggde på just detta.'),
    'lg-losa': U('När blir det så mycket?', ['När når ett sparande 100 000 kr med 7 % ränta?', 'Hur många dubblingar tills befolkningen är 8 miljarder?', 'Hur länge tills läkemedlet är nedbrutet?'], '1,07ˣ = 2 ⇒ x = log 2 / log 1,07 ≈ 10,2 år – därför är 72-regeln en bra tumregel.'),
    'lg-siffror': U('Storleken på riktigt stora tal', ['Hur många siffror har 2¹⁰⁰?', 'Hur stor är en googol (10¹⁰⁰)?', 'Hur många siffror har 100! (100 fakultet)?'], '2¹⁰⁰ har ⌊100 · 0,301⌋ + 1 = 31 siffror – utan att räkna ut talet.'),
    'lg-uppskatta': U('Snabbt rimlighetskoll', ['Hur många siffror har ett tal efter multiplikationen?', 'Uppskatta pH utan miniräknare', 'Ljudnivå i dB vid dubblad effekt (+3 dB = 10 · log 2)'], 'Dubblar du ljudets effekt ökar nivån med 10 · log 2 ≈ 3 dB – därför är 3 dB "en fördubbling".'),
    'lg-ln': U('Naturlig tillväxt', ['Kontinuerlig ränta: tiden t = ln(2)/r', 'Radioaktivt sönderfall: halveringstid = ln 2 / λ', 'Maskininlärning: logistisk regression och entropi'], 'Med 5 % kontinuerlig ränta tar fördubbling ln 2 / 0,05 ≈ 13,9 år.'),
    'lg-dubbl': U('Fördubbling i verkligheten', ['Hur länge tills sparandet fördubblas (72-regeln)?', 'Virus och bakterier som delar sig', 'Mooores lag: antal transistorer fördubblas vartannat år'], 'Pengar till 6 % fördubblas på ca 72/6 = 12 år. Efter 36 år har du åtta gånger så mycket.'),
    'lg-tillamp': U('Skalor som sträcker sig över miljarder', ['pH: syra och bas', 'Decibel: hur mycket starkare är ett ljud?', 'Richterskalan och stjärnors magnitud'], 'En jordbävning av magnitud 8 har 100 gånger större utslag än magnitud 6 – och frigör ungefär 1 000 gånger mer energi.'),
    'la-add': U('Blanda och skala bilder', ['Lägga ihop två bilder (pixel för pixel)', 'Ljusstyrka: multiplicera alla pixlar med 1,2', 'Summera månadsvisa tabeller'], 'En gråskalebild är en matris av tal 0–255. Gör den ljusare genom att addera en matris med 30 överallt.'),
    'la-transp': U('Rader blir kolumner', ['Statistik: kovariansmatriser (XᵀX)', 'Skalärprodukt som matrismultiplikation (uᵀv)', 'Byta mellan "rader som personer" och "rader som egenskaper" i data'], 'Minsta kvadratmetoden – grunden i maskininlärning – löser (AᵀA)x = Aᵀb, och transponatet är med i varje steg.'),
    'la-spar': U('Ett enkelt mått på matrisen', ['Summan av egenvärdena utan att räkna ut dem', 'Kvantfysik och statistik', 'Snabb kontroll av beräkningar'], 'Spåret av [3 1; 2 4] är 7 – så egenvärdena summerar till 7 (de är 2 och 5).'),
    'la-id': U('Ingenting förändras', ['Börja en iteration med "ingen förändring"', 'Verifiera att en invers är rätt (A·A⁻¹ = I)', 'Neuronnät: "skip connections" lägger till identiteten'], 'Du kontrollerar en invers genom att multiplicera: ger A · B enhetsmatrisen är B inversen till A.'),
    'la-inv': U('Ångra en transformation', ['Vrida tillbaka en bild som roterats', 'Kryptering med Hill-chiffer', 'Lösa ekvationssystem med matriser'], 'Rotation 90° moturs [0 −1; 1 0] har inversen [0 1; −1 0] – rotation 90° medurs. Inversen ångrar vridningen.'),
    'la-invlos': U('Lösa system i stor skala', ['Ekonomi: input-output-modeller (Leontief, Nobelpris)', 'Elnät och kretsar med många noder', 'Lösa 1 000 ekvationer på en gång i en dator'], 'En ekonomi med flera branscher: "vad måste varje bransch producera för att möta efterfrågan?" är precis Ax = b med x = A⁻¹b.'),
    'la-det3': U('Volym i rummet', ['Volymen av en parallellepiped från tre vektorer', 'Om tre ekvationer med tre okända har en unik lösning', 'Orientering i 3D-grafik (spegling?)'], 'Vektorerna (1,0,0), (0,2,0), (0,0,3) spänner upp en låda med volymen det = 6.'),
    'la-avb': U('Datorgrafik och spel', ['Spegla en spelfigur', 'Rotera kameran i ett 3D-spel', 'Skala upp en bild vid zoom'], 'Varje bildruta i ett spel multiplicerar miljontals hörn med matriser: [0 −1; 1 0]·(x, y) = (−y, x) vrider punkten 90°.'),
    'la-kryss': U('Vinkelrät riktning och moment', ['Normalvektor till en yta (för ljus i 3D-grafik)', 'Kraftmoment och vridning i fysik', 'Magnetisk kraft: F = q·v × B'], 'Normalen till en yta ges av kryssprodukten av två vektorer i ytan – därför kan datorn räkna ut hur starkt lampan lyser.'),
    'la-vinkel': U('Hur lika, hur vinkelrät?', ['Är två krafter vinkelräta? (skalärprodukt 0)', 'Likhet mellan dokument och sökfrågor (cosinuslikhet)', 'Vinkeln mellan två riktningar i datorspel'], 'Googles sökning, Spotifys rekommendationer och AI-embeddings jämför vektorer med cos θ = u·v / (|u||v|).'),
    'la-proj': U('Närmaste punkt och "skuggan"', ['Kortaste avståndet från en punkt till en linje', 'Anpassa en rät linje till mätdata (minsta kvadratmetoden)', 'Ljudfilter: dela upp en signal i komponenter'], 'Minsta kvadratmetoden hittar den linje som ligger närmast alla mätpunkter – det är en projektion i många dimensioner.'),
    'la-beroende': U('Är informationen ny?', ['Är en tredje ekvation överflödig?', 'Hur många oberoende mätvärden finns det?', 'Är tre krafter i balans?'], 'Tre ekvationer där den tredje är summan av de två första ger ingen ny information: vektorerna är linjärt beroende.'),
    'la-rang': U('Hur mycket information finns det egentligen?', ['Bildkomprimering: lågrangsapproximation av en bild (SVD)', 'Rekommendationssystem: smak = få dolda faktorer', 'Hur många ekvationer behövs egentligen?'], 'Netflix-prisets vinnare byggde på att "smaken" hos miljoner användare kan beskrivas med bara ett tjugotal faktorer – en matris med låg rang.'),
    'la-markov': U('Vart är det på väg?', ['Google PageRank: vart hamnar en slumpvandrare på webben?', 'Väder, trafik, marknadsandelar', 'Autokomplettering: sannolikhet för nästa ord'], 'Från tillståndet "50 % sol" till "60 % sol" i morgon: en Markovkedja är bara en matris gånger en vektor, om och om igen.'),
    'la-eigtd': U('Stabilitet och svängning', ['Är ett system stabilt eller exploderar det? (egenvärden under 1)', 'Svängningar i broar och byggnader', 'Populationsmodeller: växer eller dör arten ut?'], 'Spår 7 och determinant 10 ⇒ λ² − 7λ + 10 = 0 ⇒ λ = 2 och 5. Största egenvärdet 5 styr den långsiktiga tillväxten.'),
    'la-diagpot': U('Långt fram i tiden', ['Fibonacci-talet nummer 100 direkt', 'Befolkning och Markovkedjor efter 50 steg', 'Matris-exponentialer i fysik och reglerteknik'], 'Med diagonalisering ger Aⁿ = P·Dⁿ·P⁻¹ värdet efter n steg utan att upprepa multiplikationen n gånger – grunden för Fibonacci-formeln med guldsnittet.'),
    'tr-rad': U('Svängningar och cirklar', ['Vinkelhastighet och frekvens', 'Båglängd = r · θ (θ i radianer)', 'Programmering: alla trig-funktioner räknar i radianer'], 'Bågen på en cirkel med radie 5 och vinkel π/3 är 5 · π/3 ≈ 5,2 – enkelt eftersom radianer är längd/radie.'),
    'tr-exakt': U('Vinklar utan kalkylator', ['Höjd på ett skidbacksbacke med 30° lutning', 'Krafter på snett plan: sin 30° = ½', 'Rotera en punkt i en bild'], 'På ett 30°-plan drar tyngdkraften nedför med mg · sin 30° = mg/2 – hälften av tyngden.'),
    'tr-ident': U('Förenkla och bevisa', ['Förenkla trigonometriska uttryck', 'Elektronik: effekt i växelström', 'Ljud: sin²+cos² = 1 ger konstant energi'], 'Känner du sin v kan du direkt få cos v (och därmed tan v) – utan att veta vinkeln.'),
    'tr-sats': U('Lantmäteri och navigering', ['Avstånd över en sjö med två mätpunkter', 'Triangulering: GPS och kartläggning', 'Hur hög är ett torn, om du mäter från två håll?'], 'Mät baslinjen 100 m och två vinklar – sinussatsen ger avståndet till en punkt över ett vatten du inte kan korsa.'),
    'tr-cos': U('Tredje sidan', ['Avstånd mellan två fartyg som kör åt olika håll', 'Kraftresultanter när två krafter bildar en vinkel', 'Räkna ut vinklar när alla sidor är kända'], 'Två båtar lämnar samma punkt med 60° mellan kurserna. Cosinussatsen ger avståndet mellan dem efter t timmar.'),
    'an-poly': U('Hastighet och acceleration', ['Läge, fart och acceleration är derivata efter derivata', 'Var en kurva har sin lutning noll', 'Optimering av vinst och material'], 'Om läget är s(t) = t³ − 6t² + 9t så är farten s′(t) = 3t² − 12t + 9 och accelerationen 6t − 12.'),
    'an-prod': U('När storheter varierar samtidigt', ['Intäkt = pris · antal, båda ändras', 'Area av en rektangel som ändrar både bredd och höjd', 'Fysik: rörelsemängd = massa · fart när massan också ändras (raket)'], 'Intäkt = pris(t) · antal(t): ökningen är pris′·antal + pris·antal′ – bådas förändring bidrar.'),
    'an-prim': U('Derivering baklänges', ['Från fart till sträcka', 'Från ändringstakt till total mängd', 'Återskapa en funktion ur dess lutning'], 'Är farten v(t) = 6t m/s är sträckan s(t) = 3t² + C – en primitiv funktion.'),
    'an-int': U('Area, sträcka och totalsummor', ['Arean under en kurva', 'Total sträcka ur en hastighetskurva', 'Hur mycket vatten har runnit genom en kran?'], 'En bil med fart v = 2t (m/s) har efter 4 s kört ∫₀⁴ 2t dt = 16 m.'),
    'st-std': U('Hur mycket varierar det?', ['Hur jämna är provresultaten?', 'Risk i aktier = standardavvikelse av avkastningen', 'Kvalitetskontroll i fabriker (6σ)'], 'Två klasser med medelbetyg 3,0 kan skilja: i den ena är alla 3, i den andra hälften 1 och hälften 5. Standardavvikelsen 0 respektive 2 avslöjar det.'),
    'st-normal': U('Klockkurvan i verkligheten', ['Hur ovanlig är en längd på 190 cm?', 'IQ-tester (medel 100, s = 15)', 'Är mätfelet normalt eller en varning?'], 'IQ har medel 100 och s = 15: 95 % ligger mellan 70 och 130, och bara 2,5 % över 130.'),
    'sa-pascal': U('Mönster i antal vägar', ['Hur många vägar finns i ett rutnät?', 'Binomialfördelningen: hur många rätt på ett prov med gissning?', 'Expandera (a + b)ⁿ utan att multiplicera'], 'Slå en slant 4 gånger: 1, 4, 6, 4, 1 olika sätt att få 0, 1, 2, 3, 4 klave – rad 4 i Pascals triangel (summa 16 utfall).'),
    'sa-venn': U('Räkna överlapp rätt', ['Elever som läser flera språk', 'Kunder som köper flera produkter', 'Sökning med OCH/ELLER i databaser'], '30 elever, 18 fotboll, 15 simning, 8 båda → 25 gör minst en, alltså gör 5 ingen. Utan formeln hade du räknat 8 elever två gånger.'),
    'ar-procback': U('Vad kostade det från början?', ['Ursprungspris efter rea', 'Lön före skatt när du bara vet nettot', 'Hur mycket har priset egentligen ändrats?'], 'Efter 20 % rabatt kostar tröjan 240 kr. Före var priset 240 / 0,8 = 300 kr – inte 240 · 1,2 = 288.'),
    'ar-ranta': U('Sparande och lån', ['Hur mycket växer ett sparande på 10 år?', 'Hur dyrt blir ett lån med ränta på ränta?', 'Hur mycket skiljer 1 % mer ränta på lång sikt?'], '10 000 kr med 7 % i 10 år blir ungefär 19 700 kr – nästan en fördubbling.'),
    'ge-likf': U('Kartor, modeller och skalor', ['Hur långt är 5 cm på kartan i verkligheten?', 'Skala upp en ritning eller modell', 'Varför dubbla längden ger fyra gånger arean (och åtta gånger volymen)'], 'Dubblar du alla mått på ett litet hus i skala blir ytan fyra gånger större och volymen åtta gånger större.'),
    'fu-varde': U('Maskiner som räknar', ['Taxans pris: f(km) = 45 + 18·km', 'Kalkylblad: varje formel är en funktion', 'Programmering: funktioner med in- och utdata'], 'f(x) = 45 + 18x: för 12 km blir priset f(12) = 45 + 216 = 261 kr.'),
    'fu-samm': U('Funktioner efter varandra', ['Pris efter rabatt och sedan moms', 'Valutakonvertering i två steg', 'Neuronnät: lager på lager av funktioner'], 'Rabatt g(p) = 0,8p och sedan moms f(p) = 1,25p ger f(g(p)) = p · 0,8 · 1,25 = p – 20 % rabatt följd av 25 % påslag tar tillbaka exakt det som drogs av.'),
    'fu-inv': U('Räkna baklänges', ['Vilken temperatur i Celsius motsvarar 77 °F?', 'Vilket pris före moms?', 'Dekryptera ett meddelande'], 'F = 1,8·C + 32 ⇒ C = (F − 32) / 1,8: 77 °F är 25 °C.'),
    'fo-arit': U('Jämn ökning', ['Sparande med fast belopp varje månad', 'Hur många rader har en trappa av stolar?', 'Total lön när den ökar med lika mycket varje år'], 'Spara 200 kr första månaden och 50 kr mer varje månad: efter 12 månader har du (200 + 750) · 12 / 2 = 5 700 kr.'),
    'fo-geo': U('Exponentiell ökning och minskning', ['Ränta på ränta, avbetalningar', 'Hur långt studsar en boll innan den ligger still?', 'Ett virus som sprids – hur många smittade efter n dagar?'], 'En boll studsar upp till 3/4 av förra höjden: släpps den från 1 m studsar den sammanlagt 1 + 2 · (3/4)/(1 − 3/4) = 7 m.'),
    'ko-i': U('Tal som vrider', ['Rotation: multiplikation med i = vridning 90°', 'Elektronik: växelström och fasförskjutning', 'Kvantmekanik och signalbehandling'], 'Multiplicera med i vrider ett tal 90° i det komplexa planet. Fyra gånger → hela varvet (i⁴ = 1).'),
    'ko-rak': U('Svängningar och fraktaler', ['Växelström och radiosignaler', 'Mandelbrotmängden: z → z² + c', 'Lösa ekvationer som saknar reella rötter (x² + 1 = 0)'], 'Mandelbrotmängdens berömda bilder kommer ur att räkna z² + c om och om igen med komplexa tal.'),
    'ko-belopp': U('Storlek och riktning i planet', ['Styrkan på en signal', 'Avståndet i det komplexa planet', 'Dividera komplexa tal med konjugatet'], '|3 + 4i| = 5 – precis som Pythagoras i en 3-4-5-triangel.'),
  };
  m.branches.flatMap(b => b.nodes).forEach(n => { if (UNL[n.id] && !n.unlocks) n.unlocks = UNL[n.id]; });
  window.MATTE_MER3_UNLOCKS = UNL;
})();
