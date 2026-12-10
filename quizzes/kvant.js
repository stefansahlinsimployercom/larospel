// Kvantvärlden (sort) + Kvantlabbet (lab, motor: lab.js). Ingen animationstimer – allt ritas om vid reglage/knapp.
(function () {
  const T = (window.TRACKS ||= []);
  const mk = (rows) => rows.map(r => ({ n: r[0], e: r[1], b: r[2], why: r[3] }));
  const B = (arr) => arr.map(a => ({ id: a[0], name: a[1], icon: a[2] }));

  // ================= A. Sorteringsspår =================
  T.push({
    id: 'kvant', name: 'Kvantvärlden – vad är konstigt?', icon: '🌀', type: 'sort',
    sets: [
      { id: 'kv-klkv', name: 'Klassiskt eller kvant?', icon: '⚛️', speed: 0.45,
        desc: 'Vardagens fysik (klassisk) säger att saker har en bestämd plats och kan ha vilken energi som helst. Atomernas värld följer andra regler. Vilket slags beteende är det?',
        baskets: B([['k', 'Klassiskt (vardagsvärlden)', '⚽'], ['q', 'Kvant (atomernas värld)', '🌀']]),
        items: mk([
          ['En boll har alltid en bestämd plats och hastighet', '⚽', 'k', 'För stora saker stämmer det mycket bra. Osäkerheten är för liten att märka.'],
          ['Du kan rulla en kula med precis vilken hastighet du vill', '🎱', 'k', 'Stora föremål har energisteg som är så små att skalan verkar jämn.'],
          ['En pendel kan svänga med vilken energi som helst', '🕰️', 'k', 'Stegen i energin är så små att pendeln verkar ha en jämn skala.'],
          ['En bil kommer inte genom en vägg', '🚗', 'k', 'Sannolikheten att tunnla är i praktiken noll för stora saker.'],
          ['Kast med tärning: utfallet finns redan, vi vet det bara inte', '🎲', 'k', 'Klassisk slump är okunskap. I kvantvärlden är utfallet inte bestämt i förväg.'],
          ['Energi kommer i små paket (kvanta)', '📦', 'q', 'Planck: ljus och atomers energi tas upp och ges bort i bestämda steg.'],
          ['En elektron i en atom kan bara ha vissa bestämda energier', '🔢', 'q', 'Energinivåerna är kvantiserade. Därför har varje ämne sina egna spektrallinjer.'],
          ['En elektron beskrivs av en våg som är utspridd över ett område', '🌊', 'q', 'Vågfunktionen anger sannolikheter för var vi kan hitta den vid en mätning.'],
          ['Superposition: ett system i flera tillstånd på en gång tills det mäts', '🔀', 'q', 'Tillståndet är en blandning av möjligheter. Vid mätning får vi ett utfall.'],
          ['Sammanflätning: två partiklar delar ett gemensamt tillstånd', '🔗', 'q', 'Mätresultaten är korrelerade starkare än något klassiskt system tillåter.'],
          ['Osäkerhetsrelationen: läge och rörelsemängd kan inte båda vara skarpa', '🎯', 'q', 'Inte ett mätfel, utan en egenskap hos vågor: smal våg i rummet ger bred våg i rörelsemängd.'],
          ['Tunnling: en partikel tar sig igenom en barriär den klassiskt inte orkar över', '🚇', 'q', 'Vågfunktionen sipprar in i barriären och har en liten sannolikhet att finnas på andra sidan.'],
          ['Våg-partikel-dualitet: ljus och elektroner visar båda sidor', '🌗', 'q', 'Interferens som en våg, men prickar som partiklar på detektorn.'],
          ['Schrödingers katt: ett tankeexperiment om superposition', '🐈', 'q', 'Schrödinger ville visa hur konstigt det blir när kvantregler skalas upp till vardagsföremål.'],
        ]) },

      { id: 'kv-vem1', name: 'Vem upptäckte vad? (1900–1925)', icon: '🕰️', speed: 0.45,
        desc: 'Kvantfysiken föddes i början av 1900-talet, en bit i taget. Vem står bakom upptäckten?',
        baskets: B([['pl', 'Max Planck', '🔥'], ['ei', 'Albert Einstein', '💡'], ['bo', 'Niels Bohr', '⚛️'], ['db', 'Louis de Broglie', '🌊']]),
        items: mk([
          ['1900: energi sänds ut i små paket, E = hf', '📦', 'pl', 'Planck löste problemet med glödande föremåls strålning genom att tillåta bara hela paket.'],
          ['Konstanten h, som styr hur stora stegen är', '🔣', 'pl', 'Plancks konstant, ett av naturens grundtal.'],
          ['Svartkroppsstrålning: varför glödande saker lyser som de gör', '🌡️', 'pl', 'Klassisk fysik gav fel svar för kort våglängd. Kvantiseringen rättade till det.'],
          ['1905: ljus består av partiklar, fotoner', '✨', 'ei', 'Einstein tog Plancks idé på allvar: själva ljuset kommer i paket.'],
          ['Förklaringen av den fotoelektriska effekten', '🔦', 'ei', 'Ljus slår ut elektroner ur metall bara om fotonens energi räcker. Gav Nobelpriset 1921.'],
          ['Ljusets färg avgör om elektroner slås ut, inte hur starkt det är', '🎨', 'ei', 'En blå foton har tillräcklig energi. Hur många röda fotoner som helst räcker inte.'],
          ['1913: elektroner har bestämda banor kring atomkärnan', '🪐', 'bo', 'Bohrs atommodell med kvantiserade energinivåer.'],
          ['Förklaringen av vätets spektrallinjer', '🌈', 'bo', 'Ljus sänds ut när elektronen hoppar mellan nivåer, och energin blir fotonens.'],
          ['Elektroner hoppar mellan nivåer utan att passera "mellan"', '⤵️', 'bo', 'Kvanthoppet, ett steg mellan tillåtna tillstånd.'],
          ['1924: även materia har våglängd', '🌀', 'db', 'Elektroner och atomer beter sig som vågor, med våglängd = h delat med rörelsemängden.'],
          ['Elektronen är en stående våg runt kärnan', '🎸', 'db', 'Bara hela antal våglängder passar in i en bana: en förklaring till kvantiseringen.'],
        ]) },

      { id: 'kv-vem2', name: 'Vem upptäckte vad? (1925 och framåt)', icon: '🧠', speed: 0.45,
        desc: 'Den moderna kvantmekaniken fick sin form 1925–1927 och byggdes sedan ut. Vem är det?',
        baskets: B([['he', 'Werner Heisenberg', '🎯'], ['sc', 'Erwin Schrödinger', '🐈'], ['bn', 'Max Born', '🎲'], ['di', 'Paul Dirac', '➕'], ['fe', 'Richard Feynman', '🥁']]),
        items: mk([
          ['Osäkerhetsrelationen (1927)', '🎯', 'he', 'Läge och rörelsemängd kan inte båda bestämmas exakt.'],
          ['Matrismekanik, den första fullständiga kvantmekaniken', '🔢', 'he', 'Heisenberg 1925, nästan samtidigt med Schrödingers vågmetod.'],
          ['Vågekvationen för partiklar (1926)', '〰️', 'sc', 'Schrödingerekvationen styr hur vågfunktionen utvecklas.'],
          ['Tankeexperimentet med en katt i en låda', '🐈', 'sc', 'Ställdes upp för att visa hur absurd superposition blir för vardagsföremål.'],
          ['Tolkningen att vågfunktionens kvadrat är en sannolikhet', '📊', 'bn', 'Bornregeln: hur troligt det är att hitta partikeln på en viss plats.'],
          ['Kvantmekanikens slump som grundprincip', '🎲', 'bn', 'Själva sannolikhetstolkningen. Nobelpris 1954.'],
          ['Elektronens relativistiska ekvation (1928)', '🚀', 'di', 'Förenade kvantmekanik med relativitetsteori och förklarade elektronens spinn.'],
          ['Förutsade antimateria: positronen', '🪞', 'di', 'Ekvationen krävde en partner till elektronen med motsatt laddning. Hittades 1932.'],
          ['Feynmandiagram: ritade partikelväxelverkan', '✏️', 'fe', 'Streckbilder som motsvarar noggranna beräkningar i kvantelektrodynamik.'],
          ['Kvantelektrodynamik (QED): ljus och materia i detalj', '💫', 'fe', 'Feynman, Schwinger och Tomonaga delade Nobelpriset 1965.'],
          ['Summera alla möjliga vägar en partikel kan ta', '🛤️', 'fe', 'Vägintegralformuleringen.'],
        ]) },

      { id: 'kv-vardag', name: 'Kvant i vardagen', icon: '📱', speed: 0.45,
        desc: 'Kvantfysik är inte bara teori. Den finns i fickan. Vilken kvanteffekt ligger bakom?',
        baskets: B([['n', 'Energinivåer och fotoner', '💡'], ['h', 'Halvledare (energiband)', '💻'], ['t', 'Tunnling', '🚇'], ['s', 'Spinn och orbitaler', '🧲']]),
        items: mk([
          ['Laser', '🔴', 'n', 'Atomer släpper fotoner av exakt samma energi i takt: stimulerad emission mellan nivåer.'],
          ['Atomur', '⏱️', 'n', 'Räknar svängningar från en övergång mellan två energinivåer i cesium. Samma i alla atomer.'],
          ['GPS-positionering', '🛰️', 'n', 'Kräver mycket exakt tid från atomur ombord på satelliterna.'],
          ['Neonskylt som lyser i färg', '🪧', 'n', 'Gasatomer sänder ut ljus av bestämda färger när elektronerna hoppar ner.'],
          ['Solcell', '☀️', 'h', 'En foton slår loss en elektron i halvledaren, och det blir elektrisk ström.'],
          ['LED-lampa', '💡', 'h', 'Elektroner faller över ett energigap i halvledaren och sänder ut en foton.'],
          ['Transistorn i datorns processor', '🖥️', 'h', 'Bygger på hur elektroner rör sig i halvledares energiband. Miljarder finns i en telefon.'],
          ['Kamerasensor i mobilen', '📷', 'h', 'Fotoner ger elektroner i kisel, och det blir pixlar.'],
          ['Solens fusion', '🌞', 't', 'Protoner är för långsamma för att klara sin repulsion, men tunnlar igenom ändå.'],
          ['Flashminne (USB-minne, SSD)', '💾', 't', 'Elektroner tunnlar genom ett tunt isolerande lager för att lagras.'],
          ['Svepande tunnelmikroskop (STM)', '🔬', 't', 'Mäter en ström av tunnlande elektroner och kartlägger enskilda atomer.'],
          ['Alfasönderfall', '☢️', 't', 'Alfapartikeln tunnlar ut ur atomkärnan.'],
          ['MR-kameran på sjukhuset', '🏥', 's', 'Läser av hur kärnornas spinn i vätet i kroppen ändrar riktning.'],
          ['Kemiska bindningar', '🧪', 's', 'Elektronvågor (orbitaler) delas mellan atomer. Utan kvantmekanik ingen kemi.'],
          ['Att materia inte kollapsar', '🧱', 's', 'Pauliprincipen: elektroner med samma spinn får inte vara i samma tillstånd.'],
          ['Permanentmagneter', '🧲', 's', 'Elektronspinn som pekar åt samma håll i järn.'],
        ]) },

      { id: 'kv-myt', name: 'Missförstånd: sant eller myt?', icon: '🕵️', speed: 0.5,
        desc: 'Kvantfysik är full av missförstånd, särskilt i populära framställningar. Håller påståendet?',
        baskets: B([['s', 'Sant', '✅'], ['m', 'Myt', '🙅']]),
        items: mk([
          ['Kvantfysik bevisar att tanken skapar verkligheten', '🧠', 'm', 'Nej. "Mätning" betyder fysisk växelverkan med en mätapparat, inte att någon tänker eller är medveten.'],
          ['Schrödingers katt är både levande och död på riktigt', '🐈', 'm', 'Han ställde upp tankeexperimentet som en kritik: så absurt blir det om man tar superposition bokstavligt för vardagsföremål.'],
          ['Elektronen finns inte någonstans förrän en människa tittar', '👁️', 'm', 'Tolkningsfråga. Matematiken ger sannolikheter, men "mätning" kräver ingen människa.'],
          ['Elektroner skickade en och en bygger ändå upp ett interferensmönster', '🌊', 's', 'Dubbelspaltsexperimentet: mönstret byggs upp prick för prick.'],
          ['Om man mäter vilken spalt partikeln går genom försvinner interferensen', '🚪', 's', 'Mätningen stör fasen. Det är inte en människa som behövs, utan ett detekterande system.'],
          ['Kvantmekaniken är en av de mest exakt testade teorierna i fysiken', '📏', 's', 'Förutsägelser stämmer med mätningar på tio siffror eller mer.'],
          ['Sammanflätade partiklar kan skicka meddelanden snabbare än ljuset', '📡', 'm', 'Nej. Resultaten är korrelerade men slumpmässiga för vardera sidan, så ingen information överförs.'],
          ['Osäkerhetsrelationen beror på att mätinstrument är klumpiga', '🔧', 'm', 'Den är en egenskap hos vågor och finns även med perfekta instrument.'],
          ['Kvantdatorer provar alla svar samtidigt och väljer det bästa', '🖲️', 'm', 'För förenklat. De använder interferens för att öka chansen för rätt svar i vissa problem.'],
          ['Kvantfysik behövs för att förklara varför ämnen har olika färg och kemi', '🎨', 's', 'Atomers och molekylers energinivåer styr vilka färger de tar upp och sänder ut.'],
          ['Kvantfysik gäller bara för det väldigt lilla', '🔬', 'm', 'Den gäller allt, men effekterna suddas ut för stora, varma, komplexa saker. Ändå märks de t.ex. i lasrar och supraledare.'],
          ['Ett "kvanthopp" är ett stort steg framåt', '🦘', 'm', 'Tvärtom: ett kvanthopp är ett mycket litet, minsta möjliga steg i energi.'],
        ]) },
    ]
  });

  // ================= B. Kvantlabbet =================
  const txt = (c, s, x, y, col, f, al) => { c.fillStyle = col || '#222'; c.font = f || '13px sans-serif'; c.textAlign = al || 'left'; c.fillText(s, x, y); };
  const nf = (v, d) => v.toFixed(d == null ? 0 : d).replace('.', ',');
  const BLUE = '#2060d0', ORG = '#e07020', GRN = '#2a9d3f', RED = '#d03030';
  const rnd = () => Math.random();
  const gauss = () => { let u = 0; while (u === 0) u = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd()); };

  // ---------- 1. Dubbelspalt ----------
  const NB = 64;
  const slitI = (x, p) => (p.obs ? 1 : Math.pow(Math.cos(Math.PI * (p.d / p.w) * x * 2.5), 2)) * Math.exp(-x * x / 0.5);
  const slitShoot = (p, n) => {
    for (let k = 0; k < n; k++) {
      for (let tries = 0; tries < 200; tries++) {
        const x = (rnd() * 2 - 1) * 1.6;
        if (rnd() < slitI(x, p)) { p.hits.push(x); break; }
      }
    }
    if (p.hits.length > 20000) p.hits = p.hits.slice(-20000);
  };
  const slit = {
    id: 'dubbelspalt', name: 'Dubbelspalten', icon: '〰️', blurb: 'Partiklar en och en bygger upp ett vågmönster',
    intro: '<strong>Vad ser du?</strong> Partiklar (t.ex. elektroner) skickas <i>en i taget</i> mot en skärm med två spalter. Varje partikel lämnar en enda prick, men efter många pricka bygger mönstret upp sig: ljusa och mörka band, som vid vågor. Ändra <b>spaltavstånd</b> och <b>våglängd</b> och se hur bandens avstånd ändras. Tryck <b>Observera vilken spalt</b>: då vet vi vägen, och interferensen försvinner. <strong>I verkligheten:</strong> experimentet är gjort med elektroner, atomer och stora molekyler. Elektronmikroskop utnyttjar att elektroner har kort våglängd.',
    sliders: [{ id: 'd', label: 'Spaltavstånd', min: 1, max: 6, step: 0.5, value: 3 }, { id: 'w', label: 'Våglängd', min: 1, max: 6, step: 0.5, value: 3 }],
    init(p) { p.hits = []; p.obs = false; },
    onSlider(p) { p.hits = []; },
    actions: [
      { label: '⚛️ Skicka 1 partikel', run(p, r) { slitShoot(p, 1); r(); } },
      { label: '⚛️ Skicka 100', run(p, r) { slitShoot(p, 100); r(); } },
      { label: '⚛️ Skicka 2000', run(p, r) { slitShoot(p, 2000); r(); } },
      { label: '👁 Observera vilken spalt: av/på', run(p, r) { p.obs = !p.obs; p.hits = []; r(); } },
      { label: '↺ Töm skärmen', run(p, r) { p.hits = []; r(); } }],
    draw(c, p) {
      const x0 = 20, w = 600, X = v => x0 + (v + 1.6) / 3.2 * w;
      c.fillStyle = '#f3f6fa'; c.fillRect(10, 6, 620, 100);
      c.fillStyle = BLUE;
      const st = Math.max(0, p.hits.length - 400);
      for (let i = st; i < p.hits.length; i++) c.fillRect(X(p.hits[i]), 12 + ((i * 37) % 88), 2, 2);
      txt(c, 'Skärm (varje prick är en partikel)', 14, 20, '#555', '11px sans-serif');
      const bins = new Array(NB).fill(0);
      for (let i = 0; i < p.hits.length; i++) { const b = Math.floor((p.hits[i] + 1.6) / 3.2 * NB); if (b >= 0 && b < NB) bins[b]++; }
      let mx = 1; for (let i = 0; i < NB; i++) if (bins[i] > mx) mx = bins[i];
      const gy = 240, gh = 100;
      c.strokeStyle = '#444'; c.lineWidth = 2; c.beginPath(); c.moveTo(x0, gy); c.lineTo(x0 + w, gy); c.stroke();
      c.fillStyle = p.obs ? ORG : BLUE;
      for (let i = 0; i < NB; i++) { const h = bins[i] / mx * gh; c.fillRect(x0 + i * w / NB + 1, gy - h, w / NB - 2, h); }
      c.strokeStyle = RED; c.lineWidth = 1.5; c.beginPath();
      for (let k = 0; k <= 200; k++) { const x = -1.6 + 3.2 * k / 200, y = gy - slitI(x, p) * gh; k ? c.lineTo(X(x), y) : c.moveTo(X(x), y); }
      c.stroke();
      txt(c, 'Antal per läge (röd linje: vad teorin förutsäger)', 14, 128, '#555', '11px sans-serif');
      const spacing = p.w / p.d;
      return `Partiklar sända: <strong>${p.hits.length}</strong>. ` + (p.obs ? 'Vi <b>observerar</b> vilken spalt: ingen interferens, bara ett brett, jämnt hopp.' : `Interferens: bandens avstånd är proportionellt mot <b>våglängd / spaltavstånd</b> = ${nf(spacing, 2)}. Större våglängd eller tätare spalter ger bredare band.`) + ' Med få partiklar ser det slumpmässigt ut; mönstret syns först med många.';
    },
    quiz: [
      { q: 'Vad händer med interferensmönstret om man tar reda på vilken spalt varje partikel går genom?', options: ['Mönstret försvinner', 'Mönstret blir starkare', 'Ingen skillnad'], answer: 0, why: 'Vägen blir känd, och då kan de två möjligheterna inte interferera. Det beror på växelverkan med detektorn, inte på någon medvetenhet.' },
      { q: 'Vad händer med bandens avstånd om våglängden ökar?', options: ['De blir bredare', 'De blir smalare', 'De påverkas inte'], answer: 0, why: 'Avståndet mellan band är proportionellt mot våglängd delat med spaltavstånd.' },
      { q: 'Varje partikel ger en enda prick. Var kommer vågbeteendet in?', options: ['I sannolikheten för var pricken hamnar', 'I att partikeln delar sig', 'I att skärmen vibrerar'], answer: 0, why: 'Vågen anger sannolikheter. Många prickar tillsammans visar mönstret.' }]
  };

  // ---------- 2. Energinivåer i väte ----------
  const wl2rgb = l => {
    let r = 0, g = 0, b = 0;
    if (l < 380 || l > 780) return '#888';
    if (l < 440) { r = (440 - l) / 60; b = 1; }
    else if (l < 490) { g = (l - 440) / 50; b = 1; }
    else if (l < 510) { g = 1; b = (510 - l) / 20; }
    else if (l < 580) { r = (l - 510) / 70; g = 1; }
    else if (l < 645) { r = 1; g = (645 - l) / 65; }
    else { r = 1; }
    const f = l < 420 ? 0.4 + 0.6 * (l - 380) / 40 : l > 700 ? 0.4 + 0.6 * (780 - l) / 80 : 1;
    return `rgb(${Math.round(255 * r * f)},${Math.round(255 * g * f)},${Math.round(255 * b * f)})`;
  };
  const En = n => -13.6 / (n * n);
  const lamOf = (hi, lo) => 1239.84 / (En(hi) - En(lo));
  const hyd = {
    id: 'vate', name: 'Energinivåer i väte', icon: '🌈', blurb: 'Hopp mellan nivåer ger ljus av bestämda färger',
    intro: '<strong>Vad ser du?</strong> Väteatomens elektron får bara ha vissa energier: <b>E<sub>n</sub> = −13,6 eV / n²</b>. När den hoppar från en högre nivå till en lägre skickas en foton ut med precis energiskillnaden, så färgen (våglängden) är given. Hopp ner till nivå 2 kallas <b>Balmerserien</b> och ligger i synligt ljus. Hopp till nivå 1 ger ultraviolett, och till nivå 3 infrarött. <strong>I verkligheten:</strong> så vet astronomer vad stjärnor består av, eftersom varje grundämne har sitt eget streckmönster.',
    sliders: [{ id: 'hi', label: 'Övre nivå n', min: 2, max: 7, step: 1, value: 3 }, { id: 'lo', label: 'Nedre nivå n', min: 1, max: 6, step: 1, value: 2 }],
    init(p) { p.all = false; p.up = false; },
    onSlider(p) { },
    actions: [{ label: '📚 Visa alla hopp till nedre nivån: av/på', run(p, r) { p.all = !p.all; r(); } },
      { label: '↕ Emission / absorption', run(p, r) { p.up = !p.up; r(); } }],
    draw(c, p) {
      const lo = Math.min(p.lo, p.hi - 1), hi = p.hi;
      const Y = n => 220 - (En(n) + 13.6) / 13.6 * 200;
      c.fillStyle = '#f3f6fa'; c.fillRect(10, 6, 620, 250);
      for (let n = 1; n <= 7; n++) {
        const y = Y(n), on = n === hi || n === lo;
        c.strokeStyle = on ? '#222' : '#aaa'; c.lineWidth = on ? 3 : 1.5; c.beginPath(); c.moveTo(80, y); c.lineTo(240, y); c.stroke();
        txt(c, 'n = ' + n, 74, y + 4, '#444', '12px sans-serif', 'right');
        txt(c, nf(En(n), 2) + ' eV', 246, y + 4, '#666', '11px sans-serif');
      }
      txt(c, 'n → ∞: 0 eV (fri elektron)', 160, 18, '#888', '11px sans-serif', 'center');
      const dE = En(hi) - En(lo), lam = 1239.84 / dE, col = wl2rgb(lam);
      const yFrom = p.up ? Y(lo) : Y(hi), yTo = p.up ? Y(hi) : Y(lo);
      c.strokeStyle = RED; c.lineWidth = 3; c.beginPath(); c.moveTo(160, yFrom); c.lineTo(160, yTo); c.stroke();
      c.fillStyle = RED; c.beginPath(); c.arc(160, yTo, 7, 0, 7); c.fill();
      c.strokeStyle = col; c.lineWidth = 4; c.beginPath();
      const fy = (Y(hi) + Y(lo)) / 2, sx = p.up ? 335 : 190, ex = p.up ? 190 : 335;
      const a0 = Math.min(sx, ex), a1 = Math.max(sx, ex);
      for (let x = a0; x <= a1; x += 2) { const y = fy + Math.sin(x / 5) * 8; x === a0 ? c.moveTo(x, y) : c.lineTo(x, y); }
      c.stroke();
      txt(c, p.up ? 'foton in' : 'foton ut', 195, fy - 14, '#333', 'bold 13px sans-serif');
      const sx0 = 340, sw = 280, S = l => sx0 + (l - 380) / 370 * sw;
      c.fillStyle = '#111'; c.fillRect(sx0, 150, sw, 50);
      const lines = [];
      if (p.all) for (let n = lo + 1; n <= 12; n++) lines.push(lamOf(n, lo)); else lines.push(lam);
      lines.forEach(l => { if (l >= 380 && l <= 750) { c.fillStyle = wl2rgb(l); c.fillRect(S(l) - 1, 150, 3, 50); } });
      txt(c, 'Synligt spektrum 380–750 nm', sx0 + sw / 2, 218, '#555', '11px sans-serif', 'center');
      c.fillStyle = col; c.fillRect(sx0, 40, 80, 60); c.strokeStyle = '#444'; c.lineWidth = 1; c.strokeRect(sx0, 40, 80, 60);
      txt(c, nf(lam) + ' nm', sx0 + 92, 62, '#222', 'bold 16px sans-serif'); txt(c, nf(dE, 2) + ' eV', sx0 + 92, 84, '#222', '14px sans-serif');
      return `${p.up ? 'Absorption' : 'Emission'} mellan n = ${hi} och n = ${lo}: energi ${nf(dE, 2)} eV, våglängd <strong>${nf(lam)} nm</strong> (${lam < 380 ? 'ultraviolett, osynligt' : lam > 750 ? 'infrarött, osynligt' : 'synligt ljus'}). ` + (lo === 2 ? 'Det här är <b>Balmerserien</b> (slutnivå 2). ' : lo === 1 ? 'Lymanserien: allt ultraviolett. ' : '') + (p.all ? 'Streck i spektrat visar alla hopp ner till nivå ' + lo + '. ' : '') + 'Samma atom ger bara just dessa färger.';
    },
    quiz: [
      { q: 'Vilket hopp ger mest energi per foton?', options: ['n = 2 till n = 1', 'n = 3 till n = 2', 'n = 7 till n = 6'], answer: 0, why: 'Nivåerna ligger tätare uppåt. Mellan 2 och 1 är energiskillnaden 10,2 eV, jämfört med 1,9 eV för 3 till 2.' },
      { q: 'Vad gör att en väteatom bara sänder ut vissa färger?', options: ['Energinivåerna är kvantiserade', 'Atomen är för liten för att lysa jämnt', 'Elektronen byter färg'], answer: 0, why: 'Bara bestämda energiskillnader finns, och varje skillnad är en bestämd foton.' },
      { q: 'Hur kan astronomer veta att en stjärna innehåller väte?', options: ['Spektrallinjer vid rätta våglängder', 'Stjärnan är röd', 'Genom att väga den'], answer: 0, why: 'Varje ämne har sitt eget streckmönster, ett fingeravtryck.' }]
  };

  // ---------- 3. Osäkerhetsrelationen ----------
  const unc = {
    id: 'osakerhet', name: 'Osäkerhetsrelationen', icon: '🎯', blurb: 'Smalt i läge betyder brett i rörelsemängd',
    intro: '<strong>Vad ser du?</strong> En partikel beskrivs av ett vågpaket. Överst: var vi kan hitta den (läge). Nederst: vilken rörelsemängd den kan ha. Gör paketet <b>smalare</b> i läge så blir det <b>bredare</b> i rörelsemängd, och tvärtom. Produkten av bredderna kan aldrig bli mindre än ett visst värde (ħ/2). <strong>Det är en egenskap hos vågor</strong>, inte ett mätfel. <strong>I verkligheten:</strong> därför kan en elektron inte "falla in i" kärnan: instängd på ett litet område får den stor rörelsemängd och energi. Det stabiliserar atomer.',
    sliders: [{ id: 'sx', label: 'Bredd i läge Δx', min: 0.3, max: 3, step: 0.1, value: 1 }],
    init(p) { p.pts = []; p.mode = ''; },
    onSlider(p) { p.pts = []; p.mode = ''; },
    actions: [{ label: '📍 Mät läge 40 gånger', run(p, r) { p.mode = 'x'; p.pts = []; for (let i = 0; i < 40; i++) p.pts.push(gauss() * p.sx); r(); } },
      { label: '➡️ Mät rörelsemängd 40 gånger', run(p, r) { p.mode = 'k'; p.pts = []; for (let i = 0; i < 40; i++) p.pts.push(gauss() / (2 * p.sx)); r(); } }],
    draw(c, p) {
      const sx = p.sx, sk = 1 / (2 * sx);
      const U = 60;  // pixlar per enhet
      const panel = (y0, sig, col, lab, pts) => {
        c.fillStyle = '#f3f6fa'; c.fillRect(10, y0, 620, 118);
        c.strokeStyle = '#444'; c.lineWidth = 2; c.beginPath(); c.moveTo(20, y0 + 98); c.lineTo(620, y0 + 98); c.stroke();
        c.fillStyle = col; c.globalAlpha = 0.4; c.beginPath(); c.moveTo(20, y0 + 98);
        for (let x = 20; x <= 620; x += 2) { const d = (x - 320) / U; c.lineTo(x, y0 + 98 - 78 * Math.exp(-d * d / (2 * sig * sig))); }
        c.lineTo(620, y0 + 98); c.fill(); c.globalAlpha = 1;
        c.strokeStyle = '#222'; c.lineWidth = 3; c.beginPath(); c.moveTo(320 - U * sig, y0 + 108); c.lineTo(320 + U * sig, y0 + 108); c.stroke();
        txt(c, lab, 16, y0 + 16, '#333', 'bold 13px sans-serif');
        if (pts) { c.fillStyle = RED; for (let i = 0; i < pts.length; i++) { const x = 320 + pts[i] * U; if (x > 20 && x < 620) { c.beginPath(); c.arc(x, y0 + 90 - (i % 5) * 5, 3.5, 0, 7); c.fill(); } } }
      };
      panel(4, sx, BLUE, 'Läge: var finns partikeln? (Δx = ' + nf(sx, 2) + ')', p.mode === 'x' ? p.pts : null);
      panel(134, sk, ORG, 'Rörelsemängd: hur snabb? (Δp = ' + nf(sk, 2) + ')', p.mode === 'k' ? p.pts : null);
      return `Δx = <strong>${nf(sx, 2)}</strong> och Δp = <strong>${nf(sk, 2)}</strong> (i enheter där ħ = 1). Produkten Δx·Δp = <strong>${nf(sx * sk, 2)}</strong> = ħ/2, det minsta möjliga. Smalare i läge ger bredare i rörelsemängd. ${p.mode ? 'De röda prickarna är enskilda mätresultat: varje mätning ger ett svar, men svaren sprider sig över bredden.' : 'Tryck mät för att se enskilda mätresultat.'}`;
    },
    quiz: [
      { q: 'Du gör partikelns läge mycket skarpt bestämt. Vad händer med rörelsemängden?', options: ['Den blir mycket osäker', 'Den blir också skarp', 'Den blir noll'], answer: 0, why: 'En mycket smal våg kräver många olika våglängder, alltså många möjliga rörelsemängder.' },
      { q: 'Beror osäkerhetsrelationen på att mätinstrumenten är dåliga?', options: ['Nej, den är en egenskap hos vågor', 'Ja, med bättre instrument försvinner den', 'Bara vid höga temperaturer'], answer: 0, why: 'Även perfekta mätningar visar den. Det är matematiken för vågor: en smal topp betyder bred spridning i frekvens.' },
      { q: 'Varför faller inte elektronen in i atomkärnan?', options: ['Instängd på litet område får den stor rörelsemängd och energi', 'Den attraheras inte av kärnan', 'Den är för snabb för att fångas'], answer: 0, why: 'Kvantmekaniken ger en balans mellan elektrisk attraktion och osäkerhetens "tryck" som ger atomen dess storlek.' }]
  };

  // ---------- 4. Tunnling ----------
  const tunT = p => {
    const kap = 5.123 * Math.sqrt(p.V - p.E), s = Math.sinh(kap * p.a);
    return 1 / (1 + p.V * p.V * s * s / (4 * p.E * (p.V - p.E)));
  };
  const tun = {
    id: 'tunnling', name: 'Tunnling', icon: '🚇', blurb: 'En liten chans att gå rakt igenom väggen',
    intro: '<strong>Vad ser du?</strong> En elektron (energi <b>E</b>) möter en barriär som är högre (<b>V</b>) än dess energi. Klassiskt kommer den aldrig igenom. Kvantmekaniskt sipprar vågen in i barriären och <b>avtar exponentiellt</b>. Om barriären är tunn nog finns en liten våg kvar på andra sidan, och därmed en chans att hitta partikeln där. Bredare eller högre barriär ger snabbt mycket mindre chans. <strong>I verkligheten:</strong> tunnling driver solens fusion, flashminnen och tunnelmikroskop, och orsakar alfasönderfall.',
    sliders: [{ id: 'a', label: 'Barriärens bredd (nm)', min: 0.05, max: 0.6, step: 0.05, value: 0.3 }, { id: 'V', label: 'Barriärens höjd V (eV)', min: 5, max: 10, step: 0.5, value: 7 }, { id: 'E', label: 'Partikelns energi E (eV)', min: 1, max: 4, step: 0.5, value: 3 }],
    init(p) { p.n = 0; p.ok = 0; },
    onSlider(p) { p.n = 0; p.ok = 0; },
    actions: [{ label: '⚛️ Skicka 100 partiklar', run(p, r) { const t = tunT(p); for (let i = 0; i < 100; i++) { p.n++; if (rnd() < t) p.ok++; } r(); } },
      { label: '⚛️ Skicka 10 000', run(p, r) { const t = tunT(p); for (let i = 0; i < 10000; i++) { p.n++; if (rnd() < t) p.ok++; } r(); } },
      { label: '↺ Nollställ', run(p, r) { p.n = 0; p.ok = 0; r(); } }],
    draw(c, p) {
      const t = tunT(p), amp = 55, y0 = 120, bx = 250, bw = 40 + p.a / 0.6 * 140, bh = 20 + (p.V / 10) * 80;
      c.fillStyle = '#f3f6fa'; c.fillRect(10, 6, 620, 190);
      c.fillStyle = '#c9b8e8'; c.fillRect(bx, y0 - bh, bw, bh + 30); c.strokeStyle = '#7a5cc0'; c.lineWidth = 1.5; c.strokeRect(bx, y0 - bh, bw, bh + 30);
      txt(c, 'barriär', bx + bw / 2, y0 - bh - 6, '#7a5cc0', 'bold 12px sans-serif', 'center');
      const ey = y0 - (p.E / p.V) * bh; c.setLineDash([4, 4]); c.strokeStyle = GRN; c.lineWidth = 1.5; c.beginPath(); c.moveTo(20, ey); c.lineTo(620, ey); c.stroke(); c.setLineDash([]);
      txt(c, 'E', 22, ey - 4, GRN, 'bold 12px sans-serif');
      const st = Math.sqrt(t);
      c.strokeStyle = BLUE; c.lineWidth = 2.5; c.beginPath();
      for (let x = 20; x <= 620; x += 1) {
        let y;
        if (x < bx) y = y0 - amp * Math.cos((x - bx) / 6);
        else if (x <= bx + bw) y = y0 - amp * Math.exp((x - bx) / bw * Math.log(Math.max(st, 1e-6)));
        else y = y0 - amp * st * Math.cos((x - bx - bw) / 6);
        x === 20 ? c.moveTo(x, y) : c.lineTo(x, y);
      }
      c.stroke();
      c.strokeStyle = '#444'; c.lineWidth = 1; c.beginPath(); c.moveTo(20, y0); c.lineTo(620, y0); c.stroke();
      c.fillStyle = '#ddd'; c.fillRect(20, 212, 600, 20);
      c.fillStyle = RED; c.fillRect(20, 212, Math.max(2, 600 * Math.pow(t, 0.25)), 20);
      txt(c, 'Chans att tunnla (stapel på rotskala): ' + (t < 0.0001 ? t.toExponential(1).replace('.', ',') : nf(100 * t, t < 0.1 ? 3 : 1) + ' %'), 24, 227, '#fff', 'bold 12px sans-serif');
      txt(c, 'Vågens amplitud avtar exponentiellt genom barriären', 20, 252, '#555', '11px sans-serif');
      return `Barriär ${nf(p.a, 2)} nm bred och ${nf(p.V, 1)} eV hög, partikel ${nf(p.E, 1)} eV: chansen att tunnla är <strong>${100 * t < 0.01 ? t.toExponential(2).replace('.', ',') + ' (dvs. ' + nf(100 * t, 4) + ' %)' : nf(100 * t, 2) + ' %'}</strong>.` + (p.n ? ` Av ${p.n} partiklar gick <strong>${p.ok}</strong> igenom (${nf(100 * p.ok / p.n, 2)} %).` : ' Skicka partiklar och räkna hur många som tar sig igenom.') + ' Gör barriären bara lite bredare och chansen sjunker kraftigt.';
    },
    quiz: [
      { q: 'En partikel har lägre energi än barriären. Klassiskt kommer den aldrig igenom. Vad säger kvantmekaniken?', options: ['Det finns en liten chans att den tunnlar', 'Den studsar alltid', 'Den delas i två'], answer: 0, why: 'Vågfunktionen når in i och förbi barriären, så sannolikheten är liten men inte noll.' },
      { q: 'Vad händer med chansen att tunnla när barriären görs dubbelt så bred?', options: ['Den minskar kraftigt (ungefär kvadreras)', 'Den halveras', 'Den är oförändrad'], answer: 0, why: 'Chansen avtar exponentiellt med bredden: dubbel bredd ger ungefär kvadraten på chansen.' },
      { q: 'Varför är tunnling viktig för solen?', options: ['Protoner tunnlar förbi sin repulsion och kan fusionera', 'Solen tunnlar genom rymden', 'Ljuset tunnlar ut'], answer: 0, why: 'Utan tunnling är solens temperatur för låg för fusion i den takt som ger vårt solljus.' }]
  };

  T.push({ id: 'kvantlab', name: 'Kvantlabbet', icon: '🔬', type: 'lab', labs: [slit, hyd, unc, tun] });
})();
