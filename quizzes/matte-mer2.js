// Matte, runda 12: ekvationssystem (substitution, addition, tre okända), Gausselimination steg för steg
// och vardagens algebra – rörelse och möten, kranar och flöden, blandningar. Laddas efter matte-mer.js.
(() => {
  const m = (window.TRACKS || []).find(t => t.id === 'matte'); if (!m) return;
  const br = id => m.branches.find(b => b.id === id);
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const nz = (a, b) => { let v = 0; while (!v) v = r(a, b); return v; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const N = n => (n < 0 ? '−' + -n : String(n));
  const dec = (x, d = 2) => String(Math.round(x * 10 ** d) / 10 ** d).replace('.', ',');
  // ax + by (+ cz) = d som text, utan 1:or och med riktiga minustecken
  const term = (c, v, first) => (c === 0 ? '' : `${first ? (c < 0 ? '−' : '') : c < 0 ? ' − ' : ' + '}${Math.abs(c) === 1 ? '' : Math.abs(c)}${v}`);
  const lhs = (cs, vs) => { let s = '', f = true; cs.forEach((c, i) => { if (c) { s += term(c, vs[i], f); f = false; } }); return s || '0'; };
  const eqn = (cs, d, vs = ['x', 'y', 'z']) => `${lhs(cs, vs)} = ${N(d)}`;
  const sysH = rows => `<div class="eqsys">${rows.map(x => `<div>${x}</div>`).join('')}</div>`;
  const det3 = A => A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]);
  const aug = (A, b) => `<table class="mtx aug">${A.map((row, i) => `<tr>${row.map(v => `<td>${N(v)}</td>`).join('')}<td class="augb">${N(b[i])}</td></tr>`).join('')}</table>`;

  // ---------- Algebra: ekvationssystem ----------
  br('algebra').nodes.push(
    {
      id: 'al-sys1', name: 'Ekvationssystem: substitution', req: ['al4'],
      desc: 'Två ekvationer, två okända. Lös ut en variabel ur den ena (eller använd den som redan står ensam) och sätt in i den andra. Exempel: y = 2x och x + y = 9 → x + 2x = 9 → x = 3, y = 6.',
      gen: () => {
        const x = r(-4, 6), y = r(-4, 6), a = nz(-3, 3), c = nz(-3, 3);
        const e1 = `y = ${a === 1 ? '' : a === -1 ? '−' : N(a)}x${y - a * x ? (y - a * x < 0 ? ' − ' + (a * x - y) : ' + ' + (y - a * x)) : ''}`;
        const e2 = eqn([1, c], x + c * y), askY = Math.random() < 0.5;
        return { text: `${e1} och ${e2}. ${askY ? 'y' : 'x'} = ?`, html: sysH([e1, e2]) + `<div>${askY ? 'y' : 'x'} = ?</div>`, answer: askY ? y : x };
      },
    },
    {
      id: 'al-sys2', name: 'Additionsmetoden', req: ['al-sys1'],
      desc: 'Gör så att en variabel har motsatta koefficienter (multiplicera en ekvation om det behövs) och addera ekvationerna – då försvinner den. 2x + 3y = 12 och 4x − 3y = 6: addera → 6x = 18 → x = 3.',
      gen: () => {
        let a1, b1, a2, b2;
        do { a1 = nz(-5, 5); b1 = nz(-5, 5); a2 = nz(-5, 5); b2 = Math.random() < 0.5 ? -b1 : nz(-5, 5); } while (a1 * b2 - a2 * b1 === 0);
        const x = r(-5, 5), y = r(-5, 5), e1 = eqn([a1, b1], a1 * x + b1 * y), e2 = eqn([a2, b2], a2 * x + b2 * y), askY = Math.random() < 0.5;
        return { text: `${e1} och ${e2}. ${askY ? 'y' : 'x'} = ?`, html: sysH([e1, e2]) + `<div>${askY ? 'y' : 'x'} = ?</div>`, answer: askY ? y : x };
      },
    },
    {
      id: 'al-sys3', name: 'Tre ekvationer, tre okända', req: ['al-sys2'],
      desc: 'Eliminera en variabel i två par av ekvationerna – då har du två ekvationer med två okända kvar. Lös dem och sätt tillbaka. (Med matriser heter det Gausselimination.)',
      gen: () => {
        let A;
        do { A = [0, 1, 2].map(() => [0, 1, 2].map(() => r(-3, 3))); } while (det3(A) === 0 || A.some(row => row.every(v => !v)));
        const s = [r(-4, 4), r(-4, 4), r(-4, 4)], b = A.map(row => row.reduce((t, a, k) => t + a * s[k], 0)), k = r(0, 2), v = 'xyz'[k];
        const rows = A.map((row, i) => eqn(row, b[i]));
        return { text: `${rows.join(', ')}. ${v} = ?`, html: sysH(rows) + `<div>${v} = ?</div>`, answer: s[k] };
      },
    },
    // ---------- Vardagens algebra: rörelse, flöden, blandningar ----------
    {
      id: 'al-rorelse', name: 'Rörelse: möten och ikappkörning', req: ['al3'],
      desc: 'Sträcka = fart · tid. Mot varandra: farterna läggs ihop. Åt samma håll: skillnaden i fart är hur snabbt avståndet krymper. Svara i timmar (decimal, t.ex. 1,5).',
      gen: () => {
        const t = pick([0, 1, 2]);
        if (t === 0) {
          const v1 = 10 * r(4, 9), v2 = 10 * r(4, 9), h = pick([0.5, 1, 1.5, 2, 2.5, 3]), d = (v1 + v2) * h;
          return { text: `Två bilar startar samtidigt från två städer ${d} km från varandra och kör mot varandra i ${v1} och ${v2} km/h. Efter hur många timmar möts de?`, answer: h, tol: 0.01 };
        }
        if (t === 1) {
          const v1 = pick([4, 5, 6, 15, 20]), lead = pick([0.5, 1, 2]), v2 = v1 * pick([2, 3, 4, 5]), h = v1 * lead / (v2 - v1);
          return { text: `Ada ${v1 < 10 ? 'går' : 'cyklar'} i ${v1} km/h. ${lead === 0.5 ? 'En halvtimme' : lead + ' h'} senare startar Bo från samma ställe i ${v2} km/h. Hur många timmar efter Bos start hinner han ikapp? (2 decimaler)`, answer: Math.round(h * 100) / 100, tol: 0.011 };
        }
        const b = pick([10, 12, 15, 20]), c = pick([2, 3, 5]), d = (b * b - c * c) / 10 * pick([1, 2]);
        const tot = d / (b + c) + d / (b - c);
        return { text: `En båt gör ${b} km/h i stilla vatten. Floden flyter ${c} km/h. Båten åker ${dec(d)} km uppströms och sedan tillbaka. Hur många timmar tar hela resan? (2 decimaler)`, answer: Math.round(tot * 100) / 100, tol: 0.011 };
      },
    },
    {
      id: 'al-flode', name: 'Flöden: kranar och tankar', req: ['al-rorelse'],
      desc: 'Räkna med hur stor del per timme: en kran som fyller tanken på 3 h fyller 1/3 per timme. Två kranar: 1/a + 1/b per timme – tiden blir 1 delat med det. Ett utlopp drar av.',
      gen: () => {
        const t = pick([0, 1, 2]);
        if (t === 0) {
          const [a, b, T] = pick([[2, 3, 1.2], [3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [20, 30, 12], [12, 24, 8], [2, 2, 1], [4, 4, 2], [5, 20, 4]]);
          return { text: `Kran A fyller badkaret på ${a} min, kran B på ${b} min. Hur många minuter tar det med båda kranarna öppna?`, answer: T, tol: 0.01 };
        }
        if (t === 1) {
          const [a, b, T] = pick([[2, 3, 6], [3, 6, 6], [4, 12, 6], [2, 6, 3], [3, 4, 12], [4, 6, 12], [5, 20, 20 / 3]]);
          return { text: `Kranen fyller tanken på ${a} h, men ett läckage tömmer en full tank på ${b} h. Hur många timmar tar det att fylla tanken? (2 decimaler)`, answer: Math.round(T * 100) / 100, tol: 0.011 };
        }
        const inn = 5 * r(4, 12), ut = 5 * r(1, inn / 5 - 1), V = (inn - ut) * pick([10, 20, 30, 40]);
        return { text: `Det rinner in ${inn} liter/min och ut ${ut} liter/min i en tom tank som rymmer ${V} liter. Hur många minuter tar det innan den är full?`, answer: V / (inn - ut) };
      },
    },
    {
      id: 'al-blanda', name: 'Blandningar', req: ['al-rorelse'],
      desc: 'Räkna på mängden av det som spelar roll: 2 liter 30 % saft innehåller 0,6 liter koncentrat. Blanda: lägg ihop mängderna och dela med den totala volymen. Svara i procent (1 decimal).',
      gen: () => {
        const t = pick([0, 1, 2]);
        if (t === 0) {
          const v1 = r(1, 6), p1 = 5 * r(2, 16), v2 = r(1, 6), p2 = 5 * r(0, 18), p = (v1 * p1 + v2 * p2) / (v1 + v2);
          return { text: `Du blandar ${v1} liter ${p1} % saft med ${v2} liter ${p2} % saft. Hur många procent koncentrat blir det?`, answer: Math.round(p * 10) / 10, tol: 0.051 };
        }
        if (t === 1) {
          const [a, b] = pick([[40, 10], [40, 20], [30, 10], [60, 20], [50, 10], [20, 5], [12, 4]]), V = r(1, 6);
          return { text: `Du har ${V} liter ${a} % lösning och vill späda den till ${b} %. Hur många liter vatten ska du hälla i?`, answer: V * a / b - V, tol: 0.01 };
        }
        const v = [r(1, 4), r(1, 4), r(1, 4)], p = [5 * r(0, 4), 5 * r(4, 10), 5 * r(10, 20)], tot = v[0] * p[0] + v[1] * p[1] + v[2] * p[2], P = tot / (v[0] + v[1] + v[2]);
        return { text: `Tre lösningar blandas: ${v[0]} l på ${p[0]} %, ${v[1]} l på ${p[1]} % och ${v[2]} l på ${p[2]} %. Vilken halt får blandningen (procent, 1 decimal)?`, answer: Math.round(P * 10) / 10, tol: 0.051 };
      },
    },
  );

  // ---------- Linjär algebra: Gausselimination ----------
  const la = br('linalg');
  if (la) la.nodes.push({
    id: 'la8', name: 'Gausselimination', req: ['la5', 'al-sys2'],
    desc: 'Skriv systemet som en totalmatris [A | b]. Steg 1: skapa nollor under första talet med radoperationer (R2 − k·R1). Steg 2: samma under diagonalen i kolumn 2. Steg 3: lös bakifrån – z först, sedan y, sist x.',
    gen: () => {
      const t = pick([0, 1, 2, 2]);
      if (t < 2) {
        const a11 = pick([1, 1, 2, 3]), k = nz(-3, 3), A = [[a11, r(-3, 3), r(-3, 3)], [k * a11, r(-4, 4), r(-4, 4)], [r(-3, 3), r(-3, 3), r(-3, 3)]], b = [r(-6, 6), r(-9, 9), r(-6, 6)];
        if (t === 0) return { text: `Totalmatris ${A.map((row, i) => row.map(N).join(' ') + ' | ' + N(b[i])).join('; ')}. Steg 1: R2 − k·R1 ska ge 0 längst till vänster i rad 2. k = ?`,
          html: `<div class="mtxq">${aug(A, b)}</div><div>Steg 1: <strong>R2 − k·R1</strong> ska ge 0 längst till vänster i rad 2. Vilket är k?</div>`, answer: k };
        const j = r(1, 2), v = A[1][j] - k * A[0][j];
        return { text: `Totalmatris ${A.map((row, i) => row.map(N).join(' ') + ' | ' + N(b[i])).join('; ')}. Gör R2 − ${N(k)}·R1. Vilket tal hamnar på rad 2, kolumn ${j + 1}?`,
          html: `<div class="mtxq">${aug(A, b)}</div><div>Gör <strong>R2 − ${k < 0 ? '(' + N(k) + ')' : k}·R1</strong>. Vilket tal hamnar på rad 2, kolumn ${j + 1}?</div>`, answer: v };
      }
      // bakåtsubstitution i en redan eliminerad (trappstegs-)matris
      const s = [r(-4, 4), r(-4, 4), r(-4, 4)], A = [[pick([1, 2]), r(-3, 3), r(-3, 3)], [0, pick([1, 1, 2, -1]), r(-3, 3)], [0, 0, pick([1, 2, 3, -1])]];
      const b = A.map(row => row.reduce((t2, a, k) => t2 + a * s[k], 0)), k = pick([2, 1, 0]), v = 'xyz'[k];
      return { text: `Trappstegsform ${A.map((row, i) => row.map(N).join(' ') + ' | ' + N(b[i])).join('; ')} (kolumner x, y, z). ${v} = ?`,
        html: `<div class="mtxq">${aug(A, b)}</div><div>Matrisen är redan i trappstegsform (kolumner x, y, z). Lös bakifrån: <strong>${v} = ?</strong></div>`, answer: s[k] };
    },
  });

  // ---------- 🔓 Vad kan jag lösa? ----------
  const U = (title, problems, example) => ({ title, problems, example });
  const UNL = {
    'al-sys1': U('Två villkor samtidigt', ['Hur många vuxen- och barnbiljetter såldes, om du vet antalet och kassan?', 'Åldersgåtor: "om 5 år är mamma dubbelt så gammal …"', 'Var två rutter korsar varandra'], '30 biljetter för 2 400 kr, vuxen 100 kr och barn 50 kr: v + b = 30 och 100v + 50b = 2 400 → 18 vuxna och 12 barn.'),
    'al-sys2': U('Gåtor som löser sig själva', ['Hönor och kaniner: 35 huvuden och 94 ben (ett 1 500 år gammalt kinesiskt problem)', 'Två mobilabonnemang: när kostar de lika?', 'Mynt i spargrisen: antal och summa'], '35 huvuden, 94 ben: h + k = 35 och 2h + 4k = 94 → 23 hönor och 12 kaniner.'),
    'al-sys3': U('Tre okända på en gång', ['GPS: din position räknas ut ur avståndet till flera satelliter', 'Recept och foder: blanda tre råvaror till rätt näring', 'Strömmar i elektriska kretsar (Kirchhoffs lagar)'], 'En GPS löser ett ekvationssystem med fyra okända – x, y, z och klockans fel – flera gånger per sekund.'),
    'al-rorelse': U('När och var möts vi?', ['När möts tågen? (den klassiska skoluppgiften – men också tidtabeller)', 'Hinner jag ikapp bussen om jag cyklar?', 'Hur mycket långsammare är det att ro motströms?'], 'Ett plan med motvind 100 km/h från Stockholm till New York tar timmar längre än tillbaka – jetströmmen är en flod i luften.'),
    'al-flode': U('Flöden överallt', ['Hur lång tid tar det att fylla poolen med två slangar?', 'Om man både sparar och slösar: när är kontot tomt?', 'Köer: kommer det in fler kunder än kassan hinner med växer kön utan slut'], 'Kö-matematik: om 10 kunder per minut kommer och kassan klarar 9, blir kön 60 personer längre varje timme.'),
    'al-blanda': U('Rätt halt i blandningen', ['Hur mycket vatten till saften?', 'Blanda kaffesorter till ett visst kilopris', 'Glögg, kemikalier och medicin: späda till rätt styrka'], 'Spolarvätska: 1 liter 50 % koncentrat + 1 liter vatten blir 25 % – det klarar ungefär −10 °C.'),
    la8: U('Det datorer gör miljarder gånger per sekund', ['Väderprognoser löser enorma ekvationssystem', 'Hållfasthet i broar och hus (finita element)', 'Ljud och bild: komprimering och filter'], 'Gauss beskrev metoden runt 1810 – men kinesiska matematiker använde samma teknik med räknestickor redan för 2 000 år sedan (Nio kapitel om räknekonsten).'),
  };
  m.branches.flatMap(b => b.nodes).forEach(n => { if (UNL[n.id] && !n.unlocks) n.unlocks = UNL[n.id]; });
})();
