// Högre eller lägre? – åtta kategorier till: uppfinningar (vad kom först?), svenska städer, hjärtslag, vattenfotavtryck, svenska sjöar,
// samt geografin: avstånd från Stockholm, norr eller söder (breddgrad) och öster eller väster (längdgrad, nollmeridianen i Greenwich).
// Plus ett sorteringsspår, Var på jordklotet?: norra/södra och östra/västra halvklotet.
// Alla värden är avrundade; avstånden räknas fågelvägen från koordinaterna nedan.
(() => {
  const T = window.TRACKS ||= [];
  const t = T.find(x => x.id === 'hogrelagre'); if (!t) return;
  const hist = t.categories.findIndex(c => c.fromHistory);
  const have = new Set(t.categories.map(c => c.id));

  // [namn, flagga/emoji, breddgrad, längdgrad]
  const C = [
    ['Stockholm', '🇸🇪', 59.33, 18.07], ['Kiruna', '🇸🇪', 67.86, 20.23], ['Oslo', '🇳🇴', 59.91, 10.75], ['Tromsø', '🇳🇴', 69.65, 18.96],
    ['Köpenhamn', '🇩🇰', 55.68, 12.57], ['Helsingfors', '🇫🇮', 60.17, 24.94], ['Reykjavik', '🇮🇸', 64.15, -21.94], ['London', '🇬🇧', 51.51, -0.13],
    ['Paris', '🇫🇷', 48.86, 2.35], ['Berlin', '🇩🇪', 52.52, 13.4], ['Madrid', '🇪🇸', 40.42, -3.7], ['Lissabon', '🇵🇹', 38.72, -9.14],
    ['Rom', '🇮🇹', 41.9, 12.5], ['Aten', '🇬🇷', 37.98, 23.73], ['Moskva', '🇷🇺', 55.75, 37.62], ['Kairo', '🇪🇬', 30.04, 31.24],
    ['Nairobi', '🇰🇪', -1.29, 36.82], ['Kapstaden', '🇿🇦', -33.92, 18.42], ['Dubai', '🇦🇪', 25.2, 55.27], ['Delhi', '🇮🇳', 28.61, 77.21],
    ['Peking', '🇨🇳', 39.9, 116.4], ['Tokyo', '🇯🇵', 35.68, 139.69], ['Singapore', '🇸🇬', 1.35, 103.82], ['Sydney', '🇦🇺', -33.87, 151.21],
    ['Auckland', '🇳🇿', -36.85, 174.76], ['Honolulu', '🇺🇸', 21.31, -157.86], ['Los Angeles', '🇺🇸', 34.05, -118.24], ['New York', '🇺🇸', 40.71, -74.01],
    ['Mexico City', '🇲🇽', 19.43, -99.13], ['Lima', '🇵🇪', -12.05, -77.04], ['Rio de Janeiro', '🇧🇷', -22.91, -43.17], ['Buenos Aires', '🇦🇷', -34.6, -58.38],
    ['Ushuaia', '🇦🇷', -54.8, -68.3],
  ];
  const km = (a, b) => { const r = x => x * Math.PI / 180, dLa = r(b[0] - a[0]), dLo = r(b[1] - a[1]);
    const h = Math.sin(dLa / 2) ** 2 + Math.cos(r(a[0])) * Math.cos(r(b[0])) * Math.sin(dLo / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
  const sthlm = [59.33, 18.07];
  const uniq = arr => { const seen = new Set(); return arr.filter(x => !seen.has(x.v) && seen.add(x.v)); };   // två städer med samma värde ger en omöjlig jämförelse

  const add = [
    { id: 'uppfinningar', name: 'Vad kom först? (uppfinningar)', icon: '💡', unit: '', more: 'Senare', less: 'Tidigare', items: [
      { n: 'Hjulet', v: -3500, e: '🛞', note: 'Det äldsta kända hjulet är från omkring 3500 f.Kr. i Mesopotamien.' },
      { n: 'Tryckpressen (Gutenberg)', v: 1450, e: '📰', note: 'Gjorde böcker billiga och spred kunskap över Europa.' },
      { n: 'Ångmaskinen (Newcomen)', v: 1712, e: '🚂', note: 'James Watt förbättrade den på 1760-talet.' },
      { n: 'Telefonen', v: 1876, e: '☎️', note: 'Alexander Graham Bell fick patent 1876.' },
      { n: 'Glödlampan', v: 1879, e: '💡', note: 'Thomas Edison tog patent 1879.' },
      { n: 'Radion', v: 1895, e: '📻', note: 'Marconi visade trådlös telegrafi 1895–1896.' },
      { n: 'Flygplanet (bröderna Wright)', v: 1903, e: '✈️', note: 'Första motorflygningen skedde i North Carolina 1903.' },
      { n: 'Penicillin', v: 1928, e: '💊', note: 'Alexander Fleming upptäckte det av en slump.' },
      { n: 'Transistorn', v: 1947, e: '🔌', note: 'Grunden för all modern elektronik.' },
      { n: 'World Wide Web', v: 1989, e: '🌐', note: 'Tim Berners-Lee föreslog webben vid CERN 1989.' },
      { n: 'iPhone', v: 2007, e: '📱', note: 'Presenterades av Steve Jobs i januari 2007.' },
    ] },
    { id: 'svenskastader', name: 'Svenska städers invånare (kommuner, ca 2023)', icon: '🏙️', unit: 'invånare', more: 'Fler', less: 'Färre', items: [
      { n: 'Stockholm', v: 985000, e: '🏛️' }, { n: 'Göteborg', v: 604000, e: '⚓' }, { n: 'Malmö', v: 357000, e: '🌉' }, { n: 'Uppsala', v: 243000, e: '🎓' },
      { n: 'Linköping', v: 167000, e: '✈️' }, { n: 'Västerås', v: 160000, e: '🏙️' }, { n: 'Örebro', v: 159000, e: '🏰' }, { n: 'Jönköping', v: 145000, e: '🔥' },
      { n: 'Norrköping', v: 144000, e: '🏭' }, { n: 'Umeå', v: 133000, e: '❄️' }, { n: 'Lund', v: 129000, e: '🎓' }, { n: 'Borås', v: 114000, e: '🧵' },
      { n: 'Gävle', v: 103000, e: '🐐', note: 'Känd för julbocken av halm.' }, { n: 'Sundsvall', v: 99000, e: '🏙️' }, { n: 'Kiruna', v: 23000, e: '⛏️', note: 'Staden flyttas på grund av gruvan.' },
    ], note: 'Folkmängd i kommunen, avrundat.' },
    { id: 'hjartslag', name: 'Hjärtslag per minut (i vila)', icon: '💓', unit: 'slag/min', more: 'Fler', less: 'Färre', items: [
      { n: 'Blåval', v: 8, e: '🐋', note: 'Hjärtat slår bara några få gånger i minuten – och väger ungefär lika mycket som en bil.' },
      { n: 'Elefant', v: 30, e: '🐘' }, { n: 'Häst', v: 40, e: '🐴' }, { n: 'Människa', v: 70, e: '🧍', note: 'Vuxna ligger oftast mellan 60 och 100.' },
      { n: 'Hund', v: 100, e: '🐕', note: 'Stora hundar lägre, små hundar högre.' }, { n: 'Katt', v: 140, e: '🐈' }, { n: 'Kanin', v: 200, e: '🐇' },
      { n: 'Mus', v: 600, e: '🐭' }, { n: 'Kolibri', v: 1200, e: '🐦', note: 'Under flykt kan pulsen vara över 1 200 slag i minuten.' },
    ] },
    { id: 'vattenfotavtryck', name: 'Hur mycket vatten krävs för maten?', icon: '💧', unit: 'liter per kg', more: 'Mer', less: 'Mindre', items: [
      { n: 'Tomat', v: 210, e: '🍅' }, { n: 'Potatis', v: 290, e: '🥔' }, { n: 'Äpple', v: 820, e: '🍎' }, { n: 'Vetebröd', v: 1600, e: '🍞' },
      { n: 'Ris', v: 2500, e: '🍚' }, { n: 'Kyckling', v: 4300, e: '🍗' }, { n: 'Fläskkött', v: 6000, e: '🥓' }, { n: 'Nötkött', v: 15400, e: '🥩', note: 'Mest av vattnet går åt till fodret.' },
      { n: 'Choklad', v: 17000, e: '🍫' }, { n: 'Kaffe (bönor)', v: 18900, e: '☕' },
    ], note: 'Ungefärliga globala genomsnitt (Water Footprint Network) – siffrorna varierar mycket mellan länder.' },
    { id: 'svenskasjoar', name: 'Sveriges sjöar – yta', icon: '🏞️', unit: 'km²', more: 'Större', less: 'Mindre', items: [
      { n: 'Vänern', v: 5650, e: '🌊', note: 'Sveriges största och Europas tredje största insjö.' }, { n: 'Vättern', v: 1900, e: '🌊' }, { n: 'Mälaren', v: 1140, e: '⛵' },
      { n: 'Hjälmaren', v: 480, e: '🌊' }, { n: 'Storsjön', v: 460, e: '🐍', note: 'Hem åt den berömda Storsjöodjuret i Jämtland.' }, { n: 'Torneträsk', v: 330, e: '🏔️' },
      { n: 'Siljan', v: 290, e: '🎶' }, { n: 'Hornavan', v: 280, e: '🏞️', note: 'Sveriges djupaste sjö, med ett djup på över 220 meter.' }, { n: 'Bolmen', v: 184, e: '🏞️' },
    ] },
    { id: 'avstandsthlm', name: 'Hur långt från Stockholm? (fågelvägen)', icon: '📏', unit: 'km', more: 'Längre bort', less: 'Närmare', items: uniq(
      C.filter(c => c[0] !== 'Stockholm').map(c => ({ n: c[0], v: Math.round(km(sthlm, [c[2], c[3]]) / 10) * 10, e: c[1] }))), note: 'Fågelvägen (storcirkelavstånd) mellan stadskärnorna, avrundat till närmaste 10 km.' },
    { id: 'nordsyd', name: 'Norr eller söder? (breddgrad)', icon: '🧭', unit: '° breddgrad (minus = söder)', more: 'Längre norrut', less: 'Längre söderut', items: uniq(
      C.map(c => ({ n: c[0], v: Math.round(c[2] * 10) / 10, e: c[1] }))), note: 'Breddgraden mäter avståndet från ekvatorn: 0° vid ekvatorn, 90° vid nordpolen och −90° vid sydpolen.' },
    { id: 'ostvast', name: 'Öster eller väster? (längdgrad, Greenwich = 0°)', icon: '🧭', unit: '° längdgrad (minus = väster)', more: 'Längre österut', less: 'Längre västerut', items: uniq(
      C.map(c => ({ n: c[0], v: Math.round(c[3] * 10) / 10, e: c[1] }))), note: 'Nollmeridianen går genom Greenwich i London. Öster om den räknas som positiv längdgrad, väster om den som negativ.' },
  ];
  const fresh = add.filter(c => !have.has(c.id));
  t.categories.splice(hist < 0 ? t.categories.length : hist, 0, ...fresh);

  // Var på jordklotet? – tre sorteringsspel. b = korgen; why = koordinaterna.
  if (!T.some(x => x.id === 'jordklotet')) {
    const fmt = c => `${c[0]}: ${Math.abs(c[2]).toFixed(1).replace('.', ',')}°${c[2] >= 0 ? ' N' : ' S'}, ${Math.abs(c[3]).toFixed(1).replace('.', ',')}°${c[3] >= 0 ? ' Ö' : ' V'}`;
    const item = (c, b) => ({ n: c[0], e: c[1], b, why: fmt(c) });
    T.push({ id: 'jordklotet', name: 'Var på jordklotet?', icon: '🧭', type: 'sort', sets: [
      { id: 'ekvatorn', name: 'Norra eller södra halvklotet?', icon: '🌐', desc: 'Ekvatorn (0° breddgrad) delar jorden i ett norra och ett södra halvklot. Städer med positiv breddgrad ligger norr om ekvatorn, negativ söder om.',
        baskets: [{ id: 'n', name: 'Norra halvklotet', icon: '⬆️' }, { id: 's', name: 'Södra halvklotet', icon: '⬇️' }],
        items: C.filter(c => Math.abs(c[2]) > 2).map(c => item(c, c[2] > 0 ? 'n' : 's')) },
      { id: 'nollmeridianen', name: 'Östra eller västra halvklotet?', icon: '🌍', desc: 'Nollmeridianen går genom Greenwich i London och delar jorden i en östra och en västra halva. Observera att Storbritannien, Frankrike och Spanien ligger nära linjen.',
        baskets: [{ id: 'o', name: 'Öster om nollmeridianen', icon: '➡️' }, { id: 'v', name: 'Väster om nollmeridianen', icon: '⬅️' }],
        items: C.filter(c => Math.abs(c[3]) > 1).map(c => item(c, c[3] > 0 ? 'o' : 'v')) },
      { id: 'fyra', name: 'Vilket väderstreck? (norr/söder och öster/väster)', icon: '🧭', desc: 'Kombinera ekvatorn och nollmeridianen: i vilken av de fyra delarna av jorden ligger staden?',
        baskets: [{ id: 'no', name: 'Norr och öster', icon: '↗️' }, { id: 'nv', name: 'Norr och väster', icon: '↖️' }, { id: 'so', name: 'Söder och öster', icon: '↘️' }, { id: 'sv', name: 'Söder och väster', icon: '↙️' }],
        items: C.filter(c => Math.abs(c[2]) > 2 && Math.abs(c[3]) > 1).map(c => item(c, (c[2] > 0 ? 'n' : 's') + (c[3] > 0 ? 'o' : 'v'))) },
    ] });
  }
})();
