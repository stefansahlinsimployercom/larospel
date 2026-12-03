// Fler kategorier i Högre eller lägre? Värdena är avrundade och ungefärliga.
(() => {
  const t = (window.TRACKS || []).find(x => x.id === 'hogrelagre'); if (!t) return;
  const C = id => t.categories.find(c => c.id === id) || { items: [] };
  C('berg').items.push({ n: 'Matterhorn', v: 4478, e: '🏔️' }, { n: 'Fuji', v: 3776, e: '🗻' }, { n: 'Zugspitze', v: 2962, e: '🏔️' }, { n: 'Ben Nevis', v: 1345, e: '⛰️' });
  C('byggnader').items.push({ n: 'Petronas Towers', v: 452, e: '🏙️' }, { n: 'Big Ben (Elizabeth Tower)', v: 96, e: '🕰️' }, { n: 'Frihetsgudinnan (med sockel)', v: 93, e: '🗽' }, { n: 'Uppsala domkyrka', v: 119, e: '⛪' });
  C('floder').items.push({ n: 'Mekong', v: 4350, e: '🌊' }, { n: 'Ganges', v: 2525, e: '🌊' }, { n: 'Themsen', v: 346, e: '🌊' }, { n: 'Dalälven', v: 520, e: '🌊' });
  t.categories.push(
    { id: 'temp', name: 'Varmt och kallt', icon: '🌡️', unit: '°C', more: 'Varmare', less: 'Kallare', items: [
      { n: 'Solens yta', v: 5500, e: '☀️' }, { n: 'Järn smälter', v: 1538, e: '⚙️' }, { n: 'Lava', v: 1100, e: '🌋', note: 'Ungefär 700–1 200 °C beroende på sort.' },
      { n: 'Vedeldad pizzaugn', v: 450, e: '🍕' }, { n: 'Vatten kokar (vid havsytan)', v: 100, e: '♨️' }, { n: 'Bastu', v: 80, e: '🧖' },
      { n: 'Människokroppen', v: 37, e: '🧍' }, { n: 'Sveriges köldrekord', v: -53, e: '🥶', note: '−52,6 °C i Vuoggatjålme 1966.' },
      { n: 'Torris', v: -78, e: '🧊', note: 'Fryst koldioxid, −78,5 °C.' }, { n: 'Kallaste uppmätta på jorden', v: -89, e: '🇦🇶', note: '−89,2 °C vid Vostok i Antarktis 1983.' },
    ] },
    { id: 'djup', name: 'Djupt vatten', icon: '🌊', unit: 'm', more: 'Djupare', less: 'Grundare', items: [
      { n: 'Marianergraven', v: 10935, e: '🌊', note: 'Ungefär 11 000 m – mätningarna skiljer sig något.' }, { n: 'Puerto Rico-graven', v: 8400, e: '🌊' },
      { n: 'Titanics vrak', v: 3800, e: '🚢' }, { n: 'Världshavens medeldjup', v: 3700, e: '🌍' }, { n: 'Bajkalsjön', v: 1642, e: '🏞️', note: 'Världens djupaste sjö.' },
      { n: 'Kaspiska havet', v: 1025, e: '🌊' }, { n: 'Landsortsdjupet (Östersjön)', v: 459, e: '🌊' }, { n: 'Vättern', v: 128, e: '🏞️' },
    ] },
    { id: 'sjoar', name: 'Sveriges sjöar', icon: '🏞️', unit: 'km²', more: 'Större', less: 'Mindre', items: [
      { n: 'Vänern', v: 5650, e: '🏞️' }, { n: 'Vättern', v: 1890, e: '🏞️' }, { n: 'Mälaren', v: 1140, e: '🏞️' }, { n: 'Hjälmaren', v: 480, e: '🏞️' },
      { n: 'Storsjön', v: 460, e: '🐉', note: 'Där Storsjöodjuret sägs bo.' }, { n: 'Torneträsk', v: 330, e: '🏔️' }, { n: 'Siljan', v: 290, e: '🏞️' }, { n: 'Bolmen', v: 185, e: '🏞️' },
    ] },
    { id: 'livslangd', name: 'Djurens livslängd', icon: '⏳', unit: 'år', more: 'Längre', less: 'Kortare', items: [
      { n: 'Grönlandsval', v: 200, e: '🐋', note: 'Kan bli över 200 år – det däggdjur som lever längst.' }, { n: 'Jättesköldpadda', v: 120, e: '🐢' },
      { n: 'Asiatisk elefant', v: 60, e: '🐘' }, { n: 'Häst', v: 28, e: '🐴' }, { n: 'Katt', v: 15, e: '🐈' }, { n: 'Hund', v: 12, e: '🐕', note: 'Mindre raser lever ofta längre.' },
      { n: 'Kanin', v: 9, e: '🐇' }, { n: 'Hamster', v: 2.5, e: '🐹' }, { n: 'Husmus', v: 1.5, e: '🐭', note: 'I det vilda ofta under ett år.' },
    ] },
    { id: 'kroppen', name: 'Kroppen i siffror', icon: '🫀', unit: 'st', more: 'Fler', less: 'Färre', items: [
      { n: 'Muskler i kroppen', v: 600, e: '💪', note: 'Ungefär 600 – beror på hur man räknar.' }, { n: 'Ben hos ett nyfött barn', v: 300, e: '👶', note: 'Många växer ihop med åren.' },
      { n: 'Ben hos en vuxen', v: 206, e: '🦴' }, { n: 'Hjärtslag per minut i vila', v: 70, e: '❤️' }, { n: 'Kromosomer per cell', v: 46, e: '🧬' },
      { n: 'Tänder hos en vuxen', v: 32, e: '🦷' }, { n: 'Mjölktänder', v: 20, e: '🦷' }, { n: 'Andetag per minut i vila', v: 15, e: '🫁' },
    ] },
    { id: 'sportmatt', name: 'Mått i sporten', icon: '🏟️', unit: 'm', more: 'Längre', less: 'Kortare', items: [
      { n: 'Maratonlopp', v: 42195, e: '🏃' }, { n: 'Ett varv på löparbanan', v: 400, e: '🏟️' }, { n: 'Fotbollsplan (längd)', v: 105, e: '⚽', note: 'Vanligt mått i internationella matcher.' },
      { n: 'Simbassäng i OS', v: 50, e: '🏊' }, { n: 'Tennisbana (längd)', v: 23.77, e: '🎾' }, { n: 'Basketkorgens höjd', v: 3.05, e: '🏀' }, { n: 'Volleybollnätets höjd (herrar)', v: 2.43, e: '🏐' },
    ] },
  );
  // "Vad hände senare?" (byggs av historien) ligger kvar sist
  const hi = t.categories.findIndex(c => c.fromHistory);
  if (hi >= 0) t.categories.push(t.categories.splice(hi, 1)[0]);
})();
