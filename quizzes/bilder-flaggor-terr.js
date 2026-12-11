// Flaggor för områden som inte är suveräna stater: besittningar, utomeuropeiska territorier, specialområden och omstridda stater.
// Samma mekanism som bilder-flaggor2.js (artikeln 'Flag_of_X' på engelska Wikipedia). Titlarna är kontrollerade mot Wikipedia.
(() => {
  const p = (window.TRACKS || []).find(t => t.id === 'bilder');
  if (!p) return;
  const have = new Set(); p.sets.forEach(s => s.items.forEach(i => have.add(i.w)));
  const mk = (id, name, icon, list) => {
    if (p.sets.some(s => s.id === id)) return;
    const items = list.map(([n, w, info]) => ({ n, w: 'en:Flag_of_' + w, info })).filter(i => !have.has(i.w));
    items.forEach(i => have.add(i.w));
    p.sets.push({ id, name, icon, items });
  };
  mk('flaggor-terr-fr', 'Flaggor: franska utomeuropeiska områden', '🇫🇷', [
    ['Guadeloupe', 'Guadeloupe', 'Franskt utomeuropeiskt departement i Karibien; huvudort Basse-Terre. Oftast hissas den franska trikoloren, den lokala flaggan har en sol.'],
    ['Martinique', 'Martinique', 'Franskt utomeuropeiskt departement i Karibien; huvudort Fort-de-France. Utöver trikoloren används en lokal ormflagga.'],
    ['Franska Guyana', 'French_Guiana', 'Franskt departement i Sydamerika; huvudort Cayenne. Flaggan är grön och gul i diagonal delning med en röd stjärna.'],
    ['Réunion', 'Réunion', 'Franskt utomeuropeiskt departement i Indiska oceanen; huvudort Saint-Denis. Den lokala flaggan Lo Mahavéli föreställer vulkanen Piton de la Fournaise.'],
    ['Mayotte', 'Mayotte', 'Franskt utomeuropeiskt departement i Komorerna; huvudort Mamoudzou. Flaggan har departementets vapen med två sjöhästar.'],
    ['Saint-Pierre och Miquelon', 'Saint-Pierre_and_Miquelon', 'Franskt öområde utanför Kanadas kust; huvudort Saint-Pierre. Flaggan visar ett segelfartyg och regionala symboler.'],
    ['Saint-Barthélemy', 'Saint_Barthélemy', 'Fransk kollektivitet i Karibien; huvudort Gustavia. Flaggan visar öns vapen med tre fleur-de-lis.'],
    ['Saint-Martin (franska delen)', 'the_Collectivity_of_Saint_Martin', 'Fransk kollektivitet i Karibien; huvudort Marigot. Flaggan visar öns vapen.'],
    ['Wallis och Futuna', 'Wallis_and_Futuna', 'Franskt kollektiv i Stilla havet; huvudort Mata-Utu. Flaggan är röd med en fransk trikolor i övre vänstra hörnet och fyra vita trianglar.'],
    ['Franska Polynesien', 'French_Polynesia', 'Franskt utomeuropeiskt land i Stilla havet; huvudort Papeete. Röd–vit–röd med en kanot med människor under en sol.'],
    ['Nya Kaledonien', 'New_Caledonia', 'Fransk särskild kollektivitet i Stilla havet; huvudort Nouméa. Sedan 2010 hissas både trikoloren och den blå–röd–gröna Kanak-flaggan med gul skiva.'],
    ['Franska sydpolsterritorierna (TAAF)', 'the_French_Southern_and_Antarctic_Lands', 'Franskt territorium i södra Indiska oceanen och Antarktis; förvaltningen sitter på Réunion. Vit flagga med trikolor i hörnet och områdets emblem.'],
  ]);
  mk('flaggor-terr-uk', 'Flaggor: brittiska områden', '🇬🇧', [
    ['Anguilla', 'Anguilla', 'Brittiskt territorium i Karibien; huvudort The Valley. Blå flagga med tre delfiner i en cirkel på vit botten.'],
    ['Bermuda', 'Bermuda', 'Brittiskt territorium i Atlanten; huvudstad Hamilton. Röd flagga med en röd lejonsköld som visar ett skeppsbrott.'],
    ['Brittiska Jungfruöarna', 'the_British_Virgin_Islands', 'Brittiskt territorium i Karibien; huvudort Road Town. Blå flagga med en kvinna i vitt och elva lampor.'],
    ['Caymanöarna', 'the_Cayman_Islands', 'Brittiskt territorium i Karibien; huvudort George Town. Blå flagga med vapen, ett lejon och en sköld med tre stjärnor.'],
    ['Falklandsöarna', 'the_Falkland_Islands', 'Brittiskt territorium i sydvästra Atlanten; huvudort Stanley. Blå flagga med ett får på vapnet och ett fartyg med namnet Desire.'],
    ['Gibraltar', 'Gibraltar', 'Brittiskt territorium på den iberiska halvön; huvudort Gibraltar. Vitt över rött med en röd borg och en gyllene nyckel.'],
    ['Montserrat', 'Montserrat', 'Brittiskt territorium i Karibien; huvudort de facto Brades (Plymouth övergavs efter vulkanutbrott). Blå flagga med en kvinna med harpa och ett kors.'],
    ['Pitcairnöarna', 'the_Pitcairn_Islands', 'Brittiskt territorium i Stilla havet; huvudort Adamstown. Blå flagga med områdets vapen.'],
    ['Sankt Helena', 'Saint_Helena', 'Brittiskt territorium i Sydatlanten; huvudort Jamestown. Blå flagga med öns vapen.'],
    ['Ascension', 'Ascension_Island', 'Del av det brittiska territoriet Sankt Helena, Ascension och Tristan da Cunha; huvudort Georgetown. Blå flagga med öns vapen.'],
    ['Tristan da Cunha', 'Tristan_da_Cunha', 'Del av det brittiska territoriet Sankt Helena, Ascension och Tristan da Cunha; huvudort Edinburgh of the Seven Seas. Blå flagga med öns vapen.'],
    ['Sydgeorgien och Sydsandwichöarna', 'South_Georgia_and_the_South_Sandwich_Islands', 'Brittiskt territorium i Sydatlanten; förvaltningen sitter vid King Edward Point. Blå flagga med områdets vapen.'],
    ['Turks- och Caicosöarna', 'the_Turks_and_Caicos_Islands', 'Brittiskt territorium i Karibien; huvudort Cockburn Town. Blå flagga med en sköld med en snäcka, en hummer och en kaktus.'],
    ['Akrotiri och Dhekelia', 'Akrotiri_and_Dhekelia', 'Brittiska militärbaser på Cypern; förvaltningen sitter i Episkopi. Officiellt används Union Jack.'],
    ['Brittiska territoriet i Indiska oceanen', 'the_British_Indian_Ocean_Territory', 'Brittiskt territorium (Chagosöarna); huvudort Camp Justice på Diego Garcia. Flaggan har vågiga blå och vita band och en palm under en kronad Union Jack.'],
    ['Brittiska Antarktis', 'the_British_Antarctic_Territory', 'Brittiskt territorium på Antarktis utan fast befolkning; förvaltas från Storbritannien (Rothera är största forskningsstationen). Blå flagga med Union Jack och områdets vapen.'],
    ['Jersey', 'Jersey', 'Brittisk kronbesittning; huvudort Saint Helier. Vit flagga med rött diagonalt kors och ett vapen med krona.'],
    ['Guernsey', 'Guernsey', 'Brittisk kronbesittning; huvudort Saint Peter Port. Vit flagga med rött kors och ett gyllene kors.'],
    ['Isle of Man', 'the_Isle_of_Man', 'Brittisk kronbesittning; huvudort Douglas. Röd flagga med tre ben (Triskelion).'],
  ]);
  mk('flaggor-terr-usa', 'Flaggor: amerikanska territorier', '🇺🇸', [
    ['Puerto Rico', 'Puerto_Rico', 'Amerikanskt territorium i Karibien; huvudstad San Juan. Fem röda och vita band med en blå triangel och en vit stjärna.'],
    ['Amerikanska Jungfruöarna', 'the_United_States_Virgin_Islands', 'Amerikanskt territorium i Karibien; huvudstad Charlotte Amalie. Vit flagga med en örn och bokstäverna V och I.'],
    ['Guam', 'Guam', 'Amerikanskt territorium i Stilla havet; huvudstad Hagåtña. Mörkblå flagga med röd kant och ett kustlandskap med en kanot och en palm.'],
    ['Nordmarianerna', 'the_Northern_Mariana_Islands', 'Amerikanskt samväldesområde i Stilla havet; huvudort Saipan. Blå flagga med en vit stjärna på en latte-sten.'],
    ['Amerikanska Samoa', 'American_Samoa', 'Amerikanskt territorium i Stilla havet; huvudort Pago Pago. Blå, vit och röd med en örn.'],
  ]);
  mk('flaggor-terr-nl-dk-no', 'Flaggor: nederländska, danska och norska områden', '🌷', [
    ['Aruba', 'Aruba', 'Nederländskt land inom kungariket i Karibien; huvudstad Oranjestad. Ljusblå flagga med en röd fyruddig stjärna.'],
    ['Curaçao', 'Curaçao', 'Nederländskt land inom kungariket i Karibien; huvudstad Willemstad. Blå flagga med gult band och två vita stjärnor.'],
    ['Sint Maarten', 'Sint_Maarten', 'Nederländskt land inom kungariket i Karibien; huvudstad Philipsburg. Röd och blå med en vit triangel och öns vapen.'],
    ['Bonaire', 'Bonaire', 'Särskild nederländsk kommun i Karibien; huvudort Kralendijk. Flaggan har en sexuddig stjärna och ett kompassmotiv.'],
    ['Sint Eustatius', 'Sint_Eustatius', 'Särskild nederländsk kommun i Karibien; huvudort Oranjestad. Flaggan visar öns symboler.'],
    ['Saba', 'Saba_(island)', 'Särskild nederländsk kommun i Karibien; huvudort The Bottom. Flaggan har en stjärna.'],
    ['Grönland', 'Greenland', 'Danskt självstyrt område; huvudstad Nuuk. Vit över röd med en röd och vit cirkel.'],
    ['Färöarna', 'the_Faroe_Islands', 'Danskt självstyrt område; huvudstad Tórshavn. Vit botten med ett rött kors kantat i blått (Merkið).'],
  ]);
  mk('flaggor-terr-oceanien', 'Flaggor: australiska och nyzeeländska områden', '🏝️', [
    ['Norfolkön', 'Norfolk_Island', 'Australiskt territorium i Stilla havet; huvudort Kingston. Grön–vit–grön med en norfolktall i mitten.'],
    ['Julön', 'Christmas_Island', 'Australiskt territorium i Indiska oceanen; huvudort Flying Fish Cove. Flaggan har en gul fågel och en karta över ön.'],
    ['Kokosöarna', 'the_Cocos_(Keeling)_Islands', 'Australiskt territorium i Indiska oceanen; huvudort West Island. Grön flagga med en palm, ett sydkors och en halvmåne.'],
    ['Tokelau', 'Tokelau', 'Nyzeeländskt territorium i Stilla havet; saknar ensam huvudstad (varje atoll har egen centralort). Blå flagga med en gul kanot och fyra stjärnor.'],
    ['Cooköarna', 'the_Cook_Islands', 'Självstyrande i fri association med Nya Zeeland; huvudort Avarua. Blå flagga med 15 vita stjärnor i en cirkel och en Union Jack.'],
    ['Niue', 'Niue', 'Självstyrande i fri association med Nya Zeeland; huvudort Alofi. Gul flagga med en Union Jack med fyra gula stjärnor och en blå cirkel.'],
  ]);
  mk('flaggor-terr-ovrigt', 'Flaggor: specialområden i Asien, Europa och Latinamerika', '🗺️', [
    ['Hongkong', 'Hong_Kong', 'Särskild administrativ region i Kina; huvudort Victoria (ingen officiell huvudstad). Röd flagga med en vit orkidéblomma.'],
    ['Macao', 'Macau', 'Särskild administrativ region i Kina; saknar officiell huvudstad (Macao stad). Grön flagga med en lotus, en bro och fem stjärnor.'],
    ['Åland', 'Åland', 'Självstyrande landskap i Finland; huvudstad Mariehamn. Blå flagga med rött kors kantat i gult.'],
    ['Ceuta', 'Ceuta', 'Spansk autonom stad på Nordafrikas kust; huvudort Ceuta. Flaggan visar stadens vapen.'],
    ['Madeira', 'Madeira', 'Portugisisk autonom region; huvudstad Funchal. Blå–gul–blå lodrätt med ett rött kors i Kristi orden.'],
    ['Azorerna', 'the_Azores', 'Portugisisk autonom region; huvudstad Ponta Delgada. Blå och vit flagga med en hök och nio stjärnor.'],
    ['Kanarieöarna', 'the_Canary_Islands', 'Spansk autonom region; huvudstäder Santa Cruz de Tenerife och Las Palmas. Vit–blå–gul lodrätt.'],
    ['Påskön', 'Easter_Island', 'Särskilt territorium i Chile; huvudort Hanga Roa. Flaggan är vit med en röd reimiro-symbol.'],
    ['Zanzibar', 'Zanzibar', 'Halvautonomt område i Tanzania; huvudstad Zanzibar stad. Blå–svart–grön med en tanzaniansk flagga i hörnet.'],
  ]);
  mk('flaggor-terr-omstridda', 'Flaggor: omstridda och delvis erkända områden', '⚖️', [
    ['Taiwan', 'Taiwan', 'Omstridd: styrs självständigt men Kina gör anspråk; huvudstad Taipei. Röd botten med en blå kanton med en vit sol.'],
    ['Palestina', 'Palestine', 'Omstridd stat som erkänns av många länder men inte alla; huvudort de facto Ramallah (Jerusalem utropat). Svart–vit–grön med en röd triangel.'],
    ['Kosovo', 'Kosovo', 'Omstridd: självständigt sedan 2008 men Serbien och andra erkänner det inte; huvudstad Pristina. Blå flagga med en gyllene karta och sex stjärnor.'],
    ['Västsahara', 'Western_Sahara', 'Omstridd, till stor del kontrollerat av Marocko; huvudort Laâyoune. Den sahariska flaggan är svart–vit–grön med en röd triangel, halvmåne och stjärna.'],
    ['Somaliland', 'Somaliland', 'Omstridd: självutropat sedan 1991 från Somalia; huvudstad Hargeisa. Grön–vit–röd med den muslimska trosbekännelsen och en svart stjärna.'],
    ['Nordcypern', 'Northern_Cyprus', 'Omstridd: bara Turkiet erkänner staten; huvudstad Nordnicosia. Vit flagga med röda band och en halvmåne och stjärna.'],
    ['Abchazien', 'Abkhazia', 'Omstridd: erkänt av Ryssland och några få länder men inte av Georgien; huvudstad Sukhumi. Gröna och vita band med en öppen handflata och sju stjärnor.'],
    ['Sydossetien', 'South_Ossetia', 'Omstridd: erkänt av Ryssland och några få länder men inte av Georgien; huvudstad Tskhinvali. Vit–röd–gul.'],
    ['Transnistrien', 'Transnistria', 'Omstridd: separatistrepublik i Moldavien utan bred erkännande; huvudstad Tiraspol. Röd flagga med grönt band och hammare och skära.'],
  ]);
})();
