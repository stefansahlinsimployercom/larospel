// 🌍 Sporcle-stavningar för länder: vanliga förkortningar och alternativa namn på svenska och engelska.
// Varje grupp är ett land: alla namn i gruppen räknas som rätt svar för landet (och för alla andra namn i samma grupp).
// Skiftläge, mellanslag, punkter och bindestreck spelar ingen roll (CAR = c.a.r. = c a r). Namn som kan syfta på två länder (Kongo, Guinea, Korea) står bara hos det land de egentligen avser.
// Används av Konturer (konturer.js) och Gränsar till (grannar.js) via landVariants(namn).
(() => {
  const G = [
    ['Centralafrikanska republiken', 'Central African Republic', 'Central African Rep.', 'CAR', 'CAR republiken', 'Centralafrika', 'Centralafrikanska'],
    ['Förenade Arabemiraten', 'United Arab Emirates', 'UAE', 'FAE', 'Emiraten', 'Arabemiraten', 'Arab Emirates'],
    ['Kongo-Kinshasa', 'DR Kongo', 'Demokratiska republiken Kongo', 'Dem. Rep. Congo', 'Democratic Republic of the Congo', 'Democratic Republic of Congo', 'DR Congo', 'DRC', 'DRK', 'Dem Rep Congo', 'Dem Rep of Congo', 'Congo Kinshasa', 'Congo-Kinshasa', 'Zaire', 'Kongo Kinshasa'],
    ['Kongo-Brazzaville', 'Republiken Kongo', 'Republic of the Congo', 'Republic of Congo', 'Rep. of the Congo', 'Congo Republic', 'Congo Brazzaville', 'Congo-Brazzaville', 'Rep Congo', 'Kongo Brazzaville'],
    ['Ekvatorialguinea', 'Equatorial Guinea', 'Eq. Guinea', 'Eq Guinea', 'Ekvatorial Guinea'],
    ['Guinea-Bissau', 'Guinea Bissau', 'Guineabissau'],
    ['Elfenbenskusten', "Côte d'Ivoire", "Cote d'Ivoire", 'Cote dIvoire', 'Ivory Coast', 'Elfenbenskust'],
    ['Storbritannien', 'United Kingdom', 'UK', 'Great Britain', 'Britain', 'GB', 'Förenade kungariket'],
    ['USA', 'United States of America', 'United States', 'US', 'U.S.A.', 'America', 'Förenta staterna', 'Förenta Staterna', 'Amerikas förenta stater', 'Amerika'],
    ['Nederländerna', 'Netherlands', 'The Netherlands', 'Holland', 'Nederland'],
    ['Tjeckien', 'Czechia', 'Czech Republic', 'Tjeckiska republiken'],
    ['Nordmakedonien', 'North Macedonia', 'Macedonia', 'Makedonien', 'Norra Makedonien'],
    ['Bosnien och Hercegovina', 'Bosnia and Herzegovina', 'Bosnia and Herz.', 'Bosnia', 'Bosnien', 'Bosnien-Hercegovina', 'Bosnien Hercegovina', 'BiH', 'Bosnia Herzegovina'],
    ['Moldavien', 'Moldova', 'Moldavia'],
    ['Belarus', 'Vitryssland', 'Belorussia', 'Byelorussia', 'White Russia'],
    ['Sydkorea', 'South Korea', 'Republic of Korea', 'Korea South', 'S Korea', 'S. Korea', 'Republiken Korea', 'Korea (Syd)'],
    ['Nordkorea', 'North Korea', 'Democratic Peoples Republic of Korea', 'DPRK', 'N Korea', 'N. Korea', 'Korea (Nord)'],
    ['Östtimor', 'Timor-Leste', 'Timor Leste', 'East Timor', 'Osttimor', 'Timor'],
    ['Eswatini', 'eSwatini', 'Swaziland', 'Swazi', 'Swaziland (Eswatini)'],
    ['Myanmar', 'Burma', 'Birma'],
    ['Kap Verde', 'Cabo Verde', 'Cape Verde', 'Kapverde', 'Kapverdeöarna'],
    ['Sydsudan', 'South Sudan', 'S. Sudan', 'S Sudan'],
    ['Sydafrika', 'South Africa', 'RSA', 'Republiken Sydafrika', 'S Africa', 'S. Africa'],
    ['Papua Nya Guinea', 'Papua New Guinea', 'PNG', 'Papua Ny Guinea', 'Papua'],
    ['Dominikanska republiken', 'Dominican Republic', 'Dominican Rep.', 'Dominikanska rep'],
    ['Trinidad och Tobago', 'Trinidad and Tobago', 'Trinidad', 'T&T', 'Trinidad & Tobago'],
    ['Antigua och Barbuda', 'Antigua and Barbuda', 'Antigua and Barb.', 'Antigua', 'Antigua & Barbuda'],
    ['Saint Kitts och Nevis', 'Saint Kitts and Nevis', 'St. Kitts and Nevis', 'St Kitts and Nevis', 'St Kitts & Nevis', 'St Kitts', 'Saint Kitts', 'Sankt Kitts och Nevis', 'Sankt Kitts', 'Kitts och Nevis'],
    ['Saint Lucia', 'St. Lucia', 'St Lucia', 'Sankt Lucia', 'S:t Lucia'],
    ['Saint Vincent och Grenadinerna', 'Saint Vincent and the Grenadines', 'St. Vin. and Gren.', 'St Vincent and the Grenadines', 'St Vincent', 'Saint Vincent', 'Sankt Vincent', 'Sankt Vincent och Grenadinerna', 'Grenadinerna'],
    ['São Tomé och Príncipe', 'São Tomé and Príncipe', 'Sao Tome and Principe', 'Sao Tome', 'São Tomé', 'Sao Tome och Principe', 'Sao Tomé och Principe'],
    ['Salomonöarna', 'Solomon Islands', 'Solomon Is.', 'Solomons', 'Salomon Islands', 'Salomonerna'],
    ['Marshallöarna', 'Marshall Islands', 'Marshall Is.', 'Marshall'],
    ['Mikronesien', 'Micronesia', 'Federated States of Micronesia', 'FSM', 'Mikronesiens federerade stater'],
    ['Saudiarabien', 'Saudi Arabia', 'Saudi', 'Saudi-Arabien', 'Saudi Arabien', 'KSA'],
    ['Vatikanstaten', 'Vatican', 'Vatican City', 'Holy See', 'Vatikanen', 'Heliga stolen'],
    ['Kazakstan', 'Kazakhstan', 'Kazachstan', 'Kazakhstan'],
    ['Uzbekistan', 'Uzbekistan', 'Usbekistan'],
    ['Kirgizistan', 'Kyrgyzstan', 'Kirgizien', 'Kirghizistan', 'Kyrgyz Republic', 'Kirgizistan'],
    ['Tadzjikistan', 'Tajikistan', 'Tadjikistan', 'Tajikistan'],
    ['Azerbajdzjan', 'Azerbaijan', 'Azerbaidjan', 'Azerbajdjan'],
    ['Turkmenistan', 'Turkmenistan', 'Turkmenien'],
    ['Georgien', 'Georgia (country)', 'Georgia', 'Sakartvelo'],
    ['Armenien', 'Armenia'],
    ['Tchad', 'Chad', 'Tschad'],
    ['Moçambique', 'Mozambique', 'Mocambique'],
    ['Mauretanien', 'Mauritania', 'Mauritanien'],
    ['Västsahara', 'Western Sahara', 'W. Sahara', 'W Sahara', 'Sahrawi', 'Västra Sahara'],
    ['Palestina', 'Palestine', 'State of Palestine'],
    ['Kosovo', 'Kosova', 'Republic of Kosovo'],
    ['Slovakien', 'Slovakia', 'Slovak Republic', 'Slovakiska republiken'],
    ['Slovenien', 'Slovenia'],
    ['Kroatien', 'Croatia', 'Hrvatska'],
    ['Serbien', 'Serbia'],
    ['Rumänien', 'Romania', 'Rumaenien', 'Roumania'],
    ['Bulgarien', 'Bulgaria'],
    ['Albanien', 'Albania'],
    ['Lettland', 'Latvia'],
    ['Litauen', 'Lithuania'],
    ['Estland', 'Estonia'],
    ['Luxemburg', 'Luxembourg', 'Luxemborg'],
    ['Liechtenstein', 'Liechtenstein', 'Lichtenstein'],
    ['Irland', 'Ireland', 'Eire', 'Republiken Irland', 'Republic of Ireland'],
    ['Island', 'Iceland'],
    ['Schweiz', 'Switzerland', 'Swiss'],
    ['Österrike', 'Austria', 'Osterrike'],
    ['Tyskland', 'Germany', 'Deutschland', 'BRD'],
    ['Frankrike', 'France'],
    ['Spanien', 'Spain', 'Espana', 'España'],
    ['Italien', 'Italy', 'Italia'],
    ['Grekland', 'Greece', 'Hellas'],
    ['Ryssland', 'Russia', 'Russian Federation', 'Ryska federationen'],
    ['Turkiet', 'Turkey', 'Türkiye', 'Turkiye'],
    ['Ukraina', 'Ukraine'],
    ['Polen', 'Poland'],
    ['Ungern', 'Hungary'],
    ['Danmark', 'Denmark'],
    ['Norge', 'Norway'],
    ['Sverige', 'Sweden'],
    ['Finland', 'Suomi'],
    ['Belgien', 'Belgium'],
    ['Kina', 'China', "Peoples Republic of China", 'PRC', 'Folkrepubliken Kina'],
    ['Japan', 'Nippon'],
    ['Indien', 'India'],
    ['Indonesien', 'Indonesia'],
    ['Filippinerna', 'Philippines', 'Filipinerna', 'Phillipines', 'Filippinerna'],
    ['Kambodja', 'Cambodia', 'Kampuchea'],
    ['Laos', 'Lao', 'Lao PDR'],
    ['Vietnam', 'Viet Nam'],
    ['Brunei', 'Brunei Darussalam'],
    ['Sri Lanka', 'Ceylon', 'Srilanka'],
    ['Maldiverna', 'Maldives'],
    ['Iran', 'Persien', 'Persia'],
    ['Irak', 'Iraq'],
    ['Syrien', 'Syria'],
    ['Libanon', 'Lebanon'],
    ['Jordanien', 'Jordan'],
    ['Jemen', 'Yemen'],
    ['Cypern', 'Cyprus'],
    ['Taiwan', 'Republiken Kina', 'Republic of China', 'Formosa'],
    ['Egypten', 'Egypt'],
    ['Libyen', 'Libya'],
    ['Tunisien', 'Tunisia'],
    ['Algeriet', 'Algeria'],
    ['Marocko', 'Morocco'],
    ['Etiopien', 'Ethiopia', 'Abessinien'],
    ['Seychellerna', 'Seychelles'],
    ['Komorerna', 'Comoros', 'Comorerna'],
    ['Zimbabwe'],
    ['Kamerun', 'Cameroon'],
    ['Burkina Faso', 'Burkina', 'Övre Volta', 'Upper Volta'],
    ['Gambia', 'The Gambia'],
    ['Bahamas', 'The Bahamas'],
    ['Surinam', 'Suriname'],
    ['Guyana', 'Brittiska Guyana'],
    ['Brasilien', 'Brazil'],
    ['Mexiko', 'Mexico'],
    ['Kanada', 'Canada'],
    ['Kuba', 'Cuba'],
    ['Nya Zeeland', 'New Zealand', 'NZ', 'Aotearoa'],
    ['Australien', 'Australia'],
    ['Grönland', 'Greenland'],
    ['Costa Rica', 'Costarica'],
    ['Kongo-Kinshasa', 'Congo (Kinshasa)', 'Congo (DRC)', 'Kongo (Kinshasa)'],
    ['Kongo-Brazzaville', 'Congo (Brazzaville)', 'Kongo (Brazzaville)', 'Rep. Congo'],
    ['Sydkorea', 'Korea (South)'],
    ['Nordkorea', 'Korea (North)'],
    // ----- Städer (svenska och engelska namn, tidigare namn) -----
    ['Peking', 'Beijing', 'Peiping'],
    ['Moskva', 'Moscow', 'Moskau'],
    ['Köpenhamn', 'Copenhagen', 'København', 'Kobenhavn'],
    ['Helsingfors', 'Helsinki'],
    ['Aten', 'Athens', 'Athína', 'Athen'],
    ['Rom', 'Rome', 'Roma'],
    ['Wien', 'Vienna', 'Vienne'],
    ['Prag', 'Prague', 'Praha'],
    ['Warszawa', 'Warsaw', 'Warschau', 'Varsovie'],
    ['Lissabon', 'Lisbon', 'Lisboa'],
    ['Bryssel', 'Brussels', 'Bruxelles', 'Brussel'],
    ['Genève', 'Geneva', 'Genf', 'Geneve'],
    ['Kairo', 'Cairo', 'Al-Qahira'],
    ['Bombay', 'Mumbai'],
    ['Kalkutta', 'Calcutta', 'Kolkata'],
    ['Madras', 'Chennai'],
    ['Saigon', 'Ho Chi Minh City', 'Ho Chi Minh-staden', 'Ho Chi Minh', 'Ho Chi Minh Stad'],
    ['Rangoon', 'Yangon'],
    ['Konstantinopel', 'Istanbul', 'Constantinople', 'Bysans'],
    ['Sankt Petersburg', 'Saint Petersburg', 'St Petersburg', 'St. Petersburg', 'Leningrad', 'Petrograd', 'S:t Petersburg'],
    ['Kiev', 'Kyiv', 'Kiyv'],
    ['Nanking', 'Nanjing'],
    ['Kanton', 'Guangzhou', 'Canton'],
    ['Mekka', 'Mecka', 'Mecca', 'Makkah'],
    ['Neapel', 'Naples', 'Napoli'],
    ['Florens', 'Florence', 'Firenze'],
    ['Venedig', 'Venice', 'Venezia'],
    ['Turin', 'Torino'],
    ['Milano', 'Milan'],
    ['Köln', 'Cologne', 'Koln'],
    ['München', 'Munich', 'Munchen'],
    ['Nürnberg', 'Nuremberg', 'Nurnberg'],
    ['Göteborg', 'Gothenburg', 'Goteborg'],
    ['Åbo', 'Turku'],
    ['Tallinn', 'Reval'],
    ['Belgrad', 'Belgrade', 'Beograd'],
    ['Bukarest', 'Bucharest', 'București', 'Bucuresti'],
    ['Nicosia', 'Nikosia', 'Lefkosia'],
    ['Damaskus', 'Damascus'],
    ['Bagdad', 'Baghdad'],
    ['Teheran', 'Tehran'],
    ['Delhi', 'New Delhi', 'Nya Delhi'],
    ['Dhaka', 'Dacca', 'Dakha'],
    ['Katmandu', 'Kathmandu'],
    ['Jakarta', 'Batavia', 'Djakarta'],
    ['Hongkong', 'Hong Kong'],
    ['New York', 'New York City', 'NYC', 'New York stad'],
    ['Washington', 'Washington DC', 'Washington D.C.', 'Washington, D.C.'],
    ['Los Angeles', 'LA', 'L.A.'],
    ['San Francisco', 'Frisco'],
    ['Mexico City', 'Mexiko City', 'Ciudad de México', 'Mexico stad', 'Mexico-City'],
    ['Havanna', 'Havana', 'La Habana'],
    ['Rio de Janeiro', 'Rio'],
    ['Kapstaden', 'Cape Town', 'Kapstad'],
    ['Addis Abeba', 'Addis Ababa'],
    ['Kinshasa', 'Léopoldville', 'Leopoldville'],
    ['Alger', 'Algiers', 'Algier'],
    ['Marrakech', 'Marrakesh'],
    ['Khartum', 'Khartoum'],
    ['Pjöngjang', 'Pyongyang'],
    ['Taipei', 'Taibei'],
    ['Hanoi', 'Ha Noi'],
    ['Bangkok', 'Krung Thep'],
    ['Quito', 'San Francisco de Quito'],
    ['Lima', 'Ciudad de los Reyes'],
    ['Sevilla', 'Seville'],
    ['Uppsala', 'Upsala'],
  ];
  // Slå upp med en normaliserad nyckel (samma regler som ansKey: gemener, utan mellanslag/punkter/bindestreck, å→aa osv.)
  const key = s => (typeof ansKey === 'function' ? ansKey(s) : String(s).toLowerCase().replace(/[^a-z0-9åäö]/g, ''));
  // Grupper som delar något namn slås ihop (så att samma land kan listas på flera rader)
  const merged = [];
  G.filter(g => g.length > 1).forEach(g => {
    const ks = new Set(g.map(key)), hit = merged.filter(m => m.ks.some(k => ks.has(k)));
    const into = hit[0] || (merged.push({ names: [], ks: [] }), merged[merged.length - 1]);
    hit.slice(1).forEach(h => { into.names.push(...h.names); merged.splice(merged.indexOf(h), 1); });
    into.names.push(...g); into.ks = [...new Set(into.names.map(key))];
  });
  const groups = merged.map(m => [...new Set(m.names)]);
  const byKey = new Map();
  groups.forEach(g => g.forEach(n => { const k = key(n); (byKey.get(k) || byKey.set(k, new Set()).get(k)).add(g); }));
  // Alla kända namn för samma land (även det givna). Tom lista om landet inte finns i tabellen.
  // Ett namn som finns i flera grupper (t.ex. "Georgia") ger ingenting – det är tvetydigt.
  // Generella regler: Saint/St/St./Sankt/S:t och Republic/Rep/Rep. fungerar alltid utbytbart, och Natural Earth-förkortningar skrivs ut
  const WORDSETS = [['Saint', 'St', 'St.', 'Sankt', 'S:t'], ['Republic', 'Rep', 'Rep.', 'Republiken', 'Republik'], ['Democratic', 'Dem', 'Dem.', 'Demokratiska'], ['and', '&', 'och']];
  const ABBR = { 'Is.': 'Islands', 'Rep.': 'Republic', 'Dem.': 'Democratic', 'Barb.': 'Barbuda', 'Herz.': 'Herzegovina', 'Gren.': 'Grenadines', 'Vin.': 'Vincent', 'Eq.': 'Equatorial', 'Cent.': 'Central', 'Afr.': 'African', 'Fr.': 'French', 'Is': 'Islands', 'N.': 'North', 'S.': 'South', 'W.': 'Western' };
  const escRe = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const tokenVariants = name => {
    let set = new Set([name]);
    WORDSETS.forEach(ws => {
      const re = new RegExp('(^|\\s)(' + [...ws].sort((x, y) => y.length - x.length).map(escRe).join('|') + ')(?=\\s|$)', 'i');
      [...set].forEach(n => { const m = re.exec(n); if (m) ws.forEach(w => set.add(n.replace(re, (_, pre) => pre + w))); });
    });
    return [...set];
  };
  const expandAbbr = name => name.split(' ').map(t => ABBR[t] || t).join(' ');
  // Engelskt ↔ svenskt namn från Konturer-listan (Natural Earth), byggs vid första användningen
  let pairs = null;
  const pairMap = () => {
    if (pairs) return pairs;
    pairs = new Map();
    const k = (window.TRACKS || []).find(t => t.id === 'konturer');
    ((k && k.countries) || []).forEach(([en, sv]) => { const all = [...new Set([en, expandAbbr(en), sv])]; all.forEach(n => { const kk = key(n); if (!pairs.has(kk)) pairs.set(kk, all); }); });
    return pairs;
  };
  window.landVariants = name => {
    name = String(name);
    const gs = [...(byKey.get(key(name)) || [])];
    const base = new Set(gs.length === 1 ? gs[0] : [name]);
    [...base].forEach(n => (pairMap().get(key(n)) || []).forEach(x => base.add(x)));
    if (gs.length === 1) [...base].forEach(n => (pairMap().get(key(n)) || []).forEach(x => base.add(x)));
    const out = [...new Set([...base].flatMap(tokenVariants))];
    return out.length > 1 && gs.length < 2 ? out : [];
  };
  window.LAND_GROUPS = G;
})();
