// Spår: Ekonomi – prototyp med sorteringsmotorn. Nästa steg (listan): simuleringar (utbud/efterfrågan, ränta, inflation), uppskattningar.
(window.TRACKS ||= []).push({
  id: 'ekonomi', name: 'Ekonomi', icon: '💰', type: 'sort',
  sets: [
    { id: 'pris', name: 'Vad händer med priset?', icon: '🏷️', speed: 0.4,
      desc: 'Priset bestäms av utbud och efterfrågan. Minskar utbudet eller ökar efterfrågan stiger priset. Ökar utbudet eller minskar efterfrågan sjunker det. Vad händer här?',
      baskets: [{ id: 'upp', name: 'Priset stiger', icon: '📈' }, { id: 'ner', name: 'Priset sjunker', icon: '📉' }],
      items: [
        { n: 'Frost förstör halva apelsinskörden', e: '🍊', b: 'upp', why: 'Utbudet minskar – färre apelsiner delas av lika många köpare.' },
        { n: 'En studie visar att blåbär är extra nyttiga', e: '🫐', b: 'upp', why: 'Efterfrågan ökar – fler vill köpa samma mängd blåbär.' },
        { n: 'Turistsäsongen börjar – hotellrum vid stranden', e: '🏖️', b: 'upp', why: 'Efterfrågan ökar men antalet rum är detsamma.' },
        { n: 'Oljeländerna drar ner produktionen – bensin', e: '⛽', b: 'upp', why: 'Utbudet minskar.' },
        { n: 'Artisten blir plötsligt världskänd – konsertbiljetter', e: '🎤', b: 'upp', why: 'Efterfrågan rusar, antalet platser är fast.' },
        { n: 'En ny fabrik gör tv-apparater dubbelt så snabbt', e: '📺', b: 'ner', why: 'Utbudet ökar och kostnaden per tv sjunker.' },
        { n: 'Julgranar den 27 december', e: '🎄', b: 'ner', why: 'Efterfrågan försvinner över en natt.' },
        { n: 'Många nya solpanelsfabriker byggs', e: '☀️', b: 'ner', why: 'Utbudet ökar – solpaneler har blivit mycket billigare på 20 år.' },
        { n: 'Förra årets mobilmodell när den nya släpps', e: '📱', b: 'ner', why: 'Efterfrågan på den gamla minskar.' },
        { n: 'Rekordskörd av potatis', e: '🥔', b: 'ner', why: 'Utbudet ökar – bönderna måste sänka priset för att sälja allt.' },
      ] },
    { id: 'begrepp', name: 'Vilket begrepp?', icon: '📚', speed: 0.45,
      desc: 'Fyra ord som dyker upp i varje nyhetssändning. Inflation: priserna stiger, pengarna räcker till mindre. Ränta: priset för att låna pengar. BNP: värdet av allt ett land producerar på ett år. Skatt: det vi betalar gemensamt.',
      baskets: [{ id: 'inflation', name: 'Inflation', icon: '🎈' }, { id: 'ranta', name: 'Ränta', icon: '🏦' }, { id: 'bnp', name: 'BNP', icon: '🏭' }, { id: 'skatt', name: 'Skatt', icon: '🧾' }],
      items: [
        { n: 'Samma matkasse kostar mer i år än förra året', e: '🛒', b: 'inflation', why: 'Allmänt stigande priser = inflation.' },
        { n: 'Hundralappen räcker till mindre än förr', e: '💵', b: 'inflation', why: 'Inflation minskar pengarnas köpkraft.' },
        { n: 'Bolånet blir dyrare varje månad', e: '🏠', b: 'ranta', why: 'Högre ränta = dyrare att låna.' },
        { n: 'Centralbanken höjer för att bromsa prisökningarna', e: '🏛️', b: 'ranta', why: 'Styrräntan är centralbankens främsta verktyg mot inflation.' },
        { n: 'Landets ekonomi växte med 2 % i fjol', e: '📊', b: 'bnp', why: 'Tillväxt mäts som förändring i BNP.' },
        { n: 'Värdet av alla varor och tjänster ett land producerar', e: '🌍', b: 'bnp', why: 'Det är definitionen av BNP.' },
        { n: '25 % moms på det mesta du köper', e: '🧾', b: 'skatt', why: 'Moms är en skatt på konsumtion.' },
        { n: 'En del av lönen går till skola och vård', e: '🏥', b: 'skatt', why: 'Inkomstskatt finansierar gemensamma tjänster.' },
      ] },
  ],
});
