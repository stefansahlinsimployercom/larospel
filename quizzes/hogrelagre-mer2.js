// Ännu fler kategorier i Högre eller lägre? (avrundade, ungefärliga värden).
(() => {
  const t = (window.TRACKS || []).find(x => x.id === 'hogrelagre'); if (!t) return;
  const hist = t.categories.findIndex(c => c.fromHistory);
  const add = [
    { id: 'solavstand', name: 'Avstånd till solen', icon: '☀️', unit: 'miljoner km', more: 'Längre bort', less: 'Närmare', items: [
      { n: 'Merkurius', v: 58, e: '🪐' }, { n: 'Venus', v: 108, e: '🪐' }, { n: 'Jorden', v: 150, e: '🌍' }, { n: 'Mars', v: 228, e: '🔴' },
      { n: 'Jupiter', v: 778, e: '🪐' }, { n: 'Saturnus', v: 1434, e: '🪐' }, { n: 'Uranus', v: 2871, e: '🪐' }, { n: 'Neptunus', v: 4495, e: '🔵' },
    ] },
    { id: 'ljud', name: 'Hur högt låter det?', icon: '🔊', unit: 'dB', more: 'Högre', less: 'Tystare', items: [
      { n: 'Löv som prasslar', v: 20, e: '🍂' }, { n: 'Viskning', v: 30, e: '🤫' }, { n: 'Vanligt samtal', v: 60, e: '🗣️' }, { n: 'Dammsugare', v: 75, e: '🧹' },
      { n: 'Tung trafik', v: 85, e: '🚚', note: 'Från ca 85 dB kan långvarigt ljud skada hörseln.' }, { n: 'Motorsåg', v: 110, e: '🪚' },
      { n: 'Rockkonsert nära scenen', v: 115, e: '🎸' }, { n: 'Jetplan som lyfter, på nära håll', v: 140, e: '✈️', note: 'Smärtgränsen ligger runt 130 dB.' },
    ] },
    { id: 'stader', name: 'Sveriges kommuner', icon: '🏘️', unit: 'invånare', more: 'Fler', less: 'Färre', items: [
      { n: 'Stockholm', v: 990000, e: '🏙️', note: 'Kommunen, ungefär – hela storstadsområdet är mycket större.' }, { n: 'Göteborg', v: 600000, e: '⚓' },
      { n: 'Malmö', v: 360000, e: '🌉' }, { n: 'Uppsala', v: 245000, e: '🎓' }, { n: 'Linköping', v: 167000, e: '✈️' },
      { n: 'Umeå', v: 132000, e: '🌲' }, { n: 'Visby (Gotlands kommun)', v: 61000, e: '🏰' }, { n: 'Kiruna', v: 22000, e: '⛏️' },
    ] },
    { id: 'snabbt', name: 'Hur snabbt går det?', icon: '💨', unit: 'km/h', more: 'Snabbare', less: 'Långsammare', items: [
      { n: 'Rymdstationen ISS', v: 28000, e: '🛰️' }, { n: 'Ljudet i luften', v: 1235, e: '🔊' }, { n: 'Passagerarjet', v: 900, e: '✈️' },
      { n: 'Snabbtåg', v: 320, e: '🚄' }, { n: 'Usain Bolt i toppfart', v: 44, e: '🏃' }, { n: 'Cyklist', v: 20, e: '🚴' }, { n: 'Gående människa', v: 5, e: '🚶' },
      { n: 'Snigel', v: 0.05, e: '🐌' },
    ] },
  ];
  if (hist >= 0) t.categories.splice(hist, 0, ...add); else t.categories.push(...add);
})();
