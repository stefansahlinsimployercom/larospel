// Hur vet vi det? – 62 fall till över alla vetenskapliga områden (astronomi, geologi, fysik, kemi, biologi, genetik, medicin, hjärnan, psykologi, klimat, historia, språk, ekonomi, statistik, matematik, geografi, väder, energi, teknik).
// Samma format som hurvetvi.js (motor: howknow.js). Kompakt skrivsätt: k(id, ikon, namn, ledtrådar, [rätt metod, varför], [fel, varför], [fel, varför], kedja, [fråga, enhet, svar, steg], tidslinje, refs).
(() => {
  const t = (window.TRACKS || []).find(x => x.id === 'hurvetvi'); if (!t) return;
  const have = new Set(t.cases.map(c => c.id));
  const k = (id, icon, name, clues, ok, b1, b2, chain, c, timeline, refs) => {
    if (have.has(id)) return; have.add(id);
    t.cases.push({ id, icon, name, clues,
      methods: [{ t: ok[0], ok: true, why: ok[1] }, { t: b1[0], why: b1[1] }, { t: b2[0], why: b2[1] }],
      chain, calc: { q: c[0], unit: c[1], answer: c[2], tol: 0.05, steps: c[3] }, timeline, refs });
  };
  const T = ['Fråga experter och lita på dem', 'Experters åsikt är ingen mätning. Vetenskapen kräver observationer som andra kan upprepa.'];
  const G = ['Gissa utifrån vad som känns rimligt', 'Magkänsa har ofta fel i naturvetenskap – stora avstånd, tider och storlekar är långt från vardagen.'];
  const D = ['Det går inte att veta – det är bara en teori', 'I vetenskap betyder teori en väl prövad förklaring. Den stöds av många oberoende mätningar.'];

  // ASTRONOMI
  k('cepheider', '🌟', 'Hur vet vi avståndet till andra galaxer?',
    ['Vissa stjärnor, cepheider, pulserar med jämn rytm – och ju längre period, desto starkare lyser de.', 'Från två stjärnor med samma verkliga ljusstyrka ser den längre bort svagare ut.', 'I Andromedagalaxen hittade man cepheider och kunde därmed beräkna avståndet.'],
    ['Mät pulseringens period, räkna ut verklig ljusstyrka och jämför med hur svag stjärnan ser ut', 'Verklig ljusstyrka minus synlig ljusstyrka ger avståndet, eftersom ljuset avtar med kvadraten på avståndet.'], G, T,
    ['Cepheider nära oss har avstånd mätt med parallax', 'Perioden visar den verkliga ljusstyrkan', 'Jämför med ljusstyrkan vi ser i en annan galax', 'Ljusets avtagande ger avståndet'],
    ['En cepheid ser 100 gånger svagare ut än en lika stark cepheid i vår galax. Hur många gånger längre bort är den? (ljuset avtar med avståndet i kvadrat)', 'gånger', 10, ['Ljusstyrka ∝ 1 / avstånd²', '100 = avstånd² → avståndet är 10 gånger större']],
    [['1912', 'Henrietta Leavitt', 'Upptäcker sambandet mellan period och ljusstyrka'], ['1923', 'Edwin Hubble', 'Hittar cepheider i Andromeda – den ligger utanför Vintergatan'], ['2020-talet', 'Rymdteleskop', 'Avstånden preciseras med tusentals cepheider']],
    'Astronomi · Fysik');

  k('svartahal', '🕳️', 'Hur vet vi att svarta hål finns?',
    ['Stjärnor i mitten av Vintergatan svänger runt en punkt där man inte ser något, med mycket hög fart.', 'Gas som faller in mot sådana objekt blir så het att den lyser starkt i röntgen.', 'Sammanslagningar av tunga objekt har gett gravitationsvågor som stämmer med beräkningarna.'],
    ['Följ stjärnornas banor, mät massan och se att den ryms i ett litet område – och jämför med vågor och bilder', 'Banorna avslöjar en massa på miljontals solmassor inom ett område mindre än solsystemet. Inget annat känt än ett svart hål kan packa så tätt.'], G, D,
    ['Stjärnor kretsar kring en osynlig punkt', 'Banorna ger massan via gravitationslagen', 'Massan är för tät för något annat känt objekt', 'Gravitationsvågor och bilder från Event Horizon Telescope bekräftar'],
    ['Ett svart hål har radien 3 km per solmassa. Hur stor radie, i miljoner km, har ett svart hål på 4 miljoner solmassor?', 'miljoner km', 12, ['3 km · 4 000 000 = 12 000 000 km', 'Det är 12 miljoner km – ungefär 17 solradier']],
    [['1916', 'Karl Schwarzschild', 'Räknar ut lösningen i relativitetsteorin'], ['2002', 'Genzel och Ghez', 'Följer stjärnan S2 runt mitten av Vintergatan'], ['2019', 'Event Horizon Telescope', 'Första bilden av ett svart hål (galaxen M87)']],
    'Astronomi · Fysik');

  k('morkmateria', '🌌', 'Hur vet vi att det finns mörk materia?',
    ['Stjärnor långt ut i galaxer rör sig lika fort som de nära mitten – det borde de inte om bara synlig materia drog i dem.', 'Ljus från bakomliggande galaxer böjs mer än den synliga massan förklarar.', 'I kolliderande galaxhopar hamnar gravitationen på annan plats än den heta gasen.'],
    ['Jämför rörelser och ljusböjning med den synliga massan och se att det saknas mycket massa', 'Gravitationen kräver ungefär fem gånger mer massa än vi ser. Ingen vet ännu vad den består av, men effekten är uppmätt.'], G, ['Antag att Newtons lag är fel utan att testa', 'Alternativ som ändrar gravitationen prövas, men de klarar inte alla mätningar, till exempel galaxhoparna, lika bra.'],
    ['Rotationskurvor är platta', 'Ljuset böjs av osynlig massa', 'Bullet-hopen visar att massan inte är gasen', 'Kosmisk bakgrundsstrålning ger samma mängd'],
    ['Ungefär 85 % av all materia är mörk, 15 % är synlig. Hur många gånger mer mörk än synlig materia finns det?', 'gånger', 5.7, ['85 / 15 = 5,67', 'Cirka 5,7 gånger så mycket']],
    [['1933', 'Fritz Zwicky', 'Märker att galaxer i Comahopen rör sig för fort'], ['1970-talet', 'Vera Rubin', 'Mäter platta rotationskurvor i många galaxer'], ['2006', 'Bullet-hopen', 'Gravitationen och gasen hamnar på olika platser']],
    'Astronomi · Fysik');

  k('bigbang', '💥', 'Hur vet vi att universum började för 13,8 miljarder år sedan?',
    ['Galaxerna rör sig bort från oss, och de längre bort snabbare.', 'Hela himlen har en svag mikrovågsstrålning på cirka 2,7 kelvin från alla håll.', 'Universums lättaste grundämnen finns i just de proportioner som beräkningar förutsäger.'],
    ['Räkna bakåt från expansionen och kontrollera med bakgrundsstrålningen och mängden väte och helium', 'Tre oberoende bevis ger samma bild: expansion, mikrovågsstrålning och ämnenas proportioner.'], G, T,
    ['Galaxerna flyr bort – universum expanderar', 'Räknar man bakåt var allt tätt och hett', 'Då skulle en svag värmestrålning finnas kvar – den hittades', 'Väte och helium stämmer med beräkningen'],
    ['Hubblekonstanten är 70 km/s per megaparsec (1 Mpc = 3,09·10¹⁹ km). Ålder ≈ 1 / H. Hur många miljarder år blir det? (1 år ≈ 3,15·10⁷ s)', 'miljarder år', 14, ['1 / 70 s⁻¹ · 3,09·10¹⁹ = 4,4·10¹⁷ s', '4,4·10¹⁷ / 3,15·10⁷ ≈ 1,4·10¹⁰ år = 14 miljarder år']],
    [['1927', 'Georges Lemaître', 'Föreslår ett expanderande universum med begynnelse'], ['1965', 'Penzias och Wilson', 'Upptäcker bakgrundsstrålningen av en slump'], ['1992', 'COBE-satelliten', 'Mäter strålningens exakta spektrum']],
    'Astronomi · Fysik');

  k('exoplaneter', '🪐', 'Hur vet vi att andra stjärnor har planeter?',
    ['En stjärna lyser svagare en kort stund med jämna mellanrum.', 'Stjärnans ljus är omväxlande en aning rödförskjutet och blåförskjutet i takt med en period.', 'Hittills har tusentals sådana mönster hittats hos andra stjärnor.'],
    ['Mät stjärnans ljusstyrka och rörelse extremt noga och se mönster som bara en planet kan ge', 'När en planet passerar framför stjärnan skuggar den lite ljus, och dess dragning får stjärnan att vagga.'], ['Titta direkt med ett vanligt teleskop', 'Stjärnor är för långt borta och för starka – planeten drunknar. De flesta upptäcks genom indirekta effekter.'], T,
    ['Ljuset dippar regelbundet', 'Dippens djup ger planetens storlek', 'Stjärnans vaggande ger massan', 'Storlek och massa visar vilken typ av planet det är'],
    ['Planetens radie är 0,1 gånger stjärnans (som Jupiter och solen). Hur många procent av ljuset skuggas? (andel = (radieförhållande)²)', '%', 1, ['0,1² = 0,01', '0,01 = 1 % – därför krävs mycket noggranna mätningar']],
    [['1995', 'Mayor och Queloz', 'Första planeten kring en solliknande stjärna (51 Pegasi b)'], ['2009', 'Kepler-teleskopet', 'Startar jakt med transitmetoden'], ['2020-talet', 'Webb-teleskopet', 'Analyserar atmosfärer hos exoplaneter']],
    'Astronomi · Fysik');

  // GEOLOGI
  k('havsbotten', '🌊', 'Hur vet vi hur gammal havsbotten är?',
    ['Borrkärnor från havsbotten visar lager av sediment som ligger i ordning.', 'I lagren finns små skal från organismer vars arter levde under kända perioder.', 'Under sedimenten ligger basalt vars ålder går att datera radiometriskt.'],
    ['Borra ner, datera lagren med fossil och radioaktiva ämnen och jämför på många platser', 'Lager som ligger överst är yngre. Där äldsta sediment ligger direkt på basalt visar det havsbottens ålder.'], G, T,
    ['Sediment lägger sig lager på lager', 'Fossil och radiometrisk datering ger lagrens ålder', 'Basalten under visar bottnens ålder', 'Äldsta bottnar är bara cirka 180 miljoner år – haven återvinns'],
    ['Sediment växer 2 cm per 1000 år. Hur många miljoner år tar det att bilda ett 100 m tjockt lager?', 'miljoner år', 5, ['100 m = 10 000 cm', '10 000 / 2 · 1000 år = 5 000 000 år']],
    [['1968', 'Glomar Challenger', 'Börjar borra i djuphaven'], ['1970-talet', 'Borrprogrammen', 'Bekräftar att havsbotten är yngre än kontinenterna'], ['2000-talet', 'Moderna borrfartyg', 'Hämtar kärnor ända ner till jordens mantel-gräns']],
    'Geologi · Geografi');

  k('jordensinre', '🌍', 'Hur vet vi hur det ser ut inuti jorden?',
    ['Ingen har borrat djupare än 12 km, men jordens radie är 6371 km.', 'Efter jordbävningar tar sig vissa vågor genom hela jorden, men andra försvinner på andra sidan.', 'Vågornas fart ändras i hopp på bestämda djup.'],
    ['Mät jordbävningsvågor på stationer över hela världen och se hur de böjs och bromsas', 'Tvärvågor går inte genom vätska. Att de försvinner visar att yttre kärnan är flytande.'], ['Borra ända ner till mitten', 'Omöjligt – trycket och hettan skulle stoppa alla borrar långt före kärnan.'], D,
    ['Jordbävningar skickar vågor genom jorden', 'Farten ändras vid gränser mellan lager', 'Tvärvågor stoppas av flytande yttre kärna', 'Reflekterade vågor visar en fast inre kärna'],
    ['En tryckvåg går 8 km/s genom manteln, som är 2900 km tjock. Hur många sekunder tar det?', 'sekunder', 360, ['2900 / 8 = 362,5 s', 'Cirka 6 minuter']],
    [['1906', 'Richard Oldham', 'Visar att jorden har en kärna'], ['1909', 'Andrija Mohorovičić', 'Hittar gränsen mellan skorpa och mantel'], ['1936', 'Inge Lehmann', 'Upptäcker den fasta inre kärnan']],
    'Geologi · Fysik');

  k('hotspot', '🏝️', 'Hur vet vi att Hawaiiöarna ligger över en het fläck?',
    ['Hawaiiöarna bildar en rad, och ju längre nordväst, desto äldre och mer nederodd är ön.', 'Bara den sydöstligaste ön har aktiva vulkaner.', 'Raden fortsätter som undervattensberg ända till Aleuterna.'],
    ['Datera bergarten på varje ö och mät avstånden', 'Åldern ökar jämnt med avståndet – som om plattan glider över en fast källa under.'], ['Anta att varje ö är slumpmässig', 'Slumpen ger inte en rad där åldern växer jämnt. Mönstret kräver en förklaring.'], T,
    ['Öarna ligger i rad', 'Ålder ökar med avstånd', 'Plattan rör sig över en fast het punkt', 'Hastigheten stämmer med GPS-mätningar'],
    ['Kauai är 500 km från Stora Hawaii och cirka 5 miljoner år äldre. Hur många cm per år rör sig plattan?', 'cm/år', 10, ['500 km = 50 000 000 cm', '50 000 000 / 5 000 000 år = 10 cm/år (verkligheten är ca 7–10)']],
    [['1963', 'J. Tuzo Wilson', 'Föreslår hotspot-teorin'], ['1971', 'Jason Morgan', 'Förklarar den med heta mantelplymer'], ['1990-talet', 'Seismisk tomografi', 'Plymer kan avbildas under vissa hotspots']],
    'Geologi · Geografi');

  k('istider', '🧊', 'Hur vet vi att det har varit många istider?',
    ['Borrkärnor från havsbotten visar att förhållandet mellan tung och lätt syre i skal skiftar regelbundet.', 'Isen lämnar moräner, rullstensåsar och räfflade klippor över stora områden.', 'Skiftena stämmer med små förändringar i jordbanans form och jordaxelns lutning.'],
    ['Mät syreisotoper i skal och iskärnor och jämför med jordbanans cykler', 'Mer is binder lätt syre, så skalen blir tyngre. Kurvan följer jordbanans cykler.'], G, T,
    ['Spår av is finns i landskapet', 'Syreisotoper visar ismängd genom tiden', 'Cyklerna stämmer med jordbanan', 'Iskärnor bekräftar temperaturen'],
    ['Istiderna kommer ungefär var 100 000:e år. Hur många cykler ryms på 800 000 år?', 'cykler', 8, ['800 000 / 100 000 = 8', 'De senaste 800 000 åren innehåller cirka 8 cykler']],
    [['1840', 'Louis Agassiz', 'Föreslår att jorden haft istider'], ['1920', 'Milutin Milanković', 'Kopplar istider till jordbanans cykler'], ['1976', 'Hays, Imbrie och Shackleton', 'Visar cyklerna i havssediment']],
    'Geologi · Klimat');

  // FYSIK
  k('cavendish', '⚖️', 'Hur vet vi hur mycket jorden väger?',
    ['Tyngdkraften vid ytan mäts enkelt: 9,81 m/s².', 'Newton visade att kraften beror på massa och avstånd, men visste inte tyngdkonstanten.', 'Två blykulor drar i varandra så svagt att det kan mätas med en lätt vridvåg.'],
    ['Mät tyngdkonstanten G med små kulor i labbet och räkna ut jordens massa', 'När G är känt ger jordradien och tyngdaccelerationen massan direkt.'], G, T,
    ['Mät tyngdaccelerationen vid ytan', 'Mät G med en vridvåg', 'Mät jordens radie', 'Räkna ut massan'],
    ['g = G·M / r². Räkna ut M i 10²⁴ kg med g = 9,81, r = 6,371·10⁶ m och G = 6,674·10⁻¹¹.', '10²⁴ kg', 6, ['M = 9,81 · (6,371·10⁶)² / 6,674·10⁻¹¹', 'M ≈ 5,97·10²⁴ kg']],
    [['1687', 'Isaac Newton', 'Tyngdlagen'], ['1798', 'Henry Cavendish', 'Mäter jordens densitet med vridvåg'], ['Idag', 'Satelliter', 'Mäter jordens tyngdfält mycket noggrant']],
    'Fysik · Astronomi');

  k('higgs', '⚛️', 'Hur vet vi att Higgspartikeln finns?',
    ['Teorin förutsade en tung partikel som förklarar varför andra partiklar har massa.', 'Vid LHC krockar protoner med enorm energi tusentals gånger i sekunden.', 'Efter flera års data syntes en liten topp vid ungefär 125 GeV.'],
    ['Krocka partiklar, räkna sönderfallen och se om en topp är starkare än slump (fem sigma)', 'Fem sigma betyder att slumpen skulle ge så stor topp ungefär en gång på 3,5 miljoner.'], ['Bevisa den med en matematisk uträkning', 'Matematiken förutsäger, men naturen avgör. Först när experimentet fann den räknades den som bekräftad.'], T,
    ['Teorin förutsäger en partikel med viss massa', 'Man söker toppar i sönderfall', 'Två oberoende experiment, ATLAS och CMS, ser samma topp', 'Fem sigma uppnås 2012'],
    ['Higgs väger 125 GeV, en proton 0,938 GeV. Hur många gånger tyngre är Higgs?', 'gånger', 133, ['125 / 0,938 ≈ 133', 'Higgs är cirka 133 gånger tyngre än en proton']],
    [['1964', 'Englert, Brout och Higgs', 'Föreslår mekanismen'], ['2008', 'CERN', 'LHC startar'], ['2012', 'ATLAS och CMS', 'Annonserar upptäckten; Nobelpris 2013']],
    'Fysik');

  k('gravvagor', '〰️', 'Hur vet vi att gravitationsvågor finns?',
    ['Två tunga stjärnor som kretsar kring varandra tappar energi precis så snabbt som relativitetsteorin förutsäger.', 'Två gigantiska detektorer på olika platser registrerade samma signal på tiondels sekund när.', 'Signalen passade exakt formen för två svarta hål som slås ihop.'],
    ['Bygg detektorer som mäter extremt små längdskillnader och kräv samma signal på två platser', 'Samma signal vid två skilda anläggningar med rätt tidsskillnad kan inte vara lokalt brus.'], G, D,
    ['Relativitetsteorin förutsäger vågor', 'Dubbelpulsar tappar energi i takt med förutsägelsen', 'LIGO mäter en förändring mindre än en protons storlek', 'Signalen stämmer med svarta hål'],
    ['En våg ändrar längden med 10⁻²¹ gånger. Hur många 10⁻¹⁸ meter ändras en 4 km (4000 m) arm?', '10⁻¹⁸ m', 4, ['4000 m · 10⁻²¹ = 4·10⁻¹⁸ m', 'Det är mindre än en tusendels protondiameter']],
    [['1916', 'Albert Einstein', 'Förutsäger gravitationsvågor'], ['1974', 'Hulse och Taylor', 'Dubbelpulsar visar indirekt bevis'], ['2015', 'LIGO', 'Första direkta mätningen']],
    'Fysik · Astronomi');

  k('relativitet', '⏱️', 'Hur vet vi att tiden går olika fort?',
    ['Atomur på flygplan visade en liten tidsskillnad mot klockor på marken.', 'GPS-satelliternas klockor går fortare än marklockor i höjden, men långsammare på grund av farten.', 'Utan korrigering skulle GPS bli fel med flera kilometer per dygn.'],
    ['Jämför mycket noggranna klockor på olika höjder och i olika fart', 'Hafele och Keating flög atomur 1971 och mätte skillnader som stämde med relativitetsteorin.'], G, D,
    ['Teorin förutsäger tidsskillnader', 'Atomur i flygplan bekräftar', 'GPS fungerar bara om man korrigerar', 'Tiden är alltså relativ'],
    ['GPS-klockorna skulle gå 38 mikrosekunder fel per dygn. Ljuset går 300 000 km/s. Hur många km fel per dygn?', 'km', 11.4, ['38·10⁻⁶ s · 299 792 km/s ≈ 11,4 km', 'Utan korrigering driver GPS över 11 km per dygn']],
    [['1905', 'Albert Einstein', 'Särskilda relativitetsteorin'], ['1971', 'Hafele och Keating', 'Atomur ombord på flygplan'], ['1978', 'GPS', 'Första satelliterna med relativistisk korrigering']],
    'Fysik · Teknik');

  k('foton', '💡', 'Hur vet vi att ljus består av partiklar?',
    ['Ljus slår loss elektroner från metall, men bara om färgen har tillräckligt hög frekvens, hur starkt det än lyser.', 'Ljuset kommer i bestämda energipaket.', 'Samtidigt ger ljus och elektroner ränder i dubbelspalt, som vågor.'],
    ['Mät vilka elektroner som lossnar vid olika frekvens och intensitet', 'Intensitet ändrar bara antalet, frekvensen ändrar energin per elektron – det visar energipaket.'], ['Välj en av två: ljus är antingen våg eller partikel', 'Experimenten visar båda sidor. Kvantmekaniken beskriver båda i en teori.'], T,
    ['Fotoelektrisk effekt: frekvensen avgör', 'Energin kommer i paket, E = h·f', 'Dubbelspalt visar vågbeteende', 'Båda stämmer i kvantmekaniken'],
    ['Fotonenergi i eV = 1240 / våglängd i nm. Hur många eV har grönt ljus på 500 nm?', 'eV', 2.5, ['1240 / 500 = 2,48', 'Cirka 2,5 eV per foton']],
    [['1900', 'Max Planck', 'Föreslår energipaket'], ['1905', 'Albert Einstein', 'Förklarar den fotoelektriska effekten'], ['1927', 'Davisson och Germer', 'Elektroner visar vågbeteende']],
    'Fysik');

  // KEMI
  k('spektrum', '🌈', 'Hur vet vi vad stjärnor består av?',
    ['Ljuset från solen visar mörka linjer när det delas i regnbågens färger.', 'Samma linjer syns när man värmer olika ämnen i labbet – varje ämne har sitt mönster.', 'Linjerna från stjärnor visar mest väte och helium.'],
    ['Dela stjärnljuset i ett spektrum och jämför linjerna med ämnen i labbet', 'Varje grundämne tar upp eller sänder ut bestämda våglängder, ett kemiskt fingeravtryck.'], ['Skicka en rymdsond till varje stjärna', 'Stjärnor är ljusår bort. Det är ljuset som kommer hit som bär informationen.'], D,
    ['Spektrumlinjer är fingeravtryck', 'Labbet ger mönster för varje grundämne', 'Stjärnornas mönster matchas', 'Rödförskjutning ger dessutom hastigheten'],
    ['Vätelinjen 656 nm syns som 662 nm. Hastighet = c · Δλ/λ med c = 299 792 km/s. Hur snabbt rör sig stjärnan bort (km/s, avrundat)?', 'km/s', 2700, ['Δλ = 6 nm', '299 792 · 6 / 656 ≈ 2742 km/s']],
    [['1814', 'Joseph von Fraunhofer', 'Räknar linjerna i solljuset'], ['1859', 'Kirchhoff och Bunsen', 'Kopplar linjer till grundämnen'], ['1868', 'Janssen och Lockyer', 'Helium upptäcks i solen före jorden']],
    'Kemi · Astronomi');

  k('periodiska', '🧪', 'Hur vet vi att det periodiska systemet stämmer?',
    ['Ordnar man ämnena efter atomvikt upprepas egenskaperna regelbundet.', 'Det fanns tomma platser i tabellen, och Mendelejev beskrev ämnen som skulle fylla dem.', 'Ämnena hittades senare med de beskrivna egenskaperna.'],
    ['Förutsäg okända ämnens egenskaper och se om de upptäcks', 'Gallium och germanium hittades med nästan exakt de förutsagda egenskaperna – ett starkt test.'], G, T,
    ['Ämnen ordnas efter vikt', 'Mönstret upprepas', 'Luckor förutsäger nya ämnen', 'Fynden bekräftar, och atomnumret förklarar ordningen'],
    ['Mendelejev förutsade en atomvikt på 68 för eka-aluminium. Gallium väger 69,7. Hur många procent fel (av det verkliga)?', '%', 2.4, ['69,7 − 68 = 1,7', '1,7 / 69,7 ≈ 2,4 %']],
    [['1869', 'Dmitrij Mendelejev', 'Publicerar tabellen med luckor'], ['1875', 'Lecoq de Boisbaudran', 'Upptäcker gallium'], ['1913', 'Henry Moseley', 'Atomnumret förklarar ordningen']],
    'Kemi');

  k('vattenh2o', '💧', 'Hur vet vi att vatten är H₂O?',
    ['Leder man elektrisk ström genom vatten bildas två gaser.', 'Den ena gasen är dubbelt så mycket som den andra.', 'Den större mängden brinner, den mindre får en glödande sticka att flamma upp.'],
    ['Sönderdela vattnet med ström och mät volymerna av gaserna', 'Dubbelt så mycket väte som syre i volym visar förhållandet 2 till 1 för molekylen.'], T, G,
    ['Elektrolys delar vatten i två gaser', 'Volymerna är 2:1', 'Gaserna identifieras med flamtest', 'Formeln blir H₂O'],
    ['Vid elektrolys bildas 12 ml syre. Hur många ml väte bildas samtidigt?', 'ml', 24, ['Förhållande väte : syre = 2 : 1', '2 · 12 = 24 ml']],
    [['1783', 'Lavoisier', 'Visar att vatten inte är ett grundämne'], ['1800', 'Nicholson och Carlisle', 'Delar vatten med elektrisk ström'], ['1811', 'Avogadro', 'Förklarar volymförhållandet 2:1']],
    'Kemi');

  // BIOLOGI
  k('lenski', '🦠', 'Hur vet vi att evolutionen sker än i dag?',
    ['Bakterier som fått utvecklas i flaskor i decennier har blivit bättre på sin miljö.', 'En av 12 linjer lärde sig dessutom äta ett ämne (citrat) som förfäderna inte kunde.', 'Frysta prover från olika år kan startas om och jämföras.'],
    ['Följ många generationer i ett kontrollerat experiment och jämför med frysta förfäder', 'Prover från olika tid kan konkurrera mot varandra. Förändringarna ärvs.'], T, G,
    ['Dela upp en bakterie i 12 populationer', 'Låt dem utvecklas över tid', 'Jämför mot frysta förfäder', 'Ärftlig förändring syns'],
    ['Bakterierna förökar sig cirka 6,64 gånger (generationer) per dygn. Hur många år tar 75 000 generationer?', 'år', 31, ['75 000 / 6,64 ≈ 11 300 dygn', '11 300 / 365 ≈ 31 år']],
    [['1859', 'Charles Darwin', 'Naturligt urval'], ['1988', 'Richard Lenski', 'Startar experimentet'], ['2008', 'Blount och Lenski', 'Citratförmåga uppstår']],
    'Biologi');

  k('dnastruktur', '🧬', 'Hur vet vi hur DNA ser ut?',
    ['Röntgenbild av DNA-fibrer visade ett X-mönster som tyder på spiral.', 'Mängden A är alltid lika med T, och G lika med C.', 'Modellerna måste passa både bilden och måtten.'],
    ['Använd röntgendiffraktion och bygg en modell som uppfyller alla uppmätta regler', 'Bild 51 avslöjade spiralen, Chargaffs regler avslöjade baspar.'], T, G,
    ['Röntgenbilder avslöjar spiral', 'Basernas mängder avslöjar par', 'Modellen byggs så att allt stämmer', 'Senare studier bekräftar'],
    ['Ett DNA-steg (baspar) är 0,34 nm. En cell har 6,4 miljarder baspar. Hur långt (m) blir DNA uträtat?', 'm', 2.2, ['6,4·10⁹ · 0,34 nm = 2,18·10⁹ nm', '= 2,2 m – i en kärna på några µm']],
    [['1944', 'Avery m.fl.', 'DNA bär arvet'], ['1952', 'Rosalind Franklin', 'Foto 51'], ['1953', 'Watson och Crick', 'Dubbelhelixen']],
    'Biologi · Kemi');

  k('slaktskap', '🐒', 'Hur vet vi att människan är släkt med schimpansen?',
    ['Våra gener är nästan identiska, med cirka 1 % skillnad.', 'Både vi och schimpanser har samma trasiga gen för C-vitamin.', 'Samma virusrester sitter på samma ställen i våra gener.'],
    ['Jämför hela DNA-sekvenser och leta efter delade fel och virusrester', 'Delade slumpmässiga fel är bevis för en gemensam förfader.'], G, T,
    ['Sekvenser jämförs', 'Delade fel och virusrester', 'Fossil passar tidsmässigt', 'Samma släktträd från flera håll'],
    ['Genomet är 3,1 miljarder baser och skillnaden 1,2 %. Hur många miljoner baser skiljer?', 'miljoner baser', 37, ['3 100 000 000 · 0,012 = 37 200 000', 'Cirka 37 miljoner']],
    [['1859', 'Darwin', 'Gemensamma förfäder'], ['1975', 'King och Wilson', 'Protein nästan identiska'], ['2005', 'Schimpansgenomet', 'Hela sekvensen jämförs']],
    'Biologi · Genetik');

  k('tiktaalik', '🐟', 'Hur vet vi att landlevande djur kom från fiskar?',
    ['Gamla fossil visar djur med fiskfjäll men med nacke och armbågar.', 'Forskarna räknade ut vilken bergart som var rätt ålder, och letade där.', 'De hittade det förutsagda fossilet i Arktis.'],
    ['Förutsäg var övergångsfossil bör finnas och leta på rätt plats och i rätt lager', 'Fyndet av Tiktaalik på just förutsagd plats och tid är ett lyckat test.'], G, T,
    ['Fisk och landdjur finns i olika lager', 'Teorin förutsäger något mitt emellan', 'Rätt ålder och bergart väljs', 'Fossilet hittas'],
    ['Tiktaalik är 375 miljoner år, dinosaurierna dog ut för 66 miljoner år sedan. Hur många gånger längre sedan?', 'gånger', 5.7, ['375 / 66 = 5,68', 'Cirka 5,7 gånger']],
    [['2004', 'Shubin och Daeschler', 'Hittar fossilet på Ellesmereön'], ['2006', 'Nature', 'Fyndet publiceras'], ['2010', 'Polen', 'Spår av landdjur 18 miljoner år äldre']],
    'Biologi · Geologi');

  k('celler', '🔬', 'Hur vet vi att alla levande saker består av celler?',
    ['I mikroskop syns små rum i kork, växter och djur.', 'Under mikroskopet delar sig celler och bildar nya.', 'Ingen har hittat liv som inte är cell eller beroende av celler.'],
    ['Titta i mikroskop på många sorters vävnad och kolla att varje del innehåller celler', 'Många oberoende observationer av olika organismer gav slutsatsen.'], G, D,
    ['Hooke ser celler i kork', 'Leeuwenhoek ser levande encelliga', 'Schleiden och Schwann: växter och djur', 'Virchow: celler kommer från celler'],
    ['Mikroskopet förstorar 400 gånger. En cell är 25 µm. Hur stor ser den ut (mm)?', 'mm', 10, ['25 µm · 400 = 10 000 µm', '= 10 mm']],
    [['1665', 'Robert Hooke', 'Beskriver celler i kork'], ['1838', 'Schleiden och Schwann', 'Cellteorin'], ['1855', 'Rudolf Virchow', 'Celler kommer från celler']],
    'Biologi');

  k('molklocka', '⏳', 'Hur vet vi när arter delade på sig?',
    ['Skillnader i DNA mellan arter växer ungefär jämnt över tid.', 'Man kalibrerar med fossil vars ålder är känd.', 'Klockan stämmer med fossilen på många håll.'],
    ['Räkna DNA-skillnaderna och dela med mutationshastigheten', 'Tiden fås genom skillnad delat på hastighet, kalibrerat mot fossil.'], G, T,
    ['Mutationer samlas jämnt', 'Kalibrera med fossil', 'Räkna skillnader', 'Dela med hastighet'],
    ['Två arter skiljer sig 2 % i DNA. Varje linje muterar 10⁻⁹ per bas och år. Hur många miljoner år sedan delade de sig?', 'miljoner år', 10, ['Skillnad = 2 · rate · tid', '0,02 / (2·10⁻⁹) = 10⁷ år']],
    [['1962', 'Zuckerkandl och Pauling', 'Molekylär klocka föreslås'], ['1967', 'Sarich och Wilson', 'Datering av människoapor'], ['2000-talet', 'Genomik', 'Klockan finjusteras']],
    'Biologi · Genetik');

  // GENETIK
  k('mendel', '🌱', 'Hur vet vi att arv sker i enheter (gener)?',
    ['Korsar man ärtor med gula och gröna frön blir första generationen alla gula.', 'I andra generationen kommer gröna tillbaka, ungefär en av fyra.', 'Det gäller för många egenskaper.'],
    ['Korsa tusentals växter, räkna avkomma och jämför med förutsägelsen', 'Förhållandet 3:1 uppstår om arv är enheter som delas upp slumpmässigt.'], G, T,
    ['Korsa ärtor', 'Räkna i varje generation', 'Se 3:1', 'Förklara med gener'],
    ['Två Aa-föräldrar får 800 plantor. Hur många väntas visa den dominanta egenskapen (3 av 4)?', 'plantor', 600, ['800 · 3/4', '= 600']],
    [['1866', 'Gregor Mendel', 'Publicerar resultaten'], ['1900', 'De Vries m.fl.', 'Återupptäcker dem'], ['1902', 'Sutton och Boveri', 'Kromosomer bär generna']],
    'Genetik · Biologi');

  k('dnaprofil', '🔎', 'Hur vet vi att ett DNA-test pekar ut rätt person?',
    ['Vissa korta upprepningar i DNA varierar mycket mellan personer.', 'Man jämför flera sådana ställen.', 'Chansen att två slumpvisa personer matchar blir mycket liten.'],
    ['Jämför många oberoende markörer och multiplicera sannolikheterna', 'Varje extra markör minskar slumpmatch kraftigt.'], G, T,
    ['Markörer varierar', 'Jämför flera', 'Multiplicera chanserna', 'Resultatet är en matchsiffra'],
    ['10 markörer, var och en matchar slumpvis 1 av 10. 1 på hur många miljarder?', 'miljarder', 10, ['10¹⁰', '= 10 miljarder']],
    [['1984', 'Alec Jeffreys', 'DNA-fingeravtryck'], ['1988', 'Storbritannien', 'Första fällande dom med DNA'], ['1990-talet', 'Databaser', 'DNA-register']],
    'Genetik · Samhälle');

  // MEDICIN
  k('blodgrupp', '🩸', 'Hur vet vi vilka blodgrupper som är förenliga?',
    ['Blandar man blod från vissa personer klumpar det ihop sig.', 'Klumpningen följer mönster som delar in människor i grupper.', 'Transfusioner med rätt grupp fungerar.'],
    ['Blanda prov från många personer och notera vem som klumpar', 'Mönstret avslöjar antikroppar och antigener.'], G, T,
    ['Prover blandas', 'Klumpar noteras', 'Grupper A, B, AB, O', 'Transfusioner testas'],
    ['Föräldrar AO och BO. Vad är sannolikheten (%) att ett barn har blodgrupp O (OO)?', '%', 25, ['Varje förälder ger O med 1/2', '1/2 · 1/2 = 25 %']],
    [['1901', 'Karl Landsteiner', 'Upptäcker ABO'], ['1940', 'Landsteiner m.fl.', 'Rh-faktorn'], ['1950-talet', 'Blodbanker', 'Säker transfusion']],
    'Medicin · Genetik');

  k('semmelweis', '🧼', 'Hur vet vi att handtvätt räddar liv?',
    ['På en förlossningsklinik dog många fler mödrar än på en annan.', 'Efter att läkarna började tvätta händer i klorlösning föll dödligheten.', 'Läkarna kom direkt från obduktioner.'],
    ['Jämför dödlighet före och efter, och mellan avdelningar', 'Ändrade man en sak och dödligheten sjönk i takt var det ett starkt tecken.'], G, T,
    ['Jämför klinikerna', 'Ändra en sak: handtvätt', 'Mät igen', 'Bakterier förklaras senare'],
    ['Dödligheten föll från 18 % till 2 %. Hur många gånger lägre?', 'gånger', 9, ['18 / 2', '= 9']],
    [['1847', 'Ignaz Semmelweis', 'Inför handtvätt i Wien'], ['1860-talet', 'Pasteur och Lister', 'Bakterieteori'], ['1880-talet', 'Koch', 'Bakterier visas orsaka sjukdom']],
    'Medicin');

  k('rokcancer', '🚬', 'Hur vet vi att rökning orsakar lungcancer?',
    ['Lungcancer var sällsynt innan cigarettrökningen blev vanlig.', 'Rökare i stora studier fick mycket oftare cancer.', 'Ju mer man rökte, desto högre risk.'],
    ['Följ tusentals läkare över tid och jämför rökare med icke-rökare', 'Dos-respons och uppföljning över tid stärker orsakssambandet.'], ['Visa med ett enda fall', 'Enstaka fall kan alltid vara tillfälligheter. Man behöver stora grupper.'], T,
    ['Ökning över tid', 'Fall-kontrollstudier', 'Uppföljning av läkare', 'Dos-respons'],
    ['Per 1000 rökare får 20 sjukdom, per 1000 icke-rökare 1. Hur många gånger högre risk?', 'gånger', 20, ['20 / 1', '= 20']],
    [['1950', 'Doll och Hill', 'Fall-kontrollstudie'], ['1954', 'Doll och Hill', 'Läkarstudien'], ['1964', 'USA:s Surgeon General', 'Officiell rapport']],
    'Medicin · Statistik');

  // KROPPEN
  k('nervfart', '⚡', 'Hur vet vi hur snabb en nervsignal är?',
    ['Man retar en nerv i en grodmuskel och mäter hur lång tid det tar innan muskeln drar ihop sig.', 'Retar man längre bort tar det längre tid.', 'Skillnaden ger farten.'],
    ['Mät tiden vid två olika avstånd och dela avståndsskillnaden med tidsskillnaden', 'Då försvinner fördröjningen i muskeln ur räkningen.'], ['Gissa att det går i ljusets fart', 'Nerver är långsamma, mer som cykel till bil.'], T,
    ['Retning på två avstånd', 'Tidsskillnad mäts', 'Fart = sträcka / tid', 'Samma metod på människor'],
    ['En nervsignal går 30 m/s. Hur många millisekunder från hjärnan till tån (1,5 m)?', 'ms', 50, ['1,5 / 30 = 0,05 s', '= 50 ms']],
    [['1850', 'Hermann von Helmholtz', 'Mäter nervfart'], ['1952', 'Hodgkin och Huxley', 'Förklarar nervimpulsen'], ['1970-talet', 'Klinik', 'Nervledning mäts rutinmässigt']],
    'Kroppen · Fysik');

  k('hjarnfunktion', '🧠', 'Hur vet vi vad olika delar av hjärnan gör?',
    ['Personer med skada på en viss plats förlorar en viss förmåga.', 'Elektrisk stimulering under operation väcker specifika känslor eller rörelser.', 'Bildtagning (fMRI) visar vilka delar som får mer blod vid en uppgift.'],
    ['Kombinera skador, stimulering och fMRI och se om de pekar på samma plats', 'Olika metoder med olika svagheter som pekar på samma plats är starka bevis.'], G, ['Mät skallens form', 'Frenologi, att läsa karaktär ur skallformen, visade sig sakna grund.'],
    ['Skadestudier', 'Stimulering', 'fMRI', 'Samstämmiga resultat'],
    ['En fMRI-voxel är en kub på 3 mm (27 mm³). Hjärnan är 1 200 000 mm³. Hur många voxlar?', 'voxlar', 44000, ['1 200 000 / 27 ≈ 44 400', 'Cirka 44 000']],
    [['1861', 'Paul Broca', 'Talområde via patient'], ['1950-talet', 'Wilder Penfield', 'Stimulering'], ['1990-talet', 'fMRI', 'Aktivitet avbildas']],
    'Kroppen · Psykologi');

  // PSYKOLOGI
  k('minnestest', '📝', 'Hur mäter man minne?',
    ['Man får lära sig en lista och testas efter en stund.', 'Efter en kort stund minns de flesta bara omkring sju saker.', 'Delar man in i grupper minns man mer.'],
    ['Använd standardiserade listor och mät hur många som minns, i kontrollerade grupper', 'Samma test för alla gör resultaten jämförbara.'], ['Fråga folk hur bra minne de tycker de har', 'Självskattning stämmer dåligt med verkligt minne.'], T,
    ['Standardlista', 'Test efter fördröjning', 'Räkna rätt', 'Jämför grupper'],
    ['Ett telefonnummer med 10 siffror läggs i grupper om 3, 3 och 4. Hur många delar att minnas?', 'delar', 3, ['3 + 3 + 4 = 10', '3 grupper']],
    [['1885', 'Hermann Ebbinghaus', 'Glömskekurvan'], ['1956', 'George Miller', 'Sju plus minus två'], ['1970-talet', 'Baddeley', 'Arbetsminne']],
    'Psykologi');

  k('replikering', '🔁', 'Hur vet vi att psykologiska studier stämmer?',
    ['Många kända fynd kunde inte upprepas av andra.', 'Små stickprov och selektiv rapportering ger falska fynd.', 'Man startade projekt för att göra om studier.'],
    ['Upprepa studier med nya deltagare och förregistrera planen', 'Förregistrering minskar möjligheten att välja analys i efterhand.'], G, T,
    ['Upprepa', 'Räkna hur många håller', 'Förbättra metoden', 'Förregistrera'],
    ['Av 97 studier med signifikant resultat fick 35 samma resultat vid upprepning. Hur många procent?', '%', 36, ['35 / 97 ≈ 0,36', '36 %']],
    [['2011', 'Daryl Bem', 'Kontroversiell studie'], ['2015', 'Open Science Collaboration', '100 studier'], ['2020-talet', 'Förregistrering', 'Allt vanligare']],
    'Psykologi · Statistik');

  k('reaktionstid', '📏', 'Hur kan man mäta reaktionstid med en linjal?',
    ['Någon släpper en linjal och du ska fånga den så fort som möjligt.', 'Ju längre den hinner falla, desto längre är reaktionstiden.', 'Fallsträckan ger tiden.'],
    ['Mät fallsträckan och räkna ut tiden med fallformeln', 'Eftersom fallet följer s = ½·g·t² ger sträckan tiden.'], G, T,
    ['Släpp', 'Fånga', 'Mät sträcka', 'Räkna tid'],
    ['Linjalen faller 20 cm (0,2 m). t = √(2s/g), g = 9,81. Hur många sekunder?', 's', 0.2, ['t = √(0,4 / 9,81)', '≈ 0,20 s']],
    [['1860-talet', 'Donders', 'Mäter reaktionstid'], ['1900-talet', 'Psykologiska labb', 'Standardtest'], ['Idag', 'Datorer', 'Millisekundnoggrant']],
    'Psykologi · Fysik');

  // EKOLOGI OCH KLIMAT
  k('co2ursprung', '🏭', 'Hur vet vi att extra koldioxid kommer från oss?',
    ['Halten har ökat från cirka 280 till över 420 ppm.', 'Kolet i luften har blivit fattigare på kol-14 och kol-13.', 'Mängden syre i luften minskar lagom mycket för förbränning.'],
    ['Mät kolisotoper i luften och jämför med fossilt kol', 'Fossilt kol saknar kol-14, och luftens kol-14 sjunker.'], ['Anta att vulkaner står för det', 'Vulkaner släpper ut mindre än 1 % av vad vi gör.'], T,
    ['Halten ökar', 'Isotopfingeravtryck', 'Syrehalten', 'Våra utsläpp räcker'],
    ['Från 280 till 420 ppm. Hur många procent ökning?', '%', 50, ['(420 − 280) / 280', '= 0,5 = 50 %']],
    [['1958', 'Charles Keeling', 'Mäter på Mauna Loa'], ['1955', 'Hans Suess', 'Kol-14 sjunker'], ['2000-talet', 'Satelliter', 'Utsläpp spåras']],
    'Klimat · Kemi');

  k('havsniva', '🌊', 'Hur vet vi att havsnivån stiger?',
    ['Pegelstationer vid kusten har mätt i över 100 år.', 'Satelliter mäter havsytan med radar.', 'Isarna smälter och vattnet värms och expanderar.'],
    ['Kombinera pegel och satellitmätningar, och jämför med smältning och värmeutvidgning', 'Oberoende metoder ger samma resultat.'], G, T,
    ['Pegelmätningar', 'Satellitradar', 'Smältande is', 'Värmeutvidgning'],
    ['Havsnivån stiger 3,3 mm per år. Hur många cm på 30 år?', 'cm', 10, ['3,3 · 30 = 99 mm', '≈ 10 cm']],
    [['1880', 'Pegelstationer', 'Första långa serier'], ['1992', 'Satelliter', 'Topex/Poseidon'], ['2020-talet', 'Grace', 'Isförlust vägs']],
    'Klimat · Geografi');

  k('vaxthus', '🌡️', 'Hur vet vi att koldioxid värmer?',
    ['I labbet absorberar CO₂ värmestrålning.', 'Satelliter ser mindre värme lämna jorden just i CO₂:s våglängder.', 'Utan växthusgaser skulle jorden vara cirka 33 grader kallare.'],
    ['Mät gasens absorption i labbet och jordens utstrålning från rymden', 'Teorin förutsäger ett exakt mönster som man ser.'], G, D,
    ['Fourier: atmosfären värmer', 'Tyndall: CO₂ absorberar', 'Arrhenius räknar', 'Satelliter bekräftar'],
    ['Jorden hade 255 K utan, men har 288 K med växthusgaser. Hur många grader värmer?', 'grader', 33, ['288 − 255', '= 33']],
    [['1824', 'Fourier', 'Atmosfären värmer'], ['1859', 'Tyndall', 'Mäter absorption'], ['1896', 'Arrhenius', 'Räknar på CO₂']],
    'Klimat · Fysik');

  k('markaterfang', '🐟', 'Hur vet vi hur många djur det finns?',
    ['Man kan inte räkna alla.', 'Man fångar några, märker dem och släpper dem.', 'Senare fångar man igen och ser hur många som är märkta.'],
    ['Märk och återfånga och räkna ut andelen märkta', 'Andelen märkta i andra fångsten speglar andelen i hela populationen.'], ['Räkna bara dem man ser', 'Man missar många, särskilt skygga.'], T,
    ['Märk', 'Släpp', 'Fånga igen', 'Räkna upp'],
    ['100 märks. Andra fångsten är 50 djur, 10 är märkta. Hur många finns totalt?', 'djur', 500, ['100 / N = 10 / 50', 'N = 500']],
    [['1896', 'Petersen', 'Märkta fiskar'], ['1930-talet', 'Lincoln', 'Fåglar'], ['Idag', 'Genetiska prover', 'Utan fångst']],
    'Ekologi · Statistik');

  // HISTORIA OCH ARKEOLOGI
  k('kol14', '☢️', 'Hur vet vi hur gamla organiska fynd är?',
    ['Levande organismer har en bestämd andel radioaktivt kol-14.', 'När de dör minskar den, hälften på 5730 år.', 'Man mäter hur mycket som finns kvar.'],
    ['Mät kvarvarande kol-14 och räkna med halveringstiden', 'Förfallet sker med känd hastighet.'], G, T,
    ['Levande har fast andel', 'Döda förlorar kol-14', 'Mät resten', 'Kalibrera med årsringar'],
    ['Ett prov har 25 % av kol-14 kvar. Halveringstid 5730 år. Hur många år gammalt?', 'år', 11460, ['25 % = två halveringar', '2 · 5730 = 11 460']],
    [['1949', 'Willard Libby', 'Metoden'], ['1960', 'Nobelpris', 'Libby'], ['2020', 'IntCal20', 'Kalibrering']],
    'Historia · Kemi');

  k('dendro', '🌳', 'Hur vet vi exakt år för trä i gamla hus?',
    ['Ett träd får en ring per år, tjockare ett gott år.', 'Mönstren är lika för träd som levt samtidigt.', 'Man kan koppla ihop levande med döda träd.'],
    ['Jämför ringmönster och överlappa dem bakåt i tiden', 'Överlappande mönster ger en kalender.'], G, T,
    ['Ringar', 'Mönster', 'Överlappning', 'Åldern på virke'],
    ['Fem träd, 300 år vardera, överlappar 100 år med närmaste. Hur långt tillbaka?', 'år', 1100, ['300 + 4 · (300 − 100)', '= 1100']],
    [['1900-talet', 'A. E. Douglass', 'Dendrokronologi'], ['1960-talet', 'Bristlecone', '8000 år'], ['Idag', 'Europa', '12 000 år']],
    'Historia · Biologi');

  k('stratigrafi', '⛏️', 'Hur vet vi i vilken ordning saker hänt i en utgrävning?',
    ['Nedgrävda lager ligger i skikt.', 'Det som ligger under är äldre.', 'Samma sorts föremål finns i samma lager på olika platser.'],
    ['Gräv lager för lager och dokumentera dem', 'Lagrens ordning ger relativ ålder.'], G, T,
    ['Lager på lager', 'Nedre äldre', 'Föremål i lager', 'Absolut datering'],
    ['Ett kulturlager växer 1 cm på 10 år. Hur många år tar 1 m?', 'år', 1000, ['1 m = 100 cm', '100 · 10']],
    [['1669', 'Steno', 'Lagerprincipen'], ['1870-talet', 'Troja', 'Lager'], ['1930-talet', 'Wheeler', 'Rutnät']],
    'Historia · Geologi');

  k('pollen', '🌼', 'Hur vet vi hur landskapet såg ut för tusentals år sedan?',
    ['I myrar och sjöbottnar ligger pollen bevarat.', 'Olika träd har olika pollen.', 'Lagren kan dateras.'],
    ['Räkna pollenkorn i daterade lager', 'Andelarna visar vilka träd som växte då.'], G, T,
    ['Pollen bevaras', 'Identifieras', 'Räknas', 'Datering'],
    ['Av 300 pollenkorn är 45 från björk. Hur många procent?', '%', 15, ['45 / 300', '= 15 %']],
    [['1916', 'Lennart von Post', 'Pollenanalys'], ['1950-talet', 'Kol-14', 'Datering'], ['Idag', 'Klimathistoria', 'Rekonstruktion']],
    'Historia · Biologi');

  // SPRÅK
  k('indoeuropeiska', '🗣️', 'Hur vet vi att språk är släkt?',
    ['Ord för vatten, tre och fader liknar varandra på hundratals språk.', 'Skillnaderna följer regelbundna ljudlagar.', 'Ur dessa kan äldre ord återskapas.'],
    ['Jämför ordlistor och leta regelbundna ljudregler', 'Regelbundenhet utesluter tillfällighet.'], G, T,
    ['Jämför', 'Ljudlagar', 'Rekonstruera', 'Släktträd'],
    ['Av 200 grundord överlever 86 % per 1000 år. Hur många efter 1000 år?', 'ord', 172, ['200 · 0,86', '= 172']],
    [['1786', 'William Jones', 'Likhet sanskrit-latin-grekiska'], ['1822', 'Jacob Grimm', 'Ljudlag'], ['1870-talet', 'Ungrammatikerna', 'Metoden']],
    'Språk · Historia');

  k('linearb', '🏺', 'Hur vet vi vad glömda skrifter betyder?',
    ['Man hade lertavlor men ingen visste språket.', 'Tecknen var cirka 87 stycken – lagom för stavelser.', 'Ett rutnät visade ord som delade början.'],
    ['Ställ upp tecknen i ett rutnät och testa gissningar', 'Ventris insåg att språket var grekiska.'], G, T,
    ['Samla tecken', 'Rutnät', 'Testa', 'Grekiska'],
    ['5 vokaler och 15 konsonanter ger stavelser. Hur många?', 'stavelser', 75, ['5 · 15', '= 75']],
    [['1900', 'Arthur Evans', 'Hittar tavlorna'], ['1950', 'Alice Kober', 'Grunden'], ['1952', 'Michael Ventris', 'Tolkar']],
    'Språk · Historia');

  // EKONOMI
  k('bnp', '💰', 'Hur mäts BNP?',
    ['Man räknar summan av allt som produceras.', 'Man kan mäta från konsumtionssidan.', 'Man tar bort importen.'],
    ['Addera konsumtion, investeringar, offentligt och nettoexport', 'Tre metoder ska ge samma siffra.'], G, T,
    ['Produktion', 'Konsumtion', 'Inkomster', 'Jämför'],
    ['Konsumtion 500, investeringar 200, offentligt 300, export 150, import 130. BNP?', 'miljarder', 1020, ['500 + 200 + 300 + (150 − 130)', '= 1020']],
    [['1934', 'Kuznets', 'Räknar USA:s BNP'], ['1944', 'Bretton Woods', 'Standard'], ['1990-talet', 'SNA', 'Gemensam standard']],
    'Ekonomi');

  k('inflation', '🛒', 'Hur mäts inflation?',
    ['Priserna på en korg varor följs över tid.', 'Man väger varor efter hur mycket hushåll köper.', 'Man jämför samma korg ett år senare.'],
    ['Följ en fast korg och jämför kostnaden', 'Samma varor i båda perioderna.'], G, T,
    ['Korg', 'Vikt', 'Kostnad nu', 'Ökning'],
    ['Korgen kostade 2000 kr i fjol och 2100 kr nu. Hur många procent inflation?', '%', 5, ['100 / 2000', '= 5 %']],
    [['1900-talet', 'KPI', 'Införs'], ['1990-talet', 'Inflationsmål', 'Införs'], ['Idag', 'Skanner', 'Prisdata']],
    'Ekonomi · Statistik');

  k('orsaksamband', '🔗', 'Hur vet man vad en åtgärd gav för effekt?',
    ['En stat höjde minimilönen, en granne inte.', 'Man jämför förändringen i båda.', 'Skillnaden i förändring är effekten.'],
    ['Jämför förändringen före och efter i behandlad och obehandlad grupp', 'Då rensas allmän utveckling bort.'], G, T,
    ['Två grupper', 'Före/efter', 'Skillnad i skillnad', 'Effekt'],
    ['Behandlad grupp ändras +1, jämförelsegruppen −2. Effekten?', 'enheter', 3, ['1 − (−2)', '= 3']],
    [['1994', 'Card och Krueger', 'Minimilön'], ['2021', 'Nobelpris', 'Naturliga experiment'], ['Idag', 'Metoden', 'Standard']],
    'Ekonomi · Statistik');

  // STATISTIK
  k('rct', '💊', 'Hur vet vi att ett läkemedel fungerar?',
    ['Alla får lotteri om medel eller placebo.', 'Varken patient eller läkare vet vem som fått vad.', 'Man jämför utfallet.'],
    ['Slumpa grupper, blinda, jämför', 'Slumpen jämnar ut allt annat.'], G, T,
    ['Slump', 'Blindning', 'Jämförelse', 'Test'],
    ['100 sjuka i placebo, 60 i läkemedel (1000 per grupp). Hur många procent lägre risk?', '%', 40, ['(100 − 60) / 100', '= 40 %']],
    [['1747', 'James Lind', 'Skörbjugg'], ['1948', 'Streptomycin', 'Första RCT'], ['Idag', 'Kvalitetskrav', 'Standard']],
    'Statistik · Medicin');

  k('multipla', '🎲', 'Hur vet vi att ett fynd inte är slump?',
    ['Man testar 20 samband.', 'Varje test har 5 % risk för falskt fynd.', 'En av tjugo blir signifikant av ren slump.'],
    ['Korrigera för antalet tester', 'Annars blir slumpfynd stjärnor.'], G, T,
    ['Många tester', '5 % risk', 'Korrigera', 'Replikera'],
    ['20 tester, 5 % risk. Hur många falska fynd väntas?', 'st', 1, ['20 · 0,05', '= 1']],
    [['1925', 'Fisher', 'p-värde'], ['2005', 'Ioannidis', 'Varför fynd är falska'], ['2010-talet', 'Förregistrering', 'Utbredd']],
    'Statistik');

  k('urval', '📊', 'Hur vet vi vad hela befolkningen tycker?',
    ['Man frågar 1000 personer.', 'De väljs slumpmässigt.', 'Felmarginalen är ungefär 3 procentenheter.'],
    ['Slumpmässigt urval och felmarginal', 'Felet minskar med kvadratroten av antalet.'], G, T,
    ['Slumpmässigt', 'Räkna', 'Marginal', 'Rapportera'],
    ['Felmarginal ≈ 1 / √n. Med n = 1000, hur många procentenheter?', '%', 3, ['1 / √1000 = 0,0316', '≈ 3 %']],
    [['1936', 'Literary Digest', 'Missar valet'], ['1936', 'Gallup', 'Slumpurval'], ['Idag', 'Paneler', 'Webb']],
    'Statistik · Samhälle');

  // MATEMATIK
  k('primtal', '➗', 'Hur vet vi att det finns oändligt många primtal?',
    ['Antag att det finns ett sista primtal.', 'Multiplicera alla och lägg till 1.', 'Det nya talet har en ny primtalsfaktor.'],
    ['Bevisa genom motsägelse', 'Bevis gäller alla fall, inte bara testade.'], ['Räkna dem på en dator tills de tar slut', 'Datorn kan aldrig räkna oändligt.'], G,
    ['Antag ändligt', 'Skapa produkt + 1', 'Motsägelse', 'Oändligt'],
    ['Produkten av de fem första primtalen plus 1 (2·3·5·7·11 + 1)?', '', 2311, ['2·3·5·7·11 = 2310', '+ 1 = 2311']],
    [['300 f.Kr.', 'Euklides', 'Bevisar'], ['1800-talet', 'Euler', 'Andra bevis'], ['Idag', 'Datorsök', 'Större primtal']],
    'Matematik');

  k('pythagoras', '📐', 'Hur vet vi att Pythagoras sats alltid gäller?',
    ['Många mätningar stämmer.', 'Men mätningar bevisar inte alla fall.', 'Ett bevis visar att det måste stämma.'],
    ['Bevisa med logik utifrån axiom', 'Ett bevis gäller alla trianglar.'], ['Mät tillräckligt många trianglar', 'Mätning har osäkerhet.'], G,
    ['Antaganden', 'Slutledning', 'Bevis', 'Gäller alltid'],
    ['Räta triangel med kateter 5 och 12. Hypotenusa?', '', 13, ['5² + 12² = 25 + 144 = 169', '√169 = 13']],
    [['1800 f.Kr.', 'Babylon', 'Tabeller'], ['500 f.Kr.', 'Pythagoréerna', 'Bevis'], ['Idag', 'Hundratals bevis', 'Över 300']],
    'Matematik · Geometri');

  // GEOGRAFI
  k('longitud', '🧭', 'Hur vet vi var på havet vi är?',
    ['Jorden snurrar 360° på 24 timmar.', 'Lokal soltid skiljer sig mellan platser.', 'En klocka från hemhamnen visar skillnaden.'],
    ['Jämför lokal soltid med hemmaklockan', 'Varje timmes skillnad är 15 graders longitud.'], G, T,
    ['Jorden snurrar', 'Klockan visar hemtid', 'Soltid mäts', 'Longitud räknas'],
    ['Soltiden skiljer 3 timmar från hemklockan. Hur många grader longitud?', 'grader', 45, ['360 / 24 = 15° per timme', '3 · 15 = 45°']],
    [['1714', 'Longitude Act', 'Pris'], ['1759', 'John Harrison', 'H4'], ['1990-talet', 'GPS', 'Satelliter']],
    'Geografi · Fysik');

  k('gpsavstand', '📡', 'Hur vet GPS var vi är?',
    ['Satelliter sänder tid.', 'Mottagaren ser hur länge signalen varit på väg.', 'Fyra satelliter ger position och klockfel.'],
    ['Mät signalens restid och räkna avstånd', 'Avstånd = ljusets fart · tid.'], G, T,
    ['Klockor', 'Restid', 'Avstånd', 'Skärning'],
    ['Signalen färdas 20 200 km med 299 792 km/s. Hur många millisekunder?', 'ms', 67, ['20 200 / 299 792 = 0,0674 s', '≈ 67 ms']],
    [['1957', 'Sputnik', 'Doppler'], ['1978', 'Navstar', 'Första satelliten'], ['1995', 'GPS', 'Full drift']],
    'Geografi · Fysik');

  k('barometer', '⛰️', 'Hur vet vi hur högt ett berg är?',
    ['Lufttrycket minskar med höjden.', 'Pascals svåger bar en barometer upp på berget.', 'Kvicksilvret sjönk.'],
    ['Mät lufttrycket nere och uppe', 'Skillnaden ger höjden.'], G, T,
    ['Trycket sjunker', 'Mät två punkter', 'Jämför', 'Höjd'],
    ['Trycket sjunker ca 1 hPa per 8 m. Hur många hPa för 400 m?', 'hPa', 50, ['400 / 8', '= 50']],
    [['1643', 'Torricelli', 'Barometer'], ['1648', 'Périer', 'Puy de Dôme'], ['Idag', 'Höjdmätare', 'GPS']],
    'Geografi · Fysik');

  // METEOROLOGI
  k('ensemble', '🌦️', 'Hur vet vi hur säker en väderprognos är?',
    ['Man kör modellen många gånger med små skillnader.', 'Vissa körningar ger regn, andra inte.', 'Andelen ger sannolikheten.'],
    ['Kör många prognoser och räkna andelen', 'Kaos gör att små skillnader växer.'], G, T,
    ['Små fel', 'Många körningar', 'Andel regn', 'Sannolikhet'],
    ['50 körningar, 15 ger regn. Hur många procent?', '%', 30, ['15 / 50', '= 30 %']],
    [['1963', 'Edward Lorenz', 'Kaos'], ['1992', 'ECMWF', 'Ensemble'], ['Idag', 'AI-modeller', 'Nya']],
    'Meteorologi · Matematik');

  k('vaderradar', '📻', 'Hur vet vi var regnet är?',
    ['Radarpulser studsar mot regndroppar.', 'Tiden tillbaka ger avståndet.', 'Styrkan visar hur mycket.'],
    ['Mät tiden för ekot', 'Avstånd = fart · tid / 2.'], G, T,
    ['Sänd', 'Eko', 'Tid', 'Karta'],
    ['Ekot kommer efter 2 ms. Hur många km bort (c = 300 000 km/s)?', 'km', 300, ['300 000 · 0,002 / 2', '= 300 km']],
    [['1935', 'Watson-Watt', 'Radar'], ['1940-talet', 'Väder', 'Regn syns'], ['1990-talet', 'Doppler', 'Vindar']],
    'Meteorologi · Fysik');

  // ENERGI
  k('kalori', '🔥', 'Hur mäter man energi?',
    ['Man värmer vatten med en känd energi.', 'Temperaturen stiger lika mycket varje gång.', 'Energin kan omvandlas.'],
    ['Mät temperaturökning', 'Det krävs 4,18 J per gram och grad.'], G, T,
    ['Mät', 'Kalorimeter', 'Samband', 'Enhet'],
    ['Hur många kJ värmer 2 kg vatten 10 K?', 'kJ', 84, ['2000 g · 4,18 J · 10', '= 83 600 J ≈ 84 kJ']],
    [['1840-talet', 'Joule', 'Värmeekvivalent'], ['1850', 'Termodynamik', 'Lagar'], ['Idag', 'Joule', 'SI-enhet']],
    'Fysik · Energi');

  k('klyvning', '☢️', 'Hur vet vi att atomkärnor kan klyvas?',
    ['Uran bestrålat med neutroner gav barium.', 'Man mätte att massa försvann.', 'Energin motsvarade E = mc².'],
    ['Identifiera de nya ämnena och väg massan', 'Massförlusten stämde med energin.'], G, T,
    ['Uran', 'Barium', 'Massan', 'Energi'],
    ['1 gram massa omvandlas. E = m·c² = 0,001 kg · (3·10⁸)². Hur många TJ (10¹² J)?', 'TJ', 90, ['0,001 · 9·10¹⁶ = 9·10¹³ J', '= 90 TJ']],
    [['1938', 'Hahn och Strassmann', 'Barium'], ['1939', 'Meitner och Frisch', 'Förklaring'], ['1942', 'Chicago', 'Reaktor']],
    'Fysik · Energi');

  k('solenergi', '☀️', 'Hur vet vi hur mycket energi solen ger?',
    ['Man mäter solljus utanför atmosfären.', 'Det är 1361 W per m².', 'Marken får ca 1000.'],
    ['Mät med instrument', 'Satelliter ger stabila värden.'], G, T,
    ['Mät', 'Utanför atmosfären', 'Marknivå', 'Panelens verkan'],
    ['1 m² solpanel, 1000 W/m², 20 % verkningsgrad. Hur många W?', 'W', 200, ['1000 · 0,2', '= 200 W']],
    [['1837', 'Pouillet', 'Solarkonstant'], ['1954', 'Bell Labs', 'Solcell'], ['Idag', 'Satelliter', 'Mäter']],
    'Fysik · Energi');

  // TEKNIK
  k('brohall', '🌉', 'Hur vet vi att en bro håller?',
    ['Man räknar ut krafter.', 'Man provar materialet.', 'Man bygger in marginal.'],
    ['Beräkna lasten, provbelasta och ha säkerhetsfaktor', 'Säkerhetsfaktorn täcker osäkerhet.'], G, T,
    ['Beräkna', 'Prova', 'Säkerhetsfaktor', 'Besiktiga'],
    ['Bron klarar 5000 ton, trafiken väger 1000 ton. Säkerhetsfaktor?', '', 5, ['5000 / 1000', '= 5']],
    [['1879', 'Tay Bridge', 'Rasar'], ['1940', 'Tacoma Narrows', 'Rasar'], ['Idag', 'Datorsimulering', 'Standard']],
    'Teknik · Fysik');

  k('dragprov', '🔧', 'Hur vet vi att ett material är starkt nog?',
    ['Stavar dras i maskin tills de brister.', 'Kraften och tvärsnittet mäts.', 'Spänningen = kraft per yta.'],
    ['Dra tills det brister och mät', 'Det ger materialets hållfasthet.'], G, T,
    ['Prov', 'Dra', 'Mät', 'Standard'],
    ['100 kN på 500 mm². Spänning i MPa (N/mm²)?', 'MPa', 200, ['100 000 N / 500 mm²', '= 200 MPa']],
    [['1700-talet', 'Musschenbroek', 'Första maskiner'], ['1900-talet', 'Standarder', 'ISO'], ['Idag', 'Datorer', 'Styr tester']],
    'Teknik · Fysik');
})();
