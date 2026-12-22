// Komplexa tal vidare: polär form, Eulers formel, Eulers identitet och multiplikation genom att lägga ihop vinklar.
// Ligger efter "Belopp och konjugat". Länkar även från pq-formeln (negativt under roten → imaginära tal).
// Texterna är skrivna från minnet – inte källkontrollerade.
(() => {
  const m = (window.TRACKS || []).find(t => t.id === 'matte'); if (!m) return;
  const br = m.branches.find(b => b.nodes.some(n => n.id === 'ko-belopp')); if (!br) return;
  const all = () => m.branches.flatMap(b => b.nodes);
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const G = (q, answer, h) => ({ q, answer, h });
  const sg = x => String(x).replace('-', '−');
  const COS = { 0: 1, 30: null, 60: 0.5, 90: 0, 120: -0.5, 150: null, 180: -1, 270: 0, 360: 1 };
  const SIN = { 0: 0, 30: 0.5, 60: null, 90: 1, 120: null, 150: 0.5, 180: 0, 270: -1, 360: 0 };
  const rad = d => ({ 0: '0', 30: 'π/6', 45: 'π/4', 60: 'π/3', 90: 'π/2', 120: '2π/3', 150: '5π/6', 180: 'π', 270: '3π/2', 360: '2π' }[d]);
  const fmt = x => String(x).replace('.', ',').replace('-', '−');

  // ---------------------------------------------------------------- Polär form
  const polar = {
    id: 'ko-polar', name: 'Komplexa tal: polär form (belopp och vinkel)', req: ['ko-belopp', 'tr-exakt'],
    desc: 'Ett komplext tal a + bi är en punkt (a, b) i planet. Du kan beskriva samma punkt med avståndet r till origo (beloppet) och vinkeln θ räknad moturs från den positiva reella axeln. Då är a = r·cos θ och b = r·sin θ. Exempel: beloppet 2 och vinkeln 60° ger a = 2·cos 60° = 1 och b = 2·sin 60° = √3. Talet på den positiva imaginära axeln (som 3i) har vinkeln 90°, och talet −2 ligger rakt åt vänster: 180°.',
    use: { idea: 'Samma punkt kan anges på två sätt: hur långt åt sidan och upp (a + bi), eller hur långt bort och i vilken riktning (belopp och vinkel). Cosinus och sinus översätter mellan dem.', gives: 'Det blir lätt att multiplicera och vrida komplexa tal, och du ser direkt hur starkt (beloppet) och hur förskjuten (vinkeln) en svängning är.', when: 'Du vill multiplicera, ta potenser eller beskriva en svängning med komplexa tal.' },
    gen: () => {
      const t = r(0, 2);
      if (t === 0) { // realdel ur belopp och vinkel
        const d = pick([0, 60, 90, 120, 180, 270]), R = 2 * r(1, 6), c = COS[d];
        return { text: `Ett komplext tal har beloppet ${R} och vinkeln ${d}° (räknad moturs från den positiva reella axeln). Vilken realdel har det?`, answer: R * c, sol: `Realdel = r · cos θ = ${R} · cos ${d}° = ${R} · ${fmt(c)} = ${fmt(R * c)}.`, guided: [
          G(`Realdelen är r · cos θ. Vad är cos ${d}°?`, c, d === 60 || d === 120 ? 'cos 60° = 0,5, och cos 120° = −0,5 (åt vänster).' : 'cos 0° = 1, cos 90° = 0, cos 180° = −1, cos 270° = 0.'),
          G(`Realdel = ${R} · ${fmt(c)} = ?`, R * c, 'Multiplicera beloppet med cosinusvärdet.')] };
      }
      if (t === 1) { // imaginärdel
        const d = pick([0, 30, 90, 150, 180, 270]), R = 2 * r(1, 6), s = SIN[d];
        return { text: `Ett komplext tal har beloppet ${R} och vinkeln ${d}°. Vilken imaginärdel har det?`, answer: R * s, sol: `Imaginärdel = r · sin θ = ${R} · sin ${d}° = ${R} · ${fmt(s)} = ${fmt(R * s)}.`, guided: [
          G(`Imaginärdelen är r · sin θ. Vad är sin ${d}°?`, s, d === 30 || d === 150 ? 'sin 30° = sin 150° = 0,5.' : 'sin 0° = 0, sin 90° = 1, sin 180° = 0, sin 270° = −1.'),
          G(`Imaginärdel = ${R} · ${fmt(s)} = ?`, R * s, 'Multiplicera beloppet med sinusvärdet.')] };
      }
      const [a, b, v] = pick([[1, 1, 45], [-1, 1, 135], [-1, -1, 225], [1, -1, 315], [3, 3, 45], [-2, 2, 135], [-4, -4, 225], [5, -5, 315]]);
      const q = a > 0 && b > 0 ? 'ovan och till höger (första fjärdedelen)' : a < 0 && b > 0 ? 'ovan och till vänster (andra fjärdedelen)' : a < 0 ? 'nedanför och till vänster (tredje fjärdedelen)' : 'nedanför och till höger (fjärde fjärdedelen)';
      return { text: `Vilken vinkel (0–360°) har ${a}${b > 0 ? ' + ' : ' − '}${Math.abs(b)}i, räknad moturs från den positiva reella axeln?`, answer: v, sol: `Punkten (${a}, ${b}) ligger ${q}. Sträckorna åt sidan och upp/ned är lika långa (${Math.abs(a)} och ${Math.abs(b)}), så vinkeln mot närmaste axel är 45°. Räknat moturs från +reella axeln blir det ${v}°.`, guided: [
        G(`Punkten är (${a}, ${b}). Sidan och höjden är lika långa (${Math.abs(a)}), så den bildar en liksidig rätvinklig triangel med vinkeln mot axeln = ? °`, 45, 'tan v = 1 ⇒ v = 45°.'),
        G(`Punkten ligger ${q}. Räknat moturs från den positiva reella axeln: vilken vinkel blir det? (0°, 90°, 180°, 270° är axlarna)`, v, [`Första fjärdedelen: 45°. Andra: 180° − 45° = 135°. Tredje: 180° + 45° = 225°. Fjärde: 360° − 45° = 315°.`])] };
    },
  };

  // ---------------------------------------------------------------- Eulers formel
  const euler = {
    id: 'ko-euler', name: 'Eulers formel: e^(iθ) = cos θ + i·sin θ', req: ['ko-polar', 'an-e1'],
    desc: 'Eulers formel säger att e^(iθ) = cos θ + i·sin θ, där θ är en vinkel i radianer (π rad = 180°). e^(iθ) är alltså punkten på enhetscirkeln (radie 1) med vinkeln θ, och beloppet är alltid 1. Exempel: θ = π/2 (90°) ger cos = 0 och sin = 1, så e^(i·π/2) = i. Det hela är en förenklad skrivning av polär form: r · e^(iθ) = r(cos θ + i sin θ).',
    use: { idea: 'Potenser med i i exponenten gör inte talet större utan vrider det. e^(iθ) går ett varv runt enhetscirkeln när θ går från 0 till 2π.', gives: 'En enkel skrivning av svängningar (ljud, radio, växelström, kvantmekanik) och ett smidigt sätt att multiplicera och ta potenser av komplexa tal.', when: 'Du ser e upphöjt till något med i. Byt till cos + i·sin med vinkeln i radianer.' },
    gen: () => {
      const t = r(0, 3), d = pick([0, 90, 180, 270, 360]);
      if (t === 0) { const c = COS[d]; return { text: `e^(i·${rad(d)}) = cos ${rad(d)} + i·sin ${rad(d)}. Vilken realdel har e^(i·${rad(d)})?`, answer: c, sol: `${rad(d)} rad = ${d}°. cos ${d}° = ${fmt(c)}, så realdelen är ${fmt(c)}.`, guided: [
        G(`π radianer är 180°. Så θ = ${rad(d)} är hur många grader?`, d, d === 0 ? '0 rad är 0°.' : `Byt π mot 180°: ${rad(d)} ⇒ ${d}°.`),
        G(`Realdelen är cos θ = cos ${d}° = ?`, c, 'cos 0° = 1, cos 90° = 0, cos 180° = −1, cos 270° = 0.')] }; }
      if (t === 1) { const s = SIN[d]; return { text: `Vilken imaginärdel har e^(i·${rad(d)})? (imaginärdelen är talet framför i)`, answer: s, sol: `${rad(d)} rad = ${d}°. sin ${d}° = ${fmt(s)}, så imaginärdelen är ${fmt(s)}.`, guided: [
        G(`π radianer är 180°. Så θ = ${rad(d)} är hur många grader?`, d, d === 0 ? '0 rad är 0°.' : `Byt π mot 180°: ${rad(d)} ⇒ ${d}°.`),
        G(`Imaginärdelen är sin θ = sin ${d}° = ?`, s, 'sin 0° = 0, sin 90° = 1, sin 180° = 0, sin 270° = −1.')] }; }
      if (t === 2) { const th = pick(['π/3', 'π/2', 'π', '3π/2', '2π', 'π/6', '1', '2', '5']); return { text: `Vilket belopp har e^(i·${th})? (avståndet från origo)`, answer: 1, sol: `|e^(iθ)| = √(cos²θ + sin²θ) = √1 = 1 för alla θ. Punkten ligger alltid på enhetscirkeln.`, guided: [
        G(`e^(iθ) = cos θ + i·sin θ. Beloppet är √(cos²θ + sin²θ). Vad är cos²θ + sin²θ?`, 1, 'Trigonometriska ettan: sin² + cos² = 1.'),
        G(`Beloppet = √1 = ?`, 1, '√1.')] }; }
      const [dd, c] = pick([[60, 0.5], [120, -0.5]]); return { text: `Vilken realdel har e^(i·${rad(dd)})? (decimaltal)`, answer: c, sol: `${rad(dd)} rad = ${dd}°, cos ${dd}° = ${fmt(c)}.`, guided: [
        G(`π radianer är 180°. Så θ = ${rad(dd)} är hur många grader?`, dd, `π/3 = 180°/3 = 60°. 2π/3 = 2 · 60° = 120°.`),
        G(`Realdelen är cos ${dd}° = ?`, c, dd === 60 ? 'cos 60° = 0,5.' : 'cos 120° = −cos 60° = −0,5.')] };
    },
  };

  // ---------------------------------------------------------------- Eulers identitet
  const ident = {
    id: 'ko-identitet', name: 'Eulers identitet: e^(iπ) + 1 = 0', req: ['ko-euler'],
    desc: 'Sätt θ = π (180°) i Eulers formel: e^(iπ) = cos π + i·sin π = −1 + 0·i = −1. Flytta över −1, så får du Eulers identitet: e^(iπ) + 1 = 0. Den binder ihop fem av matematikens viktigaste tal: e, i, π, 1 och 0. Kom också ihåg e^(2πi) = 1 (ett helt varv runt cirkeln) och e^(iπ/2) = i (ett kvarts varv).',
    use: { idea: 'Identiteten är ingen trollformel – den är bara Eulers formel med vinkeln 180°. Ett halvt varv runt enhetscirkeln hamnar på −1.', gives: 'Du ser varför potenser med i är rotationer, och hur de fem viktiga talen hänger ihop.', when: 'Du ser e^(iπ), e^(2πi) eller e^(iπ/2) – eller vill förstå Eulers vackra identitet.' },
    gen: () => {
      const t = r(0, 3);
      if (t === 0) return { text: `e^(iπ) + 1 = ?`, answer: 0, sol: `e^(iπ) = cos π + i·sin π = −1 + 0 = −1, så e^(iπ) + 1 = −1 + 1 = 0.`, guided: [
        G(`Sätt θ = π i Eulers formel: e^(iπ) = cos π + i·sin π. Vad är cos π? (π = 180°)`, -1, 'cos 180° = −1.'),
        G(`Vad är sin π? (π = 180°)`, 0, 'sin 180° = 0.'),
        G(`Alltså e^(iπ) = −1 + 0·i = −1. Då blir e^(iπ) + 1 = −1 + 1 = ?`, 0, 'Lägg ihop.')] };
      if (t === 1) return { text: `e^(2πi) = ? (ett helt varv runt enhetscirkeln)`, answer: 1, sol: `e^(2πi) = cos 2π + i·sin 2π = 1 + 0 = 1.`, guided: [
        G(`2π radianer är 360°. cos 2π = cos 360° = ?`, 1, 'Ett helt varv: tillbaka där du började, vid (1, 0).'),
        G(`sin 2π = sin 360° = ?`, 0, 'Du är tillbaka på x-axeln.'),
        G(`e^(2πi) = ${'1 + 0·i'} = ?`, 1, 'Realdelen blir hela talet.')] };
      if (t === 2) return { text: `e^(iπ/2) = i. Vad blir då (e^(iπ/2))²?`, answer: -1, sol: `(e^(iπ/2))² = i² = −1. Samma svar får du med exponentlagen: e^(iπ/2 + iπ/2) = e^(iπ) = −1.`, guided: [
        G(`e^(iπ/2) = cos 90° + i·sin 90° = 0 + i = i. Kvadrera: i² = ?`, -1, 'Definitionen av i: i² = −1.')] };
      return { text: `e^(iπ) · e^(iπ) = ? (tänk på exponentlagen)`, answer: 1, sol: `Exponenterna adderas: iπ + iπ = 2πi, så e^(iπ) · e^(iπ) = e^(2πi) = 1. Kolla: (−1) · (−1) = 1.`, guided: [
        G(`Vi vet att e^(iπ) = −1. Alltså är e^(iπ) · e^(iπ) = (−1) · (−1) = ?`, 1, 'Minus gånger minus blir plus.')] };
    },
  };

  // ---------------------------------------------------------------- Multiplicera genom att lägga ihop vinklar
  const vinklar = {
    id: 'ko-vinklar', name: 'Multiplicera: beloppen gånger varandra, vinklarna plus', req: ['ko-euler'],
    desc: 'I polär form multipliceras komplexa tal enkelt: (r₁·e^(iθ₁)) · (r₂·e^(iθ₂)) = r₁·r₂ · e^(i(θ₁+θ₂)). Beloppen multipliceras och vinklarna adderas (exponentlagen: aᵐ · aⁿ = aᵐ⁺ⁿ). Att multiplicera med i är att vrida 90° moturs (i = e^(iπ/2)). Potens: (r·e^(iθ))ⁿ = rⁿ·e^(i·nθ).',
    use: { idea: 'Multiplikation av komplexa tal är en förstoring (beloppen) och en vridning (vinklarna). Det är exponentlagen som arbetar åt dig.', gives: 'Du kan multiplicera och ta potenser av komplexa tal utan att gå vägen via parenteser och i², och du förstår varför elektronik och signaler räknas med dem.', when: 'Du ska multiplicera eller upphöja komplexa tal i polär form.' },
    gen: () => {
      const t = r(0, 3);
      if (t === 0) { const r1 = r(2, 5), r2 = r(2, 5), a1 = pick([20, 30, 40, 50]), a2 = pick([10, 30, 60]); return { text: `z₁ har beloppet ${r1} och vinkeln ${a1}°. z₂ har beloppet ${r2} och vinkeln ${a2}°. Vilket belopp har z₁ · z₂?`, answer: r1 * r2, sol: `Beloppen multipliceras: ${r1} · ${r2} = ${r1 * r2}. (Vinklarna adderas: ${a1}° + ${a2}° = ${a1 + a2}°.)`, guided: [
        G(`Vid multiplikation multipliceras beloppen. ${r1} · ${r2} = ?`, r1 * r2, 'Beloppen multipliceras, vinklarna adderas.')] }; }
      if (t === 1) { const r1 = r(2, 5), r2 = r(2, 5), a1 = pick([20, 30, 40, 50, 70]), a2 = pick([10, 30, 60, 80]); return { text: `z₁ har beloppet ${r1} och vinkeln ${a1}°. z₂ har beloppet ${r2} och vinkeln ${a2}°. Vilken vinkel (i grader) har z₁ · z₂?`, answer: a1 + a2, sol: `Vinklarna adderas: ${a1}° + ${a2}° = ${a1 + a2}°. (Beloppen multipliceras: ${r1} · ${r2} = ${r1 * r2}.)`, guided: [
        G(`Vid multiplikation adderas vinklarna (exponentlagen: aᵐ · aⁿ = aᵐ⁺ⁿ). ${a1}° + ${a2}° = ?`, a1 + a2, 'Addera vinklarna.')] }; }
      if (t === 2) { const a = pick([20, 30, 40, 50, 60]); return { text: `Ett komplext tal har vinkeln ${a}°. Vilken vinkel får det när du multiplicerar det med i? (i har beloppet 1 och vinkeln 90°)`, answer: a + 90, sol: `i har vinkeln 90°, så vinklarna adderas: ${a}° + 90° = ${a + 90}°. Att multiplicera med i vrider alltså 90° moturs.`, guided: [
        G(`i = e^(iπ/2) har vinkeln 90° och beloppet 1. Beloppen multipliceras (×1, ingen ändring) och vinklarna adderas. ${a}° + 90° = ?`, a + 90, 'Addera 90°.')] }; }
      const R = r(2, 3), a = pick([20, 30, 40]), n = r(2, 4); return { text: `z har beloppet ${R} och vinkeln ${a}°. Vilken vinkel har z${'²³⁴'[n - 2]}?`, answer: n * a, sol: `Potens: beloppet blir ${R}${'²³⁴'[n - 2]} = ${R ** n}, vinkeln n · ${a}° = ${n * a}°.`, guided: [
        G(`z${'²³⁴'[n - 2]} = z · ${n === 2 ? 'z' : n === 3 ? 'z · z' : 'z · z · z'}: vinklarna adderas ${n} gånger. ${n} · ${a}° = ?`, n * a, `Addera ${a}° ${n} gånger.`)] };
    },
  };

  const at = br.nodes.findIndex(n => n.id === 'ko-belopp') + 1;
  br.nodes.splice(at, 0, polar, euler, ident, vinklar);

  // pq-formeln → imaginära tal: ett extra uppgiftsslag i "Komplexa tal: i" och länkar åt båda hållen
  const ki = all().find(n => n.id === 'ko-i');
  if (ki) {
    const g0 = ki.gen;
    ki.desc += ' Här kommer i in i pq-formeln: ger roten ur ett negativt tal ingen reell lösning (x² = −9) skriver vi √(−9) = √9 · √(−1) = 3i.';
    ki.gen = () => {
      if (Math.random() < 0.25) { const k = r(2, 9); return { text: `x² = −${k * k}. Lösningarna är x = ± ? · i. Vilket tal ska stå på frågetecknets plats?`, answer: k, sol: `x = ±√(−${k * k}) = ±√${k * k} · √(−1) = ±${k}i. Kolla: (${k}i)² = ${k * k} · i² = −${k * k}.`, guided: [
        G(`Vi tar roten ur båda sidor: x = ±√(−${k * k}). Dela upp: √(−${k * k}) = √${k * k} · √(−1). Vad är √${k * k}?`, k, `Vilket tal gånger sig självt är ${k * k}?`),
        G(`√(−1) = i. Alltså x = ±${k}·i. Vilket tal står framför i?`, k, 'Samma tal som du nyss räknade ut.')] }; }
      return g0();
    };
  }
  Object.assign(window.MATH_NEEDS ||= {}, {
    'ko-i': [{ id: 'al11', why: 'pq-formeln: negativt under roten ger inga reella lösningar – det är där i kommer in' }],
    'ko-polar': [{ id: 'ko-belopp', why: 'belopp (avstånd från origo)' }, { id: 'tr-exakt', why: 'cos och sin av vinklar på enhetscirkeln' }],
    'ko-euler': [{ id: 'ko-polar', why: 'belopp och vinkel' }, { id: 'an-e1', why: 'talet e' }, { id: 'tr-rad', why: 'radianer (π = 180°)' }],
    'ko-identitet': [{ id: 'ko-euler', why: 'Eulers formel e^(iθ) = cos θ + i·sin θ' }],
    'ko-vinklar': [{ id: 'ko-euler', why: 'e^(iθ)' }, { id: 'rx-lagar', why: 'exponentlagar: aᵐ · aⁿ = aᵐ⁺ⁿ' }],
  });
  const al11 = all().find(n => n.id === 'al11');
  if (al11 && !/Komplexa tal/.test(al11.desc)) al11.desc += ' (Med komplexa tal får även ett negativt tal under roten lösningar: se Komplexa tal: i.)';
})();
