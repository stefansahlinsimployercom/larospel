// Hur vet vi det? – fem fall till: att jorden är rund, avstånd till stjärnor, att vacciner fungerar, att koldioxiden ökat, att människa och schimpans är släkt.
// Samma format som hurvetvi.js (motor: howknow.js): clues, methods (en med ok: true), chain, calc { q, unit, answer, tol, steps }, timeline, refs.
(() => {
  const t = (window.TRACKS || []).find(x => x.id === 'hurvetvi'); if (!t) return;
  const have = new Set(t.cases.map(c => c.id));
  const add = c => { if (!have.has(c.id)) { have.add(c.id); t.cases.push(c); } };

  add({ id: 'rund', icon: '🌐', name: 'Hur vet vi att jorden är rund?',
    clues: ['Ett skepp som kommer in mot land syns först med masttopparna – skrovet kommer sist.', 'Vid månförmörkelser är jordens skugga på månen alltid rund, hur jorden än vrider sig.', 'Reser man söderut dyker nya stjärnor upp och andra försvinner.'],
    methods: [
      { t: 'Samla observationer som bara stämmer om jorden är krökt: skepp, skuggor och stjärnor', ok: true, why: 'Flera oberoende observationer pekar på samma sak. En platt skiva kan inte förklara dem alla samtidigt.' },
      { t: 'Fråga så många människor som möjligt vad de tror', why: 'Åsikter säger inget om hur jorden är – folk har trott det mesta.' },
      { t: 'Titta på en karta och se om den ser rund ut', why: 'Kartor är ritade av människor som redan kunde svaret – de kan inte bevisa det.' },
    ],
    chain: ['Skrovet försvinner före masten när skeppet seglar bort', 'Det betyder att något döljer det nedre – en krökt yta', 'Jordens skugga är rund från alla håll vid månförmörkelser', 'Bara ett klot ger en rund skugga hela tiden'],
    calc: { q: 'Hur långt bort är horisonten för någon som står 1,7 m över havet?', unit: 'km', answer: 4.7, tol: 0.1, steps: ['Tumregel: avståndet i km ≈ 3,57 · √(höjden i meter)', '√1,7 ≈ 1,3 → 3,57 · 1,3 ≈ 4,7 km'] },
    timeline: [['ca 330 f.Kr.', 'Aristoteles', 'Jordens skugga på månen och nya stjärnor när man reser söderut visar att jorden är ett klot'], ['ca 240 f.Kr.', 'Eratosthenes', 'Mätte omkretsen med solens skuggor'], ['1522', 'Magellans expedition', 'Första färden jorden runt avslutas'], ['1961', 'Jurij Gagarin', 'Första människan som såg jorden som ett klot från rymden']],
    refs: 'Geografi · Matte: geometri' });

  add({ id: 'stjarnavstand', icon: '⭐', name: 'Hur långt bort är stjärnorna?',
    clues: ['Håller du upp ett finger och blinkar med ett öga i taget hoppar fingret i sidled mot bakgrunden – det kallas parallax.', 'Jorden är på motsatta sidor av sin bana med sex månaders mellanrum – ungefär 300 miljoner km mellan lägena.', 'Närmare stjärnor flyttar sig lite mot de avlägsna när jorden rör sig, men bara en liten bråkdel av en grad.'],
    methods: [
      { t: 'Mät stjärnans skenbara förflyttning (parallax) från två lägen i jordens bana', ok: true, why: 'Med en känd bas (jordbanan) och den lilla vinkeln kan man räkna ut avståndet med trigonometri – som lantmätare mäter ett berg.' },
      { t: 'Mät hur starkt stjärnan lyser och anta att alla stjärnor är lika ljusstarka', why: 'Stjärnor skiljer sig enormt i ljusstyrka, så en svag stjärna kan vara långt bort eller bara svag.' },
      { t: 'Skicka en sond mot stjärnan och mät tiden', why: 'Även den snabbaste sond skulle behöva tiotusentals år – det går inte att mäta så.' },
    ],
    chain: ['Jorden är på två sidor av solen med ett halvt års mellanrum', 'En nära stjärna ser ut att flytta sig lite mot bakgrunden', 'Förflyttningen är en liten vinkel p (parallaxen)', 'Avståndet i parsec är 1 delat med vinkeln i bågsekunder'],
    calc: { q: 'En stjärna har parallaxen 0,5 bågsekunder. Hur många parsec bort är den?', unit: 'parsec', answer: 2, tol: 0.05, steps: ['Avstånd (parsec) = 1 / parallax (bågsekunder)', '1 / 0,5 = 2 parsec (ungefär 6,5 ljusår)'] },
    timeline: [['1838', 'Friedrich Bessel', 'Mäter första parallaxen: stjärnan 61 Cygni ligger drygt 10 ljusår bort'], ['1989–1993', 'Satelliten Hipparcos', 'Mäter avstånd till över 100 000 stjärnor'], ['2013–', 'Satelliten Gaia', 'Mäter avstånd till över en miljard stjärnor']],
    refs: 'Astronomi · Matte: trigonometri' });

  add({ id: 'vaccin', icon: '💉', name: 'Hur vet vi att ett vaccin fungerar?',
    clues: ['Man vill veta om ett vaccin minskar sjukdom – men sjukdomen drabbar bara en del av folket även utan vaccin.', 'Om man bara vaccinerar dem som vill kan de vara friskare från början, så jämförelsen blir missvisande.', 'Därför delar man slumpmässigt tiotusentals frivilliga i två grupper: vaccin eller placebo (en overksam spruta).'],
    methods: [
      { t: 'Slumpa deltagarna i vaccin- och placebogrupp, och jämför hur många som insjuknar', ok: true, why: 'Slumpen gör grupperna lika i övrigt, så skillnaden i antal sjuka beror på vaccinet.' },
      { t: 'Fråga de vaccinerade om de känner sig friskare', why: 'Känslor räcker inte – folk kan ha fel, och vi saknar en jämförelsegrupp.' },
      { t: 'Vaccinera de äldsta först och se vad som händer', why: 'Äldre skiljer sig från yngre på många sätt, så resultatet blir omöjligt att tolka.' },
    ],
    chain: ['Två lika stora grupper – slumpade, så de liknar varandra', 'Ena gruppen får vaccin, den andra en overksam spruta', 'Man räknar hur många i varje grupp som insjuknar', 'Skillnaden i insjuknande visar vaccinets effekt'],
    calc: { q: 'I placebogruppen insjuknade 10 av 1000, i vaccingruppen 1 av 1000. Hur många procent minskar risken (vaccinets effekt)?', unit: '%', answer: 90, tol: 0.05, steps: ['Risken minskar med (10 − 1) / 10', '9 / 10 = 0,9 → 90 procent'] },
    timeline: [['1796', 'Edward Jenner', 'Visar att kokoppor skyddar mot smittkoppor – utan jämförelsegrupp'], ['1954', 'Poliovaccinets stora prov', 'Över en miljon barn i USA ingick – bland de största kliniska studierna någonsin'], ['2020', 'Covid-vaccinerna', 'Prövades på mellan 30 000 och 44 000 personer per studie, i grupper slumpade mellan vaccin och placebo']],
    refs: 'Biologi · Matte: procent' });

  add({ id: 'koldioxid', icon: '🌡️', name: 'Hur vet vi att koldioxiden ökat?',
    clues: ['Sedan 1958 mäts koldioxid i luften på Mauna Loa på Hawaii, långt från stora utsläpp – och halten stiger år efter år.', 'Inlandsis bildas av snö som packas ihop och fångar små luftbubblor – ett luftarkiv.', 'Borrar man djupt i isen kan man analysera luften från flera hundra tusen år tillbaka.'],
    methods: [
      { t: 'Mät halten direkt i luften nu, och i luftbubblor i iskärnor för förr', ok: true, why: 'Direkta mätningar ger de senaste decennierna. Isens bubblor visar hur det såg ut långt före mätinstrument.' },
      { t: 'Fråga äldre människor om de märkt skillnad i luften', why: 'Människor kan inte känna av koldioxid i luften – den är luktfri.' },
      { t: 'Räkna hur många bilar som funnits', why: 'Bilar bidrar till utsläppen, men det mäter inte vad som finns i luften.' },
    ],
    chain: ['Iskärnor har instängd luft från hundratusentals år', 'Före industrialiseringen låg halten kring 280 ppm', 'Mätningar sedan 1958 visar en stadig ökning', 'Dagens halt är långt över allt isen visar för de senaste 800 000 åren'],
    calc: { q: 'Koldioxidhalten gick från ca 280 ppm (före 1750) till ca 420 ppm (i dag). Hur många procent har den ökat?', unit: '%', answer: 50, tol: 0.05, steps: ['Ökning = 420 − 280 = 140 ppm', '140 / 280 = 0,5 → 50 procent'] },
    timeline: [['1958', 'Charles David Keeling', 'Börjar mäta på Mauna Loa: ca 315 ppm'], ['1980-talet', 'Iskärnan vid Vostok', 'Visar halten under flera hundra tusen år – och att den följt temperaturen'], ['I dag', 'Mätstationer över hela världen', 'Ca 420 ppm – högre än på minst 800 000 år']],
    refs: 'Naturkunskap · Matte: procent' });

  add({ id: 'dnaslakt', icon: '🧬', name: 'Hur vet vi att människor och schimpanser är släkt?',
    clues: ['Människor och schimpanser har likadana skelettdelar, organ och beteenden på många sätt.', 'DNA är en kod av fyra bokstäver (baser) som kan läsas av och jämföras.', 'Hos en gemensam förfader bör koden vara nästan lika, med små skillnader som ökar med tiden.'],
    methods: [
      { t: 'Läs av genomen och jämför DNA-koden – ju fler gemensamma bokstäver, desto närmare släkt', ok: true, why: 'DNA ärvs från föräldrar. Skillnaderna samlas långsamt, så de fungerar som en släktbok.' },
      { t: 'Jämför bara hur lika de ser ut', why: 'Utseende kan vilseleda – delfiner liknar fiskar men är släkt med oss. DNA är mycket säkrare.' },
      { t: 'Se vilka djur som kan få barn tillsammans', why: 'Det är ett test för art, inte för släktskap – många nära släktingar kan inte få fertila ungar.' },
    ],
    chain: ['Hela genomet hos båda arterna läses av', 'De jämförs bokstav för bokstav', 'Cirka 1,2 procent skiljer sig', 'Skillnaderna passar en gemensam förfader för 6–7 miljoner år sedan'],
    calc: { q: 'Genomet har ca 3 miljarder baser och 1,2 % skiljer sig. Hur många miljoner baser skiljer?', unit: 'miljoner', answer: 36, tol: 0.1, steps: ['3 000 000 000 · 0,012', '= 36 000 000 → 36 miljoner baser'] },
    timeline: [['1859', 'Charles Darwin', 'Föreslår att alla arter har gemensamma förfäder'], ['1975', 'Mary-Claire King och Allan Wilson', 'Visar att människors och schimpansers proteiner är nästan identiska'], ['2005', 'Schimpansgenomet', 'Hela koden läses av och jämförs med människans']],
    refs: 'Biologi · Matte: procent' });
})();
