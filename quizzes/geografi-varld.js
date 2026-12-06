// Geografi, världen runt: fler öknar, sjöar, floder, berg, öar och hav – huvudstäder per världsdel och storstäder/natur
// i Amerika och Oceanien. Sist byggs "allt på en gång" per världsdel (50–100 platser var). Laddas efter geografi-mer.js.
// Format: P(namn, lat, lon, r km för stora områden, mer) – c = världsdel när läget är tvetydigt (Karibien, Kaukasus …).
(() => {
  const g = (window.TRACKS || []).find(t => t.id === 'geografi'); if (!g) return;
  const P = (n, lat, lon, r, more, c) => ({ n, lat, lon, r: r || 15, more, ...(c ? { c } : {}) });   // städer: 15 km
  const add = (id, list) => { const cat = g.categories.find(x => x.id === id); if (!cat) return; const have = new Set(cat.places.map(p => p.n)); list.forEach(p => have.has(p.n) || cat.places.push(p)); };

  add('oknar', [
    P('Tharöknen', 27, 71.5, 300, 'Öken på gränsen mellan Indien och Pakistan – en av världens tätast befolkade öknar.'),
    P('Sonoraöknen', 31.5, -112.5, 250, 'Öken i USA och Mexiko, känd för de jättelika saguarokaktusarna.'),
    P('Chihuahuaöknen', 29.5, -105.5, 300, 'Nordamerikas största öken, mest i norra Mexiko.'),
    P('Patagoniska öknen', -45, -69, 350, 'Kall och blåsig öken i Argentina – Andernas regnskugga gör den torr.'),
  ]);
  add('sjoar', [
    P('Michigansjön', 44, -87, 150, 'En av de fem stora sjöarna – den enda som ligger helt i USA.'),
    P('Vättern', 58.4, 14.6, 50, 'Sveriges näst största sjö – djup, klar och kall.'),
    P('Genèvesjön', 46.45, 6.55, 30, 'Sjö mellan Schweiz och Frankrike, med Genève i sydvästra änden.'),
    P('Tanasjön', 12, 37.3, 50, 'Etiopiens största sjö – här börjar Blå Nilen.'),
    P('Stora Saltsjön (Great Salt Lake)', 41.1, -112.5, 50, 'Salt sjö i Utah utan utlopp – saltare än havet.'),
    P('Aralsjön', 45.5, 60, 150, 'Var världens fjärde största sjö – krympte när floderna leddes om till bomullsodling.'),
  ]);
  add('floder', [
    P('Indus', 26, 68, 500, 'Pakistans livsnerv – längs floden växte en av världens första stadskulturer fram.'),
    P('Gula floden (Huang He)', 35.5, 110, 600, 'Kinas näst längsta flod, gul av löss (fint jordstoft).'),
    P('Nigerfloden', 14, -1, 700, 'Västafrikas största flod – den gör en stor båge in mot Sahara.'),
    P('Murrayfloden', -34.5, 142, 400, 'Australiens längsta flod.'),
    P('Paranáfloden', -27, -58.5, 600, 'Sydamerikas näst längsta flod – rinner ut i Río de la Plata.'),
  ]);
  add('berg', [
    P('Pyrenéerna', 42.7, 0.5, 200, 'Bergskedjan mellan Spanien och Frankrike – med småstaten Andorra mitt i.'),
    P('Appalacherna', 38, -80, 600, 'Uråldriga, nednötta berg i östra USA – en gång lika höga som Alperna.'),
    P('Fuji', 35.36, 138.73, 30, 'Japans högsta berg, en nästan perfekt vulkankon.'),
    P('Denali', 63.07, -151, 40, 'Nordamerikas högsta berg, 6 190 meter, i Alaska.'),
    P('Matterhorn', 45.98, 7.66, 20, 'Pyramidformat alpberg på gränsen mellan Schweiz och Italien.'),
  ]);
  add('oar', [
    P('Nya Guinea', -5.5, 141, 700, 'Världens näst största ö, delad mellan Indonesien och Papua Nya Guinea.'),
    P('Sumatra', -0.5, 101.5, 500, 'Indonesisk ö som ekvatorn går rakt igenom – hem för orangutanger och tigrar.'),
    P('Kreta', 35.2, 24.9, 120, 'Greklands största ö, där den minoiska kulturen fanns.'),
    P('Irland', 53.4, -8, 220, 'Den gröna ön – delad mellan Irland och Nordirland (Storbritannien).'),
    P('Öland', 56.7, 16.6, 60, 'Sveriges näst största ö, med kalkslätten Stora alvaret.'),
    P('Zanzibar', -6.1, 39.3, 50, 'Kryddön utanför Tanzanias kust.'),
  ]);
  add('hav', [
    P('Arabiska havet', 15, 64, 800, 'Del av Indiska oceanen mellan Arabiska halvön och Indien.'),
    P('Bengaliska viken', 15, 88, 700, 'Världens största vik – Ganges mynnar här.'),
    P('Mexikanska golfen', 25, -90, 600, 'Stort innanhav söder om USA – Golfströmmen börjar här.'),
    P('Adriatiska havet', 43, 15, 300, 'Hav mellan Italien och Balkan, med Venedig längst in.'),
    P('Persiska viken', 27, 51, 300, 'Grunt hav omgivet av oljeländer – ut genom Hormuzsundet.'),
    P('Korallhavet', -16, 155, 700, 'Hav utanför Australiens nordöstkust med Stora barriärrevet.'),
    P('Tasmanska havet', -40, 160, 800, 'Havet mellan Australien och Nya Zeeland.'),
  ]);

  // Huvudstäder – [stad, land, lat, lon]
  const caps = (id, name, icon, c, rows) => g.categories.push({ id, name, icon, places: rows.map(([s, land, lat, lon, x]) => P(`${s} (${land})`, lat, lon, 0, `Huvudstad i ${land}.${x ? ' ' + x : ''}`, c)) });
  caps('hst-afrika', 'Huvudstäder i Afrika', '🦁', 'afrika', [
    ['Alger', 'Algeriet', 36.75, 3.06], ['Kairo', 'Egypten', 30.04, 31.24, 'Afrikas största stad.'], ['Tripoli', 'Libyen', 32.89, 13.19], ['Tunis', 'Tunisien', 36.81, 10.18],
    ['Rabat', 'Marocko', 34.02, -6.84], ['Nouakchott', 'Mauretanien', 18.08, -15.98], ['Dakar', 'Senegal', 14.72, -17.47, 'Afrikas västligaste huvudstad.'], ['Banjul', 'Gambia', 13.45, -16.58],
    ['Bissau', 'Guinea-Bissau', 11.86, -15.6], ['Conakry', 'Guinea', 9.64, -13.58], ['Freetown', 'Sierra Leone', 8.48, -13.23], ['Monrovia', 'Liberia', 6.3, -10.8],
    ['Yamoussoukro', 'Elfenbenskusten', 6.82, -5.28], ['Accra', 'Ghana', 5.6, -0.19], ['Lomé', 'Togo', 6.13, 1.22], ['Porto-Novo', 'Benin', 6.5, 2.6],
    ['Abuja', 'Nigeria', 9.06, 7.49], ['Niamey', 'Niger', 13.51, 2.11], ['Ouagadougou', 'Burkina Faso', 12.37, -1.52], ['Bamako', 'Mali', 12.64, -8],
    ["N'Djamena", 'Tchad', 12.13, 15.06], ['Khartoum', 'Sudan', 15.5, 32.56, 'Där Vita och Blå Nilen flyter ihop.'], ['Juba', 'Sydsudan', 4.85, 31.58], ['Asmara', 'Eritrea', 15.32, 38.93],
    ['Addis Abeba', 'Etiopien', 9.03, 38.74], ['Djibouti', 'Djibouti', 11.59, 43.15], ['Mogadishu', 'Somalia', 2.05, 45.32], ['Nairobi', 'Kenya', -1.29, 36.82],
    ['Kampala', 'Uganda', 0.35, 32.58], ['Kigali', 'Rwanda', -1.95, 30.06], ['Gitega', 'Burundi', -3.43, 29.92], ['Dodoma', 'Tanzania', -6.16, 35.75],
    ['Yaoundé', 'Kamerun', 3.87, 11.52], ['Bangui', 'Centralafrikanska republiken', 4.39, 18.56], ['Malabo', 'Ekvatorialguinea', 3.75, 8.78], ['Libreville', 'Gabon', 0.42, 9.47],
    ['Brazzaville', 'Kongo-Brazzaville', -4.26, 15.24], ['Kinshasa', 'Kongo-Kinshasa', -4.32, 15.31, 'Ligger mittemot Brazzaville på andra sidan Kongofloden.'], ['Luanda', 'Angola', -8.84, 13.23], ['Lusaka', 'Zambia', -15.39, 28.32],
    ['Lilongwe', 'Malawi', -13.96, 33.79], ['Maputo', 'Moçambique', -25.97, 32.57], ['Harare', 'Zimbabwe', -17.83, 31.05], ['Gaborone', 'Botswana', -24.65, 25.91],
    ['Windhoek', 'Namibia', -22.56, 17.08], ['Pretoria', 'Sydafrika', -25.75, 28.19, 'Sydafrika har tre huvudstäder – Pretoria är regeringens.'], ['Maseru', 'Lesotho', -29.31, 27.48], ['Mbabane', 'Eswatini', -26.31, 31.14],
    ['Antananarivo', 'Madagaskar', -18.88, 47.51], ['Port Louis', 'Mauritius', -20.16, 57.5], ['Victoria', 'Seychellerna', -4.62, 55.45], ['Moroni', 'Komorerna', -11.7, 43.26],
    ['Praia', 'Kap Verde', 14.93, -23.51], ['São Tomé', 'São Tomé och Príncipe', 0.34, 6.73],
  ]);
  caps('hst-asien', 'Huvudstäder i Asien', '🏯', 'asien', [
    ['Peking', 'Kina', 39.9, 116.4], ['Tokyo', 'Japan', 35.68, 139.69, 'Världens största storstadsområde.'], ['Seoul', 'Sydkorea', 37.57, 126.98], ['Pyongyang', 'Nordkorea', 39.04, 125.76],
    ['Ulan Bator', 'Mongoliet', 47.92, 106.92, 'Världens kallaste huvudstad.'], ['New Delhi', 'Indien', 28.61, 77.21], ['Islamabad', 'Pakistan', 33.68, 73.05], ['Kabul', 'Afghanistan', 34.53, 69.17],
    ['Dhaka', 'Bangladesh', 23.81, 90.41], ['Katmandu', 'Nepal', 27.72, 85.32], ['Thimphu', 'Bhutan', 27.47, 89.64], ['Colombo', 'Sri Lanka', 6.93, 79.86, 'Formellt är grannstaden Sri Jayawardenepura Kotte huvudstad.'],
    ['Malé', 'Maldiverna', 4.18, 73.51], ['Bangkok', 'Thailand', 13.76, 100.5], ['Hanoi', 'Vietnam', 21.03, 105.85], ['Vientiane', 'Laos', 17.97, 102.63],
    ['Phnom Penh', 'Kambodja', 11.56, 104.92], ['Naypyidaw', 'Myanmar', 19.76, 96.08], ['Kuala Lumpur', 'Malaysia', 3.14, 101.69], ['Singapore', 'Singapore', 1.35, 103.82, 'Stadsstat på en ö längst ner på Malackahalvön.'],
    ['Jakarta', 'Indonesien', -6.21, 106.85], ['Manila', 'Filippinerna', 14.6, 120.98], ['Bandar Seri Begawan', 'Brunei', 4.9, 114.94], ['Dili', 'Östtimor', -8.56, 125.57],
    ['Taipei', 'Taiwan', 25.03, 121.57], ['Teheran', 'Iran', 35.69, 51.39], ['Bagdad', 'Irak', 33.31, 44.36], ['Riyadh', 'Saudiarabien', 24.71, 46.68],
    ['Sanaa', 'Jemen', 15.37, 44.19], ['Muskat', 'Oman', 23.59, 58.41], ['Abu Dhabi', 'Förenade arabemiraten', 24.45, 54.38], ['Doha', 'Qatar', 25.29, 51.53],
    ['Manama', 'Bahrain', 26.23, 50.59], ['Kuwait City', 'Kuwait', 29.38, 47.99], ['Amman', 'Jordanien', 31.95, 35.93], ['Damaskus', 'Syrien', 33.51, 36.29],
    ['Beirut', 'Libanon', 33.89, 35.5], ['Ankara', 'Turkiet', 39.93, 32.86], ['Tbilisi', 'Georgien', 41.72, 44.79], ['Jerevan', 'Armenien', 40.18, 44.51],
    ['Baku', 'Azerbajdzjan', 40.41, 49.87, 'Vid Kaspiska havet – under havsytan.'], ['Astana', 'Kazakstan', 51.17, 71.45], ['Tasjkent', 'Uzbekistan', 41.3, 69.24], ['Bisjkek', 'Kirgizistan', 42.87, 74.59],
    ['Dusjanbe', 'Tadzjikistan', 38.56, 68.79], ['Asjchabad', 'Turkmenistan', 37.95, 58.38],
  ]);
  caps('hst-nordam', 'Huvudstäder i Nord- och Mellanamerika', '🗽', 'nordam', [
    ['Washington D.C.', 'USA', 38.9, -77.04], ['Ottawa', 'Kanada', 45.42, -75.7], ['Mexico City', 'Mexiko', 19.43, -99.13, 'Byggd på en uttorkad sjö där aztekernas Tenochtitlan låg.'], ['Guatemala City', 'Guatemala', 14.63, -90.51],
    ['Belmopan', 'Belize', 17.25, -88.77], ['San Salvador', 'El Salvador', 13.69, -89.22], ['Tegucigalpa', 'Honduras', 14.07, -87.19], ['Managua', 'Nicaragua', 12.11, -86.24],
    ['San José', 'Costa Rica', 9.93, -84.08], ['Panama City', 'Panama', 8.98, -79.52], ['Havanna', 'Kuba', 23.11, -82.37], ['Kingston', 'Jamaica', 18.02, -76.8],
    ['Port-au-Prince', 'Haiti', 18.59, -72.31], ['Santo Domingo', 'Dominikanska republiken', 18.49, -69.93], ['Nassau', 'Bahamas', 25.05, -77.34], ['Bridgetown', 'Barbados', 13.1, -59.61],
    ['Port of Spain', 'Trinidad och Tobago', 10.66, -61.51], ['Castries', 'Saint Lucia', 14.01, -60.99], ['Kingstown', 'Saint Vincent och Grenadinerna', 13.16, -61.22], ["St. George's", 'Grenada', 12.06, -61.75],
    ['Roseau', 'Dominica', 15.3, -61.39], ['Basseterre', 'Saint Kitts och Nevis', 17.3, -62.72], ["Saint John's", 'Antigua och Barbuda', 17.12, -61.85],
  ]);
  caps('hst-sydam', 'Huvudstäder i Sydamerika', '🦜', 'sydam', [
    ['Bogotá', 'Colombia', 4.71, -74.07], ['Caracas', 'Venezuela', 10.48, -66.9], ['Georgetown', 'Guyana', 6.8, -58.16], ['Paramaribo', 'Surinam', 5.85, -55.2],
    ['Quito', 'Ecuador', -0.18, -78.47, 'Nästan på ekvatorn, 2 850 meter över havet.'], ['Lima', 'Peru', -12.05, -77.04], ['La Paz', 'Bolivia', -16.5, -68.15, 'Regeringens säte – världens högst belägna huvudstad. Konstitutionell huvudstad är Sucre.'], ['Santiago', 'Chile', -33.45, -70.67],
    ['Buenos Aires', 'Argentina', -34.6, -58.38], ['Montevideo', 'Uruguay', -34.9, -56.16], ['Asunción', 'Paraguay', -25.26, -57.58], ['Brasília', 'Brasilien', -15.79, -47.88, 'Planerad stad, byggd från grunden på 1950-talet.'],
  ]);
  caps('hst-oceanien', 'Huvudstäder i Oceanien', '🦘', 'oceanien', [
    ['Canberra', 'Australien', -35.28, 149.13, 'Byggdes som kompromiss mellan Sydney och Melbourne.'], ['Wellington', 'Nya Zeeland', -41.29, 174.78], ['Port Moresby', 'Papua Nya Guinea', -9.44, 147.18], ['Suva', 'Fiji', -18.14, 178.44],
    ['Honiara', 'Salomonöarna', -9.43, 159.95], ['Port Vila', 'Vanuatu', -17.73, 168.32], ["Nuku'alofa", 'Tonga', -21.14, -175.2], ['Apia', 'Samoa', -13.83, -171.76],
    ['Tarawa', 'Kiribati', 1.33, 172.98], ['Majuro', 'Marshallöarna', 7.09, 171.38], ['Palikir', 'Mikronesien', 6.92, 158.16], ['Ngerulmud', 'Palau', 7.5, 134.62],
    ['Funafuti', 'Tuvalu', -8.52, 179.2], ['Yaren', 'Nauru', -0.55, 166.92],
  ]);
  // Storstäder och natur där huvudstäderna inte räcker till 50
  const S = c => (n, lat, lon, r, more) => P(n, lat, lon, r, more, c);
  const na = S('nordam'), sa = S('sydam'), oc = S('oceanien');
  g.categories.push({ id: 'amerika-mer', name: 'Amerika: storstäder och sevärdheter', icon: '🌎', places: [
    na('New York', 40.71, -74.01, 0, 'USA:s största stad, med Frihetsgudinnan vid hamninloppet.'), na('Los Angeles', 34.05, -118.24, 0, 'Hollywoods stad i södra Kalifornien.'),
    na('Chicago', 41.88, -87.63, 0, 'Vid Michigansjön – skyskrapornas födelseplats.'), na('Toronto', 43.65, -79.38, 0, 'Kanadas största stad, vid Ontariosjön.'),
    na('Vancouver', 49.28, -123.12, 0, 'Kanadas port mot Stilla havet.'), na('Montréal', 45.5, -73.57, 0, 'Världens näst största fransktalande stad.'),
    na('Houston', 29.76, -95.37, 0, 'NASA:s rymdcenter och oljeindustri.'), na('Miami', 25.76, -80.19, 0, 'Floridas port mot Karibien.'),
    na('San Francisco', 37.77, -122.42, 0, 'Golden Gate-bron och jordbävningar.'), na('Seattle', 47.61, -122.33, 0, 'Regnig hamnstad i nordvästra USA.'),
    na('Anchorage', 61.22, -149.9, 0, 'Alaskas största stad.'), na('New Orleans', 29.95, -90.07, 0, 'Jazzens stad vid Mississippis mynning.'),
    na('Nuuk', 64.18, -51.72, 0, 'Grönlands huvudstad – Grönland räknas till Nordamerika.'), na('Guadalajara', 20.67, -103.35, 0, 'Mexikos näst största stad, mariachimusikens hem.'),
    na('Cancún', 21.16, -86.85, 0, 'Turistort på Yucatánhalvön.'), na('Niagarafallen', 43.08, -79.07, 0, 'Vattenfall på gränsen mellan USA och Kanada.'),
    na('Yellowstone', 44.6, -110.5, 80, 'Världens första nationalpark (1872), på en supervulkan.'), na('Hudson Bay', 60, -85, 600, 'Jättelik grund havsvik i norra Kanada.'),
    sa('São Paulo', -23.55, -46.63, 0, 'Sydamerikas största stad.'), sa('Rio de Janeiro', -22.91, -43.17, 0, 'Sockertoppen, Copacabana och karneval.'),
    sa('Salvador', -12.97, -38.5, 0, 'Brasiliens första huvudstad.'), sa('Manaus', -3.12, -60.02, 0, 'Storstad mitt i Amazonas regnskog.'),
    sa('Recife', -8.05, -34.88, 0, 'Brasiliens östligaste storstad.'), sa('Porto Alegre', -30.03, -51.23, 0, 'Storstad i södra Brasilien.'),
    sa('Medellín', 6.24, -75.58, 0, 'Colombias näst största stad, i en dal i Anderna.'), sa('Cartagena', 10.39, -75.48, 0, 'Muromgärdad kolonialstad vid Karibiska havet.'),
    sa('Guayaquil', -2.19, -79.89, 0, 'Ecuadors största stad och hamn.'), sa('Cusco', -13.53, -71.97, 0, 'Inkarikets gamla huvudstad.'),
    sa('Valparaíso', -33.05, -71.62, 0, 'Chiles färgglada hamnstad.'), sa('Córdoba', -31.42, -64.18, 0, 'Argentinas näst största stad.'),
    sa('Ushuaia', -54.8, -68.3, 0, 'Världens sydligaste stad, på Eldslandet.'), sa('Santa Cruz de la Sierra', -17.78, -63.18, 0, 'Bolivias största stad.'),
    sa('Machu Picchu', -13.16, -72.55, 0, 'Inkastad högt uppe i Anderna, återupptäckt 1911.'), sa('Iguazúfallen', -25.69, -54.44, 0, 'Hundratals vattenfall på gränsen mellan Argentina och Brasilien.'),
    sa('Änglafallet', 5.97, -62.54, 0, 'Världens högsta vattenfall, 979 meter, i Venezuela.'), sa('Patagonien', -48, -70, 500, 'Glest befolkat sydligt landskap med glaciärer och stäpp.'),
    sa('Kap Horn', -55.98, -67.27, 0, 'Sydamerikas sydspets – fruktat av seglare.'), sa('Falklandsöarna', -51.7, -59.5, 150, 'Brittiska öar som Argentina gör anspråk på.'),
    sa('Sucre', -19.03, -65.26, 0, 'Bolivias konstitutionella huvudstad (regeringen sitter i La Paz).'), sa('Cayenne', 4.92, -52.31, 0, 'Huvudort i Franska Guyana – en del av Frankrike och EU i Sydamerika.'),
    sa('Fortaleza', -3.73, -38.53, 0, 'Storstad på Brasiliens nordöstra kust.'), sa('Belo Horizonte', -19.92, -43.94, 0, 'Brasiliens gruvdelstats huvudstad.'),
    sa('Cali', 3.45, -76.53, 0, 'Colombias salsahuvudstad.'), sa('Arequipa', -16.41, -71.54, 0, 'Vit stad byggd av vulkansten, omgiven av vulkaner.'),
    sa('Maracaibo', 10.65, -71.64, 0, 'Venezuelas oljestad vid Maracaibosjön.'), sa('Mendoza', -32.89, -68.83, 0, 'Argentinas vinstad vid foten av Anderna.'),
    sa('Pantanal', -17, -57, 300, 'Världens största våtmark.'), sa('Amazonfloden – mynningen', -0.5, -50, 150, 'Floden släpper ut en femtedel av allt flodvatten som når haven.'),
  ] });
  g.categories.push({ id: 'oceanien-mer', name: 'Oceanien: städer och natur', icon: '🐨', places: [
    oc('Sydney', -33.87, 151.21, 0, 'Australiens största stad, med operahuset.'), oc('Melbourne', -37.81, 144.96, 0, 'Australiens näst största stad.'),
    oc('Brisbane', -27.47, 153.03, 0, 'Huvudstad i delstaten Queensland.'), oc('Perth', -31.95, 115.86, 0, 'En av världens mest isolerade storstäder.'),
    oc('Adelaide', -34.93, 138.6, 0, 'Huvudstad i South Australia.'), oc('Darwin', -12.46, 130.84, 0, 'Tropisk stad på Australiens nordkust.'),
    oc('Hobart', -42.88, 147.33, 0, 'Tasmaniens huvudstad.'), oc('Cairns', -16.92, 145.77, 0, 'Porten till Stora barriärrevet.'),
    oc('Alice Springs', -23.7, 133.88, 0, 'Ökenstad mitt i Australien.'), oc('Auckland', -36.85, 174.76, 0, 'Nya Zeelands största stad, byggd på vulkaner.'),
    oc('Christchurch', -43.53, 172.64, 0, 'Största staden på Nya Zeelands sydö.'), oc('Queenstown', -45.03, 168.66, 0, 'Äventyrsort – bungyjumpingens hem.'),
    oc('Nouméa', -22.27, 166.46, 0, 'Huvudstad på franska Nya Kaledonien.'), oc('Tahiti', -17.65, -149.43, 40, 'Största ön i Franska Polynesien.'),
    oc('Bora Bora', -16.5, -151.74, 15, 'Atollring med en lagun runt en gammal vulkan.'), oc('Påskön (Rapa Nui)', -27.11, -109.35, 20, 'Känd för moai-statyerna. Hör till Chile men ligger i Polynesien.'),
    oc('Uluru', -25.34, 131.04, 0, 'Röd sandstensklippa mitt i Australien, helig för anangu-folket.'), oc('Stora barriärrevet', -18.3, 147.7, 400, 'Världens största korallrev – syns från rymden.'),
    oc('Stora vattendelarbergen', -27, 149, 700, 'Bergskedja längs Australiens östkust.'), oc('Nullarborslätten', -31, 129, 300, 'Platt kalkslätt utan ett enda träd.'),
    oc('Mount Cook (Aoraki)', -43.6, 170.14, 0, 'Nya Zeelands högsta berg, i Sydalperna.'), oc('Milford Sound', -44.67, 167.93, 0, 'Fjord på Nya Zeelands sydö.'),
    oc('Rotorua', -38.14, 176.25, 0, 'Gejsrar och varma källor – det luktar svavel.'), oc('Cooköarna', -21.2, -159.8, 100, 'Ögrupp i fri förbindelse med Nya Zeeland.'),
    oc('Kakadu', -12.8, 132.6, 80, 'Nationalpark med krokodiler och tusenåriga hällmålningar.'), oc('Fraser Island (K\'gari)', -25.25, 153.15, 40, 'Världens största sandö.'),
  ] });

  // 🏝️ Pricka Karibiens öar
  const kb = (n, lat, lon, r, more) => P(n, lat, lon, r, more, 'nordam');
  g.categories.push({ id: 'karibien', name: 'Karibiens öar', icon: '🏝️', islands: true, places: [
    kb('Hispaniola', 19, -71, 250, 'Ön som delas av Haiti och Dominikanska republiken.'),
    kb('Jamaica', 18.15, -77.3, 100, 'Reggaens och Usain Bolts ö.'),
    kb('Puerto Rico', 18.22, -66.5, 80, 'Hör till USA men är ingen delstat.'),
    kb('Bahamas', 24.25, -76, 300, 'Omkring 700 öar på grunda bankar norr om Kuba.'),
    kb('Trinidad', 10.45, -61.25, 40, 'Bara 11 km från Venezuelas kust – steelpannans och calypsons hem.'),
    kb('Tobago', 11.23, -60.7, 20, 'Trinidads lugnare lillasyster.'),
    kb('Barbados', 13.17, -59.55, 20, 'Längst österut av Karibiens öar.'),
    kb('Martinique', 14.64, -61.02, 30, 'Fransk ö – en del av EU – med vulkanen Mont Pelée.'),
    kb('Guadeloupe', 16.25, -61.58, 35, 'Fransk fjärilsformad ö. Var svensk 1813–1814!'),
    kb('Dominica', 15.42, -61.35, 25, 'Regnskog och kokande sjö – inte samma land som Dominikanska republiken.'),
    kb('Saint Lucia', 13.9, -60.97, 20, 'Känd för de två spetsiga bergen Pitons.'),
    kb('Grenada', 12.12, -61.68, 15, 'Kryddön – muskot på flaggan.'),
    kb('Saint Vincent', 13.25, -61.2, 15, 'Huvudön i Saint Vincent och Grenadinerna.'),
    kb('Antigua', 17.07, -61.8, 15, 'Sägs ha en strand för varje dag på året.'),
    kb('Saint Kitts', 17.3, -62.73, 12, 'Del av Saint Kitts och Nevis, Amerikas minsta land.'),
    kb('Saint-Barthélemy', 17.9, -62.83, 8, 'Var svensk koloni 1784–1878 – huvudorten heter Gustavia!'),
    kb('Saint-Martin / Sint Maarten', 18.07, -63.05, 10, 'En liten ö delad mellan Frankrike och Nederländerna.'),
    kb('Montserrat', 16.75, -62.19, 10, 'Brittisk ö där vulkanen begravde huvudstaden 1997.'),
    kb('Aruba', 12.52, -69.97, 15, 'Nederländsk ö utanför Venezuela – ABC-öarna.'),
    kb('Curaçao', 12.17, -68.98, 20, 'C:et i ABC-öarna – likören har fått namn efter ön.'),
    kb('Bonaire', 12.15, -68.27, 15, 'B:et i ABC-öarna – dykarnas paradis.'),
    kb('Caymanöarna', 19.31, -81.25, 40, 'Brittiska öar – ett känt skatteparadis.'),
    kb('Turks- och Caicosöarna', 21.75, -71.8, 60, 'Brittiska öar sydost om Bahamas.'),
    kb('Jungfruöarna', 18.35, -64.75, 40, 'Delade mellan USA och Storbritannien.'),
  ] });

  // Längre quiz per världsdel, byggda av alla platser i alla kategorier
  const cont = p => {
    const { lat, lon } = p; if (p.c) return p.c;
    if ((lon < -140 || lon > 150) && lat < 30 && lat > -60) return 'oceanien';
    if (lon > 130 && lat < 0) return 'oceanien';
    if (lon < -25) return lat >= 8 ? 'nordam' : 'sydam';
    if (lat >= 35 && lon <= 40) return 'europa';
    if (lon <= 52 && lat < 37 && !(lon > 34 && lat > 12)) return 'afrika';
    if (lat < -10 && lon > 110) return 'oceanien';
    return 'asien';
  };
  const C = { europa: ['Europa', '🏰'], afrika: ['Afrika', '🦁'], asien: ['Asien', '🏯'], nordam: ['Nordamerika', '🗽'], sydam: ['Sydamerika', '🦜'], oceanien: ['Oceanien', '🦘'] };
  const by = {};
  g.categories.forEach(c => c.places.forEach(p => { const k = cont(p); (by[k] ||= new Map()).has(p.n) || by[k].set(p.n, p); }));
  Object.entries(C).forEach(([k, [name, icon]]) => {
    const places = [...(by[k]?.values() || [])].slice(0, 100);
    if (places.length >= 8) g.categories.push({ derived: true, id: 'del-' + k, name: `${name} – allt på en gång (${places.length} platser)`, icon, places });
  });
})();
