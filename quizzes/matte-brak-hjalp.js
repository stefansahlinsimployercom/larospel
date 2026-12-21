// Bråk och vinklar: delfrågor i steg-för-steg-läget för uppgifter som annars bara ger en rutfråga.
// Lindar in generatorerna (matte-mer.js, matte-mer3.js). Texterna är skrivna från minnet.
(() => {
  const m = (window.TRACKS || []).find(t => t.id === 'matte'); if (!m) return;
  const node = id => m.branches.flatMap(b => b.nodes).find(n => n.id === id);
  const G = (q, answer, h) => ({ q, answer, h });
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const wrap = (id, fn) => { const n = node(id); if (!n) return; const g = n.gen; n.gen = () => { const t = g(); return t.guided ? t : (fn(t) || t); }; };
  const reduceSteps = (num, den, p) => { const g = gcd(num, den); return G(`Nu står det ${num}/${den}. ${g === 1 ? 'Det går inte att förkorta mer, eftersom inget tal går jämnt upp i både täljaren och nämnaren. Vilken är täljaren? (Nämnaren är ' + den + '.)' : 'Förkorta: dela täljare och nämnare med samma tal tills det inte går mer. Här går båda att dela med ' + g + '. Vilken täljare får du då? (Nämnaren blir ' + den / g + '.)'}`, p, g === 1 ? 'Det går inte att förkorta mer – täljaren är den du har.' : `${num} ÷ ${g}.`); };
  const fracMul = (a, b, c, d, t) => [G(`Multiplicera täljarna (talen överst): ${a} · ${c} = ?`, a * c, `Täljare gånger täljare.`), G(`Multiplicera nämnarna (talen under): ${b} · ${d} = ?`, b * d, `Nämnare gånger nämnare.`), reduceSteps(a * c, b * d, t.answer)];

  wrap('ar-brak2', t => {
    let x;
    if ((x = t.text.match(/^(\d+)\/(\d+) · (\d+)\/(\d+) = □/))) return { ...t, guided: fracMul(+x[1], +x[2], +x[3], +x[4], t) };
    if ((x = t.text.match(/^(\d+) · (\d+)\/(\d+) = □/))) { const k = +x[1], a = +x[2], b = +x[3];
      return { ...t, guided: [G(`Skriv ${k} som bråk: ${k}/1. Multiplicera täljarna: ${k} · ${a} = ?`, k * a, `Heltalet gånger täljaren.`), G(`Nämnarna: 1 · ${b} = ?`, b, `Nämnaren är kvar.`), reduceSteps(k * a, b, t.answer)] }; }
  });
  wrap('ar-brak3', t => {
    const x = t.text.match(/^(\d+)\/(\d+) ÷ (\d+)\/(\d+) = □/); if (!x) return;
    const a = +x[1], b = +x[2], c = +x[3], d = +x[4];
    return { ...t, guided: [G(`Att dela med ett bråk är samma sak som att multiplicera med det omvända bråket (vänd på det). ${a}/${b} ÷ ${c}/${d} = ${a}/${b} · ${d}/${c}. Multiplicera täljarna: ${a} · ${d} = ?`, a * d, `Täljare gånger täljare.`), G(`Nämnarna: ${b} · ${c} = ?`, b * c, `Nämnare gånger nämnare.`), reduceSteps(a * d, b * c, t.answer)] };
  });
  wrap('hu-brak', t => {
    const x = t.text.match(/^(\d+)\/(\d+) [+−] (\d+)\/(\d+) = □\/(\d+)/); if (!x) return;
    const a = +x[1], b = +x[2], c = +x[3], d = +x[4], L = +x[5], plus = t.text.includes('+'), p = L / b * a, q = L / d * c;
    return { ...t, guided: [G(`Gemensam nämnare är ${L}. Förläng första bråket: ${a}/${b} = ?/${L}. (Multiplicera täljaren med ${L / b}, samma som nämnaren.)`, p, `${a} · ${L / b}.`), G(`Förläng andra bråket: ${c}/${d} = ?/${L}. (Multiplicera täljaren med ${L / d}.)`, q, `${c} · ${L / d}.`), G(`Nu har båda nämnaren ${L}: ${p}/${L} ${plus ? '+' : '−'} ${q}/${L}. ${plus ? 'Lägg ihop' : 'Dra ifrån'} täljarna: ${p} ${plus ? '+' : '−'} ${q} = ?`, t.answer, `Nämnaren ${L} är kvar.`)] };
  });
  wrap('tr-rad', t => {
    let x;
    if ((x = t.text.match(/^(\d+)° = π\/□/))) { const d = +x[1]; return { ...t, guided: [G(`180° är lika med π radianer (ett halvt varv). ${d}° är ${d}/180 av det. Förkorta ${d}/180 till 1/?. Vad är ? (alltså 180 ÷ ${d})?`, t.answer, [`180 delat med ${d}.`, `${d} · ${t.answer} = 180.`])] }; }
    if ((x = t.text.match(/^π\/(\d+) rad = □°/))) { const n = +x[1]; return { ...t, guided: [G(`π radianer är 180°. π/${n} är en ${n}:e-del av det: 180 ÷ ${n} = ? (grader)`, t.answer, `Dela 180 med ${n}.`)] }; }
    if ((x = t.text.match(/^([\d,]+)π rad = □°/))) { const k = x[1]; return { ...t, guided: [G(`π radianer är 180°. ${k}π är ${k} gånger så mycket: ${k} · 180 = ? (grader)`, t.answer, `Multiplicera 180 med ${k}.`)] }; }
  });
  // Procentuell förändring baklänges: delfrågor, förklaring ("Varför och när") och "Så här räknar du" när man svarat fel i snabbläget
  { const n = node('ar-procback'); if (n) {
    n.use = { idea: 'En höjning med 25 % betyder att priset blir 125 % av det gamla, alltså 1,25 gånger. Vill du tillbaka till det gamla priset gör du tvärtom: dividerar med 1,25. Du drar inte bort 25 % – 25 % av det nya priset är mer än 25 % av det gamla.', gives: 'Du kan räkna ut vad något kostade före en rabatt eller höjning, och hur stor en förändring var i procent.', when: 'Du vet det nya priset och procenten, och vill veta det gamla – eller tvärtom: du vet båda priserna och vill veta procenten.' };
    const g0 = n.gen;
    n.gen = () => {
      const t = g0(), pr = x => String(x).replace('.', ',');
      let x;
      if ((x = t.text.match(/^Efter en (prishöjning|rabatt) på (\d+) % kostar varan (\d+) kr/))) {
        const up = x[1] === 'prishöjning', p = +x[2], nw = +x[3], f = (100 + (up ? p : -p)) / 100;
        return { ...t, sol: `${up ? 'Höjning' : 'Rabatt'} på ${p} % betyder att priset är ${pr(f)} gånger det gamla. Gamla priset = ${nw} ÷ ${pr(f)} = ${t.answer} kr.`, guided: [
          G(`Börja med ett lätt tänkt exempel: säg att det gamla priset är <strong>100 kr</strong>. Efter ${up ? 'höjning' : 'rabatt'} på ${p} % kostar varan då ${100 + (up ? p : -p)} kr. ${100 + (up ? p : -p)} kr är hur många <strong>gånger</strong> 100 kr? (Svara med decimaltal. Exempel: 130 kr är 1,3 gånger 100 kr.)`, f, [`${100 + (up ? p : -p)} ÷ 100.`, `Det är samma sak för alla priser: ${up ? 'höjningen' : 'rabatten'} på ${p} % gör att priset blir ${pr(f)} gånger så stort.`]),
          G(`Det betyder: nya priset (${nw} kr) = gamla priset · ${pr(f)}. För att få fram det gamla priset gör vi tvärtom och delar: ${nw} ÷ ${pr(f)} = ?`, t.answer, [`Fråga dig: vilket tal gånger ${pr(f)} blir ${nw}?`, `Kontrollera: ${t.answer} · ${pr(f)} = ${nw}.`])] };
      }
      if ((x = t.text.match(/^Priset (steg|sjönk) från (\d+) kr till (\d+) kr/))) {
        const o = +x[2], nw = +x[3], d = Math.abs(nw - o);
        return { ...t, sol: `Skillnaden ${d} kr delat med det gamla priset ${o} kr = ${pr(d / o)} = ${t.answer} %.`, guided: [
          G(`Hur stor är skillnaden i kronor mellan ${o} kr och ${nw} kr? (Skriv utan minustecken.)`, d, `Den större minus den mindre.`),
          G(`Procent förändring = skillnaden delat med det <strong>gamla</strong> priset (${o}), inte det nya. ${d} ÷ ${o} = ? (decimalform)`, d / o, [`Dela på ${o}.`, `${d} / ${o}.`]),
          G(`Gör om decimaltalet ${pr(d / o)} till procent: gånger 100 = ?`, t.answer, `Flytta decimaltecknet två steg åt höger.`)] };
      }
      return t;
    };
  } }
})();
