// Fler uppskattningar (Fermi, geografi, historia, vetenskap, ekonomi, rymd): resonera dig fram med runda tal.
// Alla siffror är avrundade (ungefär, läge ca 2024) – det är storleksordningen som räknas.
(() => {
  const t = (window.TRACKS || []).find(x => x.id === 'uppskatta'); if (!t) return;
  const have = new Set(t.questions.map(x => x.id));
  const Q = (id, area, q, unit, answer, steps, ref) => { if (!have.has(id)) { have.add(id); t.questions.push({ id, area, q, unit, answer, steps, refs: [{ t: 'node', id: ref }] }); } };
  Q('v3-blod-sv', 'vardag', 'En vuxen har ca 5 liter blod. Hur många miljoner liter blod finns det totalt i Sveriges befolkning (ca 10 miljoner invånare; barn har mindre, ignorera det)?', 'miljoner liter', 10e6 * 5 / 1e6,
    ['10 miljoner människor', 'Ca 5 liter var', '10 · 10⁶ · 5 = 50 miljoner liter (ungefär)'], 'ar-pot');
  Q('v3-sahara-plan', 'mix', 'Sahara är ca 9 miljoner km². En fotbollsplan är ca 0,007 km² (7 000 m²). Hur många miljarder fotbollsplaner ryms i Sahara, ungefär?', 'miljarder', 9e6 / 0.007 / 1e9,
    ['9 000 000 km² / 0,007 km²', '≈ 1,3 · 10⁹', 'Ungefär 1,3 miljarder fotbollsplaner'], 'ar-pot');
  Q('v3-kustlinje-mil', 'mix', 'Sveriges kust är ca 3 200 km lång (fastlandet, utan öarnas alla vikar). Hur många mil är det?', 'mil', 320,
    ['1 mil = 10 km', '3 200 / 10 = 320 mil', 'Ungefär 320 mil'], 'ar-div');
  Q('v3-gotland-sv', 'mix', 'Sverige är ca 450 000 km² och Gotland ca 3 100 km². Ungefär hur många Gotland ryms i Sverige?', 'st', 450000 / 3100,
    ['450 000 / 3 100', 'Ca 145', 'Ungefär 145 gånger'], 'ar-div');
  Q('v3-ar-1000-nu', 'mix', 'Hur många år är det mellan år 1000 och år 2024?', 'år', 1024,
    ['2024 - 1000', '= 1 024', 'Drygt tusen år'], 'ar-div');
  Q('v3-folk-1000', 'mix', 'Ungefär hur många miljoner människor levde på jorden år 1000 e.Kr.? (Jämför med 8 000 miljoner idag.)', 'miljoner', 300,
    ['Jordens befolkning växte långsamt före industrialiseringen', 'Runt år 1 levde ca 200–300 miljoner, år 1000 ca 300 miljoner', 'Ungefär 300 miljoner (osäker i detalj, storleksordningen är väl känd)'], 'ar-pot');
  Q('v3-kontinent', 'natur', 'Kontinenterna rör sig ungefär lika fort som fingernaglar växer, ca 2–3 cm per år. Hur många kilometer blir det på 100 miljoner år vid 3 cm/år?', 'km', 3 * 1e8 / 100000,
    ['3 cm/år · 100 000 000 år = 300 000 000 cm', '1 km = 100 000 cm', '300 000 000 / 100 000 = 3 000 km'], 'ar-pot');
  Q('v3-celler', 'natur', 'Kroppen har ungefär 30 000 miljarder (30 biljoner) celler. Hur många gånger fler celler är det än antalet människor på jorden (8 miljarder)?', 'gånger', 30e12 / 8e9,
    ['30 · 10¹² / 8 · 10⁹', '≈ 3 750', 'Ungefär 4 000 gånger fler'], 'ar-pot');
  Q('v3-dna', 'natur', 'DNA i en cellkärna är ca 2 meter långt utsträckt. Hur många kilometer DNA finns i kroppens ca 30 000 miljarder celler, i miljarder km? (Ungefär.)', 'miljarder km', 2 * 30e12 / 1000 / 1e9,
    ['2 m · 30 · 10¹² celler = 60 · 10¹² m', '= 60 · 10⁹ km', 'Ca 60 miljarder km – ungefär 400 gånger avståndet jorden–solen'], 'ar-pot');
  Q('v3-bnp-pers', 'mix', 'Sveriges BNP är ca 6 000 miljarder kr och vi är ca 10,5 miljoner. Ungefär hur många tusen kronor i BNP per person?', 'tusen kr', 6000e9 / 10.5e6 / 1000,
    ['6 000 · 10⁹ / 10,5 · 10⁶', '≈ 570 000 kr', 'Ungefär 570 tusen kronor per person och år'], 'ar-div');
  Q('v3-bilar-varld', 'mix', 'Ungefär hur många miljarder bilar finns i världen? (Sverige har 1 bil per 2 invånare, världen i snitt mycket färre – ca 1 per 6.) Räkna med 8 miljarder människor.', 'miljarder', 8 / 6,
    ['8 miljarder / 6', '≈ 1,3 miljarder', 'Facit: ca 1,3–1,5 miljarder personbilar och lastbilar'], 'ar-div');
  Q('v3-dator-el', 'vardag', 'En dator drar ca 100 W och används 8 timmar om dagen. Hur många kWh på ett år?', 'kWh', 100 * 8 * 365 / 1000,
    ['100 W · 8 h = 800 Wh per dag', '800 · 365 = 292 000 Wh', 'Ca 290 kWh per år'], 'fy-el1');
  Q('v3-dator-kr', 'vardag', 'Elen kostar ca 1,5 kr/kWh. Vad kostar datorn (290 kWh per år) på ett år?', 'kr', 290 * 1.5,
    ['290 kWh · 1,5 kr', '= 435 kr', 'Ungefär 440 kr per år'], 'ar-div');
  Q('v3-ljus-sol', 'natur', 'Ljuset går 300 000 km/s och Solen ligger ca 150 miljoner km bort. Hur många sekunder tar det för ljuset från Solen?', 'sekunder', 150e6 / 300000,
    ['Tid = sträcka / fart', '150 000 000 / 300 000 = 500 s', 'Ca 500 sekunder, drygt 8 minuter'], 'fy-me1');
  Q('v3-ljus-manen', 'natur', 'Månen ligger ca 384 000 km bort. Hur många sekunder tar ljuset dit (300 000 km/s)?', 'sekunder', 384000 / 300000,
    ['384 000 / 300 000', '≈ 1,3', 'Ungefär 1,3 sekunder'], 'fy-me1');
  Q('v3-ljusar', 'natur', 'Ett ljusår är sträckan ljuset går på ett år (300 000 km/s). Hur många biljoner km (10¹² km) är det ungefär?', 'biljoner km', 300000 * 3.15e7 / 1e12,
    ['Ett år har ca 31,5 miljoner sekunder', '300 000 · 31 500 000 ≈ 9,5 · 10¹² km', 'Ca 9,5 biljoner km, nära 10'], 'ar-pot');
  Q('v3-steg-dag', 'vardag', 'En promenadsträcka är ca 7 km per dag och ett steg är ca 0,7 m. Hur många steg?', 'steg', 7000 / 0.7,
    ['7 km = 7 000 m', '7 000 / 0,7', '= 10 000 steg'], 'ar-div');
  Q('v3-ord-dag', 'vardag', 'Man säger ca 16 000 ord om dagen. Hur många ord blir det på en vecka?', 'ord', 16000 * 7,
    ['16 000 · 7', '= 112 000', 'Ungefär 110 000 ord – som en tjock roman'], 'ar-tabell');
  Q('v3-kwh-vatten', 'vardag', 'Ett kokande vattenkok drar 2 000 W i 3 minuter. Hur många Wh går åt per kok?', 'Wh', 2000 * 3 / 60,
    ['3 minuter = 0,05 timmar', '2 000 W · 0,05 h = 100 Wh', 'Ca 0,1 kWh'], 'fy-el1');
  Q('v3-kaffe', 'vardag', 'Svenskar dricker ca 3 koppar kaffe per dag. Hur många miljarder koppar dricker 10 miljoner svenskar på ett år?', 'miljarder', 3 * 10e6 * 365 / 1e9,
    ['3 · 10 miljoner = 30 miljoner koppar per dag', '30 · 10⁶ · 365 ≈ 11 · 10⁹', 'Ca 11 miljarder koppar'], 'ar-pot');
  Q('v3-sverige-tat', 'mix', 'Sverige har ca 10,5 miljoner invånare på ca 450 000 km². Hur många invånare per km² i snitt?', 'per km²', 10.5e6 / 450000,
    ['10 500 000 / 450 000', '≈ 23', 'Ca 23 per km² (mycket glest)'], 'ar-div');
  Q('v3-sthlm-sam', 'mix', 'Sverige är ca 1 600 km långt från norr till söder. En bil kör 90 km/h. Hur många timmar tar det utan stopp?', 'timmar', 1600 / 90,
    ['Tid = sträcka / fart', '1 600 / 90', 'Ca 18 timmar'], 'ar-div');
  Q('v3-sol-jord', 'natur', 'Solens diameter är ca 1,4 miljoner km och jordens ca 12 700 km. Ungefär hur många jordar går på rad över Solens diameter?', 'st', 1.4e6 / 12700,
    ['1 400 000 / 12 700', '≈ 110', 'Ca 110 jordar på rad'], 'ar-div');
  Q('v3-jord-omkrets', 'natur', 'Jordens omkrets är ca 40 000 km. En flygning med 900 km/h runt ekvatorn tar hur många timmar?', 'timmar', 40000 / 900,
    ['40 000 / 900', '≈ 44', 'Ca 44 timmar'], 'fy-me1');
  Q('v3-vatten-jord', 'natur', 'Havet täcker ca 70 % av jordens yta på ca 510 miljoner km². Hur många miljoner km² är havet?', 'miljoner km²', 510 * 0.7,
    ['70 % = 0,7', '510 · 0,7', 'Ca 360 miljoner km²'], 'ar-proc');
  Q('v3-hav-djup', 'natur', 'Havets medeldjup är ca 3,7 km och arean ca 360 miljoner km². Ungefär hur många miljoner km³ vatten finns i haven?', 'miljoner km³', 360 * 3.7,
    ['Volym = area · djup', '360 · 3,7 ≈ 1 330', 'Ca 1 300 miljoner km³ – facit ca 1,3 miljarder km³'], 'ar-pot');
  Q('v3-hjartslag-dag', 'vardag', 'Hjärtat slår ca 70 gånger i minuten. Hur många slag per dygn?', 'slag', 70 * 60 * 24,
    ['60 · 24 = 1 440 minuter', '70 · 1 440 = 100 800', 'Ca 100 000 slag per dygn'], 'ar-tabell');
  Q('v3-sovtid-v', 'vardag', 'Du sover 8 timmar per natt. Hur många timmar sover du på ett år?', 'timmar', 8 * 365,
    ['8 · 365', '= 2 920', 'Ca 2 900 timmar, ungefär 120 dygn'], 'ar-tabell');
  Q('v3-tv', 'vardag', 'En svensk ser ca 2 timmar tv/streaming per dag. Hur många dygn på ett år (24 timmar = 1 dygn)?', 'dygn', 2 * 365 / 24,
    ['2 · 365 = 730 timmar', '730 / 24', 'Ca 30 dygn – en hel månad'], 'ar-tabell');
  Q('v3-sekunder-ar', 'mix', 'Hur många miljoner sekunder har ett år?', 'miljoner', 365 * 86400 / 1e6,
    ['Ett dygn: 24 · 3 600 = 86 400 s', '86 400 · 365 ≈ 31,5 miljoner', 'Ca 31,5 miljoner sekunder'], 'ar-tabell');
  Q('v3-miljard-ar', 'mix', 'Om du räknar ett tal per sekund, hur många år tar det att räkna till en miljard (31,5 miljoner sekunder per år)?', 'år', 1e9 / 31.5e6,
    ['1 000 000 000 / 31 500 000', '≈ 32', 'Ca 32 år'], 'ar-div');
  Q('v3-matt-pengar', 'mix', 'Sveriges statsbudget är ca 1 300 miljarder kr per år. Hur många miljarder kr är det per dag?', 'miljarder kr', 1300 / 365,
    ['1 300 / 365', '≈ 3,6', 'Ca 3,6 miljarder kr per dag'], 'ar-div');
  Q('v3-vatten-dusch', 'vardag', 'En dusch på 8 minuter använder ca 10 liter per minut. Hur många liter per dusch, och hur många m³ blir det på ett år med daglig dusch (1 m³ = 1 000 liter)?', 'm³', 80 * 365 / 1000,
    ['80 liter per dusch', '80 · 365 = 29 200 liter', 'Ca 29 m³ per år'], 'ar-tabell');
  Q('v3-lyset-akt', 'mix', 'En människa med 2 000 kcal om dagen: 1 kcal ≈ 4,2 kJ. Hur många MJ (miljoner joule) är det per dag?', 'MJ', 2000 * 4.2 / 1000,
    ['2 000 · 4,2 = 8 400 kJ', '8 400 kJ = 8,4 MJ', 'Ca 8,4 MJ per dag'], 'fy-en1');
  Q('v3-effekt-kropp', 'natur', 'Kroppen omsätter ca 8,4 MJ per dygn (86 400 s). Vilken genomsnittlig effekt är det i watt?', 'W', 8.4e6 / 86400,
    ['Effekt = energi / tid', '8 400 000 / 86 400', 'Ca 100 W – som en glödlampa'], 'fy-en2');
  Q('v3-folk-stad', 'mix', 'Ungefär 57 % av världens 8 miljarder människor bor i städer. Hur många miljarder?', 'miljarder', 8 * 0.57,
    ['8 · 0,57', '≈ 4,6', 'Ca 4,5 miljarder'], 'ar-proc');
  Q('v3-kina-indien', 'mix', 'Indien har ca 1,43 miljarder invånare och Sverige 10,5 miljoner. Ungefär hur många gånger fler är de?', 'gånger', 1.43e9 / 10.5e6,
    ['1 430 / 10,5', '≈ 136', 'Ca 140 gånger fler'], 'ar-div');
  Q('v3-jorden-gram', 'natur', 'Jorden väger ca 6 · 10²⁴ kg och Månen ca 7 · 10²² kg. Ungefär hur många månar väger lika mycket som jorden?', 'st', 6e24 / 7e22,
    ['6 · 10²⁴ / 7 · 10²²', '≈ 86', 'Ca 80 månar'], 'ar-pot');
  Q('v3-sol-ar', 'natur', 'Jorden varvar solen på ett år. Banans omkrets är ca 940 miljoner km. Hur många km/s rör sig jorden i snitt (31,5 miljoner sekunder per år)?', 'km/s', 940e6 / 31.5e6,
    ['940 000 000 / 31 500 000', '≈ 30', 'Ca 30 km/s – ca 107 000 km/h'], 'fy-me1');
  Q('v3-kroppen-vatten', 'natur', 'Kroppen består av ca 60 % vatten. Hur många kg vatten finns i en människa på 70 kg?', 'kg', 70 * 0.6,
    ['70 · 0,6', '= 42', 'Ca 42 kg'], 'ar-proc');
  Q('v3-hjarnan', 'natur', 'Hjärnan har ca 86 miljarder nervceller. Om du räknar en per sekund, ungefär hur många år tar det (31,5 miljoner sekunder per år)?', 'år', 86e9 / 31.5e6,
    ['86 · 10⁹ / 31,5 · 10⁶', '≈ 2 700', 'Ca 2 700 år'], 'ar-div');
  Q('v3-hus-bo', 'vardag', 'Ett hushåll i lägenhet drar ca 2 500 kWh el per år. Hur många hushåll försörjs av 140 TWh (Sveriges produktion), om all el gick till hushåll? (1 TWh = 10⁹ kWh)', 'miljoner', 140e9 / 2500 / 1e6,
    ['140 · 10⁹ kWh / 2 500', '= 56 · 10⁶', 'Ca 56 miljoner hushåll – hushållen är bara en del av förbrukningen'], 'fy-el1');
  Q('v3-vind', 'vardag', 'Ett vindkraftverk ger ca 10 GWh per år. Hur många verk behövs för 140 TWh om allt skulle komma från vind? (1 TWh = 1 000 GWh)', 'st', 140000 / 10,
    ['140 TWh = 140 000 GWh', '140 000 / 10', '= 14 000 verk (idag finns ca 4 000)'], 'fy-el1');
  Q('v3-berg', 'natur', 'Mount Everest är ca 8 850 m. Hur många Eiffeltorn (330 m) staplade på varandra?', 'st', 8850 / 330,
    ['8 850 / 330', '≈ 27', 'Ca 27 Eiffeltorn'], 'ar-div');
  Q('v3-skola-tim', 'vardag', 'Hur många timmar går man i skolan under grundskolan: 9 år, 40 veckor, 25 timmar i veckan?', 'timmar', 9 * 40 * 25,
    ['40 · 25 = 1 000 timmar per år', '9 · 1 000', 'Ca 9 000 timmar'], 'ar-tabell');
  Q('v3-jobb-liv', 'vardag', 'Hur många timmar arbetar man under ett yrkesliv på 40 år, 46 veckor per år och 40 timmar i veckan?', 'timmar', 40 * 46 * 40,
    ['46 · 40 = 1 840 timmar per år', '40 · 1 840', 'Ca 74 000 timmar'], 'ar-tabell');
  Q('v3-bok', 'vardag', 'En bok har ca 80 000 ord och en person läser 250 ord per minut. Hur många timmar tar boken?', 'timmar', 80000 / 250 / 60,
    ['80 000 / 250 = 320 minuter', '320 / 60', 'Ca 5,3 timmar'], 'ar-div');
  Q('v3-mynt', 'mix', 'En 10-kronor väger ca 6,6 g. Hur många kg väger en miljon kronor i tior?', 'kg', 100000 * 6.6 / 1000,
    ['1 000 000 / 10 = 100 000 mynt', '100 000 · 6,6 g = 660 000 g', '= 660 kg (ungefär)'], 'ar-pot');
  Q('v3-bil-km', 'vardag', 'En bil kör 1 200 mil om året. Hur många varv runt jorden (40 000 km) blir det på 10 år?', 'varv', 12000 * 10 / 40000,
    ['1 200 mil = 12 000 km per år', '12 000 · 10 = 120 000 km', '120 000 / 40 000 = 3 varv'], 'ar-div');
  Q('v3-pengar-lon', 'mix', 'Medianlönen är ca 36 000 kr/månad. Hur många kr på ett år (12 månader)?', 'kr', 36000 * 12,
    ['36 000 · 12', '= 432 000', 'Ca 430 000 kr'], 'ar-tabell');
  Q('v3-sverige-lan', 'mix', 'Sveriges skogsmark är ca 28 miljoner hektar av en yta på 45 miljoner hektar. Hur många procent är skog?', '%', 28 / 45 * 100,
    ['28 / 45', '≈ 0,62', 'Ca 62 % – drygt hälften'], 'ar-proc');
  Q('v3-droppar', 'natur', 'En droppe är ca 0,05 ml. Hur många droppar ryms i en liter (1 000 ml)?', 'st', 1000 / 0.05,
    ['1 000 / 0,05', '= 20 000', 'Ca 20 000 droppar'], 'ar-div');
  Q('v3-sand-strand', 'natur', 'Ett sandkorn är ca 1 mm³. En kubikmeter är 10⁹ mm³. Hur många sandkorn går på en kubikmeter?', 'miljarder', 1,
    ['1 m = 1 000 mm', '1 000³ = 10⁹ mm³', 'Ca 1 miljard korn (grov sand)'], 'ar-pot');
  Q('v3-eld-lampa', 'vardag', 'Hur många 10 W-lampor motsvarar en elbastu på 6 kW?', 'st', 6000 / 10,
    ['6 kW = 6 000 W', '6 000 / 10', '= 600 lampor'], 'fy-el1');
  Q('v3-brod', 'vardag', 'Ett bröd väger ca 0,5 kg och ger 20 skivor. Hur många brödskivor ger 10 miljoner svenskar om var och en äter 2 skivor per dag, i miljarder per år?', 'miljarder', 2 * 10e6 * 365 / 1e9,
    ['2 · 10 miljoner = 20 miljoner skivor per dag', '20 · 10⁶ · 365 ≈ 7,3 · 10⁹', 'Ca 7 miljarder skivor'], 'ar-pot');
  Q('v3-minut-sek', 'mix', 'Hur många minuter finns det på ett år?', 'tusen', 365 * 24 * 60 / 1000,
    ['24 · 60 = 1 440 minuter per dygn', '1 440 · 365 ≈ 525 600', 'Ca 525 tusen minuter'], 'ar-tabell');
  Q('v3-medeltid', 'mix', 'Svenska Vasaloppet är 90 km och en skidåkare håller 20 km/h. Hur lång tid tar det i timmar?', 'timmar', 90 / 20,
    ['90 / 20', '= 4,5', 'Ca 4,5 timmar (eliten ca 4 tim)'], 'ar-div');
  Q('v3-vagnar', 'mix', 'En lastbil lastar 40 ton. Hur många lastbilar behövs för att frakta 10 000 ton?', 'st', 10000 / 40,
    ['10 000 / 40', '= 250', '250 lastbilar'], 'ar-div');
  Q('v3-sjo-vattern', 'natur', 'Vättern är ca 1 900 km² och i snitt ca 40 m djup. Hur många km³ vatten?', 'km³', 1900 * 0.04,
    ['40 m = 0,04 km', '1 900 · 0,04', 'Ca 76 km³ (facit ca 77 km³)'], 'ar-pot');
  Q('v3-folk-boll', 'mix', 'Världens ca 8 miljarder människor ställs sida vid sida, 0,5 m per person. Hur många varv runt jorden (40 000 km) räcker det?', 'varv', 8e9 * 0.5 / 1000 / 40000,
    ['8 · 10⁹ · 0,5 m = 4 · 10⁹ m = 4 000 000 km', '4 000 000 / 40 000', '= 100 varv'], 'ar-pot');
  Q('v3-gnista', 'vardag', 'Ett mobilbatteri rymmer ca 15 Wh och laddas varje dag. Hur många kWh laddar du på ett år?', 'kWh', 15 * 365 / 1000,
    ['15 Wh · 365 = 5 475 Wh', '= 5,5 kWh', 'Ca 5,5 kWh – kostar under 10 kr'], 'fy-el1');
})();
