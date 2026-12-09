// 📍 Koordinater: ytterligare ca 70 städer. Format: [namn, land, lat, lon]. Motor: coords.js.
(() => {
  const T = window.TRACKS ||= [];
  const add = (id, rows) => {
    const t = T.find(x => x.id === id);
    if (!t) return;
    const have = new Set(t.cities.map(c => c[0]));
    rows.forEach(c => { if (!have.has(c[0])) { have.add(c[0]); t.cities.push(c); } });
  };

  add('koordinater', [
    ['Johannesburg', 'Sydafrika', -26.2, 28.05], ['Durban', 'Sydafrika', -29.86, 31.02], ['Alger', 'Algeriet', 36.75, 3.06], ['Tunis', 'Tunisien', 36.81, 10.18],
    ['Tripoli', 'Libyen', 32.89, 13.19], ['Khartoum', 'Sudan', 15.5, 32.56], ['Kampala', 'Uganda', 0.35, 32.58], ['Kigali', 'Rwanda', -1.94, 30.06],
    ['Lusaka', 'Zambia', -15.39, 28.32], ['Harare', 'Zimbabwe', -17.83, 31.05], ['Abidjan', 'Elfenbenskusten', 5.36, -4.01], ['Mogadishu', 'Somalia', 2.05, 45.32],
    ['Luxor', 'Egypten', 25.69, 32.64], ['Bamako', 'Mali', 12.64, -8.0], ['São Paulo', 'Brasilien', -23.55, -46.63], ['Brasília', 'Brasilien', -15.79, -47.88],
    ['Caracas', 'Venezuela', 10.48, -66.9], ['Cusco', 'Peru', -13.53, -71.97], ['Medellín', 'Colombia', 6.24, -75.58], ['Salvador', 'Brasilien', -12.97, -38.51],
    ['Valparaíso', 'Chile', -33.05, -71.62], ['Puerto Williams', 'Chile', -54.93, -67.61], ['Samarkand', 'Uzbekistan', 39.65, 66.96], ['Bisjkek', 'Kirgizistan', 42.87, 74.59],
    ['Astana', 'Kazakstan', 51.17, 71.43], ['Asjchabad', 'Turkmenistan', 37.95, 58.38], ['Dusjanbe', 'Tadzjikistan', 38.56, 68.79], ['Kabul', 'Afghanistan', 34.53, 69.17],
    ['Baku', 'Azerbajdzjan', 40.41, 49.87], ['Jerevan', 'Armenien', 40.18, 44.51], ['Brisbane', 'Australien', -27.47, 153.03], ['Melbourne', 'Australien', -37.81, 144.96],
    ['Adelaide', 'Australien', -34.93, 138.6], ['Alice Springs', 'Australien', -23.7, 133.88], ['Christchurch', 'Nya Zeeland', -43.53, 172.64], ['Suva', 'Fiji', -18.14, 178.44],
    ['Port Moresby', 'Papua Nya Guinea', -9.48, 147.15], ['Damaskus', 'Syrien', 33.51, 36.29], ['Beirut', 'Libanon', 33.89, 35.5], ['Amman', 'Jordanien', 31.95, 35.93],
    ['Doha', 'Qatar', 25.29, 51.53], ['Muscat', 'Oman', 23.59, 58.41], ['Abu Dhabi', 'Förenade Arabemiraten', 24.47, 54.37], ['Mecka', 'Saudiarabien', 21.42, 39.83],
    ['Sanaa', 'Jemen', 15.37, 44.19], ['Longyearbyen', 'Svalbard, Norge', 78.22, 15.63], ['Hammerfest', 'Norge', 70.66, 23.68], ['Norilsk', 'Ryssland', 69.35, 88.2],
    ['Yellowknife', 'Kanada', 62.45, -114.37], ['Fairbanks', 'USA', 64.84, -147.72], ['Qaanaaq', 'Grönland', 77.47, -69.23], ['Uppsala', 'Sverige', 59.86, 17.64],
    ['Västerås', 'Sverige', 59.61, 16.55], ['Norrköping', 'Sverige', 58.59, 16.19], ['Sundsvall', 'Sverige', 62.39, 17.31], ['Borås', 'Sverige', 57.72, 12.94],
    ['Haparanda', 'Sverige', 65.84, 24.14], ['Oulu', 'Finland', 65.01, 25.47], ['Aalborg', 'Danmark', 57.05, 9.92], ['Ålesund', 'Norge', 62.47, 6.15],
    ['Akureyri', 'Island', 65.69, -18.09], ['Karachi', 'Pakistan', 24.86, 67.01], ['Lahore', 'Pakistan', 31.55, 74.34], ['Ho Chi Minh-staden', 'Vietnam', 10.82, 106.63],
    ['Busan', 'Sydkorea', 35.18, 129.08], ['Osaka', 'Japan', 34.69, 135.5], ['Hongkong', 'Kina', 22.32, 114.17]
  ]);
})();
