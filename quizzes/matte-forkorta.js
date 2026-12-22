// Algebra, två nya steg efter "Faktorisera": förkorta med potenser och koefficienter, samt "faktorer – inte termer".
// Alla uppgifter har delfrågor, facit-rad och en ruta "Så här ser uppgiften ut just nu". Texterna är skrivna från minnet.
(() => {
  const m = (window.TRACKS || []).find(t => t.id === 'matte'); if (!m) return;
  const br = m.branches.find(b => b.nodes.some(n => n.id === 'al8')); if (!br) return;
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const nz = (a, b) => { let v = 0; while (!v) v = r(a, b); return v; };
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = r(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const G = (q, answer, h) => ({ q, answer, h });
  const sup = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
  const pw = (v, e) => (e === 0 ? '' : e === 1 ? v : v + sup(e));
  const lin = (v, c) => `${v} ${c < 0 ? '−' : '+'} ${Math.abs(c)}`;            // x + 3 / x − 3
  const wrap = e => (/[+−\- ]/.test(e) ? `(${e})` : e);
  const frac = (top, bot) => `(${top}) / ${wrap(bot)}`;

  // ------------------------------------------------------------ 1. Förkorta med potenser
  const monom = {
    id: 'al-forkmonom', name: 'Förkorta med potenser och koefficienter', req: ['al8', 'rx-lagar'],
    desc: 'Ett bråk av produkter (allt multipliceras) förkortas del för del: koefficienterna (talen) för sig, och varje bokstav för sig med exponentlagen xᵃ/xᶜ = xᵃ⁻ᶜ. 12x⁵y² / (4x²y⁵): 12/4 = 3, x⁵/x² = x³ och y²/y⁵ = 1/y³, så svaret är 3x³/y³. Bokstäver med olika namn tar inte ut varandra – x och y räknas var för sig.',
    use: { idea: 'När allt i täljaren och nämnaren multipliceras (ingen plus eller minus mellan) får du stryka lika faktorer. x⁵/x² betyder fem x-faktorer uppe och två nere: två tar ut varandra, tre blir kvar uppe.', gives: 'Du kan förenkla långa uttryck till något kort, och se direkt vad som blir kvar i täljaren och nämnaren. Samma teknik behövs i fysikformler, derivata och sannolikhet.', when: 'Du ser ett bråk där både täljare och nämnare är produkter av tal och bokstäver. Räkna tal för tal och bokstav för bokstav.' },
    gen: () => {
      const mc = r(1, 6), dc = r(1, 4), nc = mc * dc;                    // koefficient i svaret, nämnarens och täljarens koefficient
      const xc = r(1, 4), xa = xc + r(1, 3), yb = r(1, 4), yd = yb + r(1, 3);   // x mest i täljaren, y mest i nämnaren
      const p = xa - xc, q = yd - yb;
      const top = `${nc === 1 ? '' : nc}${pw('x', xa)}${pw('y', yb)}`, bot = `${dc === 1 ? '' : dc}${pw('x', xc)}${pw('y', yd)}`;
      const orig = `(${top}) / (${bot})`;
      const afterC = `${mc === 1 ? '' : mc} · ${pw('x', xa)}${pw('y', yb)} / (${pw('x', xc)}${pw('y', yd)})`;
      const afterX = `${mc === 1 ? '' : mc} · ${pw('x', p)} · ${pw('y', yb)} / ${pw('y', yd)}`;
      const fin = `${mc === 1 ? '' : mc}${pw('x', p)} / ${q === 1 ? 'y' : 'y' + sup(q)}`;
      const k = r(0, 2);   // 0: koefficient, 1: exponent på x, 2: exponent på y i nämnaren
      const steps = [
        G(`<strong>Koefficienterna för sig:</strong> ${nc} / ${dc} = ?`, mc, `Hur många gånger går ${dc} i ${nc}?`),
        G(`<strong>x för sig:</strong> uppe ${pw('x', xa)}, nere ${pw('x', xc)}. Samma bas: exponenterna subtraheras, ${xa} − ${xc} = ? (x hamnar där det fanns flest, alltså uppe)`, p, `xᵃ / xᶜ = xᵃ⁻ᶜ.`),
        G(`<strong>y för sig:</strong> uppe ${pw('y', yb)}, nere ${pw('y', yd)}. Det finns flest y <em>nere</em>, så y blir kvar i nämnaren. Hur stor exponent har y där? ${yd} − ${yb} = ?`, q, `Stor exponent minus liten exponent: ${yd} − ${yb}.`),
      ];
            return {
        text: `Förkorta ${orig} så långt det går. Svaret får formen a · xᵖ / yᵠ (a = koefficienten, p = exponenten på x, q = exponenten på y i nämnaren). Vad är ${['a', 'p', 'q'][k]}?`,
        answer: [mc, p, q][k], state: [orig, afterC, afterX, fin].slice(0, k + 2),
        sol: `Koefficienterna: ${nc}/${dc} = ${mc}. x: ${xa} − ${xc} = ${p} (uppe). y: ${yd} − ${yb} = ${q} (nere). Svar: ${fin}.`,
        guided: steps.slice(0, k + 1),
      };
    },
  };

  // ------------------------------------------------------------ 2. Faktorer – inte termer
  const term = {
    id: 'al-forkfaktor', name: 'Förkorta: faktorer, inte termer', req: ['al-forkmonom'],
    desc: 'Du får bara stryka det som är en FAKTOR i hela täljaren och hela nämnaren – alltså något som multipliceras med resten. Termer (som adderas) får du inte stryka var för sig. (x + 3)/3 går inte att förkorta, för 3:an i täljaren är en term. Men (3x + 6)/3 går: bryt ut 3 → 3(x + 2)/3 = x + 2. Regel: bryt ut först (faktorisera), stryk sedan.',
    use: { idea: 'Att stryka är att dela täljaren och nämnaren med samma tal. Det går bara om du delar HELA täljaren, alltså varje term. Därför måste du först skriva täljaren som en produkt – då syns vad som är en faktor.', gives: 'Du undviker det vanligaste felet i algebra (att stryka termer) och kan förenkla bråk som (x² − 9)/(x − 3) genom att faktorisera först.', when: 'Det står en summa eller differens (plus eller minus) i täljaren eller nämnaren. Faktorisera den först, och stryk sedan det som är lika.' },
    gen: () => {
      const t = r(0, 3);
      if (t === 0) { // bryt ut gemensam faktor: tre varianter
        const v = r(0, 2), p = nz(-6, 6), c = r(2, 5);
        let top, bot, fac, facOut, orig;
        if (v === 0) { top = `x² ${p < 0 ? '−' : '+'} ${Math.abs(p)}x`; bot = 'x'; fac = 'x'; }
        else if (v === 1) { top = `${c}x ${p < 0 ? '−' : '+'} ${c * Math.abs(p)}`; bot = String(c); fac = String(c); }
        else { top = `${c}x² ${p < 0 ? '−' : '+'} ${c * Math.abs(p)}x`; bot = `${c}x`; fac = `${c}x`; }
        orig = frac(top, bot); const res = lin('x', p);
        return { text: `${orig} = x ${p < 0 ? '−' : '+'} □. □ = ?`, answer: Math.abs(p),
          state: [orig, `${fac}·(${res}) / ${bot}`, res],
          sol: `Bryt ut ${fac} ur täljaren: ${top} = ${fac}(${res}). Stryk ${fac} (faktor i hela täljaren och nämnaren): kvar ${res}.`,
          guided: [
            G(`Täljaren är en summa, så vi bryter ut den gemensamma faktorn <strong>${fac}</strong> först: ${top} = ${fac}·(x ${p < 0 ? '−' : '+'} ?). Vilket tal står i parentesen (utan tecken)?`, Math.abs(p), `Dela varje term med ${fac}.`),
            G(`Nu står ${fac}·(${res}) i täljaren, så ${fac} är en <strong>faktor</strong> (den multipliceras med hela parentesen). Den står också i nämnaren, så vi stryker den. Kvar blir x ${p < 0 ? '−' : '+'} ?. Vilket tal?`, Math.abs(p), 'Parentesens innehåll blir kvar.')] };
      }
      if (t === 1) { // välj rätt förkortning (fällor)
        const c = r(2, 6), p = r(2, 5), ok = Math.random() < 0.5;
        const orig = ok ? frac(`${c}x + ${c * p}`, String(c)) : frac(`x + ${c}`, String(c));
        const right = ok ? `x + ${p}` : 'går inte att förkorta';
        const w = ok ? [`x + ${c * p}`, 'går inte att förkorta'] : ['x + 1', 'x'];
        const opts = shuf([right, ...w]), ans = opts.indexOf(right) + 1;
        return { text: `Vilket alternativ är rätt för ${orig}? ${opts.map((o, i) => `${i + 1}) ${o}`).join('   ')}. Svara med siffran.`, answer: ans, state: [orig],
          sol: ok ? `Täljaren ${c}x + ${c * p} = ${c}(x + ${p}), och ${c} är en faktor i hela täljaren: ${c}(x + ${p})/${c} = x + ${p}.` : `Täljaren x + ${c} är en summa där ${c} är en term, inte en faktor. Du får inte stryka ${c} bara i ena termen.`,
          guided: [
            G(`Är täljaren en <strong>produkt</strong> (något multipliceras) eller en <strong>summa</strong> (något adderas)? ${orig} – skriv 1 för produkt, 2 för summa.`, 2, 'Det står plus i täljaren.'),
            G(`Går det att bryta ut ${c} ur <strong>båda</strong> termerna i täljaren (är båda delbara med ${c})? Skriv 1 för ja, 0 för nej.`, ok ? 1 : 0, ok ? `${c}x och ${c * p} går båda att dela med ${c}.` : `x går inte att dela med ${c} (x är en okänd), så ${c} är bara en term.`),
            G(`Alternativen: ${opts.map((o, i) => `${i + 1}) ${o}`).join('   ')}. Vilket är rätt? Skriv siffran.`, ans, ok ? 'Bryt ut och stryk faktorn.' : 'Stryk bara faktorer, inga termer.')] };
      }
      if (t === 2) { // konjugatregeln
        const a = r(2, 9), orig = frac(`x² − ${a * a}`, `x − ${a}`);
        return { text: `${orig} = x + □. □ = ?`, answer: a, state: [orig, `(x + ${a})(x − ${a}) / (x − ${a})`, `x + ${a}`],
          sol: `x² − ${a * a} = (x + ${a})(x − ${a}) (konjugatregeln). Stryk (x − ${a}): kvar x + ${a}.`,
          guided: [
            G(`Täljaren x² − ${a * a} är en skillnad mellan två kvadrater (konjugatregeln: x² − a² = (x + a)(x − a)). ${a * a} = a², så a = ?`, a, `Vilket tal gånger sig självt blir ${a * a}?`),
            G(`Nu är täljaren (x + ${a})(x − ${a}), och (x − ${a}) är en faktor som även står i nämnaren. Vi stryker den. Kvar: x + ?. Vilket tal?`, a, 'Den andra parentesen blir kvar.')] };
      }
      // trinom: (x² + (a+b)x + ab) / (x + a) = x + b
      let a, b; do { a = nz(-6, 6); b = nz(-6, 6); } while (a === b || a + b === 0);
      const top = `x² ${a + b < 0 ? '−' : '+'} ${Math.abs(a + b)}x ${a * b < 0 ? '−' : '+'} ${Math.abs(a * b)}`, bot = lin('x', a), res = lin('x', b), orig = frac(top, bot);
      return { text: `${orig} = x ${b < 0 ? '−' : '+'} □. □ = ?`, answer: Math.abs(b), state: [orig, `(${bot})(${res}) / (${bot})`, res],
        sol: `Faktorisera täljaren: två tal med produkten ${a * b} och summan ${a + b} är ${a} och ${b}, så ${top} = (${bot})(${res}). Stryk (${bot}): kvar ${res}.`,
        guided: [
          G(`Faktorisera täljaren ${top}: vi söker två tal med produkten ${a * b} och summan ${a + b}. Det ena är ${a} (det står i nämnaren ${bot}). Vilket är det andra?`, b, `${a * b} ÷ ${a < 0 ? '(' + a + ')' : a}, eller ${a + b} − ${a < 0 ? '(' + a + ')' : a}.`),
          G(`Täljaren är nu (${bot})(${res}). Faktorn (${bot}) står också i nämnaren – stryk den. Kvar: x ${b < 0 ? '−' : '+'} ?. Vilket tal (utan tecken)?`, Math.abs(b), 'Den andra parentesen blir kvar.')] };
    },
  };

  const at = br.nodes.findIndex(n => n.id === 'al8') + 1;
  br.nodes.splice(at, 0, monom, term);
  Object.assign(window.MATH_NEEDS ||= {}, {
    'al-forkmonom': [{ id: 'rx-lagar', why: 'exponentlagar: xᵃ / xᶜ = xᵃ⁻ᶜ' }, { id: 'al8', why: 'att se vad som multipliceras' }],
    'al-forkfaktor': [{ id: 'al8', why: 'att faktorisera (skriva som produkt)' }, { id: 'al7', why: 'konjugatregeln: x² − a² = (x + a)(x − a)' }, { id: 'al-forkmonom', why: 'att förkorta produkter' }],
  });
})();
