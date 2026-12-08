// 📍 Gissa koordinaterna: 40 städer till, och ett nytt spår, Gissa koordinaterna – platser (berg, vulkaner, sjöar, öar, kanaler, fall och uddar).
// Format: [namn, beskrivning/land, latitud, longitud] – grader med en eller två decimaler. Motor: coords.js.
(() => {
  const T = window.TRACKS ||= [];
  const k = T.find(t => t.id === 'koordinater');
  if (k) {
    const have = new Set(k.cities.map(c => c[0]));
    [
      ['Tromsø', 'Norge', 69.6, 18.9], ['Visby', 'Sverige (Gotland)', 57.6, 18.3], ['Umeå', 'Sverige', 63.8, 20.3], ['Östersund', 'Sverige', 63.2, 14.6],
      ['Karlstad', 'Sverige', 59.4, 13.5], ['Gävle', 'Sverige', 60.7, 17.1], ['Lund', 'Sverige', 55.7, 13.2], ['Åbo', 'Finland', 60.45, 22.3],
      ['Tallinn', 'Estland', 59.4, 24.7], ['Riga', 'Lettland', 57.0, 24.1], ['Vilnius', 'Litauen', 54.7, 25.3], ['Warszawa', 'Polen', 52.2, 21.0],
      ['Prag', 'Tjeckien', 50.1, 14.4], ['Wien', 'Österrike', 48.2, 16.4], ['Budapest', 'Ungern', 47.5, 19.0], ['Amsterdam', 'Nederländerna', 52.4, 4.9],
      ['Bryssel', 'Belgien', 50.85, 4.35], ['Zürich', 'Schweiz', 47.4, 8.5], ['Barcelona', 'Spanien', 41.4, 2.2], ['Edinburgh', 'Skottland', 55.95, -3.2],
      ['Dublin', 'Irland', 53.35, -6.3], ['Kiev', 'Ukraina', 50.45, 30.5], ['Teheran', 'Iran', 35.7, 51.4], ['Bagdad', 'Irak', 33.3, 44.4],
      ['Jerusalem', 'Israel', 31.8, 35.2], ['Mumbai', 'Indien', 19.1, 72.9], ['Seoul', 'Sydkorea', 37.6, 127.0], ['Shanghai', 'Kina', 31.2, 121.5],
      ['Manila', 'Filippinerna', 14.6, 121.0], ['Perth', 'Australien', -31.95, 115.9], ['Toronto', 'Kanada', 43.65, -79.4], ['Chicago', 'USA', 41.9, -87.6],
      ['Havanna', 'Kuba', 23.1, -82.4], ['Bogotá', 'Colombia', 4.7, -74.1], ['Addis Abeba', 'Etiopien', 9.0, 38.75], ['Dakar', 'Senegal', 14.7, -17.45],
      ['Casablanca', 'Marocko', 33.6, -7.6], ['Accra', 'Ghana', 5.6, -0.2], ['Kinshasa', 'DR Kongo', -4.3, 15.3], ['Marrakech', 'Marocko', 31.6, -8.0],
    ].forEach(c => { if (!have.has(c[0])) k.cities.push(c); });
  }

  if (!T.some(t => t.id === 'koordinater-platser')) T.push({
    id: 'koordinater-platser', name: 'Gissa koordinaterna – platser', icon: '🏔️', type: 'latlon',
    home: 'Berg, vulkaner, sjöar, öar och kanaler – gissa latitud och longitud',
    intro: 'En plats visas', ask: 'Var ligger platsen?', units: 'platser',
    cities: [
      ['Mount Everest', 'berg, Nepal/Tibet', 27.99, 86.93], ['Mont Blanc', 'berg, Frankrike/Italien', 45.83, 6.86], ['Kebnekaise', 'berg, Sverige', 67.9, 18.5],
      ['Matterhorn', 'berg, Schweiz/Italien', 45.98, 7.66], ['Kilimanjaro', 'berg, Tanzania', -3.07, 37.35], ['Aconcagua', 'berg, Argentina', -32.65, -70.0],
      ['Denali', 'berg, Alaska', 63.07, -151.0], ['Elbrus', 'berg, Ryssland', 43.35, 42.44], ['Fujiberget', 'berg, Japan', 35.36, 138.73],
      ['Etna', 'vulkan, Sicilien', 37.75, 15.0], ['Vesuvius', 'vulkan, Italien', 40.82, 14.43], ['Hekla', 'vulkan, Island', 63.99, -19.67],
      ['Uluru', 'klippa, Australien', -25.34, 131.04], ['Niagarafallen', 'vattenfall, Kanada/USA', 43.08, -79.07], ['Victoriafallen', 'vattenfall, Zambia/Zimbabwe', -17.92, 25.86],
      ['Angel Falls', 'vattenfall, Venezuela', 5.97, -62.54], ['Grand Canyon', 'ravin, USA', 36.1, -112.1], ['Vänern', 'sjö, Sverige', 58.9, 13.2],
      ['Vättern', 'sjö, Sverige', 58.35, 14.6], ['Mälaren', 'sjö, Sverige', 59.5, 17.0], ['Bajkalsjön', 'sjö, Ryssland', 53.5, 108.2],
      ['Victoriasjön', 'sjö, Afrika', -1.0, 33.0], ['Titicacasjön', 'sjö, Peru/Bolivia', -15.8, -69.4], ['Döda havet', 'saltsjö, Israel/Jordanien', 31.5, 35.5],
      ['Gotland', 'ö, Sverige', 57.5, 18.5], ['Island', 'ö, mitten av landet', 64.9, -18.6], ['Grönland', 'ö, mitten av inlandsisen', 72.0, -40.0],
      ['Madagaskar', 'ö, mitten av ön', -19.0, 46.7], ['Sicilien', 'ö, Italien', 37.6, 14.0], ['Galápagosöarna', 'öar, Ecuador', -0.6, -90.5],
      ['Spetsbergen', 'ö, Norge (Longyearbyen)', 78.2, 15.6], ['Nordkap', 'udde, Norge', 71.17, 25.78], ['Kap Horn', 'udde, Chile', -55.98, -67.27],
      ['Godahoppsudden', 'udde, Sydafrika', -34.36, 18.47], ['Gibraltar', 'klippa, Storbritannien/Spanien', 36.14, -5.35], ['Suezkanalen', 'kanal, Egypten (mitten)', 30.5, 32.3],
      ['Panamakanalen', 'kanal, Panama', 9.08, -79.68], ['Mississippis mynning', 'floddelta, USA', 29.0, -89.2],
    ],
  });
})();
