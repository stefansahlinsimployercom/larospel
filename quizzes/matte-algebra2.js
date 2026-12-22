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
  const G = (q, answer, h) => ({ q, answer, h });   // delfråga i steg-för-steg-läget (math.js › playGuided)
  const fm = x => String(Math.round(x * 100) / 100).replace('.', ',').replace('-', '−');   // 2,25 / −1,5 (svensk visning)
  const SQ = '²';

  al.nodes.push(
    {
      id: 'al6', name: 'Kvadreringsreglerna', req: ['al5'],
      use: { gives: 'Du slipper den klassiska missen (a + b)² = a² + b². Mittentermen 2ab hänger alltid med. Med regeln kan du multiplicera ut en kvadrat direkt, räkna kvadrater i huvudet (31² = 900 + 60 + 1 = 961) och känna igen uttryck som kan skrivas kortare – den är också grunden för pq-formeln.', when: 'du ser en parentes som är upphöjd till 2, till exempel (x + 3)². Eller baklänges: när ett uttryck ser ut som a² + 2ab + b² och du vill skriva det som (a + b)².' },
      desc: '(a + b)² = a² + 2ab + b² och (a − b)² = a² − 2ab + b². Mittentermen är dubbla produkten – den glöms ofta!',
      gen: () => {
        const a = r(2, 9), plus = coin(), k = r(0, 2);
        const lhs = `(x ${plus ? '+' : '−'} ${a})²`;
        if (k === 0) return { text: `${lhs} = x² ${plus ? '+' : '−'} □x + ${a * a}. □ = ?`, answer: 2 * a, guided: [G(`Vilket tal står tillsammans med x i parentesen ${lhs}?`, a, `Det är talet efter ${plus ? '+' : '−'}.`), G(`Mittentermen är alltid 2 · (det talet) · x. Alltså 2 · ${a} = ?`, 2 * a, `Dubbla talet.`)] };
        if (k === 1) return { text: `${lhs} = x² ${plus ? '+' : '−'} ${2 * a}x + □. □ = ?`, answer: a * a, guided: [G(`Vilket tal står tillsammans med x i parentesen ${lhs}?`, a, `Det är talet efter ${plus ? '+' : '−'}.`), G(`Sista termen är alltid det talet i kvadrat: ${a}² = ?`, a * a, `${a} · ${a}.`)] };
        const x = r(1, 6), v = plus ? x + a : x - a;
        return { text: `${lhs} när x = ${x}?`, answer: v * v, guided: [G(`Räkna först ut parentesen: ${x} ${plus ? '+' : '−'} ${a} = ?`, v, `Sätt in x = ${x} i x ${plus ? '+' : '−'} ${a}.`), G(`Kvadrera: (${v < 0 ? '−' + -v : v})² = ?`, v * v, `${v < 0 ? -v : v} · ${v < 0 ? -v : v} (minus gånger minus blir plus).`)] };
      },
    },
    {
      id: 'al7', name: 'Konjugatregeln', req: ['al6'],
      use: { gives: 'Mittentermerna tar ut varandra, så produkten blir bara \'kvadrat minus kvadrat\'. Det ger snabb huvudräkning (51 · 49 = 50² − 1² = 2499) och gör det enkelt att faktorisera uttryck som x² − 9 = (x + 3)(x − 3).', when: 'du har två parenteser med samma tal men olika tecken, (a + b)(a − b), eller ett uttryck som är en kvadrat minus en kvadrat. Också när två tal ligger lika långt från ett runt tal och du ska multiplicera dem.' },
      desc: '(a + b)(a − b) = a² − b². Knep i huvudräkning: 51 · 49 = (50 + 1)(50 − 1) = 2500 − 1 = 2499.',
      gen: () => {
        const k = r(0, 2);
        if (k === 0) { const a = r(2, 12); return { text: `(x + ${a})(x − ${a}) = x² − □. □ = ?`, answer: a * a, guided: [G(`Regeln: (x + tal)(x − tal) = x² − tal². Vilket tal är det i (x + ${a})(x − ${a})?`, a, `Det är talet som står i båda parenteserna.`), G(`Då är □ = talet i kvadrat: ${a}² = ?`, a * a, `${a} · ${a}.`)] }; }
        if (k === 1) { const a = r(2, 12); return { text: `x² − ${a * a} = (x + □)(x − □). □ = ?`, answer: a, guided: [G(`Regeln baklänges: x² − (tal)² = (x + tal)(x − tal). ${a * a} är ett tal i kvadrat – vilket tal gånger sig självt blir ${a * a}?`, a, `Roten ur ${a * a}.`)] }; }
        const base = pick([20, 30, 40, 50, 60, 70, 80, 90, 100]), d = r(1, 4);
        return { text: `${base + d} · ${base - d} = ? (använd konjugatregeln)`, answer: base * base - d * d, guided: [G(`Talen ${base + d} och ${base - d} ligger lika långt från ett runt tal. Vilket runt tal ligger mitt emellan dem?`, base, `Mitt emellan ${base - d} och ${base + d}.`), G(`Hur långt från ${base} ligger de båda talen?`, d, `${base + d} − ${base}.`), G(`Regeln: (runda talet)² − (avståndet)². Först runda talet i kvadrat: ${base}² = ?`, base * base, `${base} · ${base}.`), G(`Avståndet i kvadrat: ${d}² = ?`, d * d, `${d} · ${d}.`), G(`Dra ifrån: ${base * base} − ${d * d} = ?`, base * base - d * d, `Det är svaret på ${base + d} · ${base - d}.`)] };
      },
    },
    {
      id: 'al8', name: 'Faktorisera', req: ['al7'],
      use: { gives: 'Ett andragradsuttryck blir en produkt av två enkla parenteser. Då kan du lösa ekvationen (med nollproduktmetoden), förkorta bråk och se var en kurva skär x-axeln.', when: 'du har x² + px + q och kan hitta två heltal vars produkt är q och vars summa är p. Gå inte ner i långa uträkningar – hittar du inte talen snabbt är pq-formeln säkrare.' },
      desc: 'Att faktorisera är att skriva ett uttryck som två parenteser. Hemligheten: leta två tal som multiplicerade ger det sista talet och adderade ger talet framför x. Exempel: x² + 5x + 6 = (x + 2)(x + 3), eftersom 2 · 3 = 6 och 2 + 3 = 5.',
      gen: () => {
        let a = r(-7, 7), b = r(1, 8); if (!a) a = 2; if (coin()) b = -b;
        return { text: `${poly2(a + b, a * b)} = (x${sg(a)})(x ${b < 0 ? '−' : '+'} □). □ = ?`, answer: Math.abs(b), guided: [G(`Vi letar efter två tal. Det ena är redan givet: <strong>${a}</strong> (det står i första parentesen). Tillsammans ska de ge <strong>${a * b}</strong> när man multiplicerar dem. Vilket tal gånger ${a} blir ${a * b}?`, b, `Dela ${a * b} med ${a < 0 ? '(' + a + ')' : a}.`), G(`Kontroll: de två talen ${a} och ${b} ska också ge <strong>${a + b}</strong> (talet framför x) när man adderar dem. ${a} + ${b < 0 ? '(' + b + ')' : b} = ?`, a + b, `Lägg ihop dem – stämmer det med ${a + b}?`), G(`Då blir den andra parentesen (x ${b < 0 ? '−' : '+'} □). Vilket tal ska stå i □? (Bara talet, utan tecken.)`, Math.abs(b), `Det är ${b} utan minustecknet.`)] };
      },
    },
    {
      id: 'al9', name: 'x² = a', req: ['al4'],
      use: { idea: 'En ekvation är ett påstående som är sant för vissa tal och falskt för alla andra. x² = 49 frågar: vilka tal blir 49 när man multiplicerar dem med sig själva? Att lösa ekvationen är att sålla bort alla tal som inte fungerar, tills bara de som fungerar finns kvar. Ibland blir det ett tal (x + 3 = 5 → bara 2), ibland två – här 7 och −7, eftersom (−7) · (−7) också är 49 (minus gånger minus är plus) – och ibland inget alls (x² = −4: inget tal i kvadrat blir negativt). Det är därför det kan finnas två svar: inte för att vi hittar två, utan för att två tal klarar testet.', gives: 'Det enklaste sättet att lösa en andragradsekvation: ta roten ur. Du hittar båda lösningarna, och minuslösningen som är lätt att glömma. Det används för areor (sidan i en kvadrat med arean 49), Pythagoras sats och många fysikformler.', when: 'x² står ensamt på ena sidan (ingen x-term). Samla först x² på en sida och dela bort ev. tal framför. Svaret är alltid ± roten.' },
      desc: 'x² = 49 har två lösningar: x = 7 och x = −7. Ta roten ur – och glöm inte minuslösningen.',
      gen: () => {
        const x = r(2, 12), k = r(0, 2);
        const test = [G(`Testa talet ${x}: ${x} · ${x} = ?`, x * x, `Multiplicera talet med sig självt. Blir det ${x * x}? Då klarar ${x} testet.`), G(`Testa nu −${x}: (−${x}) · (−${x}) = ? (minus gånger minus är plus)`, x * x, `Samma tal, men två minus tar ut varandra.`)];
        if (k === 0) return { text: `x² = ${x * x}. Den positiva lösningen?`, answer: x, guided: [...test, G(`Båda talen klarar testet, så ekvationen har två lösningar. Vilken är den positiva?`, x, `Den utan minustecken.`)] };
        if (k === 1) return { text: `x² = ${x * x}. Den negativa lösningen?`, answer: -x, guided: [...test, G(`Båda talen klarar testet, så ekvationen har två lösningar. Vilken är den negativa? (Skriv med minustecken.)`, -x, `Den med minustecken.`)] };
        const c = r(2, 5); return { text: `${c}x² = ${c * x * x}. Den positiva lösningen?`, answer: x, guided: [G(`${c}x² betyder ${c} · x². Vi vill ha x² ensamt på vänster sida, så vi delar <strong>båda sidor</strong> med ${c}. Högersidan blir ${c * x * x} ÷ ${c} = ?`, x * x, `${c * x * x} ÷ ${c}. (Vänstersidan blir då bara x².)`), G(`Nu står det x² = ${x * x}. Vilket tal gånger sig självt blir ${x * x}? (Svara med den positiva lösningen.)`, x, `Roten ur ${x * x}.`)] };
      },
    },
    {
      id: 'al10', name: 'Nollproduktmetoden', req: ['al8', 'al9'],
      use: { gives: 'Om en produkt är 0 måste en faktor vara 0. Det förvandlar en svår ekvation till flera enkla, och du hittar alla lösningarna. Bryter du ut x (x² − 6x = 0 → x(x − 6) = 0) får du dem direkt.', when: 'ena sidan är exakt 0 och den andra är en produkt (eller går att göra till en produkt genom att bryta ut eller faktorisera). Fungerar inte om högersidan inte är 0 – flytta då över först.' },
      desc: 'Om A · B = 0 måste A = 0 eller B = 0. (x − 3)(x + 5) = 0 ger x = 3 eller x = −5. Bryt ut x: x² − 6x = 0 → x(x − 6) = 0.',
      gen: () => {
        const k = r(0, 1);
        if (k === 0) {
          const a = r(-9, 9) || 4; let b = r(-9, 9) || -2; if (b === a) b = a + 3;
          const big = coin();
          return { text: `(x${sg(-a)})(x${sg(-b)}) = 0. Den ${big ? 'största' : 'minsta'} lösningen?`, answer: big ? Math.max(a, b) : Math.min(a, b), guided: [G(`Första faktorn x${sg(-a)} = 0 ger x = ?`, a, `Flytta över talet: x = ${a}.`), G(`Andra faktorn x${sg(-b)} = 0 ger x = ?`, b, `Flytta över talet.`), G(`Den ${big ? 'största' : 'minsta'} av ${a} och ${b} är?`, big ? Math.max(a, b) : Math.min(a, b), `Jämför de två lösningarna.`)] };
        }
        const a = (r(2, 9)) * (coin() ? 1 : -1);
        return { text: `x²${co(-a, 'x')} = 0. Den lösning som inte är 0?`, answer: a, guided: [G(`Bryt ut x: x²${co(-a, 'x')} = x(x${sg(-a)}). Första faktorn x = 0 ger x = ?`, 0, `Om x är en av faktorerna och produkten är 0…`), G(`Andra faktorn x${sg(-a)} = 0 ger x = ?`, a, `Flytta över talet.`)] };
      },
    },
    {
      id: 'al11', name: 'Andragradsekvationer (pq-formeln)', req: ['al10'],
      use: { idea: 'Även här handlar det om att sålla bort. Talet under rottecknet avgör hur många tal som klarar testet: positivt ger två lösningar, noll ger en, negativt ger inga alls.', gives: 'Löser vilken andragradsekvation som helst, även när du inte ser faktorerna. Talet under rottecknet visar dessutom hur många lösningar det finns (negativt = inga). Används för kastbanor, vinstoptimering och areaproblem.', when: 'du har x² + px + q = 0 och faktorisering är för svår. Står det ett tal framför x² – dela hela ekvationen med det först, så att x² står ensamt.' },
      desc: 'x² + px + q = 0 ger x = −p/2 ± √((p/2)² − q). Är talet under roten negativt finns inga reella lösningar. Kolla gärna: summan av lösningarna = −p, produkten = q.',
      gen: () => {
        let a = r(-8, 8), b = r(-8, 8); if (a === b) b = a + 2;
        const k = r(0, 2), p = -(a + b), q = a * b;
        const RT = Math.abs(a - b) / 2, X1 = Math.max(a, b), X2 = Math.min(a, b);
        const PQV = [{ n: 'p', v: p, at: 1 }, { n: 'q', v: q, at: 2 }, { n: 'roten', v: RT, at: 6 }, { n: 'x₁', v: X1, at: 7 }, { n: 'x₂', v: X2, at: 8 }];
        const pq = (big, first) => [...(first.length ? first : [G(`Ekvationen ska ha formen <strong>x² + p·x + q = 0</strong>. Då är <strong>p</strong> talet framför x (med tecken). Vad är p?`, p, `Titta på termen med x (utan ²): ${p}.`), G(`<strong>q</strong> är talet som står utan x (med tecken). Om det saknas är q = 0. Vad är q?`, q, `Det är talet längst bak, före likhetstecknet: ${q}.`)]), G(`<span class="small">pq-formeln: x = −p/2 ± √((p/2)² − q)</span><br><br><strong>Nu har vi p = ${fm(p)} och q = ${fm(q)}. Först: −p/2 = −(${fm(p)})/2 = ?</strong>`, -p / 2, `p är talet framför x: ${p}.`), G(`Nu kvadrerar vi:<br><strong>(p/2)² = (${fm(p / 2)})² = ${fm(p / 2)} · ${fm(p / 2)} = ?</strong>`, (p / 2) ** 2, [`Att kvadrera är att multiplicera talet med sig självt.`, `Räkna först utan tecken: ${fm(Math.abs(p / 2))} · ${fm(Math.abs(p / 2))}. Minus gånger minus blir plus, så svaret är positivt.`]), G(`Sedan drar vi ifrån q:<br><strong>(p/2)² − q = ${fm((p / 2) ** 2)} − (${fm(q)}) = ?</strong>`, (p / 2) ** 2 - q, q < 0 ? [`Att dra ifrån ett <strong>negativt</strong> tal är samma sak som att lägga till motsvarande positiva tal. Minus och minus blir plus.`, `${fm((p / 2) ** 2)} − (${fm(q)}) = ${fm((p / 2) ** 2)} + ${-q}.`] : [`Dra ifrån ${q}.`, `${fm((p / 2) ** 2)} − ${q}.`]), G(`Nu tar vi roten ur det. Resultatet kallar vi <strong>roten</strong>:<br><strong>roten = √${fm((p / 2) ** 2 - q)} = ?</strong>`, Math.abs(a - b) / 2, (() => { const D = (p / 2) ** 2 - q, R = Math.abs(a - b) / 2, lo = Math.floor(R); return Number.isInteger(R) ? [`Vilket tal gånger sig självt blir ${fm(D)}?`, `Kvadraterna 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144 hjälper: ${R}² = ${fm(D)}.`] : [`Ingen miniräknare behövs: bestäm först mellan vilka heltal roten ligger. ${lo}² = ${lo * lo} och ${lo + 1}² = ${(lo + 1) ** 2}, så roten ligger mellan ${lo} och ${lo + 1}.`, `Slutar talet på ,25 slutar roten på ,5 (hälften). Prova ${fm(R)}: ${fm(R)} · ${fm(R)} = ?`, `Knep: ${fm(D)} · 4 = ${fm(D * 4)} = ${Math.round(R * 2)}². Roten ur ${fm(D * 4)} är ${Math.round(R * 2)}, och eftersom 4 = 2² delar vi med 2: ${Math.round(R * 2)} / 2 = ${fm(R)}.`]; })()), G(`Nu har vi −p/2 = ${fm(-p / 2)} och <strong>roten = ${fm(RT)}</strong>. Formeln har ± – först plus:<br><strong>x₁ = −p/2 + roten = ${fm(-p / 2)} + ${fm(RT)} = ?</strong>`, X1, `Addera ${fm(-p / 2)} och ${fm(RT)}.`), G(`Sedan minus:<br><strong>x₂ = −p/2 − roten = ${fm(-p / 2)} − ${fm(RT)} = ?</strong>`, X2, `Dra ifrån ${fm(RT)} från ${fm(-p / 2)}.`), G(`Vi har två lösningar: x₁ = ${fm(X1)} och x₂ = ${fm(X2)}. Vilken är den ${big ? 'största' : 'minsta'}?`, big ? X1 : X2, big ? 'Det större av de två talen.' : 'Det mindre av de två talen.')];
        if (k === 0) return { text: `${poly2(p, q)} = 0. Den största lösningen?`, answer: Math.max(a, b), guided: pq(true, []), vars: PQV };
        if (k === 1) return { text: `${poly2(p, q)} = 0. Den minsta lösningen?`, answer: Math.min(a, b), guided: pq(false, []), vars: PQV };
        // med en koefficient framför x² – dela först
        const c = r(2, 3);
        return { text: `${c}x²${co(c * p, 'x')}${q ? sg(c * q) : ''} = 0. Den största lösningen? (dela först med ${c})`, answer: Math.max(a, b), vars: PQV, guided: pq(true, [G(`Vi vill ha x² ensamt (inget tal framför), så vi delar <strong>alla termer</strong> i ekvationen med ${c}. Talet framför x, ${c * p}, blir då ${c * p} ÷ ${c} = ?`, p, `${c * p} ÷ ${c}. (Samma sak görs med de andra termerna.)`), G(`Samma sak med talet som står utan x: ${c * q} ÷ ${c} = ?`, q, `${c * q} ÷ ${c}. (Står det inget tal utan x är q = 0.)`)]) };
      },
    },
    {
      id: 'al12', name: 'Tredjegradsekvationer', req: ['al11', 'ar-pot'],
      use: { idea: 'Varför står det alltid = 0? Nollproduktmetoden fungerar bara med noll på ena sidan: en produkt som är 0 betyder att någon faktor är 0. Står det något annat (till exempel = 50) flyttar du över talet först, så att det blir = 0. Du söker de x där kurvan y = (uttrycket) skär x-axeln, alltså där y = 0. De x-värdena kallas nollställen. Exempel: x³ − 49x = 0 har lösningarna −7, 0 och 7, och det är där grafen korsar x-axeln. Det är inte kurvans toppar och dalar – dem hittar du med derivata (se Analys: Största och minsta). "Den största lösningen" är den korsning som ligger längst åt höger.', gives: 'Samma idé som för andragrad: gör ekvationen enklare. Tredjeroten ger lösningen när x³ står ensamt, och genom att bryta ut x eller använda nollprodukt får du en ekvation av lägre grad. Dyker upp vid volymer (kuber och lådor) och i fysikformler.', when: 'x³ står ensamt (ta tredjeroten), det saknas en konstantterm (bryt ut x) eller uttrycket redan är en produkt av faktorer (nollproduktmetoden).',
        story: { title: 'Ett exempel med lösning: lådan som försvinner', paras: [
          'En snickare bygger en låda. Höjden är x cm, bredden x − 7 cm och längden x + 7 cm. Volymen är då x · (x − 7) · (x + 7) = x³ − 49x kubikcentimeter.',
          'Frågan: för vilken höjd x är volymen 0? Det är ekvationen x³ − 49x = 0, precis som i uppgifterna här.',
          'Lösning: bryt ut x så får du x(x² − 49) = 0. Nollproduktmetoden ger x = 0 eller x² = 49, alltså x = 7 eller x = −7. Tre lösningar: −7, 0 och 7.',
          'Vilken passar? En höjd kan inte vara negativ eller noll, så −7 och 0 faller bort. Kvar är x = 7: då är bredden x − 7 = 0, så lådan har ingen bredd och volymen är 0. Svaret säger alltså: lådan finns bara om höjden är större än 7 cm, och 7 cm är gränsen där den slutar finnas.',
          'Poängen: ekvationen svarar på frågan "vilket x ger det här resultatet?", och sammanhanget väljer vilken av lösningarna som är meningsfull.'] } },
      desc: 'x³ = 27 ger x = 3 (tredjeroten – bara en reell lösning). Saknas konstantterm: bryt ut x och lös andragradsekvationen som blir kvar. En faktor (x − a) betyder lösningen x = a.',
      gen: () => {
        const k = r(0, 3);
        if (k === 0) { const x = r(-5, 5) || 2; return { text: `x${SUP3} = ${sg(x ** 3, true)}. x = ?`, answer: x, guided: [G(`Ta tredjeroten: vilket tal upphöjt till 3 ger ${sg(x ** 3, true)}?`, x, `Pröva ${x < 0 ? '−' : ''}2, ${x < 0 ? '−' : ''}3 … (tredjeroten behåller tecknet).`)] }; }
        if (k === 1) { const x = r(2, 9); return { text: `x${SUP3} − ${x * x}x = 0. Den största lösningen?`, answer: x, guided: [G(`Bryt ut x: x(x² − ${x * x}) = 0.<br><span class="small">Varför just noll? En produkt är noll bara om någon faktor är noll (nollproduktmetoden). Här är en av faktorerna x själv, så x = 0 är en lösning du alltid får gratis när det inte finns någon term utan x.</span><br><strong>Faktorn x = 0 ger x = ?</strong>`, 0, `En av faktorerna är x.`), G(`x² − ${x * x} = 0 ger x² = ${x * x}. Den positiva roten är?`, x, `√${x * x}.`)] }; }
        if (k === 2) {
          let a = r(-6, 6), b = r(-6, 6); if (a === b) b = a + 1; if (!a) a = 3; if (!b) b = -2;
          return { text: `x(${poly2(-(a + b), a * b)}) = 0. Den största lösningen?`, answer: Math.max(a, b, 0), guided: [G(`En produkt är noll bara om någon faktor är noll (nollproduktmetoden). <br><strong>Första faktorn x = 0 ger x = ?</strong>`, 0, `Om en faktor är 0 är hela produkten 0.`), G(`Andragradsfaktorn har lösningarna ${a} och b. Produkten av lösningarna är konstanttermen ${a * b}. b = ?`, b, `${a * b} ÷ ${a < 0 ? '(' + a + ')' : a}.`), G(`Den största av 0, ${a} och ${b} är?`, Math.max(a, b, 0), `Jämför tre tal.`)] };
        }
        const a = r(1, 6) * (coin() ? 1 : -1), b = r(2, 7);
        return { text: `(x${sg(-a)})(x² − ${b * b}) = 0. Den minsta lösningen?`, answer: Math.min(a, -b), guided: [G(`Första faktorn x${sg(-a)} = 0 ger x = ?`, a, `Flytta över talet.`), G(`x² − ${b * b} = 0 ger x = ±□. Den positiva roten □ = ?`, b, `√${b * b}.`), G(`Lösningarna är ${a}, ${b} och −${b}. Den minsta är?`, Math.min(a, -b), `Jämför tre tal.`)] };
      },
    },
  );
})();
