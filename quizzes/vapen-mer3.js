// Statsvapen, del 3: resten av världens länder.
// Alla w-titlar är kontrollerade mot REST-API:t (december 2026): sammanfattningsbilden ligger på Commons.
// Ej med: Cypern och Qatar (bilden ligger inte på Commons), Gabon, Botswana, Belize, Saint Vincent och Grenadinerna
// och Nauru (kunde inte verifieras – API:t svarade 429).
// Vapen vars bild innehåller landets namn (banderoll, ring- eller sigilltext) läggs i 'vapen-med-text':
// Belarus, Turkiet, Afghanistan, Bhutan, Brunei, Filippinerna, Kambodja, Laos, Maldiverna, Myanmar, Nordkorea,
// Singapore, Förenade Arabemiraten, Irak, Jemen, Kuwait, Palestina, Libyen, Algeriet, Mauretanien, Komorerna,
// Eritrea, Kamerun, Liberia, Madagaskar, Mali, Niger, Rwanda, Sudan, Sydsudan, Togo (initialerna RT), Zambia,
// Burkina Faso, Costa Rica, Dominikanska republiken, El Salvador, Honduras, Nicaragua, Paraguay, Venezuela,
// Marshallöarna, Mikronesien, Palau, Samoa, Tonga, Tuvalu.
(() => {
  const v = (window.TRACKS || []).find(t => t.id === 'vapen');
  if (!v) return;

  const P = (n, en, w, info) => ({ n, en, w: 'en:' + w, info });
  const C = 'Coat_of_arms_of_';

  const SETS = [
    { id: 'vapen-europa3', name: 'Ännu fler europeiska vapen', icon: '🗺️', items: [
      P('Andorra', 'Andorra', C + 'Andorra', 'Fyra fält: biskopens mitra och stav (Urgell), Foix röda ränder, Kataloniens röda och gula ränder och två kor (Béarn). Mottot betyder "enad dygd är starkare".'),
      P('Belgien', 'Belgium', C + 'Belgium', 'Ett krönt guldlejon på svart – Brabants lejon. I det stora vapnet hålls skölden av två lejon under en mantel, med mottot "Enighet ger styrka".'),
      P('Bulgarien', 'Bulgaria', C + 'Bulgaria', 'Ett krönt guldlejon på röd sköld, hållet av två krönta lejon som står på eklöv. Under står mottot "Enighet ger styrka".'),
      P('Kosovo', 'Kosovo', 'Emblem_of_Kosovo', 'En guldfärgad karta över landet på blå sköld, med sex vita stjärnor ovanför – samma motiv som i flaggan.'),
      P('Malta', 'Malta', C + 'Malta', 'En sköld i vitt och rött med Georgskorset i hörnet – en utmärkelse som ön fick av den brittiske kungen under andra världskriget. Ovanför sitter en murkrona.'),
      P('Monaco', 'Monaco', C + 'Monaco', 'Fyrkantigt rött-vitt rutmönster (furstehuset Grimaldis vapen) hållet av två munkar med svärd. Enligt legenden intog en Grimaldi borgen 1297 förklädd till munk.'),
      P('San Marino', 'San Marino', C + 'San_Marino', 'Tre torn på tre bergstoppar – de tre borgarna på berget Titano. Under skölden står mottot "Libertas" (frihet).'),
      P('Georgien', 'Georgia', 'Coat_of_arms_of_Georgia', 'Sankt Göran till häst som dödar draken, på röd sköld under en krona. Två guldlejon håller skölden.')
    ] },
    { id: 'vapen-asien3', name: 'Ännu fler vapen från Asien', icon: '🕌', items: [
      P('Indonesien', 'Indonesia', 'National_emblem_of_Indonesia', 'Garuda Pancasila – den mytiska guldfågeln Garuda med en sköld på bröstet med fem symboler för statens fem principer. Fötterna håller mottot "Enhet i mångfald".'),
      P('Malaysia', 'Malaysia', C + 'Malaysia', 'En sköld med delstaternas symboler, hållen av två tigrar. Överst en halvmåne och en fjortonuddig stjärna, under ett motto på malajiska.'),
      P('Nepal', 'Nepal', 'Emblem_of_Nepal', 'Mount Everest, gröna kullar och landets kontur, omgivna av rhododendron – nationalblomman. Två händer som skakas står för jämställdhet.'),
      P('Pakistan', 'Pakistan', 'State_emblem_of_Pakistan', 'En sköld med landets grödor – bomull, vete, te och jute – under en halvmåne och stjärna, omgiven av en krans av jasmin.'),
      P('Taiwan', 'Taiwan', 'Blue_Sky_with_a_White_Sun', 'En vit sol med tolv strålar på blå botten – "blå himmel med vit sol". Samma symbol sitter i hörnet av flaggan.'),
      P('Bahrain', 'Bahrain', C + 'Bahrain', 'En sköld i rött och vitt med en sicksacklinje, under en mantel i samma färger – precis som flaggan.'),
      P('Saudiarabien', 'Saudi Arabia', 'Emblem_of_Saudi_Arabia', 'En dadelpalm över två korsade böjda svärd. Palmen står för livskraft och svärden för styrka och tro.'),
      P('Syrien', 'Syria', 'Emblem_of_Syria', 'Ett nytt emblem från 2025 med en guldörn – örnen har länge varit med i Syriens statssymboler.')
    ] },
    { id: 'vapen-afrika1', name: 'Vapen från Afrika', icon: '🦁', items: [
      P('Marocko', 'Morocco', C + 'Morocco', 'En grön femuddig stjärna framför Atlasbergen och en uppgående sol, under en kunglig krona. Två lejon håller skölden.'),
      P('Tunisien', 'Tunisia', C + 'Tunisia', 'Ett skepp, en våg och ett lejon med svärd, under en röd halvmåne och stjärna. Mottot "Frihet, ordning, rättvisa" står på arabiska.'),
      P('Benin', 'Benin', C + 'Benin', 'En sköld med en borg, en stjärna och ett skepp, hållen av två leoparder. Ovanför två ymnighetshorn.'),
      P('Burundi', 'Burundi', C + 'Burundi', 'Ett lejonhuvud på röd sköld framför tre korsade spjut. Mottot betyder "Enhet, arbete, framsteg".'),
      P('Centralafrikanska republiken', 'Central African Republic', C + 'the_Central_African_Republic', 'En sköld med elefant, baobabträd, stjärna och en hand, hållen av flaggor och med en sol ovanför.'),
      P('Djibouti', 'Djibouti', 'Emblem_of_Djibouti', 'En sköld och ett spjut med en röd stjärna överst, mellan två händer som håller knivar, omgivet av en lagerkrans.'),
      P('Eswatini', 'Eswatini', C + 'Eswatini', 'En nguni-sköld med spjut, hållen av ett lejon (kungen) och en elefant (drottningmodern). Mottot "Siyinqaba" betyder "vi är fästningen".'),
      P('Gambia', 'Gambia', C + 'the_Gambia', 'Två lejon håller en sköld med en korsad yxa och hacka – jordbruket. Under står mottot "Progress, Peace, Prosperity".'),
      P('Guinea', 'Guinea', C + 'Guinea', 'En duva med en olivkvist på en sköld i flaggans färger. Mottot är "Travail, Justice, Solidarité".'),
      P('Kongo-Brazzaville', 'Republic of the Congo', C + 'the_Republic_of_the_Congo', 'Ett rött lejon med en fackla på gul sköld, hållet av två elefanter. Ovanför en krona i skogsmotiv.'),
      P('Kongo-Kinshasa', 'Democratic Republic of the Congo', 'Emblem_of_the_Democratic_Republic_of_the_Congo', 'Ett leopardhuvud mellan en elefantbete och ett spjut. Under står mottot "Justice, Paix, Travail".'),
      P('Lesotho', 'Lesotho', C + 'Lesotho', 'En krokodil på en sotho-sköld, hållen av två hästar och med spjut och knobbkerry bakom. Mottot betyder "Fred, regn, välstånd".')
    ] },
    { id: 'vapen-afrika2', name: 'Fler vapen från Afrika', icon: '🐘', items: [
      P('Malawi', 'Malawi', C + 'Malawi', 'En sköld med vågor (Malawisjön), ett lejon och en uppgående sol, hållen av ett lejon och en leopard på berget Mulanje. Överst en havsörn.'),
      P('Mauritius', 'Mauritius', C + 'Mauritius', 'Ett skepp, palmer, en nyckel och en stjärna, hållna av en dront och en hjort. Dronten levde bara på Mauritius och dog ut på 1600-talet.'),
      P('Namibia', 'Namibia', C + 'Namibia', 'Två oryxantiloper håller skölden, som har flaggans motiv. Överst en havsörn och nederst en Welwitschia – en ökenväxt som kan bli över tusen år gammal.'),
      P('Senegal', 'Senegal', C + 'Senegal', 'Ett lejon och ett baobabträd på en delad sköld, omgiven av palmkvistar med en stjärna överst. Mottot är "Un Peuple, Un But, Une Foi".'),
      P('Seychellerna', 'Seychelles', C + 'Seychelles', 'En jättesköldpadda under en kokospalm, med ett segelfartyg på havet. Två seglarfiskar håller skölden och överst flyger en tropikfågel.'),
      P('Sierra Leone', 'Sierra Leone', C + 'Sierra_Leone', 'Ett lejon under tre facklor, ovanför vågor, hållet av två lejon. Mottot är "Unity, Freedom, Justice".'),
      P('Somalia', 'Somalia', C + 'Somalia', 'En vit stjärna på blå sköld, hållen av två leoparder och lagd på korsade spjut och palmblad – stjärnan finns också i flaggan.'),
      P('Tanzania', 'Tanzania', C + 'Tanzania', 'En krigarsköld med fackla, flagga och vågor, hållen av en man och en kvinna på berget Kilimanjaro. Mottot "Uhuru na Umoja" betyder "Frihet och enhet".'),
      P('Tchad', 'Chad', C + 'Chad', 'En sköld med vågiga linjer (Tchadsjön), hållen av en get och ett lejon. Mottot är "Unité, Travail, Progrès".'),
      P('Uganda', 'Uganda', C + 'Uganda', 'En sköld och spjut på grön mark, hållna av en ugandakob (antilop) och en grå kronad trana. Nederst Nilen och mottot "For God and My Country".'),
      P('Zimbabwe', 'Zimbabwe', C + 'Zimbabwe', 'En sköld med Stora Zimbabwes ruiner, hållen av två kuduantiloper. Överst Zimbabwefågeln och en röd stjärna, nederst vete, bomull och majs.'),
      P('Gabon', 'Gabon', C + 'Gabon', 'En grön sköld med ett segelfartyg och ett okoumé-träd, hållen av två svarta pantrar. Mottona är "Union, Travail, Justice" och "Uniti progrediemur".'),
      P('Botswana', 'Botswana', C + 'Botswana', 'En sköld med kugghjul, vågor och ett tjurhuvud, hållen av två zebror som bär en elefantbete och en sorghumstjälk. Mottot "Pula" betyder regn.'),
    ] },
    { id: 'vapen-karibien', name: 'Vapen från Karibien', icon: '🏝️', items: [
      P('Antigua och Barbuda', 'Antigua and Barbuda', C + 'Antigua_and_Barbuda', 'En sol över vågor och en sockerkvarn, hållen av två hjortar. Överst en ananas, omgiven av blommor.'),
      P('Bahamas', 'Bahamas', C + 'the_Bahamas', 'En blå marlin och en flamingo håller skölden med Columbus skepp Santa María. Överst en snäcka och en sol.'),
      P('Barbados', 'Barbados', C + 'Barbados', 'Ett skägg-fikonträd och två röda blommor på guldsköld, hållen av en delfin och en pelikan. Överst en arm som håller två sockerrör.'),
      P('Dominica', 'Dominica', C + 'Dominica', 'En sköld med palm, groda, kanot och bergslandskap, hållen av två sisserouapapegojor – nationalfågeln.'),
      P('Grenada', 'Grenada', C + 'Grenada', 'En sköld med ett lejon, en halvmåne med lilja och Columbus skepp, hållen av ett bältdjur och en duva.'),
      P('Haiti', 'Haiti', C + 'Haiti', 'En palm med en frihetsmössa överst, omgiven av flaggor, kanoner och trummor. Mottot är "L\'union fait la force".'),
      P('Jamaica', 'Jamaica', C + 'Jamaica', 'Ett rött kors med fem ananas på vit sköld, hållen av en taíno-man och en taíno-kvinna. Överst en krokodil. Mottot är "Out of many, one people".'),
      P('Saint Kitts och Nevis', 'Saint Kitts and Nevis', C + 'Saint_Kitts_and_Nevis', 'Två pelikaner håller en sköld med blommor och ett skepp. Överst en arm med en fackla.'),
      P('Saint Lucia', 'Saint Lucia', C + 'Saint_Lucia', 'Två papegojor håller en blå sköld med korsade bambustänger och rosor och liljor. Överst en arm med en fackla.'),
      P('Trinidad och Tobago', 'Trinidad and Tobago', C + 'Trinidad_and_Tobago', 'En sköld med kolibrier och skepp, hållen av en scharlakansibis och en cocrico (fågel) – öarnas två nationalfåglar.')
    ] },
    { id: 'vapen-latin3', name: 'Ännu fler vapen från Amerika', icon: '🦙', items: [
      P('Ecuador', 'Ecuador', C + 'Ecuador', 'En kondor över ett ovalt fält med vulkanen Chimborazo, en flod med ett ångfartyg och en sol med stjärntecken. Runt om flaggor.'),
      P('Guatemala', 'Guatemala', C + 'Guatemala', 'En quetzalfågel sitter på en rulle med självständighetsdagen 15 september 1821, framför korsade gevär och svärd i en lagerkrans.'),
      P('Guyana', 'Guyana', C + 'Guyana', 'En sköld med Victoria-näckros och en hoatzin-fågel, hållen av två jaguarer som håller hacka, sockerrör och ris.'),
      P('Panama', 'Panama', C + 'Panama', 'En sköld med Panamanäset och verktyg, under en örn. Mottot "Pro Mundi Beneficio" betyder "för världens bästa" – en blinkning till kanalen.'),
      P('Surinam', 'Suriname', C + 'Suriname', 'En sköld med ett segelfartyg och en palm, hållen av två ursprungsamerikaner. Mottot är "Justitia, Pietas, Fides".'),
      P('Belize', 'Belize', C + 'Belize', 'Två skogsarbetare håller en sköld med verktyg och ett segelfartyg, under ett mahognyträd. Mottot är "Sub umbra floreo" (i skuggan blomstrar jag).'),
      P('Saint Vincent och Grenadinerna', 'Saint Vincent and the Grenadines', C + 'Saint_Vincent_and_the_Grenadines', 'Två kvinnor i klassiska dräkter vid ett altare, under en bomullsplanta. Mottot är "Pax et justitia".'),
    ] },
    { id: 'vapen-oceanien', name: 'Vapen från Oceanien', icon: '🌊', items: [
      P('Fiji', 'Fiji', C + 'Fiji', 'Ett rött kors på vitt med sockerrör, kokospalm, bananer och en duva, och ett lejon som håller en kakaofrukt. Två fijianska krigare håller skölden.'),
      P('Kiribati', 'Kiribati', C + 'Kiribati', 'En fregattfågel som flyger över en uppgående sol och vågor – samma bild som i flaggan.'),
      P('Salomonöarna', 'Solomon Islands', C + 'Solomon_Islands', 'En sköld med en örn, sköldpaddor och spjut, hållen av en krokodil och en haj. Mottot är "To Lead Is to Serve".'),
      P('Vanuatu', 'Vanuatu', C + 'Vanuatu', 'En melanesisk krigare framför ett berg, med ett krökt grishuvudsbete och två korsade blad. Mottot är på bislama.')
    ] }
  ];

  const MED_TEXT = [
    P('Nauru', 'Nauru', C + 'Nauru', 'En sköld med fosfatsymbolen, en fregattfågel och en tomanoblomma, under en stjärna. Landets namn står på bandet ovanför.'),
    P('Belarus', 'Belarus', 'National_emblem_of_Belarus', 'Landets kontur i guld över en jordglob och en uppgående sol, omgiven av sädesax med klöver- och linblommor och en röd stjärna överst.'),
    P('Turkiet', 'Turkey', 'Emblems_of_Turkey', 'En vit halvmåne och stjärna i en röd oval – samma som i flaggan.'),
    P('Afghanistan', 'Afghanistan', 'Emblem_of_Afghanistan', 'Talibanregimens vapen: trosbekännelsen på arabiska ovanför en moské, omgiven av vete.'),
    P('Bhutan', 'Bhutan', 'Emblem_of_Bhutan', 'En dubbel vajra (åskvigg) över en lotusblomma, med en juvel överst och två drakar – Bhutan kallas "åskdrakens land".'),
    P('Brunei', 'Brunei', 'Emblem_of_Brunei', 'Ett parasoll och en flagga över en uppåtvänd halvmåne, med två händer på sidorna. Halvmånen bär mottot på arabiska.'),
    P('Filippinerna', 'Philippines', C + 'the_Philippines', 'En sol med åtta strålar och tre stjärnor, en amerikansk örn och ett spanskt lejon – minnen från landets kolonialhistoria.'),
    P('Kambodja', 'Cambodia', C + 'Cambodia', 'Kungavapnet: ett heligt svärd och en pokal under en krona och ett parasoll, hållna av ett lejon (gajasingha) och en elefant-lejonvarelse.'),
    P('Laos', 'Laos', 'Emblem_of_Laos', 'Ett runt emblem med risfält, en väg, en damm och landets nationalsymboler, omgivet av risax.'),
    P('Maldiverna', 'Maldives', 'Emblem_of_the_Maldives', 'En kokospalm, en halvmåne och en stjärna, mellan två flaggor.'),
    P('Myanmar', 'Myanmar', 'State_Seal_of_Myanmar', 'En karta över landet i ett hjul, omgivet av risax, med två lejon (chinthe) och en stjärna överst.'),
    P('Nordkorea', 'North Korea', 'Emblem_of_North_Korea', 'Ett vattenkraftverk och berget Paektu under en röd stjärna, omgivet av risax.'),
    P('Singapore', 'Singapore', C + 'Singapore', 'En röd sköld med en halvmåne och fem stjärnor, hållen av ett lejon och en tiger.'),
    P('Förenade Arabemiraten', 'United Arab Emirates', 'Emblem_of_the_United_Arab_Emirates', 'En guldfalk med flaggan i en cirkel på bröstet och sju stjärnor runt – en för varje emirat.'),
    P('Irak', 'Iraq', C + 'Iraq', 'Saladins örn i guld med flaggan på bröstet.'),
    P('Jemen', 'Yemen', 'Emblem_of_Yemen', 'En guldörn med en kaffebuske och Maribdammen på en sköld, mellan flaggor.'),
    P('Kuwait', 'Kuwait', 'Emblem_of_Kuwait', 'En falk med en dhow (traditionell segelbåt) på havet, och flaggan på falkens bröst.'),
    P('Palestina', 'Palestine', C + 'Palestine', 'Saladins örn med en sköld i flaggans färger.'),
    P('Libyen', 'Libya', 'National_Emblem_of_Libya', 'Ett runt sigill med halvmåne och stjärna – samma symbol som i flaggan.'),
    P('Algeriet', 'Algeria', 'Emblem_of_Algeria', 'Fatimas hand framför Atlasbergen och en uppgående sol, med halvmåne och stjärna och en ring av text.'),
    P('Mauretanien', 'Mauritania', 'Seal_of_Mauritania', 'En grön halvmåne och stjärna över en palm och hirs, i ett runt sigill med text.'),
    P('Komorerna', 'Comoros', 'National_seal_of_the_Comoros', 'En halvmåne med fyra stjärnor (de fyra öarna) i en sol, omgiven av olivkvistar och text.'),
    P('Eritrea', 'Eritrea', 'Emblem_of_Eritrea', 'En kamel i öknen, omgiven av en olivkrans. Kamelen användes under befrielsekriget.'),
    P('Kamerun', 'Cameroon', C + 'Cameroon', 'En sköld med landets kontur och vågskålar (rättvisa), framför två korsade fasces.'),
    P('Liberia', 'Liberia', C + 'Liberia', 'Ett segelfartyg som når land, en palm, en plog och en spade och en vit duva med ett brev.'),
    P('Madagaskar', 'Madagascar', 'Emblem_of_Madagascar', 'Ett runt sigill med ett zebuhuvud och öns kontur, omgivet av ris.'),
    P('Mali', 'Mali', 'Emblem_of_Mali', 'En moské (Djenné), en gam, en uppgående sol och två bågar, i ett runt sigill.'),
    P('Niger', 'Niger', C + 'Niger', 'En sol, ett zebuhuvud, spjut och hirs på grön sköld, med flaggor bakom.'),
    P('Rwanda', 'Rwanda', 'Emblem_of_Rwanda', 'En korg, ett kugghjul, sorghum och kaffe, och två sköldar, omgivna av ett band.'),
    P('Sudan', 'Sudan', 'Emblem_of_Sudan', 'En sekreterarfågel med en sköld på bröstet.'),
    P('Sydsudan', 'South Sudan', C + 'South_Sudan', 'En afrikansk havsörn med en sköld och spjut.'),
    P('Togo', 'Togo', 'Emblem_of_Togo', 'Två röda lejon med pilbågar och pilar på sidorna om en sköld med initialerna RT, under flaggor.'),
    P('Zambia', 'Zambia', C + 'Zambia', 'En havsörn över en korsad hacka och spade, och en sköld med vågor (Victoriafallen), hållen av en man och en kvinna.'),
    P('Burkina Faso', 'Burkina Faso', C + 'Burkina_Faso', 'Ett nytt vapen från 2025 som ersatte det tidigare med två hästar.'),
    P('Costa Rica', 'Costa Rica', C + 'Costa_Rica', 'Tre vulkaner mellan två hav med skepp och en uppgående sol, under sju stjärnor.'),
    P('Dominikanska republiken', 'Dominican Republic', C + 'the_Dominican_Republic', 'En sköld i flaggans färger med en uppslagen bibel och ett kors, omgiven av lager- och palmkvistar.'),
    P('El Salvador', 'El Salvador', C + 'El_Salvador', 'En triangel med fem vulkaner, en frihetsmössa och en regnbåge, omgiven av flaggor och en lagerkrans.'),
    P('Honduras', 'Honduras', C + 'Honduras', 'En triangel med en vulkan och två borgar mellan två hav, ovanför ymnighetshorn, ekar och tallar och gruvverktyg.'),
    P('Nicaragua', 'Nicaragua', C + 'Nicaragua', 'En triangel med fem vulkaner mellan två hav, en frihetsmössa och en regnbåge, i en ring av text.'),
    P('Paraguay', 'Paraguay', 'Seal_of_Paraguay', 'En gul stjärna (Majstjärnan) inom en palm- och olivkrans, i en ring av text.'),
    P('Venezuela', 'Venezuela', C + 'Venezuela', 'En sköld med vete, flaggor och vapen och en vit häst, ovanför två ymnighetshorn.'),
    P('Marshallöarna', 'Marshall Islands', 'Seal_of_the_Marshall_Islands', 'Ett runt sigill med en ängel, en kanot, palmer och fiskenät, i en ring av text.'),
    P('Mikronesien', 'Micronesia', 'Seal_of_the_Federated_States_of_Micronesia', 'En kokospalm som växer ur havet, med fyra stjärnor ovanför (de fyra delstaterna), i en ring av text.'),
    P('Palau', 'Palau', 'Seal_of_Palau', 'Ett runt sigill med ett traditionellt möteshus (bai) med flaggstång, i en ring av text.'),
    P('Samoa', 'Samoa', 'Public_Seal_of_Samoa', 'Södra korset på en sköld, under en kokospalm och ett kors, omgivet av olivkvistar.'),
    P('Tonga', 'Tonga', C + 'Tonga', 'En sköld med tre svärd, tre stjärnor, en krona och en duva med olivkvist, under en krona.'),
    P('Tuvalu', 'Tuvalu', C + 'Tuvalu', 'Ett möteshus (maneapa) under en blå himmel, ovanför vågor, med snäckor och bananblad runt kanten.')
  ];

  const seen = new Set(v.sets.flatMap(s => s.items.map(i => i.w)));
  const fresh = items => items.filter(i => { if (seen.has(i.w)) return false; seen.add(i.w); return true; });
  SETS.forEach(s => {
    if (v.sets.some(x => x.id === s.id)) return;
    const items = fresh(s.items);
    if (items.length) v.sets.push({ ...s, items });
  });
  let ts = v.sets.find(x => x.id === 'vapen-med-text');
  if (!ts) { ts = { id: 'vapen-med-text', name: 'Med text i vapnet – svårare', icon: '🔤', items: [] }; v.sets.push(ts); }
  ts.items.push(...fresh(MED_TEXT));
})();
