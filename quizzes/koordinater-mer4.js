// 📍 Koordinater: ytterligare platser. Format: [namn, typ/land, lat, lon]. Motor: coords.js.
(() => {
  const T = window.TRACKS ||= [];
  const add = (id, rows) => {
    const t = T.find(x => x.id === id);
    if (!t) return;
    const have = new Set(t.cities.map(c => c[0]));
    rows.forEach(c => { if (!have.has(c[0])) { have.add(c[0]); t.cities.push(c); } });
  };

  add('koordinater-platser', [
    ['Pompeji', 'Antik stad, Italien', 40.75, 14.49], ['Pantheon', 'Tempel, Italien', 41.9, 12.48],
    ['Moai (Rano Raraku)', 'Påskön, Chile', -27.12, -109.29], ['Nordpolen', 'Arktis', 90.0, 0.0], ['Sydpolen', 'Antarktis', -90.0, 0.0],
    ['Challengerdjupet (Mariana-graven)', 'Stilla havet', 11.37, 142.59], ['Dödsdalen', 'Kalifornien, USA', 36.51, -116.93],
    ['Torres del Paine', 'Nationalpark, Chile', -50.94, -73.41], ['Salar de Uyuni', 'Saltöken, Bolivia', -20.13, -67.49],
    
    ['Sagrada Família', 'Kyrka, Barcelona, Spanien', 41.4, 2.17], ['Alhambra', 'Palats, Granada, Spanien', 37.18, -3.59],
    ['Notre-Dame', 'Katedral, Paris, Frankrike', 48.85, 2.35], ['Versailles', 'Slott, Frankrike', 48.8, 2.12],
    ['Mont-Saint-Michel', 'Klosterö, Frankrike', 48.64, -1.51], ['Neuschwanstein', 'Slott, Tyskland', 47.56, 10.75],
    ['Brandenburger Tor', 'Monument, Berlin, Tyskland', 52.52, 13.38], ['Lutande tornet i Pisa', 'Lutande tornet, Italien', 43.72, 10.4],
    ['Hagia Sofia', 'Museum/moské, Istanbul, Turkiet', 41.01, 28.98], ['Kreml och Röda torget', 'Moskva, Ryssland', 55.75, 37.62],
    ['Burj Khalifa', 'Skyskrapa, Dubai', 25.2, 55.27], ['Förbjudna staden', 'Palats, Peking, Kina', 39.92, 116.4],
    ['Terrakottaarmén', 'Xi\'an, Kina', 34.38, 109.27], ['Potalapalatset', 'Lhasa, Tibet', 29.66, 91.12],
    ['Borobudur', 'Tempel, Java, Indonesien', -7.61, 110.2], ['Ha Long-bukten', 'Världsarv, Vietnam', 20.91, 107.18],
    ['Sfinxen i Giza', 'Monument, Egypten', 29.98, 31.14], ['Karnak', 'Tempel, Luxor, Egypten', 25.72, 32.66],
    ['Abu Simbel', 'Tempel, Egypten', 22.34, 31.63], ['Lalibela', 'Klosterkyrkor, Etiopien', 12.03, 39.04],
    ['Ngorongoro', 'Krater, Tanzania', -3.17, 35.58], ['Masai Mara', 'Nationalpark, Kenya', -1.5, 35.14],
    ['Kruger nationalpark', 'Sydafrika', -23.99, 31.55], ['Taffelberget', 'Berg, Kapstaden, Sydafrika', -33.96, 18.4],
    ['Okavangodeltat', 'Botswana', -19.28, 22.9], ['Mount Rushmore', 'Monument, South Dakota, USA', 43.88, -103.46],
    ['Golden Gate-bron', 'San Francisco, USA', 37.82, -122.48], ['Empire State Building', 'New York, USA', 40.75, -73.99],
    ['Cape Canaveral', 'Raketuppskjutningar, Florida, USA', 28.39, -80.6], ['Teotihuacán', 'Pyramiderna, Mexiko', 19.69, -98.84],
    ['Banff nationalpark', 'Kanada', 51.18, -115.57], ['Lake Louise', 'Sjö, Kanada', 51.42, -116.18],
    ['Mount Rainier', 'Vulkan, Washington, USA', 46.85, -121.76], ['Haleakalā', 'Vulkan, Maui, USA', 20.71, -156.25],
    
    ['Pão de Açúcar', 'Berg, Rio de Janeiro, Brasilien', -22.95, -43.16], ['Cusco', 'Inkarikets huvudstad, Peru', -13.52, -71.97],
    ['Nazcalinjerna', 'Geoglyfer, Peru', -14.74, -75.13], ['Fansipan', 'Berg, Vietnam', 22.3, 103.78],
    ['McMurdo-stationen', 'Forskningsstation, Antarktis', -77.85, 166.67], 
    ['Svalbard Global Seed Vault', 'Fröhvalv, Spetsbergen', 78.24, 15.49], ['Longyearbyen', 'Svalbard, Norge', 78.22, 15.65],
    ['Preikestolen', 'Klippa, Norge', 58.99, 6.19], ['Geirangerfjorden', 'Fjord, Norge', 62.1, 7.2],
    ['Giant\'s Causeway', 'Basaltpelare, Nordirland', 55.24, -6.51], ['Cliffs of Moher', 'Klippor, Irland', 52.97, -9.43],
    ['Loch Ness', 'Sjö, Skottland', 57.32, -4.45], ['Gullfoss', 'Vattenfall, Island', 64.33, -20.12],
    ['Þingvellir', 'Nationalpark, Island', 64.26, -21.13], ['Jungfraujoch', 'Bergspass, Schweiz', 46.55, 7.98],
    ['Dolomiterna: Tre Cime', 'Berg, Italien', 46.62, 12.3], ['Mount Olympus', 'Berg, Grekland', 40.09, 22.35],
    ['Meteora', 'Kloster, Grekland', 39.72, 21.63], ['Santorini', 'Ö, Grekland', 36.39, 25.46],
    ['Pamukkale', 'Kalkterrasser, Turkiet', 37.92, 29.12], ['Kappadokien (Göreme)', 'Turkiet', 38.64, 34.83],
    ['Masada', 'Fästning, Israel', 31.32, 35.35], ['Wadi Rum', 'Öken, Jordanien', 29.58, 35.42],
    ['Ararat', 'Berg, Turkiet', 39.7, 44.3], 
    ['Milford Sound', 'Fjord, Nya Zeeland', -44.67, 167.93], 
    ['Fushimi Inari', 'Helgedom, Kyoto, Japan', 34.97, 135.78], ['Zhangjiajie', 'Nationalpark, Kina', 29.32, 110.43],
    
  ]);
})();
