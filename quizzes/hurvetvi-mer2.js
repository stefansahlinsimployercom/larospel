// Hur vet vi det? – sju fall till: kontinentaldrift, universums expansion, jordens rotation, dinosauriernas mat, bakterier som sjukdomsorsak, avståndet till solen, att atomer finns.
// Samma format som hurvetvi.js (motor: howknow.js).
(() => {
  const t = (window.TRACKS || []).find(x => x.id === 'hurvetvi'); if (!t) return;
  const have = new Set(t.cases.map(c => c.id));
  const add = c => { if (!have.has(c.id)) { have.add(c.id); t.cases.push(c); } };

  add({ id: 'plattor', icon: '🌋', name: 'Hur vet vi att kontinenterna rör sig?',
    clues: ['Sydamerikas östkust och Afrikas västkust passar ihop som bitar i ett pussel.', 'Samma fossil av landlevande djur och växter finns på kontinenter som i dag skiljs åt av hav.', 'Mitt i Atlanten går en undervattensrygg där nytt berg bildas, och bergarten är yngre ju närmare ryggen man kommer.'],
    methods: [
      { t: 'Mät med GPS och satelliter hur marken flyttar sig, och datera havsbottnens bergarter', ok: true, why: 'GPS visar rörelsen direkt i centimeter per år. Havsbottnens åldersmönster visar att den vuxit i miljoner år.' },
      { t: 'Vänta tills man själv ser en kontinent flytta sig', why: 'Rörelsen är ungefär lika snabb som nageltillväxt – ingen märker den utan instrument.' },
      { t: 'Fråga geologer vad de tror', why: 'Wegener blev först utskrattad. Vetenskap avgörs av mätningar, inte av vad experter tror.' },
    ],
    chain: ['Kontinenternas kanter och fossil passar ihop', 'Havsbottnen är yngst vid mittryggen och äldre längre bort', 'Samma mönster av magnetiska ränder finns på båda sidor av ryggen', 'GPS mäter att plattorna rör sig några cm per år'],
    calc: { q: 'Atlanten breddas med ca 2,5 cm per år. Hur många km blir det på 100 miljoner år?', unit: 'km', answer: 2500, tol: 0.05, steps: ['2,5 cm · 100 000 000 år = 250 000 000 cm', '250 000 000 cm = 2 500 000 m = 2 500 km'] },
    timeline: [['1912', 'Alfred Wegener', 'Föreslår kontinentaldrift, men kan inte förklara vad som driver den'], ['1960-talet', 'Harry Hess m.fl.', 'Havsbottnen sprider sig från mittryggar – magnetiska ränder bekräftar det'], ['1990-talet', 'GPS-mätningar', 'Plattornas rörelse mäts direkt, några cm per år']],
    refs: 'Geografi · Naturkunskap' });

  add({ id: 'expansion', icon: '🔭', name: 'Hur vet vi att universum expanderar?',
    clues: ['Ljuset från avlägsna galaxer är förskjutet mot rött – på samma sätt som en ambulanssirén blir lägre när den åker ifrån dig (dopplereffekten).', 'Ju längre bort en galax är, desto större är rödförskjutningen.', 'Det ser ut som om alla galaxer flyr från oss – men så skulle det se ut från varje galax om rymden själv sträcks ut.'],
    methods: [
      { t: 'Mät galaxers rödförskjutning och avstånd, och se om hastighet och avstånd hänger ihop', ok: true, why: 'Hubble fann att hastigheten växer med avståndet – precis vad en expanderande rymd ger.' },
      { t: 'Titta med blotta ögat och se om stjärnorna flyttar sig', why: 'Förändringen är för liten och för långsam för att synas utan spektrum och avståndsmätning.' },
      { t: 'Anta att alla galaxer står stilla', why: 'Det är en gissning som mätningarna motsäger – man måste testa, inte anta.' },
    ],
    chain: ['Spektrum från en galax visar linjer för vissa grundämnen', 'Linjerna ligger för långt mot rött – galaxen rör sig bort', 'Avståndet mäts med t.ex. ljusstarka standardstjärnor', 'Större avstånd ger större hastighet – rymden expanderar'],
    calc: { q: 'Hubbles lag: v = H · d med H ≈ 70 km/s per megaparsec. Hur snabbt rör sig en galax 100 megaparsec bort?', unit: 'km/s', answer: 7000, tol: 0.05, steps: ['v = 70 km/s per Mpc · 100 Mpc', '= 7 000 km/s'] },
    timeline: [['1912', 'Vesto Slipher', 'Ser att nästan alla spiralnebulosor är rödförskjutna'], ['1929', 'Edwin Hubble', 'Visar att hastigheten växer med avståndet'], ['1965', 'Penzias och Wilson', 'Upptäcker bakgrundsstrålningen – ett eko av det heta, tidiga universum'], ['1998', 'Supernovastudier', 'Visar att expansionen dessutom accelererar']],
    refs: 'Astronomi · Fysik' });

  add({ id: 'rotation', icon: '🌍', name: 'Hur vet vi att jorden snurrar?',
    clues: ['Vi känner ingen rörelse, och solen ser ut att vandra över himlen – det är lätt att tro att jorden står still.', 'En tung pendel som hängs fritt svänger i ett plan, och inget i rummet får planet att vridas.', 'Ändå vrids pendelns svängningsplan sakta runt, timme efter timme.'],
    methods: [
      { t: 'Häng en lång, tung pendel och se hur svängningsplanet vrider sig i förhållande till golvet', ok: true, why: 'Pendeln håller sitt plan, men golvet vrider sig med jorden. Vridningen avslöjar att marken under oss roterar.' },
      { t: 'Hoppa rakt upp och se om du landar på samma ställe', why: 'Du, luften och marken rör sig alla med jorden, så hoppet visar ingen skillnad.' },
      { t: 'Känn efter om marken rör sig', why: 'Jämn rörelse känns inte – precis som i ett jämnt rullande tåg.' },
    ],
    chain: ['En fritt hängande pendel svänger i ett fast plan', 'Planet vrids ändå i förhållande till golvet', 'Golvet måste alltså vrida sig – jorden roterar', 'Vridningen är snabbare ju närmare polen man är'],
    calc: { q: 'Foucaults pendel vrids 15° · sin(latitud) per timme. I Paris (latitud ca 49°, sin 49° ≈ 0,755) – hur många grader per timme?', unit: '°/h', answer: 11.3, tol: 0.05, steps: ['15° · sin 49°', '15 · 0,755 ≈ 11,3° per timme (ett helt varv tar ca 32 timmar)'] },
    timeline: [['1851', 'Léon Foucault', 'Visar sin pendel i Paris – en 67 meter lång pendel i Panthéon'], ['1851', 'Allmänna pendelutställningar', 'Pendlar sätts upp över hela världen för att visa jordens rotation'], ['1960-talet', 'Satelliter och rymdfärder', 'Visar jordens rotation från rymden']],
    refs: 'Fysik · Astronomi' });

  add({ id: 'dinomat', icon: '🦖', name: 'Hur vet vi vad dinosaurierna åt?',
    clues: ['Hos fossilen av en liten dinosaurie fanns rester av en ödla i magen – bevarade i sten i över 120 miljoner år.', 'Fossil avföring (koproliter) innehåller benbitar och växtrester.', 'Fossila ben har tandmärken som passar rovdjurens tänder.'],
    methods: [
      { t: 'Studera mageninnehåll, koproliter, tandmärken och hur tänderna är byggda', ok: true, why: 'Flera olika spår pekar åt samma håll: skarpa tänder för kött, plana tänder för växter, och bevarade måltider.' },
      { t: 'Gissa utifrån hur stor och farlig dinosaurien ser ut', why: 'Utseendet räcker inte – stora dinosaurier som Brachiosaurus åt bara växter.' },
      { t: 'Jämför med vad vilda djur äter i dag', why: 'Det ger ledtrådar, men dinosaurierna hade egna kroppar och egna livsmiljöer.' },
    ],
    chain: ['Skarpa, sågande tänder tyder på köttätare', 'Tandmärken på ben visar vem som åt vad', 'Mageninnehåll och koproliter visar den faktiska måltiden', 'Bitkraften visar hur de bearbetade bytet'],
    calc: { q: 'Beräknad bitkraft hos en Tyrannosaurus rex är ca 35 000 newton, hos ett lejon ca 4 000 newton. Hur många gånger starkare är T. rex-biten?', unit: 'gånger', answer: 8.75, tol: 0.05, steps: ['Kvot = 35 000 / 4 000', '= 8,75 gånger starkare'] },
    timeline: [['1829', 'William Buckland', 'Beskriver fossil avföring (koproliter) och vad den kan avslöja'], ['1996', 'Sinosauropteryx i Kina', 'Fossil med bevarat mageinnehåll visar en köttätande dinosaurie'], ['2012', 'Karl Bates och Peter Falkingham', 'Beräknar T. rex bitkraft från skelett och muskler']],
    refs: 'Biologi · Naturkunskap' });

  add({ id: 'bakterier', icon: '🦠', name: 'Hur vet vi att bakterier orsakar sjukdom?',
    clues: ['Länge trodde man att sjukdomar orsakades av dålig luft och att kvinnor på ett sjukhus avled av barnsängsfeber utan känd anledning.', 'På en avdelning där läkare kom direkt från obduktioner dog många fler än på en där barnmorskor arbetade.', 'När man tvättade händerna i klorkalk sjönk dödligheten kraftigt.'],
    methods: [
      { t: 'Jämför grupper med och utan åtgärd, och isolera mikroben från de sjuka och testa att den ger sjukdomen', ok: true, why: 'Koch visade att samma bakterie fanns hos sjuka, kunde odlas, och gav sjukdom när den förts över till friska djur.' },
      { t: 'Anta att sjukdom orsakas av dålig luft', why: 'Det var gamla idén (miasma) – den förklarade inte varför handtvätt hjälpte.' },
      { t: 'Fråga patienterna vad de tror orsakade sjukdomen', why: 'Patienter kan inte veta vad som orsakade infektionen – bakterier är osynliga.' },
    ],
    chain: ['Semmelweis ser att dödligheten skiljer sig mellan avdelningarna', 'Handtvätt med klorkalk sänker dödligheten', 'Pasteur och Koch ser och odlar bakterierna', 'Samma bakterie hos alla sjuka – och sjukdom hos friska försöksdjur'],
    calc: { q: 'Semmelweis 1847: dödligheten sjönk från 18 % till 2 % efter handtvätt. Hur många procent minskade den (avrundat)?', unit: '%', answer: 89, tol: 0.05, steps: ['Minskning = 18 − 2 = 16 procentenheter', '16 / 18 ≈ 0,89 → ca 89 procent'] },
    timeline: [['1847', 'Ignaz Semmelweis', 'Inför handtvätt i Wien och dödligheten rasar – men kollegorna tror inte på honom'], ['1860-talet', 'Louis Pasteur', 'Visar att mikrober, inte dålig luft, orsakar jäsning och sjukdom'], ['1876', 'Robert Koch', 'Visar att mjältbrandsbakterien orsakar mjältbrand'], ['1882', 'Robert Koch', 'Upptäcker tuberkelbakterien']],
    refs: 'Biologi · Historia' });

  add({ id: 'solavstand', icon: '☀️', name: 'Hur vet vi hur långt det är till solen?',
    clues: ['Man kan inte mäta ett avstånd på 150 miljoner km med måttband.', 'Med Keplers lagar vet man hur långt de andra planeterna är i förhållande till jordens avstånd, men inte i kilometer.', 'Räcker det att mäta ett enda avstånd i kilometer kan man räkna ut resten.'],
    methods: [
      { t: 'Mät ett avstånd i solsystemet direkt, t.ex. med radar mot Venus, och använd planetbanornas förhållanden', ok: true, why: 'Radar ger ett exakt avstånd i km. Keplers lagar ger alla övriga avstånd som kvoter, så solavståndet kan räknas ut.' },
      { t: 'Åk dit med ett mycket långt måttband', why: 'Helt omöjligt – ingenting når solen, och det vore för långt i alla fall.' },
      { t: 'Gissa utifrån hur varm solen känns', why: 'Värmen beror både på solens effekt och på avståndet – man kan inte skilja dem åt utan mer information.' },
    ],
    chain: ['Keplers lagar ger planeternas avstånd som kvoter', 'Radar mot Venus ger ett avstånd i kilometer', 'Kvoten används för att räkna ut jordens avstånd till solen', 'Resultatet: ca 150 miljoner km (1 astronomisk enhet)'],
    calc: { q: 'Solens ljus tar ca 500 sekunder (8 min 20 s) till jorden. Ljusets hastighet är 300 000 km/s. Hur många miljoner km är avståndet?', unit: 'miljoner km', answer: 150, tol: 0.05, steps: ['Sträcka = hastighet · tid', '300 000 km/s · 500 s = 150 000 000 km = 150 miljoner km'] },
    timeline: [['ca 250 f.Kr.', 'Aristarchos', 'Försöker mäta solens avstånd med geometri men får det alldeles för litet'], ['1761 och 1769', 'Venuspassagerna', 'Astronomer över hela världen mäter och räknar ut avståndet med god noggrannhet'], ['1961', 'Radar mot Venus', 'Ger ett exakt avstånd i kilometer – ca 149,6 miljoner km']],
    refs: 'Astronomi · Matte: kvoter' });

  add({ id: 'atomer', icon: '⚛️', name: 'Hur vet vi att atomer finns?',
    clues: ['Små pollenkorn i vatten rör sig oregelbundet och skakar hela tiden – utan att någon rör vattnet.', 'Ämnen reagerar med varandra i fasta viktförhållanden, som om de bestod av små, lika stora bitar.', 'En droppe olja på vatten sprider sig till en hinna som aldrig blir tunnare än en viss gräns.'],
    methods: [
      { t: 'Förklara iakttagelserna: pollenkornens skakning kan bero på att osynliga molekyler knuffar dem, och mät hur mycket det skakar', ok: true, why: 'Einstein räknade ut hur mycket kornen borde röra sig om vatten bestod av molekyler. Perrin mätte – och det stämde.' },
      { t: 'Titta med ett vanligt mikroskop efter atomerna', why: 'Atomer är mycket mindre än ljusets våglängd och syns inte i vanliga mikroskop.' },
      { t: 'Bestämma att allt är kontinuerligt, utan minsta delar', why: 'Då kan man inte förklara fasta viktförhållanden vid kemiska reaktioner eller rörelsen hos pollenkorn.' },
    ],
    chain: ['Små korn i vatten rör sig slumpmässigt', 'Det kan förklaras av att molekyler knuffar på dem från alla håll', 'Einstein räknar ut hur stor skakningen borde vara', 'Perrin mäter – siffrorna stämmer och atomernas storlek kan beräknas'],
    calc: { q: 'En oljedroppe på 1 mm³ sprids till en hinna på 1 m². Hur tjock är hinnan i nanometer? (1 mm³ = 10⁻⁹ m³, 1 nm = 10⁻⁹ m)', unit: 'nm', answer: 1, tol: 0.05, steps: ['Tjocklek = volym / yta', '10⁻⁹ m³ / 1 m² = 10⁻⁹ m = 1 nm – bara några molekyler tjock'] },
    timeline: [['1803', 'John Dalton', 'Föreslår att varje grundämne består av egna atomer'], ['1827', 'Robert Brown', 'Ser pollenkorn skaka i vatten men kan inte förklara det'], ['1905', 'Albert Einstein', 'Förklarar skakningen med att molekyler knuffar kornen'], ['1908', 'Jean Perrin', 'Mäter rörelsen och bekräftar att atomer och molekyler finns']],
    refs: 'Kemi · Fysik' });
})();
