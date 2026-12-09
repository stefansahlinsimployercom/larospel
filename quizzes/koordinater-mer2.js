// 📍 Koordinater: ytterligare ca 70 städer och ca 70 platser. Format: [namn, beskrivning/land, lat, lon]. Motor: coords.js.
(() => {
  const T = window.TRACKS ||= [];
  const add = (id, rows) => {
    const t = T.find(x => x.id === id);
    if (!t) return;
    const have = new Set(t.cities.map(c => c[0]));
    rows.forEach(c => { if (!have.has(c[0])) { have.add(c[0]); t.cities.push(c); } });
  };

  add('koordinater', [
    ['Bergen', 'Norge', 60.39, 5.32], ['Stavanger', 'Norge', 58.97, 5.73], ['Trondheim', 'Norge', 63.43, 10.4], ['Bodø', 'Norge', 67.28, 14.4],
    ['Kiruna', 'Sverige', 67.86, 20.23], ['Luleå', 'Sverige', 65.58, 22.15], ['Örebro', 'Sverige', 59.27, 15.21], ['Jönköping', 'Sverige', 57.78, 14.16],
    ['Kalmar', 'Sverige', 56.66, 16.36], ['Helsingborg', 'Sverige', 56.05, 12.69], ['Tammerfors', 'Finland', 61.5, 23.76], ['Rovaniemi', 'Finland', 66.5, 25.72],
    ['Århus', 'Danmark', 56.16, 10.2], ['Odense', 'Danmark', 55.4, 10.39], ['Reykjavik', 'Island', 64.15, -21.94], ['Tórshavn', 'Färöarna', 62.01, -6.77],
    ['Nuuk', 'Grönland', 64.18, -51.72], ['Murmansk', 'Ryssland', 68.97, 33.09], ['Sankt Petersburg', 'Ryssland', 59.93, 30.34], ['Novosibirsk', 'Ryssland', 55.03, 82.92],
    ['Vladivostok', 'Ryssland', 43.12, 131.89], ['Jakutsk', 'Ryssland', 62.03, 129.73], ['Almaty', 'Kazakstan', 43.24, 76.89], ['Tasjkent', 'Uzbekistan', 41.3, 69.24],
    ['Ulan Bator', 'Mongoliet', 47.92, 106.92], ['Katmandu', 'Nepal', 27.7, 85.32], ['Colombo', 'Sri Lanka', 6.93, 79.86], ['Dhaka', 'Bangladesh', 23.81, 90.41],
    ['Yangon', 'Myanmar', 16.84, 96.17], ['Hanoi', 'Vietnam', 21.03, 105.85], ['Phnom Penh', 'Kambodja', 11.56, 104.93], ['Kuala Lumpur', 'Malaysia', 3.14, 101.69],
    ['Jakarta', 'Indonesien', -6.2, 106.85], ['Chengdu', 'Kina', 30.57, 104.07], ['Lhasa', 'Tibet, Kina', 29.65, 91.12], ['Taipei', 'Taiwan', 25.03, 121.57],
    ['Dubai', 'Förenade Arabemiraten', 25.2, 55.27], ['Riyadh', 'Saudiarabien', 24.71, 46.68], ['Istanbul', 'Turkiet', 41.01, 28.98], ['Tbilisi', 'Georgien', 41.72, 44.79],
    ['Addis Abeba', 'Etiopien', 9.03, 38.74], ['Nairobi', 'Kenya', -1.29, 36.82], ['Dar es-Salaam', 'Tanzania', -6.79, 39.21], ['Luanda', 'Angola', -8.84, 13.23],
    ['Windhoek', 'Namibia', -22.56, 17.08], ['Maputo', 'Moçambique', -25.97, 32.57], ['Dakar', 'Senegal', 14.69, -17.45], ['Timbuktu', 'Mali', 16.77, -3.0],
    ['Antananarivo', 'Madagaskar', -18.88, 47.51], ['Quito', 'Ecuador', -0.18, -78.47], ['La Paz', 'Bolivia', -16.5, -68.15], ['Montevideo', 'Uruguay', -34.9, -56.16],
    ['Asunción', 'Paraguay', -25.26, -57.58], ['Punta Arenas', 'Chile', -53.16, -70.91], ['Ushuaia', 'Argentina', -54.8, -68.3], ['Manaus', 'Brasilien', -3.12, -60.02],
    ['Havanna', 'Kuba', 23.11, -82.37], ['Anchorage', 'Alaska, USA', 61.22, -149.9], ['Honolulu', 'Hawaii, USA', 21.31, -157.86], ['Vancouver', 'Kanada', 49.28, -123.12],
    ['Perth', 'Australien', -31.95, 115.86], ['Darwin', 'Australien', -12.46, 130.84], ['Hobart', 'Tasmanien, Australien', -42.88, 147.33], ['Auckland', 'Nya Zeeland', -36.85, 174.76],
    ['Wellington', 'Nya Zeeland', -41.29, 174.78], ['Papeete', 'Tahiti, Franska Polynesien', -17.54, -149.57], ['Nouméa', 'Nya Kaledonien', -22.28, 166.46],
  ]);

  add('koordinater-platser', [
    ['Mount St. Helens', 'vulkan, USA', 46.2, -122.18], ['Mauna Loa', 'vulkan, Hawaii', 19.48, -155.6], ['Kilauea', 'vulkan, Hawaii', 19.42, -155.29],
    ['Krakatau', 'vulkan, Indonesien', -6.1, 105.42], ['Popocatépetl', 'vulkan, Mexiko', 19.02, -98.62], ['Cotopaxi', 'vulkan, Ecuador', -0.68, -78.44],
    ['Stromboli', 'vulkan, Italien', 38.79, 15.21], ['Eyjafjallajökull', 'vulkan, Island', 63.63, -19.62], ['Nyiragongo', 'vulkan, DR Kongo', -1.52, 29.25],
    ['Mount Kenya', 'berg, Kenya', -0.15, 37.31], ['K2', 'berg, Pakistan/Kina', 35.88, 76.51], ['Annapurna', 'berg, Nepal', 28.6, 83.82],
    ['Kangchenjunga', 'berg, Nepal/Indien', 27.7, 88.15], ['Vinsonmassivet', 'berg, Antarktis', -78.53, -85.62], ['Mount Cook', 'berg, Nya Zeeland', -43.59, 170.14],
    ['Ben Nevis', 'berg, Skottland', 56.8, -5.0], ['Galdhøpiggen', 'berg, Norge', 61.64, 8.31], ['Kosciuszko', 'berg, Australien', -36.46, 148.26],
    ['Uluru', 'monolit, Australien', -25.34, 131.04], ['Stora barriärrevet', 'korallrev, Australien', -18.3, 147.7],
    ['Sahara', 'öken, Nordafrika (centrala delen)', 23.0, 12.0], ['Gobiöknen', 'öken, Mongoliet/Kina', 42.6, 104.0], ['Atacamaöknen', 'öken, Chile', -24.5, -69.25],
    ['Kalahari', 'öken, södra Afrika', -23.0, 22.0], ['Namiböknen', 'öken, Namibia', -24.0, 15.3],
    ['Övre sjön', 'sjö, USA/Kanada', 47.7, -87.5], ['Michigansjön', 'sjö, USA', 44.0, -87.0], ['Tanganyikasjön', 'sjö, Afrika', -6.0, 29.5],
    ['Malawisjön', 'sjö, Malawi/Moçambique/Tanzania', -12.0, 34.5], ['Ladoga', 'sjö, Ryssland', 61.0, 31.5], ['Onega', 'sjö, Ryssland', 61.8, 35.4],
    ['Lake Eyre', 'saltsjö, Australien', -28.4, 137.4], ['Stora saltsjön', 'saltsjö, Utah, USA', 41.2, -112.5],
    ['Niagarafallen', 'vattenfall, USA/Kanada', 43.08, -79.07], ['Victoriafallen', 'vattenfall, Zambia/Zimbabwe', -17.92, 25.86], ['Iguazúfallen', 'vattenfall, Argentina/Brasilien', -25.69, -54.44],
    ['Yosemite', 'nationalpark, USA', 37.85, -119.55], ['Yellowstone', 'nationalpark, USA', 44.6, -110.5], ['Serengeti', 'nationalpark, Tanzania', -2.35, 34.85],
    ['Taj Mahal', 'monument, Indien', 27.17, 78.04], ['Eiffeltornet', 'torn, Frankrike', 48.86, 2.29], ['Colosseum', 'byggnad, Rom, Italien', 41.89, 12.49],
    ['Akropolis', 'ruiner, Aten, Grekland', 37.97, 23.73], ['Machu Picchu', 'ruinstad, Peru', -13.16, -72.55], ['Chichén Itzá', 'ruinstad, Mexiko', 20.68, -88.57],
    ['Angkor Wat', 'tempel, Kambodja', 13.41, 103.87], ['Petra', 'ruinstad, Jordanien', 30.33, 35.44], ['Stonehenge', 'stenmonument, England', 51.18, -1.83],
    ['Pyramiderna i Giza', 'monument, Egypten', 29.98, 31.13], ['Frihetsgudinnan', 'staty, New York, USA', 40.69, -74.04], ['Operahuset i Sydney', 'byggnad, Australien', -33.86, 151.21],
    ['Kinesiska muren (Badaling)', 'mur, Kina', 40.36, 116.02], ['Kristusstatyn', 'staty, Rio de Janeiro, Brasilien', -22.95, -43.21], ['Vasamuseet', 'museum, Stockholm, Sverige', 59.33, 18.09],
    ['Hawaii (Big Island)', 'ö, USA', 19.6, -155.5], ['Sri Lanka', 'ö, mitten av ön', 7.8, 80.7], ['Tasmanien', 'ö, Australien', -42.0, 146.6],
    ['Borneo', 'ö, mitten av ön', 0.5, 114.0], ['Sardinien', 'ö, Italien', 40.0, 9.0], ['Korsika', 'ö, Frankrike', 42.15, 9.1], ['Kreta', 'ö, Grekland', 35.2, 24.9],
    ['Öland', 'ö, Sverige', 56.7, 16.6], ['Påskön', 'ö, Chile', -27.1, -109.35],
    ['Kielkanalen', 'kanal, Tyskland (mitten)', 54.3, 9.6], ['Engelska kanalen', 'sund, mellan England och Frankrike', 50.2, -1.0], ['Bosporen', 'sund, Turkiet', 41.1, 29.05],
    ['Kap Agulhas', 'udde, Sydafrika', -34.83, 20.0], ["Land's End", 'udde, England', 50.07, -5.71], ['Kap York', 'udde, Australien', -10.7, 142.53],
    ['Grenen (Skagen)', 'udde, Danmark', 57.74, 10.63], ['Falsterbo', 'udde, Sverige', 55.38, 12.82], ['Treriksröset', 'gränsmärke, Sverige/Norge/Finland', 69.06, 20.55],
    ['Kap Finisterre', 'udde, Spanien', 42.88, -9.27],
  ]);
})();
