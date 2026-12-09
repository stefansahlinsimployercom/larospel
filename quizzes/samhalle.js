// Spår: Samhälle – prototyp. Allt politiskt utspelar sig i det påhittade landet Zorbia (samma land som i Fulknep),
// så att man övar tänkandet utan att spelet tar ställning i verkliga partifrågor. Motor: civics.js.
// sets: Fakta, modell eller värdering? (sorteringsmotorn) · issues: Stålmannen · maze: Politisk labyrint
(window.TRACKS ||= []).push({
  id: 'samhalle', name: 'Samhälle', icon: '🏛️', type: 'civics', home: '3 prototyper i Zorbia',
  sets: [
    { id: 'fmv', name: 'Fakta, modell eller värdering?', icon: '🏷️', speed: 0.35,
      desc: 'De flesta samhällsdebatter blandar tre sorters påståenden. 📊 Fakta går att kontrollera. 🧩 En modell är en förutsägelse om orsak och verkan – den kan vara mer eller mindre säker. ⚖️ En värdering säger vad som är viktigt eller rätt – där kan kloka människor tycka olika. Sortera påståendet.',
      baskets: [{ id: 'fakta', name: 'Fakta', icon: '📊' }, { id: 'modell', name: 'Modell', icon: '🧩' }, { id: 'varde', name: 'Värdering', icon: '⚖️' }],
      items: [
        { n: 'Zorbia har tre miljoner invånare.', e: '👥', b: 'fakta', why: 'Kan kontrolleras genom att räkna (folkbokföring).' },
        { n: 'Bananpriset i Zorbia steg 12 % förra året.', e: '🍌', b: 'fakta', why: 'Kan mätas och kontrolleras i prisstatistiken.' },
        { n: 'Var femte zorbian är över 65 år.', e: '👵', b: 'fakta', why: 'Kan kontrolleras i befolkningsstatistiken.' },
        { n: 'Kamelolyckorna ökade året efter att hastighetsgränsen höjdes.', e: '🐪', b: 'fakta', why: 'Att de ökade är fakta. Att höjningen var orsaken är däremot en modell – det kan finnas andra förklaringar.' },
        { n: 'Om bananskatten höjs kommer zorbierna att äta färre bananer.', e: '📉', b: 'modell', why: 'En förutsägelse om orsak och verkan. Troligt – men hur mycket är en empirisk fråga.' },
        { n: 'Robotskördarna kommer att skapa fler jobb än de tar på tio års sikt.', e: '🤖', b: 'modell', why: 'En prognos – den kan prövas mot historien men inte bevisas i förväg.' },
        { n: 'Höjd ränta kommer att bromsa prisökningarna.', e: '🏦', b: 'modell', why: 'En väl underbyggd ekonomisk modell – men fortfarande en modell med antaganden.' },
        { n: 'Hjälmlag skulle minska antalet skallskador med en tredjedel.', e: '⛑️', b: 'modell', why: 'En skattning av effekt – beror på antaganden om hur folk beter sig.' },
        { n: 'Det är viktigare att skydda Blåskogen än att få nya jobb.', e: '🌲', b: 'varde', why: 'En avvägning mellan två saker som båda är viktiga – ingen mätning kan avgöra den.' },
        { n: 'Staten ska inte bestämma om vuxna har hjälm.', e: '🗽', b: 'varde', why: 'En åsikt om vad staten bör göra – en värdering.' },
        { n: 'Det är orättvist att fattiga betalar lika mycket bananskatt som rika.', e: '⚖️', b: 'varde', why: '"Orättvist" är en värdering – även om fördelningen i sig går att mäta.' },
        { n: 'Månfesten är en tradition värd att bevara.', e: '🌕', b: 'varde', why: 'Vad som är värt att bevara är en värdering.' },
      ] },
  ],
  // Stålmannen: välj det STARKASTE argumentet för en sida – inte halmgubben. Nästa steg (listan): bidrag och signaturer.
  issues: [
    { id: 'bananskatt', e: '🍌', prop: 'Zorbia vill införa en skatt på bananer.', qs: [
      { ask: 'Vilket är det starkaste argumentet FÖR bananskatten?', opts: [
        { t: 'Bananskal orsakar halkolyckor som alla betalar för via vården. Skatten låter den som orsakar kostnaden bära den – och pengarna kan sänka andra skatter.', q: 'bra', why: 'Stålmannen: ett konkret problem, en mekanism och ett svar på invändningen om högre skattetryck.' },
        { t: 'Grannplaneten har bananskatt, så vi borde också ha det.', q: 'meh', why: 'Svagt: att andra gör något är inget argument för att det fungerar här.' },
        { t: 'De som äter bananer är egoister och förtjänar att straffas.', q: 'bad', why: 'Halmgubbe och påhopp – ingen anhängare skulle skriva under på det.' },
      ] },
      { ask: 'Vilket är det starkaste argumentet MOT bananskatten?', opts: [
        { t: 'Skatten slår hårdast mot dem med minst pengar, för vilka bananer är basföda – och halkolyckorna kan minskas billigare med bättre sophantering.', q: 'bra', why: 'Stålmannen: pekar på vem som drabbas och erbjuder ett billigare alternativ som når samma mål.' },
        { t: 'Det har alltid varit skattefritt på bananer.', q: 'meh', why: 'Svagt: tradition förklarar inte varför det är bättre.' },
        { t: 'Politikerna vill bara ha mer pengar till sina favoritprojekt.', q: 'bad', why: 'Halmgubbe: tillskriver motståndarna dåliga motiv i stället för att bemöta skälen.' },
      ] },
      { ask: 'Vilken fråga skulle kunna få någon att byta sida?', opts: [
        { t: 'Hur mycket minskar olyckorna av skatten – och vem betalar mest?', q: 'bra', why: 'Rätt: oenigheten hänger på fakta om effekt och fördelning. Svaret kan ändra uppfattningen åt båda hållen.' },
        { t: 'Vilken sida som är snällast.', q: 'bad', why: 'Det avgör ingenting – båda sidor vill väl.' },
        { t: 'Vad grannplaneten tycker.', q: 'meh', why: 'Kan vara intressant som erfarenhet, men avgör inte frågan i Zorbia.' },
      ] },
    ] },
    { id: 'hjalm', e: '⛑️', prop: 'Zorbia vill införa lag på hjälm vid kamelridning.', qs: [
      { ask: 'Vilket är det starkaste argumentet FÖR hjälmlagen?', opts: [
        { t: 'Skallskador är vanliga och livslånga; hjälm minskar dem kraftigt. En lag gör också att ingen behöver vara ensam om att se "fånig" ut.', q: 'bra', why: 'Stålmannen: effekt + en förklaring till varför frivillighet inte räcker.' },
        { t: 'Hjälmar ser proffsiga ut.', q: 'meh', why: 'Svagt – estetik bär inte en lag.' },
        { t: 'Den som rider utan hjälm bryr sig inte om sin familj.', q: 'bad', why: 'Halmgubbe och moralisering.' },
      ] },
      { ask: 'Vilket är det starkaste argumentet MOT hjälmlagen?', opts: [
        { t: 'Vuxna bör få väga risker för egen del. Om lagen gör att färre rider kan folkhälsan bli sämre totalt – och information kan ge nästan samma effekt utan tvång.', q: 'bra', why: 'Stålmannen: en princip (självbestämmande) och ett empiriskt argument (bieffekter).' },
        { t: 'Hjälmar är obekväma.', q: 'meh', why: 'Sant för vissa, men väger lätt mot skallskador.' },
        { t: 'De som vill ha hjälmlag vill kontrollera allt vi gör.', q: 'bad', why: 'Halmgubbe: tillskriver motiv i stället för att bemöta skälen.' },
      ] },
      { ask: 'Vilken fråga skulle kunna få någon att byta sida?', opts: [
        { t: 'Hur många färre rider om lagen införs – och hur mycket färre skador blir det?', q: 'bra', why: 'Rätt: om nästan ingen slutar rida stärks FÖR-sidan, om många slutar stärks MOT-sidan.' },
        { t: 'Hur dyra hjälmarna är i butik.', q: 'meh', why: 'Spelar roll, men är sällan det som avgör.' },
        { t: 'Vilket parti som föreslog det.', q: 'bad', why: 'Avsändaren gör inte förslaget bättre eller sämre.' },
      ] },
    ] },
    { id: 'robot', e: '🤖', prop: 'Robotskördare kan ersätta tusentals bananplockare i Zorbia.', qs: [
      { ask: 'Starkaste argumentet för att släppa in robotarna fritt?', opts: [
        { t: 'Bananerna blir billigare för alla, och folk frigörs till annat arbete – så har det gått vid tidigare tekniksprång, som traktorn.', q: 'bra', why: 'Stålmannen: nytta för många + historiskt mönster.' },
        { t: 'Robotar är coolare än människor.', q: 'bad', why: 'Inget argument.' },
        { t: 'Det är framtiden, man kan inte stoppa den.', q: 'meh', why: 'Delvis sant, men säger inget om HUR omställningen bör ske.' },
      ] },
      { ask: 'Starkaste argumentet för att bromsa och ge omställningsstöd?', opts: [
        { t: 'Kostnaden drabbar en grupp hårt och snabbt medan vinsterna sprids tunt. Utan stöd och omskolning kan hela orter slås ut i en generation.', q: 'bra', why: 'Stålmannen: erkänner vinsten men pekar på fördelning och tempo.' },
        { t: 'Teknik är farlig.', q: 'bad', why: 'Halmgubbe – ingen seriös kritiker menar all teknik.' },
        { t: 'Bananplockning är en fin tradition.', q: 'meh', why: 'Kan vara sant, men är inte det starkaste skälet.' },
      ] },
    ] },
  ],
  // Politisk labyrint: värdeval (avvägningar, inga ledande frågor) → närmaste idétradition. Byt ett val och se vad som händer.
  maze: {
    dims: [{ id: 'm', neg: 'Marknad', pos: 'Stat' }, { id: 'i', neg: 'Individ', pos: 'Gemenskap' }, { id: 'f', neg: 'Bevara', pos: 'Förändra' }, { id: 'g', neg: 'Tillväxt', pos: 'Natur' }],
    forks: [
      { e: '🍌', sit: 'Zorbias bananlager räcker inte under torrår. Hur ska det lösas?', opts: [
        { t: 'Staten bygger gemensamma lager, betalda med skatt.', cost: 'Skatten höjs och hushållen får mindre att själva bestämma över.', fx: { m: 1, i: 0.5 } },
        { t: 'Hushållen sparar själva eller köper försäkring.', cost: 'Hushåll utan marginaler står oskyddade när skörden slår fel.', fx: { m: -1, i: -0.5 } } ] },
      { e: '🌲', sit: 'Ett bolag vill öppna en gruva i Blåskogen. Den ger jobb och metall till solpaneler.', opts: [
        { t: 'Tillåt gruvan – jobben och metallen väger tyngst.', cost: 'Skogen försvinner och kan inte återskapas.', fx: { g: -1 } },
        { t: 'Stoppa gruvan – skogen väger tyngst.', cost: 'Regionen går miste om jobben och metallen.', fx: { g: 1 } } ] },
      { e: '🌕', sit: 'Månfesten är Zorbias äldsta tradition. Den kostar mycket, och många nyinflyttade känner sig inte hemma i den.', opts: [
        { t: 'Behåll festen som den är.', cost: 'Nyinflyttade fortsätter känna sig utanför.', fx: { f: -1, i: 0.5 } },
        { t: 'Gör om festen till något nytt som fler känner igen sig i.', cost: 'En gammal gemensam tradition går förlorad.', fx: { f: 1 } } ] },
      { e: '⛑️', sit: 'Skallskador vid kamelridning ökar.', opts: [
        { t: 'Inför lag på hjälm.', cost: 'Vuxna som vill rida utan hjälm förlorar rätten att välja.', fx: { i: 1, m: 0.3 } },
        { t: 'Informera om riskerna, men låt var och en välja.', cost: 'Fler ryttare skadas, eftersom vissa väljer bort hjälmen.', fx: { i: -1, m: -0.3 } } ] },
      { e: '🤖', sit: 'Robotskördare kan ersätta tusentals bananplockare.', opts: [
        { t: 'Släpp in robotarna utan hinder.', cost: 'Plockarna förlorar jobben snabbt, och många hittar inget nytt.', fx: { m: -0.5, f: 0.7 } },
        { t: 'Inför robotarna långsamt, med stöd till plockarna.', cost: 'Bananerna blir dyrare längre, och stödet betalas med skatt.', fx: { m: 0.5, f: -0.5 } } ] },
      { e: '🏫', sit: 'Hur ska Zorbias skolor organiseras?', opts: [
        { t: 'Samma sorts skola för alla, nära hemmet.', cost: 'Familjer kan inte välja en skola som passar barnet bättre.', fx: { m: 0.5, i: 0.5 } },
        { t: 'Fritt skolval – familjer väljer skola.', cost: 'Elever med olika bakgrund kan hamna i olika skolor.', fx: { m: -0.5, i: -0.5 } } ] },
      { e: '✨', sit: 'Eldflugeljusen som lyser upp städerna gör luften sämre.', opts: [
        { t: 'Inför skatt på utsläppen från ljusen.', cost: 'Ljusen blir dyrare, vilket drabbar hushåll med lite pengar mest.', fx: { g: 1, m: 0.3 } },
        { t: 'Vänta på bättre teknik och håll priserna nere.', cost: 'Luften förblir sämre i flera år.', fx: { g: -1, f: -0.3 } } ] },
    ],
    // Idétraditioner i förenklad form – var och en beskriven i sina egna, starkaste ord.
    // p: typisk väg genom labyrinten (0/1 = alternativ per avvägning). Resultat = flest gemensamma val.
    ideas: [
      { n: 'Liberalism', e: '🗽', p: '1011010', d: 'Människor ska få forma sina egna liv. Fria val och marknader skapar välstånd, och statens viktigaste uppgift är att skydda rättigheter – inte att styra hur vi lever.' },
      { n: 'Socialdemokrati och socialism', e: '🤝', p: '0010100', d: 'Frihet kräver trygghet. Gemensamt finansierad skola, vård och omställning gör att fler faktiskt kan välja sina liv – oavsett var de föddes.' },
      { n: 'Konservatism', e: '🏛️', p: '1000111', d: 'Institutioner och traditioner bär erfarenheter från många generationer. Förändra försiktigt – det som fungerar är lättare att riva än att bygga upp igen.' },
      { n: 'Grön ideologi', e: '🌱', p: '0110100', d: 'Ekonomin finns inom naturens gränser. Det vi tar från kommande generationer går inte att köpa tillbaka.' },
      { n: 'Libertarianism', e: '🦅', p: '1011011', d: 'Varje människa äger sitt liv. Tvång är bara rätt för att skydda andra från tvång – och frivilligt samarbete löser mer än vi tror.' },
    ],
  },
});
