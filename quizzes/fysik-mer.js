// "🔓 Det här kan du lösa nu" för fysikstegen (matte har det redan) – och fler problemtyper i kompetenskartan.
(() => {
  const UNLOCKS = {
    'fy-me1': { title: 'Hur fort gick det?', problems: ['Snitthastigheten på en cykeltur eller löprunda', 'Om tåget håller tidtabellen', 'Vem som var snabbast av två som tog olika vägar'],
      example: 'Du cyklar 12 km på 40 minuter. Snitt: 12 / (2/3) = 18 km/h.' },
    'fy-me2': { title: 'Restid och avstånd', problems: ['Hur lång tid tar resan?', 'Hur långt hinner du på en viss tid?', 'När måste du gå hemifrån?'],
      example: 'Bussen kör 50 km/h och har 15 km kvar: 15 / 50 = 0,3 h = 18 minuter.' },
    'fy-me3': { title: 'Acceleration och inbromsning', problems: ['Hur snabbt en bil kommer upp i fart', 'Varför man känner sig tryckt bakåt i sätet', 'Hur snabbt en cyklist bromsar'],
      example: 'En bil går från 0 till 100 km/h (≈ 28 m/s) på 8 s: a = 28 / 8 = 3,5 m/s².' },
    'fy-kr1': { title: 'Kraft och acceleration', problems: ['Varför en tom kundvagn är lättare att få fart på än en full', 'Hur stor kraft bilbältet tar upp vid en inbromsning', 'Varför tunga lastbilar behöver längre bromssträcka'],
      example: 'En kundvagn på 20 kg ska få accelerationen 1 m/s²: F = 20 · 1 = 20 N.' },
    'fy-kr2': { title: 'Massa och tyngd', problems: ['Varför du väger lika mycket på månen men känns lättare', 'Hur mycket en hylla måste orka bära', 'Skillnaden mellan kilo och newton'],
      example: 'En ryggsäck på 8 kg drar nedåt med 8 · 9,82 ≈ 79 N.' },
    'fy-kr3': { title: 'Tryck i vardagen', problems: ['Varför snöskor och skidor bär på snön', 'Varför en vass kniv skär bättre', 'Varför klackskor gör märken i golvet'],
      example: 'En person på 600 N står på en klack på 1 cm² = 0,0001 m²: p = 600 / 0,0001 = 6 000 000 Pa.' },
    'fy-en1': { title: 'Lägesenergi', problems: ['Hur mycket energi som krävs för att bära upp något för trappan', 'Varför vattenkraft fungerar', 'Hur mycket energi en berg-och-dal-bana får i första backen'],
      example: 'Bär 10 kg mat upp 6 m: W = 10 · 9,82 · 6 ≈ 590 J.' },
    'fy-en2': { title: 'Rörelseenergi och krockar', problems: ['Varför dubbla farten ger fyra gånger så hård krock', 'Hur långt det tar att bromsa', 'Varför hastighetsgränser nära skolor är låga'],
      example: 'En bil på 1 000 kg i 14 m/s (50 km/h): W = 1 000 · 14² / 2 = 98 000 J. I 28 m/s blir det fyra gånger mer.' },
    'fy-en3': { title: 'Effekt – hur snabbt energi används', problems: ['Vilken dammsugare som är starkast', 'Hur snabbt en vattenkokare värmer', 'Hur många watt du själv orkar ge på cykeln'],
      example: 'Du lyfter 600 J på 3 s: P = 600 / 3 = 200 W.' },
    'fy-el1': { title: 'Ström, spänning och resistans', problems: ['Varför en kortslutning är farlig', 'Hur mycket ström som går genom en lampa', 'Varför långa, tunna sladdar blir varma'],
      example: 'En lampa på 230 V med resistansen 529 Ω: I = 230 / 529 ≈ 0,43 A.' },
    'fy-el2': { title: 'Elektrisk effekt hemma', problems: ['Hur många apparater du kan ha på samma säkring', 'Vad det kostar att ha en apparat på', 'Vilken laddare som laddar snabbast'],
      example: 'En vattenkokare på 2 300 W drar 2 300 / 230 = 10 A – en hel 10 A-säkring.' },
  };
  const f = (window.TRACKS || []).find(t => t.id === 'fysik');
  if (f) JSON.stringify(f, (k, v) => { if (v && v.id && UNLOCKS[v.id] && !v.unlocks) v.unlocks = UNLOCKS[v.id]; return v; });

  const N = id => ({ t: 'node', id }), H = n => ({ t: 'hist', n });
  (window.PROBLEM_TYPES ||= []).push(
    { id: 'rea-spar', area: 'ekonomi', name: 'Hur mycket sparar jag på rean?', example: '30 % rabatt på en jacka för 1 200 kr.', needs: [N('ar-proc')] },
    { id: 'lan-ranta', area: 'ekonomi', name: 'Vad kostar ett lån eller ett sparande med ränta på ränta?', example: '10 000 kr i fem år med 4 % ränta.', needs: [N('ar-proc'), N('ar-pot')] },
    { id: 'medel-median', area: 'ekonomi', name: 'Vad är en "vanlig" lön eller ett vanligt pris?', example: 'Varför medianlönen säger mer än medellönen när några tjänar väldigt mycket.', needs: [N('st1'), N('st2')] },
    { id: 'chans', area: 'ekonomi', name: 'Hur stor är chansen att vinna?', example: 'Lönar sig en lott för 20 kr om var hundrade vinner 500 kr?', needs: [N('sa1'), N('sa3')] },
    { id: 'recept-skala', area: 'hem', name: 'Skala ett recept upp eller ner', example: 'Receptet är för 4 men ni är 6.', needs: [N('ar-brak'), N('al2')] },
    { id: 'vattenspridare', area: 'hem', name: 'Hur stor yta täcker en vattenspridare?', example: 'Den sprider 4 m åt alla håll.', needs: [N('ge3')] },
    { id: 'staket-max', area: 'hem', name: 'Hur får jag mest yta för mitt staket?', example: '40 m staket – vilken rektangel ger störst rastgård?', needs: [N('an1'), N('an2')] },
    { id: 'tradhojd', area: 'natur', name: 'Hur högt är trädet?', example: 'Mät avståndet och vinkeln upp till toppen.', needs: [N('ge6')] },
    { id: 'bromsstracka', area: 'resor', name: 'Hur lång blir bromssträckan?', example: 'Varför 70 km/h ger nästan dubbelt så lång bromssträcka som 50 km/h.', needs: [N('fy-en2'), N('fy-me3')] },
    { id: 'uppforsbacke', area: 'resor', name: 'Hur mycket energi går åt uppför backen?', example: 'Du och cykeln väger 80 kg och backen är 30 m hög.', needs: [N('fy-en1'), N('fy-en3')] },
    { id: 'hiss', area: 'energi', name: 'Varför känns man tyngre när hissen startar?', example: 'Golvet måste både bära dig och ge dig fart uppåt.', needs: [N('fy-kr1'), N('fy-kr2')] },
    { id: 'smitta', area: 'samhalle', name: 'Hur sprids en pandemi – och varför fungerar karantän?', example: 'Digerdöden, spanska sjukan och covid-19 spreds på olika sätt men med samma mönster.',
      needs: [H('Digerdöden når Europa'), H('Spanska sjukan sprids över världen'), H('Covid-19 förklaras som pandemi')] },
  );

  // Fler uppskattningar: "hur länge sedan?" (räknas från i år) och vardagsfysik
  const TR = id => (window.TRACKS || []).find(t => t.id === id);
  const h = TR('historia'), u = TR('uppskatta');
  if (h && u) {
    const ev = n => h.categories.flatMap(c => c.events || []).find(e => e.e === n);
    [['sedan-titanic', 'Titanic sjunker', 'Hur många år sedan sjönk Titanic?'],
     ['sedan-manen', 'Första människan på månen', 'Hur många år sedan landade den första människan på månen?'],
     ['sedan-vasa', 'Gustav Vasa väljs till kung', 'Hur många år sedan valdes Gustav Vasa till kung?'],
     ['sedan-columbus', 'Columbus når Amerika', 'Hur många år sedan nådde Columbus Amerika?'],
     ['sedan-muren', 'Berlinmuren faller', 'Hur många år sedan föll Berlinmuren?'],
     ['sedan-gutenberg', 'Gutenberg trycker sin bibel', 'Hur många år sedan tryckte Gutenberg sin bibel?'],
     ['sedan-hogertrafik', 'Dagen H – högertrafik införs', 'Hur många år sedan bytte Sverige till högertrafik?'],
     ['sedan-leif', 'Leif Eriksson når Nordamerika', 'Hur många år sedan nådde Leif Eriksson Nordamerika?'],
    ].forEach(([id, n, q]) => {
      const e = ev(n); if (!e) return;
      u.questions.push({ id, q, unit: 'år', answer: () => new Date().getFullYear() - e.y,
        get steps() { const y = new Date().getFullYear(); return [`${n}: ${e.y}`, `I år: ${y}`, `${y} − ${e.y} = ${y - e.y} år`]; },
        refs: [{ t: 'hist', n }] });
    });
    u.questions.push(
      { id: 'fy-kokare-ar', q: 'En vattenkokare på 2 000 W används 10 minuter om dagen. Hur många kWh blir det på ett år?', unit: 'kWh', answer: 2 * (10 / 60) * 365,
        steps: ['10 minuter = 1/6 timme', '2 kW · 1/6 h ≈ 0,33 kWh per dag', '0,33 · 365 ≈ 122 kWh per år'], refs: [N('fy-el2'), N('fy-en3')] },
      { id: 'fy-trappa', q: 'Du väger 60 kg och går upp 3 våningar (9 m). Hur många kJ lägesenergi har du fått?', unit: 'kJ', answer: 60 * 9.82 * 9 / 1000,
        steps: ['W = m · g · h', '60 · 9,82 · 9 ≈ 5 300 J', '≈ 5,3 kJ – ungefär som en halv sockerbit'], refs: [N('fy-en1')] },
      { id: 'fy-cykel-tid', q: 'Hur många minuter tar det att cykla 8 km i 16 km/h?', unit: 'minuter', answer: 30,
        steps: ['t = s / v = 8 / 16 = 0,5 h', '0,5 h = 30 minuter'], refs: [N('fy-me2')] },
      { id: 'fy-bil-energi-dubbel', q: 'En bil kör i 30 km/h och sedan i 90 km/h. Hur många gånger mer rörelseenergi har den i 90 km/h?', unit: 'gånger', answer: 9,
        steps: ['Rörelseenergin växer med farten i kvadrat', '90 / 30 = 3', '3² = 9 gånger mer'], refs: [N('fy-en2')] },
      { id: 'fy-sakring', q: 'Hur många watt kan du som mest koppla in på en 10 A-säkring (230 V)?', unit: 'W', answer: 2300,
        steps: ['P = U · I', '230 · 10 = 2 300 W'], refs: [N('fy-el2')] },
    );
  }
})();
