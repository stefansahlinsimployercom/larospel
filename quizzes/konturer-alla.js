// Konturer: resten av världens länder (självständiga stater + Taiwan, Kosovo, Palestina och Västsahara) och världsdel för alla.
// [engelskt namn i Natural Earth (world-atlas 50m), svenskt namn]. Territorier (Bermuda, Guam …) är inte med.
(() => {
  const k = (window.TRACKS || []).find(t => t.id === 'konturer'); if (!k) return;
  k.countries.push(
    ['Zambia', 'Zambia'], ['Yemen', 'Jemen'], ['Vatican', 'Vatikanstaten'], ['Vanuatu', 'Vanuatu'], ['Uzbekistan', 'Uzbekistan'],
    ['Micronesia', 'Mikronesien'], ['Marshall Is.', 'Marshallöarna'], ['United Arab Emirates', 'Förenade Arabemiraten'], ['Uganda', 'Uganda'],
    ['Turkmenistan', 'Turkmenistan'], ['Tunisia', 'Tunisien'], ['Trinidad and Tobago', 'Trinidad och Tobago'], ['Tonga', 'Tonga'], ['Togo', 'Togo'],
    ['Timor-Leste', 'Östtimor'], ['Tajikistan', 'Tadzjikistan'], ['Taiwan', 'Taiwan'], ['Syria', 'Syrien'], ['eSwatini', 'Eswatini'],
    ['Suriname', 'Surinam'], ['S. Sudan', 'Sydsudan'], ['Solomon Is.', 'Salomonöarna'], ['Slovakia', 'Slovakien'], ['Slovenia', 'Slovenien'],
    ['Singapore', 'Singapore'], ['Sierra Leone', 'Sierra Leone'], ['Seychelles', 'Seychellerna'], ['Serbia', 'Serbien'], ['Senegal', 'Senegal'],
    ['São Tomé and Principe', 'São Tomé och Príncipe'], ['San Marino', 'San Marino'], ['Samoa', 'Samoa'], ['St. Vin. and Gren.', 'Saint Vincent och Grenadinerna'],
    ['Saint Lucia', 'Saint Lucia'], ['St. Kitts and Nevis', 'Saint Kitts och Nevis'], ['Rwanda', 'Rwanda'], ['Qatar', 'Qatar'], ['Paraguay', 'Paraguay'],
    ['Palau', 'Palau'], ['Oman', 'Oman'], ['Niger', 'Niger'], ['Nicaragua', 'Nicaragua'], ['Nauru', 'Nauru'], ['W. Sahara', 'Västsahara'],
    ['Montenegro', 'Montenegro'], ['Moldova', 'Moldavien'], ['Monaco', 'Monaco'], ['Mauritius', 'Mauritius'], ['Mauritania', 'Mauretanien'],
    ['Malta', 'Malta'], ['Maldives', 'Maldiverna'], ['Malawi', 'Malawi'], ['Macedonia', 'Nordmakedonien'], ['Luxembourg', 'Luxemburg'],
    ['Liechtenstein', 'Liechtenstein'], ['Liberia', 'Liberia'], ['Lesotho', 'Lesotho'], ['Lebanon', 'Libanon'], ['Laos', 'Laos'],
    ['Kyrgyzstan', 'Kirgizistan'], ['Kuwait', 'Kuwait'], ['Kosovo', 'Kosovo'], ['Kiribati', 'Kiribati'], ['Jordan', 'Jordanien'],
    ['Palestine', 'Palestina'], ['Honduras', 'Honduras'], ['Guyana', 'Guyana'], ['Guinea-Bissau', 'Guinea-Bissau'], ['Guinea', 'Guinea'],
    ['Guatemala', 'Guatemala'], ['Grenada', 'Grenada'], ['Georgia', 'Georgien'], ['Gambia', 'Gambia'], ['Gabon', 'Gabon'], ['Fiji', 'Fiji'],
    ['Eritrea', 'Eritrea'], ['Eq. Guinea', 'Ekvatorialguinea'], ['El Salvador', 'El Salvador'], ['Dominican Rep.', 'Dominikanska republiken'],
    ['Dominica', 'Dominica'], ['Djibouti', 'Djibouti'], ['Cyprus', 'Cypern'], ["Côte d'Ivoire", 'Elfenbenskusten'], ['Costa Rica', 'Costa Rica'],
    ['Dem. Rep. Congo', 'Kongo-Kinshasa'], ['Congo', 'Kongo-Brazzaville'], ['Comoros', 'Komorerna'], ['Chad', 'Tchad'],
    ['Central African Rep.', 'Centralafrikanska republiken'], ['Cabo Verde', 'Kap Verde'], ['Cameroon', 'Kamerun'], ['Burundi', 'Burundi'],
    ['Burkina Faso', 'Burkina Faso'], ['Bulgaria', 'Bulgarien'], ['Brunei', 'Brunei'], ['Botswana', 'Botswana'], ['Bosnia and Herz.', 'Bosnien och Hercegovina'],
    ['Bhutan', 'Bhutan'], ['Benin', 'Benin'], ['Belize', 'Belize'], ['Barbados', 'Barbados'], ['Bahrain', 'Bahrain'], ['Bahamas', 'Bahamas'],
    ['Azerbaijan', 'Azerbajdzjan'], ['Armenia', 'Armenien'], ['Antigua and Barb.', 'Antigua och Barbuda'], ['Andorra', 'Andorra'], ['Albania', 'Albanien'],
  );
  const C = {
    europa: 'Sweden Norway Finland Denmark Iceland|United Kingdom|Ireland France Spain Portugal Italy Germany Poland Greece Ukraine Russia Austria Switzerland Netherlands Belgium Czechia Hungary Romania Croatia Estonia Latvia Lithuania Belarus Vatican Slovakia Slovenia Serbia|San Marino|Montenegro Moldova Monaco Malta Macedonia Luxembourg Liechtenstein Kosovo Cyprus Bulgaria|Bosnia and Herz.|Andorra Albania',
    asien: 'Turkey India China Japan Vietnam Thailand|Saudi Arabia|Iran Mongolia|Sri Lanka|Kazakhstan Pakistan Afghanistan Iraq Israel|South Korea|North Korea|Philippines Indonesia Malaysia Nepal Bangladesh Myanmar Cambodia Yemen Uzbekistan|United Arab Emirates|Turkmenistan Timor-Leste Tajikistan Taiwan Syria Singapore Qatar Oman Maldives Lebanon Laos Kyrgyzstan Kuwait Jordan Palestine Georgia Brunei Bhutan Bahrain Azerbaijan Armenia',
    afrika: 'Egypt|South Africa|Madagascar Nigeria Somalia Morocco Algeria Libya Ethiopia Kenya Tanzania Angola Namibia Ghana Mali Sudan Zimbabwe Mozambique Zambia Uganda Tunisia Togo eSwatini|S. Sudan|Sierra Leone|Seychelles Senegal|São Tomé and Principe|Rwanda Niger|W. Sahara|Mauritius Mauritania Malawi Liberia Lesotho Guinea-Bissau Guinea Gambia Gabon Eritrea|Eq. Guinea|Djibouti|Côte d\'Ivoire|Dem. Rep. Congo|Congo Comoros Chad|Central African Rep.|Cabo Verde|Cameroon Burundi|Burkina Faso|Botswana Benin',
    nordam: 'Mexico Canada Cuba Greenland|United States of America|Panama Jamaica Haiti|Trinidad and Tobago|St. Vin. and Gren.|Saint Lucia|St. Kitts and Nevis|Nicaragua Honduras Guatemala Grenada|El Salvador|Dominican Rep.|Dominica|Costa Rica|Belize Barbados Bahamas|Antigua and Barb.',
    sydam: 'Chile Argentina Brazil Peru Colombia Venezuela Bolivia Ecuador Uruguay Suriname Paraguay Guyana',
    oceanien: 'Australia|New Zealand|Papua New Guinea|Vanuatu Micronesia|Marshall Is.|Tonga|Solomon Is.|Samoa Palau Nauru Kiribati Fiji',
  };
  // Strängarna läses girigt mot kända landsnamn (| är bara en läshjälp runt namn med mellanslag)
  const known = k.countries.map(c => c[0]).sort((a, b) => b.length - a.length);
  const split = str => { const s = str.replace(/\|/g, ' ').replace(/\s+/g, ' ').trim(), out = []; let i = 0;
    while (i < s.length) { const n = known.find(x => s.startsWith(x, i) && (s[i + x.length] === ' ' || i + x.length === s.length)); if (!n) { const j = s.indexOf(' ', i); out.push('?' + s.slice(i, j < 0 ? undefined : j)); i = j < 0 ? s.length : j + 1; continue; } out.push(n); i += n.length + 1; }
    return out; };
  k.continents = { europa: ['Europa', '🏰'], asien: ['Asien', '🏯'], afrika: ['Afrika', '🦁'], nordam: ['Nord- och Mellanamerika', '🗽'], sydam: ['Sydamerika', '🦜'], oceanien: ['Oceanien', '🦘'] };
  k.contOf = {};
  Object.entries(C).forEach(([c, s]) => split(s).forEach(n => { k.contOf[n] = c; }));
})();
