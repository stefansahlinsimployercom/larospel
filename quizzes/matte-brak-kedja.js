// Aritmetik, tre nya steg efter "Bråk delat med bråk": kedja av bråk, division av bråk i flera steg och enheter i flera steg.
// Alla uppgifter har delfrågor (steg-för-steg-läget). Texterna är skrivna från minnet och inte källkontrollerade.
(() => {
  const m = (window.TRACKS || []).find(t => t.id === 'matte'); if (!m) return;
  const br = m.branches.find(b => b.id === 'aritmetik'); if (!br) return;
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = r(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const G = (q, answer, h) => ({ q, answer, h });
  const fm = x => String(Math.round(x * 1000) / 1000).replace('.', ',');
  const reduce = (num, den, p) => { const g = gcd(num, den); return G(`Nu står det ${num}/${den}. Förkorta genom att dela täljare och nämnare med samma tal. ${g === 1 ? 'Det går inte att förkorta mer, så täljaren är kvar' : `Båda går att dela med ${g}`}. Vilken täljare får du? (Nämnaren blir ${den / g}.)`, p, g === 1 ? `Täljaren är ${num}.` : `${num} ÷ ${g}.`); };
  const ask = (txt, p, q) => (q === 1 ? `${txt} = ?` : `${txt} = □/${q} (förkortat). □ = ?`);

  const nodes = [
    {
      id: 'ar-kedja', name: 'Kedja av bråk (flera bråk gånger varandra)', req: ['ar-brak2'],
      desc: 'Flera bråk gånger varandra: skriv allt som ett enda bråk – och ta bort det som står både uppe och nere innan du räknar. 2/3 · 3/4 · 4/5: 3:an och 4:an tar ut varandra, kvar blir 2/5.',
      use: { idea: 'Det som står både i en täljare och i en nämnare kan strykas – det är samma sak som att dela med sig självt (= 1). Du behöver aldrig räkna ut det.', gives: 'Du slipper stora mellanled och kan ofta se svaret direkt. Samma teknik används för sannolikheter i flera led, för kombinatorik och när man räknar om enheter.', when: 'Du har tre eller fler bråk (eller faktorer) i en multiplikation. Leta först efter tal som finns både uppe och nere.' },
      gen: () => {
        if (Math.random() < 0.6) {
          const k = r(3, 4); let x;
          do { x = []; for (let i = 0; i <= k; i++) x.push(r(2, 9)); } while (new Set(x).size !== x.length);   // alla tal olika
          const fr = shuf(Array.from({ length: k }, (_, i) => [x[i], x[i + 1]])), [p, q] = [x[0] / gcd(x[0], x[k]), x[k] / gcd(x[0], x[k])];
          const shared = x.slice(1, k), txt = fr.map(([a, b]) => `${a}/${b}`).join(' · '), sorted = shared.slice().sort((a, b) => a - b);
          const show = done => fr.map(([a, b]) => `${done.includes(a) ? `<s>${a}</s>` : a}/${done.includes(b) ? `<s>${b}</s>` : b}`).join(' · ');   // överstrukna tal = redan borttagna
          const state = []; for (let i = 0; i <= sorted.length; i++) state.push(show(sorted.slice(0, i)));
          const guided = sorted.map((v, j) => G(`${j === 0 ? 'Leta efter tal som står både <strong>uppe</strong> i ett bråk och <strong>nere</strong> i ett annat – de tar ut varandra och kan strykas. ' : 'Fortsätt: '}Vilket är det <em>minsta</em> tal som står både uppe och nere och som inte är överstruket än?`, v, [`Kolla varje nämnare: finns samma tal som täljare i något annat bråk?`, `Tal som står både uppe och nere nu: ${sorted.slice(j).join(', ')}.`]));
          guided.push(G(`Nu är allt överstruket som går. Kvar står ${x[0]} uppe och ${x[k]} nere: ${x[0]}/${x[k]}. Vad blir <strong>täljaren</strong> när du förkortar det så långt det går?`, p, [`Dela ${x[0]} och ${x[k]} med deras största gemensamma tal.`, x[0] === p ? `Det går inte att förkorta, så täljaren är ${x[0]}.` : `Båda går att dela med ${gcd(x[0], x[k])}.`]));
          return { text: ask(txt, p, q), answer: p, state, sol: `Stryk ${sorted.join(', ')} (de står både uppe och nere). Kvar blir ${x[0]}/${x[k]}${x[0] === p ? '' : ' = ' + p + '/' + q}.`, guided };
        }
        const k = 3, a = [], b = []; for (let i = 0; i < k; i++) { a.push(r(1, 6)); b.push(r(a[i] + 1, 9)); }
        const num = a.reduce((s, v) => s * v, 1), den = b.reduce((s, v) => s * v, 1), g = gcd(num, den), p = num / g, q = den / g;
        const txt = a.map((v, i) => `${v}/${b[i]}`).join(' · ');
        return { text: ask(txt, p, q), answer: p, guided: [G(`Multiplicera alla täljare: ${a.join(' · ')} = ?`, num, `Ta två åt gången.`), G(`Multiplicera alla nämnare: ${b.join(' · ')} = ?`, den, `Ta två åt gången.`), reduce(num, den, p)] };
      },
    },
    {
      id: 'ar-brakdiv', name: 'Division av bråk i flera steg', req: ['ar-brak3', 'ar-kedja'],
      desc: 'Flera divisioner efter varandra: varje "÷ bråk" blir "· det omvända bråket". 1/2 ÷ 3/4 ÷ 5/6 = 1/2 · 4/3 · 6/5 = 24/30 = 4/5. Dela alltid från vänster.',
      use: { idea: 'Att dela med ett bråk är samma sak som att multiplicera med det omvända bråket (täljare och nämnare byter plats). Det gäller varje bråk som står efter ett ÷-tecken. Det första bråket vänds aldrig, eftersom det inte delas med något. När alla ÷ är bytta mot · blir det en vanlig kedja av bråk.', gives: 'Du kan räkna om i flera led – till exempel "hur många portioner får jag om jag delar en kaka i bitar och sedan delar bitarna igen" – och förenkla uttryck med bråk inuti bråk.', when: 'Det står två eller fler "÷" i rad (eller ett bråk delat med ett bråk delat med ett bråk). Byt först varje ÷ mot · med omvänt bråk, ta sedan bort lika tal uppe och nere.' },
      gen: () => {
        if (Math.random() < 0.65) {
          const a = r(1, 5), b = r(a + 1, 9), c = r(1, 5), d = r(c + 1, 9), e = r(1, 5), f = r(e + 1, 9);
          const num = a * d * f, den = b * c * e, g = gcd(num, den), p = num / g, q = den / g, txt = `${a}/${b} ÷ ${c}/${d} ÷ ${e}/${f}`;
          const s1 = `${a}/${b} · ${d}/${c} ÷ ${e}/${f}`, s2 = `${a}/${b} · ${d}/${c} · ${f}/${e}`;
          return { text: ask(txt, p, q), answer: p, state: [txt, s1, s2, s2, s2], sol: `${txt} = ${s2} = ${num}/${den}${g === 1 ? '' : ' = ' + p + '/' + q}.`, guided: [
            G(`<strong>Regel:</strong> att dela med ett bråk är samma sak som att gångra med bråket <em>vänt upp och ner</em> (omvänt bråk). Det gäller bråken som står <strong>efter ett ÷</strong>. Det första bråket (${a}/${b}) står inte efter något ÷, så det <strong>vänds aldrig</strong>.<br>Vi börjar med ${c}/${d}, som står efter första ÷. Vänd det: ${c}/${d} blir ?/${c}. Vilket tal står då i täljaren?`, d, [`Täljaren och nämnaren byter plats: ${c}/${d} blir ${d}/${c}.`, `Det som stod nere (${d}) hamnar uppe.`]),
            G(`Nu bråket efter andra ÷: ${e}/${f}. Vänd det på samma sätt. Vilket tal står då i täljaren?`, f, `${e}/${f} blir ${f}/${e}: det som stod nere (${f}) hamnar uppe.`),
            G(`Nu står det ${s2}. Alla ÷ är borta, så det är bara gånger kvar. Täljarna är talen som står <strong>ovanför</strong> strecken: ${a}, ${d} och ${f}. Multiplicera alla täljare: ${a} · ${d} · ${f} = ?`, num, `Täljarna nu: ${a}, ${d} och ${f}.`),
            G(`Multiplicera alla nämnare (talen under strecken: ${b}, ${c} och ${e}): ${b} · ${c} · ${e} = ?`, den, `Nämnarna nu: ${b}, ${c} och ${e}.`), reduce(num, den, p)] };
        }
        let a = r(2, 5), b = r(2, 5); while (a === b) b = r(2, 5);   // aldrig 5/5
        const v = r(1, 4), c = r(2, 4), t = v * b, n = v * c * a;
        const txt = `${n} ÷ ${a}/${b} ÷ ${c}`, m1 = n * b, m2 = m1 / a;
        return { text: `${txt} = ?`, answer: t, state: [txt, `${n} · ${b}/${a} ÷ ${c}`, `${m1}/${a} ÷ ${c}`, `${m2} ÷ ${c}`], sol: `Dela från vänster: ${n} ÷ ${a}/${b} = ${n} · ${b}/${a} = ${m1}/${a} = ${m2}. Sedan ${m2} ÷ ${c} = ${t}.`, guided: [
          G(`<strong>Dela från vänster, ett ÷ i taget.</strong> Först ${n} ÷ ${a}/${b}. Att dela med ett bråk är att gångra med det omvända bråket: ${a}/${b} blir ${b}/${a}, så ${n} ÷ ${a}/${b} = ${n} · ${b}/${a}. Räkna först täljaren: ${n} · ${b} = ?`, m1, `${n} gånger ${b}.`),
          G(`Nu står det ${m1}/${a}. Det betyder ${m1} delat med ${a}: ${m1} ÷ ${a} = ?`, m2, `Hur många gånger går ${a} i ${m1}?`),
          G(`Nu är första ÷ klart och det står ${m2} ÷ ${c}. Det är ett vanligt delat med ett heltal: ${m2} ÷ ${c} = ?`, t, `Hur många gånger går ${c} i ${m2}?`)] };
      },
    },
    {
      id: 'ar-enhet', name: 'Enheter i flera steg', req: ['ar-kedja'],
      desc: 'Omvandla med en kedja av omvandlingsfaktorer: 90 km/h · (1000 m / 1 km) · (1 h / 3600 s) = 25 m/s. Enheterna tar ut varandra precis som talen i en bråkkedja – och det som blir kvar är svaret.',
      use: { idea: 'En omvandlingsfaktor är lika med 1 (1000 m / 1 km är samma längd uppe och nere). Att multiplicera med 1 ändrar inte värdet – bara enheten.', gives: 'Du kan byta enhet i vilket antal steg som helst utan att gissa: km/h till m/s, liter per minut till kubikmeter per timme, effekt och elkostnad, recept i andra mått.', when: 'Du ska byta enhet och det går inte i ett steg. Skriv upp kedjan och se till att det som du vill bli av med står nere i nästa faktor.' },
      gen: () => {
        const T = [
          () => { const v = pick([18, 36, 54, 72, 90, 108, 126, 144]); return { text: `${v} km/h = □ m/s`, start: v, from: 'km/h', steps: [{ x: 'km', fq: '1000 m / 1 km', mul: 1000, div: 1, lbl: 'm/h' }, { x: 'h', fq: '1 h / 3600 s', mul: 1, div: 3600, lbl: 'm/s' }] }; },
          () => { const v = pick([5, 10, 15, 20, 25, 30]); return { text: `${v} m/s = □ km/h`, start: v, from: 'm/s', steps: [{ x: 's', fq: '3600 s / 1 h', mul: 3600, div: 1, lbl: 'm/h' }, { x: 'm', fq: '1 km / 1000 m', mul: 1, div: 1000, lbl: 'km/h' }] }; },
          () => { const v = r(2, 6); return { text: `${v} timmar = □ sekunder`, start: v, from: 'timmar', steps: [{ x: 'h', fq: '60 min / 1 h', mul: 60, div: 1, lbl: 'minuter' }, { x: 'min', fq: '60 s / 1 min', mul: 60, div: 1, lbl: 'sekunder' }] }; },
          () => { const v = r(2, 5); return { text: `${v} dygn = □ minuter`, start: v, from: 'dygn', steps: [{ x: 'dygn', fq: '24 h / 1 dygn', mul: 24, div: 1, lbl: 'timmar' }, { x: 'h', fq: '60 min / 1 h', mul: 60, div: 1, lbl: 'minuter' }] }; },
          () => { const v = pick([50, 100, 150, 200, 250]); return { text: `${v} liter/min = □ m³/h`, start: v, from: 'liter/min', steps: [{ x: 'min', fq: '60 min / 1 h', mul: 60, div: 1, lbl: 'liter/h' }, { x: 'liter', fq: '1 m³ / 1000 liter', mul: 1, div: 1000, lbl: 'm³/h' }] }; },
          () => { const v = r(2, 13); return { text: `${v} g/cm³ = □ kg/m³`, start: v, from: 'g/cm³', steps: [{ x: 'cm³', fq: '1 000 000 cm³ / 1 m³', mul: 1000000, div: 1, lbl: 'g/m³' }, { x: 'g', fq: '1 kg / 1000 g', mul: 1, div: 1000, lbl: 'kg/m³' }] }; },
          () => { const w = pick([500, 1000, 2000, 4000]), h = pick([5, 10]), p = pick([1, 2]); return { text: `En värmare på ${w} W är på ${h} timmar. Elen kostar ${p} kr per kWh. Vad kostar det i kronor? (□ kr)`, start: w, from: 'W', steps: [{ x: 'W', fq: '1 kW / 1000 W', mul: 1, div: 1000, lbl: 'kW' }, { x: '', fq: `${h} h`, mul: h, div: 1, lbl: 'kWh', note: `Effekten (kW) gånger tiden (${h} h) ger energin i kWh.` }, { x: 'kWh', fq: `${p} kr / 1 kWh`, mul: p, div: 1, lbl: 'kr' }] }; },
        ];
        const t = pick(T)(); let cur = t.start, prev = t.from; const guided = [], vals = [];
        let c2 = t.start; t.steps.forEach(s => { c2 = c2 * s.mul / s.div; vals.push(Math.round(c2 * 1e6) / 1e6); });
        const rows = (i, curTxt) => `<div class="chain"><div>Start: <strong>${fm(t.start)} ${t.from}</strong></div>${t.steps.map((s, k) => `<div class="${k > i ? 'dim' : ''}">· (${s.fq}) → <strong>${k < i ? fm(vals[k]) + ' ' + s.lbl : k === i && curTxt ? curTxt : '?'}</strong></div>`).join('')}</div>`;
        const state = [], vars = [], tz = n => { let z = 0; while (n && n % 10 === 0) { n /= 10; z++; } return z; };
        t.steps.forEach((s, i) => {
          const before = cur; cur = cur * s.mul / s.div;
          const intro = i === 0 ? `<span class="small">Vi byter enhet i ${t.steps.length} steg. Varje faktor är lika med 1 (täljare och nämnare är samma sak), så den ändrar bara enheten, inte värdet.</span><br>` : '';
          const why = s.x ? `<strong>${s.x}</strong> står både i talet och i faktorn (uppe och nere), så ${s.x} tar ut ${s.x}.` : (s.note || '');
          const ans = Math.round(cur * 1e6) / 1e6, z = Math.min(tz(before), tz(s.div));
          const hd = `${intro}<strong>Steg ${i + 1} av ${t.steps.length}:</strong> ${fm(before)} ${prev} · (${s.fq}). ${why}<br>`;
          if (s.mul === 1 && s.div >= 100 && z >= 1 && s.div / 10 ** z > 1 && before / 10 ** z >= 1) {
            const u = before / 10 ** z, d = s.div / 10 ** z;
            guided.push(G(`${hd}Att dela ${fm(before)} med ${fm(s.div)} blir enklare om vi stryker lika många nollor uppe och nere: ${fm(before)} / ${fm(s.div)} = ?/${d}. <strong>Stryk ${z} ${z === 1 ? 'nolla' : 'nollor'} i båda. Vilket tal står då uppe?</strong>`, u, [`${fm(before)} utan ${z} ${z === 1 ? 'nolla' : 'nollor'} i slutet.`, `${fm(s.div)} blir ${d} på samma sätt.`]));
            state.push(rows(i)); vars.push(null);
            guided.push(G(`Nu står det ${u} / ${d}. <strong>Hur många ${s.lbl}? ${u} ÷ ${d} = ?</strong>`, ans, `Hur många gånger går ${d} i ${u}?`));
            state.push(rows(i, `${fm(before)}/${fm(s.div)} = ${u}/${d} = ?`));
          } else {
            guided.push(G(`${hd}<strong>Hur många ${s.lbl}? ${fm(before)}${s.mul !== 1 ? ' · ' + s.mul : ''}${s.div !== 1 ? ' ÷ ' + s.div : ''} = ?</strong>`, ans, [s.note || `Enheten som står nere i faktorn är den du vill bli av med.`, `${fm(before)} ${s.mul !== 1 ? '· ' + s.mul : ''} ${s.div !== 1 ? '÷ ' + s.div : ''}`.trim()]));
            state.push(rows(i));
          }
          vars.push({ n: s.lbl, v: ans, at: guided.length }); prev = s.lbl;
        });
        for (let k = vars.length - 1; k >= 0; k--) if (!vars[k]) vars.splice(k, 1);
        return { text: t.text, answer: Math.round(cur * 1e6) / 1e6, state, vars, sol: `${fm(t.start)} ${t.from} → ${t.steps.map((s, k) => `${fm(vals[k])} ${s.lbl}`).join(' → ')}.`, guided };
      },
    },
  ];
  const at = br.nodes.findIndex(n => n.id === 'ar-brak3') + 1;
  br.nodes.splice(at > 0 ? at : br.nodes.length, 0, ...nodes);
  Object.assign(window.MATH_NEEDS ||= {}, {
    'ar-kedja': [{ id: 'ar-brak2', why: 'att multiplicera bråk' }],
    'ar-brakdiv': [{ id: 'ar-brak3', why: 'att dela med ett bråk' }, { id: 'ar-kedja', why: 'att stryka lika tal uppe och nere' }],
    'ar-enhet': [{ id: 'ar-kedja', why: 'att stryka lika enheter och tal uppe och nere' }, { id: 'ar-div', why: 'att dela' }],
  });
})();
