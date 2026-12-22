// Analys: kägelsnitt – cirkelns ekvation, parabeln, ellipsen, hyperbeln och "Vilken kurva är det?". Ligger efter an-lin3.
// Alla steg har delfrågor (guided) och facit-rad (sol). Texterna är skrivna från minnet – inte källkontrollerade.
(() => {
  const m = (window.TRACKS || []).find(t => t.id === 'matte'); if (!m) return;
  const br = m.branches.find(b => b.nodes.some(n => n.id === 'an-lin3')); if (!br) return;
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const G = (q, answer, h) => ({ q, answer, h });
  const nz = (a, b) => { let v; do { v = r(a, b); } while (v === 0); return v; };
  const sg = x => String(x).replace('-', '−');
  const term = (v, s) => (v === 0 ? `${s}²` : `(${s} ${v > 0 ? '−' : '+'} ${Math.abs(v)})²`);
  const fac = (v, s) => `(${s} ${v > 0 ? '−' : '+'} ${Math.abs(v)})`;
  const KOD = 'Skriv 1 för cirkel, 2 för ellips, 3 för parabel, 4 för hyperbel.';

  // ---------------------------------------------------------------- Cirkelns ekvation
  const cirkel = {
    id: 'kg-cirkel', name: 'Cirkelns ekvation', req: ['an-lin3', 'ge4'],
    desc: 'En cirkel med mittpunkt (a, b) och radie r har ekvationen (x − a)² + (y − b)² = r². Den säger: avståndet från (x, y) till mittpunkten är precis r (Pythagoras!). Titta på talet efter minus: (x − 3) betyder a = 3, men (x + 4) = (x − (−4)) betyder a = −4. Talet till höger om likhetstecknet är r², inte r.',
    use: { idea: 'En ekvation är en regel för vilka punkter som hör till kurvan. För cirkeln är regeln: punkten ligger precis r från mittpunkten. Avståndet räknas med Pythagoras, och därför står det kvadrater i ekvationen.', gives: 'Du kan beskriva en cirkel med en ekvation och läsa av mittpunkt och radie direkt. Det är grunden för all geometri på koordinatsystem och för kägelsnitten.', when: 'Du ser en ekvation med både x² och y² och plus mellan dem. Jämför med (x − a)² + (y − b)² = r².' },
    gen: () => {
      const a = nz(-6, 6), b = nz(-6, 6), R = r(2, 9), eq = `${term(a, 'x')} + ${term(b, 'y')} = ${R * R}`, t = r(0, 3);
      if (t === 0) return { text: `${eq}. Vilken radie har cirkeln?`, answer: R, sol: `Högerledet är r² = ${R * R}, så r = √${R * R} = ${R}.`, guided: [
        G(`Cirkelns ekvation är (x − a)² + (y − b)² = r². Talet till höger om likhetstecknet är <strong>r²</strong>. Vilket tal är det i ${eq}?`, R * R, 'Det står efter likhetstecknet.'),
        G(`r är kvadratroten ur r²: √${R * R} = ?`, R, `Vilket tal gånger sig självt blir ${R * R}?`)] };
      if (t === 1) return { text: `${eq}. Vilken x-koordinat har cirkelns mittpunkt?`, answer: a, sol: `(x ${a > 0 ? '−' : '+'} ${Math.abs(a)}) är (x − ${sg(a)}), så a = ${sg(a)}.`, guided: [
        G(`Mittpunkten (a, b) står i parentesernas minustecken: (x − a)² + (y − b)². Skriv parentesen med x på formen (x − a). ${fac(a, 'x')} är samma sak som (x − (${a})). Vilket tal är a?`, a, [`Minus framför ett positivt tal: a är positivt. Plus framför: a är negativt (x + 4 = x − (−4)).`, a === 0 ? '' : `Parentesen är ${fac(a, 'x')}.`])] };
      if (t === 2) return { text: `${eq}. Vilken y-koordinat har cirkelns mittpunkt?`, answer: b, sol: `(y ${b > 0 ? '−' : '+'} ${Math.abs(b)}) är (y − ${sg(b)}), så b = ${sg(b)}.`, guided: [
        G(`Mittpunkten (a, b): parentesen med y har formen (y − b). ${fac(b, 'y')} är samma sak som (y − (${b})). Vilket tal är b?`, b, `Minus framför ett positivt tal: b är positivt. Plus framför: b är negativt.`)] };
      const [x0, y0, RR] = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 6, 10], [4, 3, 5], [9, 12, 15], [8, 15, 17]]);
      return { text: `Punkten (${x0}, y) ligger på cirkeln x² + y² = ${RR * RR} och y > 0. Vad är y?`, answer: y0, sol: `${x0}² + y² = ${RR * RR} ⇒ y² = ${RR * RR - x0 * x0} ⇒ y = ${y0}.`, guided: [
        G(`Sätt in x = ${x0} i ekvationen: ${x0}² + y² = ${RR * RR}, alltså ${x0 * x0} + y² = ${RR * RR}. Vad är y²?`, y0 * y0, `Dra bort ${x0 * x0} från ${RR * RR}.`),
        G(`y = √${y0 * y0} = ? (y är positivt)`, y0, `Vilket tal gånger sig självt blir ${y0 * y0}?`)] };
    },
  };

  // ---------------------------------------------------------------- Parabeln
  const poly = (a, b, c) => `${a === 1 ? '' : a === -1 ? '−' : a}x²${b > 0 ? ` + ${b === 1 ? '' : b}x` : ` − ${b === -1 ? '' : -b}x`}${c > 0 ? ` + ${c}` : c < 0 ? ` − ${-c}` : ''}`;
  const parabel = {
    id: 'kg-parabel', name: 'Parabeln: topp och nollställen', req: ['al11', 'an-lin1'],
    desc: 'Grafen till y = ax² + bx + c är en parabel. Den är symmetrisk: toppen (eller botten) ligger mitt emellan nollställena, vid x = −b / (2a). Är a positivt öppnar den uppåt (en dal), är a negativt öppnar den nedåt (ett berg). Toppens y-värde får du genom att sätta in toppens x-värde i funktionen. Står ekvationen som y = (x − p)(x − q) är nollställena x = p och x = q.',
    use: { idea: 'En parabel är en kurva där y växer med x i kvadrat. Den har en symmetrilinje: spegla den vänstra halvan och du får den högra. Toppen sitter på symmetrilinjen.', gives: 'Du hittar största eller minsta värdet utan att pröva dig fram: högsta punkten i ett kast, bästa pris, störst area. Kast, bågar och parabolantenner är parabler.', when: 'Du har en funktion med x² och vill veta var den är störst eller minst, eller var den skär x-axeln.' },
    gen: () => {
      const t = r(0, 2);
      if (t === 2) {
        const p = r(-6, 2), q = p + 2 * r(1, 4);
        return { text: `Parabeln y = ${fac(p, 'x')}${fac(q, 'x')} skär x-axeln i två punkter. Vilket x-värde har parabelns topp?`, answer: (p + q) / 2, sol: `Nollställena är x = ${sg(p)} och x = ${sg(q)}. Toppen ligger mitt emellan: (${sg(p)} + ${sg(q)}) / 2 = ${sg((p + q) / 2)}.`, guided: [
          G(`Parabeln skär x-axeln där y = 0, alltså där en parentes är 0. Parentesen ${fac(p, 'x')} är noll när x = ? (som är det <strong>minsta</strong> nollstället)`, p, `x − (${p}) = 0 ger x = ${p}.`),
          G(`Parentesen ${fac(q, 'x')} är noll när x = ?`, q, `x − (${q}) = 0 ger x = ${q}.`),
          G(`Toppen ligger precis mitt emellan nollställena: (${p} + ${q}) / 2 = ?`, (p + q) / 2, 'Addera och dela med 2.')] };
      }
      const a = pick([1, 2, -1, -2, 3]), v = nz(-5, 5), b = -2 * a * v, c = r(-6, 6), eq = `y = ${poly(a, b, c)}`, y0 = c - a * v * v;
      if (t === 0) return { text: `${eq}. Vilket x-värde har parabelns topp?`, answer: v, sol: `x = −b / (2a) = −(${b}) / (2 · ${a}) = ${sg(v)}.`, guided: [
        G(`För y = ax² + bx + c ligger toppen vid x = −b / (2a). Vilket tal är a (talet framför x²)?`, a, 'Står det bara x² är a = 1, och −x² betyder a = −1.'),
        G(`Vilket tal är b (talet framför x, med tecken)?`, b, 'Titta på termen med x (utan ²).'),
        G(`x = −b / (2a) = −(${b}) / (2 · ${a}) = ?`, v, [`Räkna ut 2 · ${a} = ${2 * a} och dela −(${b}) = ${-b} med det.`])] };
      return { text: `${eq}. Vilket y-värde har parabelns topp?`, answer: y0, sol: `Toppens x är −b/(2a) = ${sg(v)}. Sätt in: y = ${a}·${sg(v)}² + (${b})·${sg(v)} + ${c} = ${sg(y0)}.`, guided: [
        G(`Först toppens x-värde: x = −b / (2a) med a = ${a} och b = ${b}. Vad blir x?`, v, `−(${b}) / (2 · ${a}).`),
        G(`Sätt in x = ${v} i ${eq}. Vad blir y?`, y0, [`Räkna först ${v}² = ${v * v}, sedan resten.`, `y = ${a}·${v * v} + (${b})·(${v}) + ${c}.`])] };
    },
  };

  // ---------------------------------------------------------------- Ellipsen
  const ellips = {
    id: 'kg-ellips', name: 'Ellipsen', req: ['kg-cirkel'],
    desc: 'En ellips (en "tillplattad cirkel") med mitten i origo har ekvationen x²/a² + y²/b² = 1. Då är a halvaxeln i x-led (hur långt åt sidan den når) och b halvaxeln i y-led. Under x² står alltså a², inte a! Är a = b får du en cirkel. Tips: för att hitta var ellipsen skär x-axeln sätter du y = 0, och tvärtom.',
    use: { idea: 'En ellips är en cirkel som är utdragen eller hoptryckt åt ena hållet. Halvaxlarna a och b säger hur långt den når åt sidan och uppåt.', gives: 'Planeter och månar går i ellipsbanor, och ellipser dyker upp i ritning, optik och teknik.', when: 'Du ser x² och y² med plus mellan sig och olika tal under. Läs av a² och b² och ta kvadratroten.' },
    gen: () => {
      let a, b; do { a = r(2, 9); b = r(2, 9); } while (a === b);
      const eq = `x²/${a * a} + y²/${b * b} = 1`, t = r(0, 3);
      if (t === 0) return { text: `${eq}. Hur långt åt höger från mitten når ellipsen (halvaxeln i x-led)?`, answer: a, sol: `y = 0 ger x² = ${a * a}, så x = ${a}.`, guided: [
        G(`Ellipsen når längst åt sidan där y = 0. Sätt in y = 0: x²/${a * a} = 1. Vad är x²?`, a * a, `Multiplicera båda sidor med ${a * a}.`),
        G(`x = √${a * a} = ?`, a, `Vilket tal gånger sig självt blir ${a * a}?`)] };
      if (t === 1) return { text: `${eq}. Hur långt upp från mitten når ellipsen (halvaxeln i y-led)?`, answer: b, sol: `x = 0 ger y² = ${b * b}, så y = ${b}.`, guided: [
        G(`Ellipsen når längst uppåt där x = 0. Sätt in x = 0: y²/${b * b} = 1. Vad är y²?`, b * b, `Multiplicera båda sidor med ${b * b}.`),
        G(`y = √${b * b} = ?`, b, `Vilket tal gånger sig självt blir ${b * b}?`)] };
      if (t === 2) return { text: `${eq}. Hur bred är ellipsen, från vänstra till högra kanten?`, answer: 2 * a, sol: `Halvaxeln i x-led är ${a}, så hela bredden är 2 · ${a} = ${2 * a}.`, guided: [
        G(`Sätt in y = 0: x²/${a * a} = 1. Vad är x² och vad är x? Skriv först x (positivt).`, a, `Tal gånger sig självt = ${a * a}.`),
        G(`Ellipsen går ${a} åt höger och ${a} åt vänster från mitten. Hela bredden är 2 · ${a} = ?`, 2 * a, 'Dubbla halvaxeln.')] };
      const x0 = pick([3, 4]), k = r(2, 4), B = 5 * k, y0 = x0 === 3 ? 4 * k : 3 * k, val = Math.round((25 - x0 * x0) / 25 * 100) / 100;
      return { text: `Punkten (${x0}, y) ligger på ellipsen x²/25 + y²/${B * B} = 1 och y > 0. Vad är y?`, answer: y0, sol: `${x0}²/25 = ${x0 * x0}/25, så y²/${B * B} = ${String(val).replace('.', ',')}, y² = ${y0 * y0}, y = ${y0}.`, guided: [
        G(`Sätt in x = ${x0}: ${x0 * x0}/25 + y²/${B * B} = 1. Vad är y²/${B * B}? (1 − ${x0 * x0}/25 som decimaltal)`, val, [`${x0 * x0}/25 = ${String(x0 * x0 / 25).replace('.', ',')}.`, `1 − ${String(x0 * x0 / 25).replace('.', ',')}.`]),
        G(`Multiplicera med ${B * B}: y² = ${B * B} · ${String(val).replace('.', ',')} = ?`, y0 * y0, 'Använd gärna miniräknare eller räkna 100 · tal först.'),
        G(`y = √${y0 * y0} = ? (y > 0)`, y0, `Vilket tal gånger sig självt blir ${y0 * y0}?`)] };
    },
  };

  // ---------------------------------------------------------------- Hyperbeln
  const hyperbel = {
    id: 'kg-hyperbel', name: 'Hyperbeln', req: ['kg-ellips'],
    desc: 'En hyperbel har två skilda grenar. Ett enkelt exempel är y = k/x (omvänd proportionalitet): x · y är alltid k. Den allmänna formen är x²/a² − y²/b² = 1 – lik ellipsens, men med minus! Hyperbeln skär x-axeln i x = ±a (sätt y = 0). Grenarna närmar sig hela tiden räta linjer, asymptoterna y = ±(b/a)·x, utan att nå dem.',
    use: { idea: 'En hyperbel är som ellipsen men med minus i stället för plus. Då stängs inte kurvan utan flyger ut i två grenar som närmar sig två räta linjer.', gives: 'Omvänd proportionalitet (fart och tid, tryck och volym) är hyperbler. Navigering med radio (GPS-liknande metoder) och kometbanor använder dem.', when: 'Du ser x² − y² = tal, eller y = tal/x.' },
    gen: () => {
      const t = r(0, 3);
      if (t === 0) { const p = r(2, 9), q = r(2, 9), k = p * q; return { text: `Hyperbeln y = k/x går genom punkten (${p}, ${q}). Vad är k?`, answer: k, sol: `y = k/x ger k = x · y = ${p} · ${q} = ${k}.`, guided: [
        G(`I y = k/x gäller att x · y alltid blir k (multiplicera båda sidor med x). Vad är x · y för punkten (${p}, ${q})?`, k, `${p} · ${q}.`)] }; }
      if (t === 1) { const x = r(2, 9), y = r(2, 9), k = x * y; return { text: `Hyperbeln y = ${k}/x. Vad är y när x = ${x}?`, answer: y, sol: `y = ${k}/${x} = ${y}.`, guided: [
        G(`Sätt in x = ${x} i y = ${k}/x: y = ${k}/${x}. Vad blir det?`, y, `Hur många gånger går ${x} i ${k}?`)] }; }
      if (t === 2) { const [a, b] = pick([[2, 4], [4, 2], [4, 3], [8, 6], [6, 3], [10, 5], [2, 1], [4, 8]]); return { text: `Hyperbeln x²/${a * a} − y²/${b * b} = 1 har asymptoterna y = ±(b/a)·x. Vilken lutning, b/a, har de?`, answer: b / a, sol: `a² = ${a * a} ⇒ a = ${a}, b² = ${b * b} ⇒ b = ${b}. b/a = ${b}/${a} = ${String(b / a).replace('.', ',')}.`, guided: [
        G(`Under x² står a² = ${a * a}. Vilket tal är a?`, a, `√${a * a}.`),
        G(`Under y² står b² = ${b * b}. Vilket tal är b?`, b, `√${b * b}.`),
        G(`b/a = ${b}/${a} = ? (decimaltal duger)`, b / a, `Dela ${b} med ${a}.`)] }; }
      const a = r(2, 9), b = r(2, 9);
      return { text: `Hyperbeln x²/${a * a} − y²/${b * b} = 1. Vid vilket positivt x-värde skär den x-axeln?`, answer: a, sol: `y = 0 ger x²/${a * a} = 1, x² = ${a * a}, x = ${a}.`, guided: [
        G(`På x-axeln är y = 0. Sätt in y = 0: x²/${a * a} = 1. Vad är x²?`, a * a, `Multiplicera båda sidor med ${a * a}.`),
        G(`x = √${a * a} = ? (det positiva)`, a, `Tal gånger sig självt = ${a * a}.`)] };
    },
  };

  // ---------------------------------------------------------------- Vilken kurva?
  const vilken = {
    id: 'kg-vilken', name: 'Vilken kurva är det?', req: ['kg-parabel', 'kg-hyperbel'],
    desc: 'Så avgör du: bara EN av x och y i kvadrat (y = x² …) → parabel. Båda i kvadrat med plus: lika tal under eller r² = cirkel, olika tal under = ellips. Båda i kvadrat med minus = hyperbel. Och y = tal/x (x i nämnaren) är också en hyperbel.',
    use: { idea: 'De fyra kurvorna har olika "fingeravtryck" i ekvationen: hur många kvadrater, och plus eller minus mellan dem.', gives: 'Du kan känna igen en kurva från ekvationen utan att rita den, och veta vad du ska läsa av.', when: 'Du får en ekvation och undrar vilken sorts kurva den är.' },
    gen: () => {
      const t = r(0, 4), a = r(2, 9);
      const ask = (eq, ans, steps) => ({ text: `Vilken kurva är ${eq}? ${KOD}`, answer: ans, sol: `Svaret är ${ans} = ${['', 'cirkel', 'ellips', 'parabel', 'hyperbel'][ans]}.`, guided: steps.concat([G(`Vilken kurva är ${eq}? ${KOD}`, ans, 'Tänk på hur många kvadrater och plus eller minus.')]) });
      if (t === 0) { const R = r(2, 9); return ask(`x² + y² = ${R * R}`, 1, [G('Hur många av x och y står i kvadrat (x² eller y²)? Skriv 0, 1 eller 2.', 2, 'Titta efter ²-tecken.'), G('Är det plus (skriv 1) eller minus (skriv 0) mellan x²- och y²-termen?', 1, 'Tecknet mellan dem.'), G('Är det samma tal under (eller bakom) x² och y², så att det är r²? Skriv 1 för ja och 0 för nej.', 1, 'Här står bara x² + y² = tal, utan olika nämnare.')]); }
      if (t === 1) { let b; do { b = r(2, 9); } while (b === a); return ask(`x²/${a * a} + y²/${b * b} = 1`, 2, [G('Hur många av x och y står i kvadrat? Skriv 0, 1 eller 2.', 2, 'Titta efter ²-tecken.'), G('Är det plus (skriv 1) eller minus (skriv 0) mellan termerna?', 1, 'Tecknet mellan dem.'), G(`Är talen under x² och y² (${a * a} och ${b * b}) lika? Skriv 1 för ja och 0 för nej.`, 0, 'Jämför nämnarna.')]); }
      if (t === 2) { const b = r(1, 5), c = r(-6, 6); const eq = `y = ${poly(1, 2 * b, c)}`; return ask(eq, 3, [G('Hur många av x och y står i kvadrat? Skriv 0, 1 eller 2.', 1, 'Bara x² finns, y står utan ².'), G('En kurva där y är lika med ett uttryck med x² är en ... (parabel). Skriv koden för parabel: 1 cirkel, 2 ellips, 3 parabel, 4 hyperbel.', 3, 'En term i kvadrat, den andra vanlig = parabel.')].slice(0, 1)); }
      if (t === 3) { let b; do { b = r(2, 9); } while (b === a); return ask(`x²/${a * a} − y²/${b * b} = 1`, 4, [G('Hur många av x och y står i kvadrat? Skriv 0, 1 eller 2.', 2, 'Titta efter ²-tecken.'), G('Är det plus (skriv 1) eller minus (skriv 0) mellan termerna?', 0, 'Tecknet mellan dem.')]); }
      const k = r(2, 20); return ask(`y = ${k}/x`, 4, [G('Hur många av x och y står i kvadrat (x² eller y²)? Skriv 0, 1 eller 2.', 0, 'Här finns inga ²-tecken – x står i nämnaren.'), G('När x står i nämnaren (y = tal/x) är kurvan en omvänd proportionalitet. Vilken kurva är det? (1 cirkel, 2 ellips, 3 parabel, 4 hyperbel)', 4, 'Omvänd proportionalitet = hyperbel.')].slice(0, 1));
    },
  };

  const at = br.nodes.findIndex(n => n.id === 'an-lin3') + 1;
  br.nodes.splice(at, 0, cirkel, parabel, ellips, hyperbel, vilken);
  Object.assign(window.MATH_NEEDS ||= {}, {
    'kg-cirkel': [{ id: 'ge4', why: 'Pythagoras (avstånd i koordinatsystemet)' }, { id: 'an-lin1', why: 'koordinatsystem och punkter' }],
    'kg-parabel': [{ id: 'al11', why: 'andragradsekvationer och nollställen' }, { id: 'an-lin1', why: 'att läsa en graf' }],
    'kg-ellips': [{ id: 'kg-cirkel', why: 'cirkelns ekvation (ellipsen är en utdragen cirkel)' }],
    'kg-hyperbel': [{ id: 'kg-ellips', why: 'x²/a² + y²/b² = 1 (hyperbeln är samma med minus)' }],
    'kg-vilken': [{ id: 'kg-cirkel', why: 'cirkelns ekvation' }, { id: 'kg-ellips', why: 'ellipsens ekvation' }],
  });
})();
