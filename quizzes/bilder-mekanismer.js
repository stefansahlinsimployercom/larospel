// Känn igen mekanismen: bilder (ofta animationer) från Wikimedia Commons via Wikipedia-artiklarnas sammanfattning (som i bilder-varlden.js).
// Titlarna är kontrollerade mot Wikipedias API 2026-12-20: bara artiklar som har en fri bild på Commons är med. Förklaringar skrivna från minnet.
(() => {
  const p = (window.TRACKS || []).find(t => t.id === 'bilder'); if (!p || p.sets.some(s => s.id === 'mekanismer')) return;
  const rows = [
    ['Kam och kamaxel', 'Cam_(mechanism)', 'Kammen har en särskild form som lyfter och sänker en följare – jämn rotation blir programmerad rörelse. Kamaxeln i bilmotorn styr ventilerna.'],
    ['Genèvemekanism', 'Geneva_drive', 'Ett stift på drivhjulet greppar spår i ett drivet hjul och vrider det ett steg per varv – sedan står det stilla. Används i filmprojektorer och indexeringsbord.'],
    ['Spärrhake (ratchet)', 'Ratchet_(device)', 'Sågtandat hjul och hake: rörelse åt ett håll, spärr åt det andra.'],
    ['Fyrledslänk (här: pumpjack)', 'Four-bar_linkage', 'Fyra stänger med stiftleder. Pumpjacken är ett exempel – vev, koppling och vipparm gör rotationen till pumprörelse.'],
    ['Skotskt ok', 'Scotch_yoke', 'Stift i spår: veven gör en ren sinusformad rak rörelse. Finns i Stirlingmotorer och linjära kompressorer.'],
    ['Bladfjäder', 'Leaf_spring', 'En stapel stålband som fjädrar genom böjning – bärande fjädring i pickuper, tåg och släp.'],
    ['Vevaxel', 'Crankshaft', 'Gör kolvarnas fram-och-tillbaka-rörelse till rotation i en motor.'],
    ['Vevstake och kolv (slider-crank)', 'Slider-crank_linkage', 'Den vanligaste mekanismen för att förvandla rak rörelse till rotation, eller tvärtom – här i en ångmaskin.'],
    ['Planetväxel', 'Epicyclic_gearing', 'Solhjul, planethjul och ringhjul i en kompakt växel – ger stora utväxlingar och används i automatlådor.'],
    ['Differential', 'Differential_(mechanical_device)', 'Låter drivhjulen på samma axel rotera med olika varvtal i kurvor.'],
    ['Kardanled', 'Universal_joint', 'Överför vridmoment mellan axlar som sitter i en vinkel mot varandra.'],
    ['Likgångsled (CV-led)', 'Constant-velocity_joint', 'Som ett kardanled men med jämn hastighet – sitter i framhjulsdrivna bilars drivaxlar.'],
    ['Wattlänk', "Watt's_linkage", 'En länk som får en punkt att röra sig nästan i en rät linje – uppfunnen av James Watt för ångmaskiner.'],
    ['Pantograf', 'Pantograph', 'Ett länksystem av parallellogram som kopierar en ritning i annan skala – eller bär strömavtagaren på tåg.'],
    ['Skruvfjäder', 'Coil_spring', 'En lindad tråd som fjädrar genom vridning av tråden.'],
    ['Vridfjäder', 'Torsion_spring', 'Lagrar energi när den vrids – t.ex. i en musfälla.'],
    ['Tallriksfjäder (Belleville)', 'Belleville_washer', 'En konisk bricka som fjädrar – mycket kraft på liten höjd.'],
    ['Hävstång', 'Lever', 'Stång som vrids kring en stödpunkt – lång arm, liten kraft.'],
    ['Hjul och axel', 'Wheel_and_axle', 'Stort hjul på tunn axel: liten kraft på hjulet ger stor kraft på axeln.'],
    ['Trissa', 'Pulley', 'Hjul med ett spår för rep – byter riktning på kraften och, i block och talja, delar upp lasten.'],
    ['Vipparm (rocker arm)', 'Rocker_arm', 'Hävarm som överför kamaxelns rörelse till ventilen i en motor.'],
    ['Svänghjul', 'Flywheel', 'Tung roterande skiva som lagrar rörelseenergi och jämnar ut gången.'],
    ['Ankargång (urverk)', 'Escapement', 'Släpper fram urverkets kugghjul ett steg i taget – det som ger klockans tick.'],
    ['Koniska kugghjul (kägelväxel)', 'Bevel_gear', 'Kugghjul som sitter i vinkel mot varandra – byter rotationsriktning, ofta 90°.'],
    ['Raka kugghjul', 'Spur_gear', 'Det enklaste kugghjulet: raka tänder på axlar som är parallella.'],
    ['Stirlingmotor', 'Stirling_engine', 'Värmemotor där en innesluten gas expanderar och dras ihop – en kolv driver ett svänghjul.'],
  ];
  p.sets.push({ id: 'mekanismer', name: 'Mekanismer och maskindelar', icon: '⚙️', items: rows.map(([n, w, info]) => ({ n, w: 'en:' + w, info })) });
})();
