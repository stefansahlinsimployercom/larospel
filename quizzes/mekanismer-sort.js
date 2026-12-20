// Mekanismer (sort): sju klassiska mekanismer – vilken är det? Två uppsättningar: vardagssituationer och tekniska begrepp.
// Innehållet bygger på en genomgång av "de enklaste mekanismerna bakom nästan alla produkter" och är skrivet från minnet (inte källkontrollerat).
(() => {
  const mk = rows => rows.map(r => ({ n: r[0], e: r[1], b: r[2], why: r[3] }));
  const BASK = [
    { id: 'kam', name: 'Kam', icon: '🥚', def: 'En roterande, formad kropp som lyfter och sänker en följare enligt en föreskriven rörelse.', where: 'kamaxel i motorer, textil- och tryckmaskiner' },
    { id: 'geneve', name: 'Genèvemekanism', icon: '🎞️', def: 'Stift och spårhjul: jämn rotation blir stegvis rotation med vila mellan stegen.', where: 'filmprojektorer, indexeringsbord, klockor' },
    { id: 'sparr', name: 'Spärrhake', icon: '🔒', def: 'Sågtandat hjul och hake: rörelse tillåts åt ett håll, blockeras åt det andra.', where: 'hylsnycklar, cykelns frihjul, vinschar, spännband' },
    { id: 'oldham', name: 'Oldham-koppling', icon: '🔗', def: 'Två nav och en mittskiva med vinkelräta spår: förbinder parallella men förskjutna axlar.', where: 'CNC-maskiner, pumpar, transportband' },
    { id: 'fyrled', name: 'Fyrledslänk', icon: '📐', def: 'Fyra stänger med stiftleder – ger många rörelser ur ren geometri.', where: 'hjulupphängning, landningsställ, pumpjack, dörrgångjärn' },
    { id: 'skotskt', name: 'Skotskt ok', icon: '↔️', def: 'Stift i spår: vev blir rent sinusformad rak rörelse.', where: 'Stirlingmotorer, ventilaktuatorer, linjära kompressorer' },
    { id: 'blad', name: 'Bladfjäder', icon: '🛻', def: 'En smal balk (eller stapel av balkar) som fjädrar genom böjning.', where: 'pickuper, terrängbilar, tågvagnar, släp' },
  ];
  const B = () => BASK.map(b => ({ ...b }));
  const SETS = [
      { id: 'mek-vardag', name: 'Vilken mekanism? (användning)', icon: '🛠️', speed: 0.5, desc: 'En maskin eller uppgift – vilken mekanism ligger bakom?', baskets: B(),
        items: mk([
          ['Ventilerna i en bilmotor öppnas och stängs i exakt rätt takt', '🚗', 'kam', 'Kamaxeln styr ventilernas lyft, timing och varaktighet med hög repeterbarhet.'],
          ['Gamla textil- och tryckmaskiner som körde ett fast program', '🧵', 'kam', 'Före elektroniken gav kammar deterministisk sekvensering.'],
          ['Ett tidsstämplande verk som stämplar ett kort vid rätt ögonblick', '⏱️', 'kam', 'Formen på en roterande kropp programmerar när något ska hända.'],
          ['En roterande skiva vars form bestämmer hur en spak rör sig', '🥚', 'kam', 'Det är en kam och dess följare.'],
          ['Filmprojektorn rycker fram en bildruta i taget', '🎞️', 'geneve', 'Stegvis rörelse med vila som är synkroniserad med slutaren.'],
          ['Ett indexeringsbord i en förpackningsmaskin vrids exakt 60° varje cykel', '📦', 'geneve', 'Antalet spår bestämmer stegets storlek.'],
          ['Högklassiga mekaniska ur med stegvis rörelse', '⌚', 'geneve', 'Genèvedrifter finns kvar i klockor, verktygsväxlare och mätinstrument.'],
          ['En roterande plattform som stannar helt stilla mellan två steg', '🔄', 'geneve', 'Stillastående perioden kallas vila (dwell).'],
          ['Hylsnyckeln som klickar när du drar åt ett håll', '🔧', 'sparr', 'Hylsnyckeln är en spärrhake: den greppar åt ena hållet och glider över tänderna åt det andra.'],
          ['Cykelns frihjul – du kan sluta trampa och rulla vidare', '🚲', 'sparr', 'Frihjulet låser åt ett håll och släpper åt det andra.'],
          ['En vinsch som hindrar lasten från att rasa baklänges', '⛓️', 'sparr', 'Spärrhaken tar emot lasten. Redan i tidiga kranar höjde den säkerheten markant.'],
          ['En spännstropp som bara kan dras åt', '🪢', 'sparr', 'Tryck åt ena hållet; haken blockerar bakåt.'],
          ['Axlarna är parallella men en millimeter från varandra', '↔️', 'oldham', 'Oldham-kopplingen tar upp sidoförskjutning mellan två axlar.'],
          ['En mittskiva som glider i sidled två gånger per varv', '💿', 'oldham', 'Skivans centrum varvar två gånger per axelvarv.'],
          ['Koppling mellan motor och pump där monteringen aldrig blir perfekt', '💧', 'oldham', 'Verkliga komponenter linjerar sällan perfekt.'],
          ['Hjulupphängningen i en bil', '🚙', 'fyrled', 'Fyrledslänken är grunden för många upphängningar.'],
          ['Flygplanets landningsställ som fälls upp', '✈️', 'fyrled', 'Länkar och stift ger precis rätt bana.'],
          ['En pumpjack som pumpar upp olja', '🛢️', 'fyrled', 'En vev och vipparm bildar en fyrledslänk.'],
          ['Wattlänken som ger en nästan rät linje ur rotation', '📏', 'fyrled', 'Approximativ rätlinjig rörelse med bara stänger och stift.'],
          ['En Stirlingmotor där en vev flyttar ett ok fram och tillbaka', '🔥', 'skotskt', 'Få delar och enkel kinematik.'],
          ['En linjär kompressor driven av en roterande motor', '🔩', 'skotskt', 'Stift i spår ger ren sinusrörelse.'],
          ['Ett tryckluftsverktyg med ok och vev', '🔨', 'skotskt', 'Förskjutningen är x = r·cos θ.'],
          ['En tidig ångmaskin med enkel slits-och-tapp-konstruktion', '🚂', 'skotskt', 'Den hade färre rörliga delar än en vevstake.'],
          ['Bakfjädringen på en pickup som Ford F-150', '🛻', 'blad', 'Bladfjädern är en balk som arbetar i böjning och bär stora laster.'],
          ['Fjädringen under en tågvagn eller ett släp', '🚃', 'blad', 'Tål höga laster och är hållbar.'],
          ['En stapel stålband som är lagda på varandra och klämda ihop', '🥞', 'blad', 'Flera blad delar lasten.'],
          ['En terrängbil som släpar tung last över ojämn mark', '🏔️', 'blad', 'Lastbärande förmåga och robusthet.'],
        ]) },
      { id: 'mek-begrepp', name: 'Vilken mekanism? (begrepp)', icon: '📚', speed: 0.45, desc: 'Ett tekniskt begrepp eller en designutmaning – vilken mekanism handlar det om?', baskets: B(),
        items: mk([
          ['Krökningsradie och tryckvinkel', '📐', 'kam', 'För liten krökningsradie ger högt kontakttryck, slitage och vibrationer.'],
          ['Minimera ryck (jerk) för att skona delarna', '📉', 'kam', 'Mjuka accelerationskurvor ger lägre stötlaster och längre livslängd.'],
          ['Kamprofilen tas fram med invers kinematik', '🧮', 'kam', 'Först väljs följarens rörelse, sedan beräknas profilen.'],
          ['Följarens läge som funktion av kamvinkeln', '📈', 'kam', 'Visar hastighet, acceleration och ryck när man deriverar.'],
          ['Antalet spår bestämmer index och vila', '🔢', 'geneve', 'Med N spår vrids hjulet 360/N per varv.'],
          ['Stötar vid ingrepp och spänningskoncentration i spårhörnen', '💥', 'geneve', 'Snabb acceleration och inbromsning ger cykliska spänningar.'],
          ['Kräver mycket exakt centrumavstånd', '📏', 'geneve', 'Tolerans på avståndet mellan hjulens centrum är avgörande.'],
          ['Stiftsradie och spårgeometri avgör kontaktkrafterna', '🔧', 'geneve', 'Tillsammans med accelerationsprofilen.'],
          ['Tandvinkel som låter lasten pressa haken djupare in', '🦷', 'sparr', 'Lasten ska trycka haken i ingrepp, inte ut ur det.'],
          ['Fjäderförspänningen får inte vara för hög', '🌀', 'sparr', 'För hög förspänning ger onödig friktion.'],
          ['Glapp (backlash) upp till ett tandsteg', '↩️', 'sparr', 'Hjulet kan glida högst en tand innan det spärras.'],
          ['Asymmetriska sågtandade tänder', '🪚', 'sparr', 'Lång ramp ena hållet, rak vägg det andra.'],
          ['Tunga och spår som sitter vinkelrätt mot varandra', '✚', 'oldham', 'Två spår på mittskivan i 90° mot varandra.'],
          ['Skivans förskjutning är sinusformad två gånger per varv', '〰️', 'oldham', 'Skivans centrum varvar i en cirkel med diameter e.'],
          ['Växlande skjuvspänning i mittskivan', '🔄', 'oldham', 'Därför är materialvalet viktigt: metall för moment, plast för dämpning.'],
          ['Grashofs lag', '⚖️', 'fyrled', 'Kortaste + längsta länk ≤ summan av de två andra.'],
          ['Transmissionsvinkel', '📐', 'fyrled', 'Vinkeln mellan koppling och vipparm – visar hur bra kraften överförs.'],
          ['Slutna kretsekvationer (loop closure)', '🔁', 'fyrled', 'Länkarna bildar en sluten krets; ekvationerna ger lägen, hastigheter och accelerationer.'],
          ['Fyra stänger och fyra stift', '4️⃣', 'fyrled', 'Den grundläggande plana mekanismen.'],
          ['Accelerationen är störst i ändlägena', '🏁', 'skotskt', 'a = −r·ω²·cos θ.'],
          ['Glidfriktion och slitage mellan stift och spår', '🧈', 'skotskt', 'Smörjning och rätt material behövs.'],
          ['Rent sinusformad (harmonisk) förskjutning', '〰️', 'skotskt', 'x = r·cos θ.'],
          ['Balkteori och böjning', '📏', 'blad', 'Nedböjning och spänning beräknas som för en balk.'],
          ['Hysteres från friktion mellan bladen', '🔁', 'blad', 'Flera blad gnids mot varandra – icke-linjärt beteende.'],
          ['Utmattning och korrosion', '🧪', 'blad', 'Upprepade böjningar och fukt förkortar livslängden.'],
          ['Klämkrafter som påverkar spänningsfördelningen', '🗜️', 'blad', 'Hur bladen klämmer ihop påverkar var spänningarna hamnar.'],
        ]) },
  ];
  // Motorn tillåter högst sex korgar: varje uppsättning delas i två halvor (och alla sju mekanismer ingår totalt)
  const HALVES = [['kam', 'geneve', 'sparr', 'oldham'], ['fyrled', 'skotskt', 'blad']], sets = [];
  SETS.forEach(S => HALVES.forEach((ids, i) => sets.push({ ...S, id: S.id + '-' + (i + 1), name: S.name + ' – del ' + (i + 1) + '/2', baskets: S.baskets.filter(b => ids.includes(b.id)), items: S.items.filter(it => ids.includes(it.b)) })));
  (window.TRACKS ||= []).push({ id: 'mekanismer', name: 'Mekanismer – vilken är det?', icon: '⚙️', type: 'sort', sets });
  // Genvägar från Mekanik-sidan till de nya spelen
  const mek = window.TRACKS.find(t => t.id === 'mekanik');
  if (mek) mek.onShow = () => setTimeout(() => {
    const box = app.querySelector('.quizzes'); if (!box || box.querySelector('.mekshort')) return;
    const go = (id, html) => { const t = window.TRACKS.find(x => x.id === id); if (!t) return; const c = card(html, () => showTrack(t)); c.classList.add('mekshort'); box.appendChild(c); };
    go('mekanismlab', '<strong>⚙️ Mekanismlabbet</strong><small>Kam, Genève, spärrhake, Oldham, fyrledslänk, skotskt ok, bladfjäder – animerade modeller du kan styra</small>');
    go('mekanismer', '<strong>🧩 Mekanismer – vilken är det?</strong><small>Sortera användningar och begrepp på de sju mekanismerna</small>');
    const b = window.TRACKS.find(x => x.id === 'bilder');
    if (b && b.sets.some(s => s.id === 'mekanismer')) { const c = card('<strong>🖼️ Känn igen mekanismen</strong><small>Bilder och animationer från Wikimedia</small>', () => { showTrack(b); setTimeout(() => { const el = [...app.querySelectorAll('.quizzes > *')].find(x => x.textContent.includes('Mekanismer och maskindelar')); if (el) el.click(); }, 150); }); c.classList.add('mekshort'); box.appendChild(c); }
  }, 0);
})();
