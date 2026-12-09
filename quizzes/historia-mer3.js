(() => { const h = (window.TRACKS || []).find(t => t.id === 'historia'); if (!h) return; const have = new Set(h.categories.flatMap(c => c.events.map(e => e.e))); const add = (catId, list) => { const c = h.categories.find(x => x.id === catId); if (!c) return; list.forEach(x => { if (!have.has(x.e)) { have.add(x.e); c.events.push(x); } }); };
add('antiken', [
 { e: 'Slaget vid Salamis krossar den persiska flottan', y: -480, more: 'De grekiska stadsstaterna under Themistokles besegrade Xerxes större flotta i det trånga sundet vid Salamis. Segern stoppade den persiska erövringen av Grekland.' },
 { e: 'Peloponnesiska kriget börjar mellan Athen och Sparta', y: -431, more: 'Kriget pågick i nästan 30 år och slutade med att Athen kapitulerade 404 f.Kr. Det försvagade hela den grekiska stadsstatsvärlden.' },
 { e: 'Alexander den store dör i Babylon', y: -323, more: 'Alexander blev bara 32 år gammal. Hans enorma rike delades snart upp mellan hans generaler.' },
 { e: 'Hannibal korsar Alperna med elefanter', y: -218, more: 'Karthagos fältherre tog sin här över Alperna för att anfalla Rom från norr under andra puniska kriget.' },
 { e: 'Karthago förstörs av Rom', y: -146, more: 'Efter tredje puniska kriget jämnades staden med marken. Rom blev ensam stormakt i västra Medelhavet.' }
]);
add('antiken2', [
 { e: 'Spartacus slavuppror börjar', y: -73, more: 'Gladiatorn Spartacus flydde från en skola i Capua och samlade tiotusentals slavar. Upproret slogs ned av Crassus år 71 f.Kr.' },
 { e: 'Caesar korsar Rubicon', y: -49, more: 'Julius Caesar tågade med sin armé över floden in i Italien och startade ett inbördeskrig mot senaten.' },
 { e: 'Slaget vid Actium avgör Roms framtid', y: -31, more: 'Octavianus flotta besegrade Marcus Antonius och Kleopatra. Strax därefter blev han Roms förste kejsare Augustus.' },
 { e: 'Vesuvius förstör Pompeji', y: 79, more: 'Ett våldsamt vulkanutbrott begravde Pompeji och Herculaneum under aska och sten. Städerna bevarades så att vi idag kan se vardagslivet i Rom.' },
 { e: 'Kejsar Hadrianus börjar bygga Hadrianus mur', y: 122, more: 'Muren över norra England markerade romarrikets gräns mot de skotska stammarna.' },
 { e: 'Kejsar Konstantin utfärdar Milanoediktet', y: 313, more: 'Ediktet gav kristna religionsfrihet i Romarriket och avslutade de stora förföljelserna.' }
]);
add('medeltid', [
 { e: 'Slaget vid Hastings', y: 1066, more: 'Vilhelm Erövraren besegrade kung Harald Godwinson och blev kung av England. Det förändrade engelskt språk, adel och styre.' },
 { e: 'Första korståget erövrar Jerusalem', y: 1099, more: 'Europeiska riddare intog Jerusalem efter en lång belägring och grundade korsfararstater i Främre Orienten.' },
 { e: 'Magna Carta undertecknas', y: 1215, more: 'Engelska baroner tvingade kung Johan att skriva under ett dokument som begränsade kungens makt och betonade lagens ställning.' },
 { e: 'Marco Polo återvänder till Venedig', y: 1295, more: 'Efter cirka 24 år i Asien kom köpmannen hem, och hans berättelser om Kina blev en bästsäljare i Europa.' },
 { e: 'Slaget vid Crécy', y: 1346, more: 'Engelska långbågsskyttar slog en större fransk riddararmé under hundraåriga kriget.' },
 { e: 'Digerdöden når Europa', y: 1347, more: 'Pesten kom med handelsfartyg till Sicilien och dödade ungefär en tredjedel av Europas befolkning.' },
 { e: 'Jeanne d Arc bränns på bål i Rouen', y: 1431, more: 'Den unga fransyskan som lett trupperna vid Orléans dömdes för kätteri och avrättades, 19 år gammal.' },
 { e: 'Konstantinopel erövras av osmanerna', y: 1453, more: 'Sultan Mehmed II intog staden och därmed föll Östromerska riket efter över tusen år.' },
 { e: 'Gutenberg trycker bibeln med lösa typer', y: 1455, more: 'Johannes Gutenbergs tryckpress i Mainz gjorde det möjligt att massproducera böcker och spred kunskap snabbt.' }
]);
add('sverige', [
 { e: 'Gustav Vasa väljs till kung', y: 1523, more: 'Riksdagen i Strängnäs valde Gustav Vasa till kung efter befrielsekriget mot Kristian II. Dagen firas som Sveriges nationaldag.' },
 { e: 'Stockholms blodbad', y: 1520, more: 'Kristian II lät avrätta ett stort antal svenska adelsmän och präster på Stortorget, vilket drev fram Gustav Vasas uppror.' },
 { e: 'Slaget vid Lützen där Gustav II Adolf stupar', y: 1632, more: 'Den svenske kungen dog i slaget under trettioåriga kriget, men svenskarna vann striden.' },
 { e: 'Slaget vid Narva', y: 1700, more: 'Karl XII besegrade en betydligt större rysk armé under en snöstorm i början av stora nordiska kriget.' },
 { e: 'Karl XII dödas vid Fredriksten', y: 1718, more: 'Kungen träffades av en kula under belägringen av fästningen i Norge, och stormaktstiden gick mot sitt slut.' },
 { e: 'Tryckfrihetsförordningen införs', y: 1766, more: 'Sverige blev först i världen med lag om offentlighetsprincipen och avskaffad förhandscensur.' },
 { e: 'Gustav III mördas på maskeradbalen', y: 1792, more: 'Kungen sköts av Jacob Johan Anckarström på Operan i Stockholm och dog en dryg vecka senare.' },
 { e: 'Karl XIV Johan blir svensk kronprins', y: 1810, more: 'Den franske marskalken Bernadotte valdes till tronföljare och grundade den kungaätt som regerar än i dag.' },
 { e: 'Göta kanal invigs', y: 1832, more: 'Kanalen mellan Östersjön och Västerhavet tog 22 år att bygga och grävdes till stor del för hand.' },
 { e: 'Allmän folkskola införs i Sverige', y: 1842, more: 'Alla barn skulle få gå i skola, och varje socken skulle ha en folkskola.' }
]);
add('sverige2', [
 { e: 'Sverige får sin första järnväg för allmän trafik', y: 1856, more: 'Sträckan Örebro–Ervalla öppnades, och snart började järnvägsnätet byggas ut över landet.' },
 { e: 'Storstrejken i Sverige', y: 1909, more: 'Arbetare över hela landet gick i strejk, men facken tvingades ge upp efter en månad. Den visade ändå arbetarrörelsens kraft.' },
 { e: 'Ådalen 1931 där militär skjuter demonstranter', y: 1931, more: 'Fem personer dog när militären sköt mot en demonstration i Ådalen, och händelsen skakade Sverige.' },
 { e: 'Saltsjöbadsavtalet mellan fack och arbetsgivare', y: 1938, more: 'Avtalet lade grunden för den svenska modellen med samförstånd på arbetsmarknaden.' },
 { e: 'Sverige går över till högertrafik', y: 1967, more: 'Dagen kallas Dagen H och trafiken bytte sida klockan fem på morgonen den 3 september.' },
 { e: 'Statsministern Olof Palme mördas', y: 1986, more: 'Palme sköts på Sveavägen i Stockholm när han var på väg hem från bio. Mordet är fortfarande ett av landets mest omtalade.' },
 { e: 'Estonia förliser i Östersjön', y: 1994, more: 'Passagerarfärjan sjönk på natten med 852 människor omkomna, Sveriges värsta fredstida sjöolycka.' }
]);
add('uppfinn', [
 { e: 'Alfred Nobel patenterar dynamiten', y: 1867, more: 'Nobel blandade nitroglycerin med kiselgur och fick en säkrare sprängämne som revolutionerade gruvdrift och byggande.' },
 { e: 'Alexander Graham Bell patenterar telefonen', y: 1876, more: 'Bells första samtal gick till hans assistent Watson, och uppfinningen spreds snabbt över världen.' },
 { e: 'Edison visar sin glödlampa', y: 1879, more: 'Thomas Edison hittade en kolfilament som lyste i många timmar och gjorde elektriskt ljus praktiskt.' },
 { e: 'Karl Benz patenterar bilen', y: 1886, more: 'Benz Patent-Motorwagen med förbränningsmotor anses vara den första riktiga bilen.' },
 { e: 'Bröderna Lumière visar film för betalande publik', y: 1895, more: 'Den första offentliga biovisningen hölls i Paris och födde filmindustrin.' },
 { e: 'Bröderna Wright flyger första motorflygningen', y: 1903, more: 'Flygplanet Flyer lyfte vid Kitty Hawk och flög 12 sekunder, den första motordrivna flygningen.' },
 { e: 'Alexander Fleming upptäcker penicillin', y: 1928, more: 'Fleming såg att mögel dödade bakterier på en odlingsskål, vilket ledde till antibiotika.' },
 { e: 'Tim Berners-Lee föreslår World Wide Web', y: 1989, more: 'Forskaren på CERN skrev förslaget som blev grunden för webben vi använder idag.' },
 { e: 'Johannes Kepler publicerar sina första lagar', y: 1609, more: 'I Astronomia nova visade Kepler att planeterna rör sig i ellipser kring solen.' }
]);
add('upptack', [
 { e: 'Vasco da Gama når Indien sjövägen', y: 1498, more: 'Den portugisiska expeditionen kring Afrikas södra spets landade i Calicut och öppnade en ny handelsväg.' },
 { e: 'Balboa ser Stilla havet', y: 1513, more: 'Vasco Núñez de Balboa korsade Panamanäset och blev första europé att se havet från Amerikas västkust.' },
 { e: 'Magellans expedition seglar jorden runt', y: 1522, more: 'Magellan dog på vägen men ett av skeppen, Victoria, kom hem och fullbordade den första världsomseglingen.' },
 { e: 'Hernán Cortés intar Tenochtitlán', y: 1521, more: 'Spanjorerna och deras allierade erövrade aztekernas huvudstad, där Mexico City nu ligger.' },
 { e: 'Abel Tasman når Tasmanien', y: 1642, more: 'Den holländske sjöfararen upptäckte ön som nu bär hans namn.' },
 { e: 'James Cook kartlägger Nya Zeelands kust', y: 1769, more: 'Cook seglade runt öarna och gjorde noggranna kartor som användes i decennier.' },
 { e: 'Lewis och Clark når Stilla havet', y: 1805, more: 'Expeditionen över Nordamerika tog över ett och ett halvt år och kartlade nya områden.' }
]);
add('upptackare', [
 { e: 'Roald Amundsen når Sydpolen', y: 1911, more: 'Den norska expeditionen kom fram i december, en månad före Scotts, och kom alla hem välbehållna.' },
 { e: 'Hillary och Norgay bestiger Mount Everest', y: 1953, more: 'Edmund Hillary och sherpan Tenzing Norgay nådde toppen, jordens högsta berg, den 29 maj.' },
 { e: 'Charles Lindbergh flyger solo över Atlanten', y: 1927, more: 'Flygningen mellan New York och Paris tog drygt 33 timmar i Spirit of St. Louis.' },
 { e: 'Jacques Piccard och Don Walsh dyker i Marianergraven', y: 1960, more: 'Ubåten Trieste nådde havets djupaste punkt, nära elva kilometer under ytan.' },
 { e: 'Andrée försöker nå Nordpolen med ballong', y: 1897, more: 'Den svenska expeditionen försvann, och resterna hittades först 1930 på Kvitøya.' },
 { e: 'Vegaexpeditionen genomför Nordostpassagen', y: 1879, more: 'Adolf Erik Nordenskiöld seglade genom passagen norr om Sibirien som den förste.' }
]);
add('konflikter', [
 { e: 'Slaget vid Waterloo', y: 1815, more: 'Napoleon besegrades av Wellington och Blücher, och hans tid som Frankrikes ledare var över.' },
 { e: 'Krimkriget börjar', y: 1853, more: 'Ryssland stred mot Osmanska riket, Storbritannien och Frankrike. Florence Nightingale blev känd för sin sjukvård.' },
 { e: 'Amerikanska inbördeskriget bryter ut', y: 1861, more: 'Kriget mellan nord och syd varade i fyra år och slutade med att slaveriet avskaffades.' },
 { e: 'Slaget vid Gettysburg', y: 1863, more: 'Unionens seger i Pennsylvania räknas som kriget största vändpunkt.' },
 { e: 'Fransk-tyska kriget leder till Tysklands enande', y: 1870, more: 'Preussen besegrade Frankrike och det tyska kejsardömet utropades i Versailles.' },
 { e: 'Skotten i Sarajevo utlöser första världskriget', y: 1914, more: 'Ärkehertig Franz Ferdinand mördades av Gavrilo Princip och inom veckor hade stormakterna dragit in i krig.' },
 { e: 'Slaget vid Verdun', y: 1916, more: 'Striden varade i nästan tio månader och kostade hundratusentals soldater livet.' },
 { e: 'Slaget vid Stalingrad', y: 1942, more: 'Den sovjetiska segern vände kriget på östfronten mot Tyskland.' },
 { e: 'D-dagen invasionen av Normandie', y: 1944, more: 'Allierade trupper landsteg på franska stränder den 6 juni och påbörjade befrielsen av Västeuropa.' },
 { e: 'Kuba-krisen', y: 1962, more: 'Sovjetiska kärnvapenrobotar på Kuba förde USA och Sovjetunionen till randen av kärnvapenkrig.' },
 { e: 'Berlinmuren faller', y: 1989, more: 'Östtyskland öppnade gränsen den 9 november och Tysklands återförening följde ett år senare.' }
]);
add('modern', [
 { e: 'Sovjetunionen upplöses', y: 1991, more: 'Unionen avvecklades i december och femton självständiga stater bildades.' },
 { e: 'Euron införs som sedlar och mynt', y: 2002, more: 'Tolv EU-länder bytte sina valutor mot euron vid årsskiftet.' },
 { e: 'Terrorattackerna den 11 september', y: 2001, more: 'Flygplan flögs in i World Trade Center och Pentagon, och attackerna förändrade världspolitiken.' },
 { e: 'Barack Obama väljs till USA:s president', y: 2008, more: 'Han blev den förste afroamerikanen på posten.' },
 { e: 'Brexit omröstningen i Storbritannien', y: 2016, more: 'Britterna röstade i folkomröstning för att lämna EU.' },
 { e: 'Nelson Mandela blir Sydafrikas president', y: 1994, more: 'Efter 27 år i fängelse valdes Mandela i landets första demokratiska val.' }
]);
add('sekel20', [
 { e: 'Titanic går under', y: 1912, more: 'Oceanångaren kolliderade med ett isberg på jungfruresan och över 1500 människor omkom.' },
 { e: 'Ryska revolutionen', y: 1917, more: 'Bolsjevikerna under Lenin tog makten och grundade världens första kommunistiska stat.' },
 { e: 'Första världskriget slutar med vapenstillestånd', y: 1918, more: 'Vapnen tystnade klockan elva den 11 november.' },
 { e: 'Börskraschen på Wall Street', y: 1929, more: 'Aktiekurserna rasade och utlöste den stora depressionen.' },
 { e: 'Andra världskriget bryter ut', y: 1939, more: 'Tyskland anföll Polen den 1 september, och Storbritannien och Frankrike förklarade krig.' },
 { e: 'Indien blir självständigt', y: 1947, more: 'Brittiskt styre upphörde, men Indien delades i Indien och Pakistan.' },
 { e: 'Staten Israel utropas', y: 1948, more: 'David Ben-Gurion förklarade självständighet den 14 maj.' },
 { e: 'Beatles slår igenom i USA', y: 1964, more: 'Gruppens framträdande i Ed Sullivan Show sågs av närmare 73 miljoner människor.' }
]);
add('rymden', [
 { e: 'Sputnik 1 skjuts upp', y: 1957, more: 'Sovjetunionens satellit blev den första konstgjorda i omloppsbana och startade rymdkapplöpningen.' },
 { e: 'Jurij Gagarin blir första människan i rymden', y: 1961, more: 'Den sovjetiske kosmonauten gjorde ett varv runt jorden på 108 minuter.' },
 { e: 'Valentina Teresjkova blir första kvinnan i rymden', y: 1963, more: 'Hon tillbringade nästan tre dygn i omloppsbana med Vostok 6.' },
 { e: 'Hubbleteleskopet skjuts upp', y: 1990, more: 'Teleskopet i omloppsbana har gett oss några av de mest kända bilderna av universum.' },
 { e: 'Internationella rymdstationen får sin första besättning', y: 2000, more: 'Sedan dess har människor bott ombord ständigt.' },
 { e: 'Rosettasonden landar på en komet', y: 2014, more: 'Landaren Philae satte sig på kometen Churyumov-Gerasimenko, en första för mänskligheten.' }
]);
add('sporthist', [
 { e: 'De första moderna olympiska spelen i Aten', y: 1896, more: 'Pierre de Coubertin fick spelen att återuppstå efter nästan 1500 år.' },
 { e: 'Stockholm arrangerar olympiska sommarspelen', y: 1912, more: 'Spelen blev kända för ordning och för att elektronisk tidtagning användes.' },
 { e: 'Första fotbolls-VM spelas i Uruguay', y: 1930, more: 'Värdlandet vann finalen mot Argentina.' },
 { e: 'Jesse Owens vinner fyra guld i Berlin', y: 1936, more: 'Den amerikanske löparen tog guld i 100 meter, 200 meter, längd och stafett.' },
 { e: 'Roger Bannister springer under fyra minuter på engelsk mil', y: 1954, more: 'Tiden 3.59,4 ansågs länge omöjlig.' },
 { e: 'Sverige spelar VM-final i fotboll hemma', y: 1958, more: 'Sverige förlorade mot Brasilien med Pelé som sjuttonårig stjärna.' },
 { e: 'Björn Borg vinner Wimbledon för första gången', y: 1976, more: 'Svensken blev sedan femfaldig mästare i rad.' },
 { e: 'Nadia Comaneci får tio poäng i gymnastik', y: 1976, more: 'Den fjortonåriga rumänskan fick det första perfekta betyget i olympisk historia.' }
]);
add('musik', [
 { e: 'Mozart föds i Salzburg', y: 1756, more: 'Wolfgang Amadeus Mozart började komponera som femåring.' },
 { e: 'Beethoven uruppför sin nionde symfoni', y: 1824, more: 'Verket med Ode till glädjen framfördes i Wien, då Beethoven själv var nästan helt döv.' },
 { e: 'Elvis Presley spelar in sin första skiva', y: 1954, more: 'Låten That s All Right spelades in hos Sun Records i Memphis.' },
 { e: 'Woodstockfestivalen', y: 1969, more: 'Cirka 400 000 människor samlades i New York under tre dagar av musik.' },
 { e: 'ABBA vinner Eurovision Song Contest', y: 1974, more: 'Waterloo tog gruppen från Brighton till världsfamn.' }
]);
add('nobel', [
 { e: 'Marie Curie får sitt andra Nobelpris', y: 1911, more: 'Hon blev den första som vann Nobelpris två gånger, nu i kemi för upptäckten av radium och polonium.' },
 { e: 'Selma Lagerlöf får Nobelpriset i litteratur', y: 1909, more: 'Hon blev första kvinna som fick litteraturpriset.' },
 { e: 'Albert Einstein får Nobelpriset i fysik', y: 1921, more: 'Han belönades för förklaringen av den fotoelektriska effekten.' },
 { e: 'Malala Yousafzai får Nobels fredspris', y: 2014, more: 'Hon var 17 år och därmed den yngsta mottagaren någonsin.' }
]);
add('kungar-kuriosa', [
 { e: 'Kristina abdikerar från den svenska tronen', y: 1654, more: 'Drottningen lämnade tronen, konverterade till katolicismen och flyttade till Rom.' },
 { e: 'Louis XIV flyttar hovet till Versailles', y: 1682, more: 'Solkungen gjorde slottet till maktens centrum i Frankrike.' },
 { e: 'Victoria blir drottning av Storbritannien', y: 1837, more: 'Hon var 18 år och regerade i över 63 år.' }
]);
add('monarker', [
 { e: 'Elizabeth I kröns', y: 1559, more: 'Hennes regeringstid blev en guldålder för England med Shakespeare och Drake.' },
 { e: 'Katarina den stora tar makten i Ryssland', y: 1762, more: 'Hon avsatte sin make Peter III och blev en av Rysslands mest kända härskare.' },
 { e: 'Kejsar Meiji återfår makten i Japan', y: 1868, more: 'Meijirestaurationen avslutade shogunernas styre och moderniserade landet.' }
]);
add('frankrike', [
 { e: 'Bastiljen stormas', y: 1789, more: 'Parisarna stormade fängelset den 14 juli och revolutionen var igång.' },
 { e: 'Ludvig XVI avrättas', y: 1793, more: 'Kungen giljotinerades i januari och Frankrike var republik.' },
 { e: 'Napoleon kröner sig själv till kejsare', y: 1804, more: 'Han tog kronan ur påvens händer och satte den på sitt eget huvud.' },
 { e: 'Eiffeltornet invigs', y: 1889, more: 'Tornet byggdes för världsutställningen och var då världens högsta byggnad.' }
]);
add('storbritannien', [
 { e: 'Stora branden i London', y: 1666, more: 'Branden började i ett bageri på Pudding Lane och förstörde stora delar av staden.' },
 { e: 'Unionen mellan England och Skottland', y: 1707, more: 'Kungariket Storbritannien bildades när parlamenten slogs ihop.' },
 { e: 'Charles Darwin ger ut Om arternas uppkomst', y: 1859, more: 'Boken lade fram teorin om evolution genom naturligt urval.' },
 { e: 'Storbritannien inför första kvinnlig rösträtt', y: 1918, more: 'Kvinnor över 30 år fick rösta, och 1928 sänktes åldern till 21.' }
]);
add('tyskland', [
 { e: 'Martin Luther spikar upp sina 95 teser', y: 1517, more: 'Luthers kritik av avlatshandeln inledde reformationen.' },
 { e: 'Otto von Bismarck blir Preussens ministerpresident', y: 1862, more: 'Bismarck drev på Tysklands enande med blod och järn.' },
 { e: 'Hitler utses till rikskansler', y: 1933, more: 'Nazisterna tog makten i Tyskland och demokratin avskaffades snabbt.' },
 { e: 'Tyskland återförenas', y: 1990, more: 'Östtyskland och Västtyskland blev ett land den 3 oktober.' }
]);
add('usa', [
 { e: 'Boston Tea Party', y: 1773, more: 'Kolonisterna kastade te i hamnen i protest mot brittiska skatter.' },
 { e: 'Självständighetsförklaringen undertecknas', y: 1776, more: 'Thomas Jefferson skrev texten och de tretton kolonierna lösgjorde sig från Storbritannien.' },
 { e: 'Louisiana Purchase', y: 1803, more: 'USA köpte ett enormt område av Frankrike och dubblade nästan sin yta.' },
 { e: 'Abraham Lincoln mördas', y: 1865, more: 'Presidenten sköts på teatern av John Wilkes Booth.' },
 { e: 'Martin Luther King håller talet I Have a Dream', y: 1963, more: 'Talet hölls inför omkring 250 000 människor i Washington.' },
 { e: 'Rosa Parks vägrar lämna sin bussplats', y: 1955, more: 'Hennes protest i Montgomery startade bussbojkotten och drev fram medborgarrättsrörelsen.' }
]);
add('ryssland', [
 { e: 'Sankt Petersburg grundas', y: 1703, more: 'Peter den store lät bygga staden vid Östersjön som ett fönster mot Europa.' },
 { e: 'Napoleon tvingas retirera från Moskva', y: 1812, more: 'Vintern och bristen på mat decimerade den franska armén.' },
 { e: 'Livegenskapen avskaffas i Ryssland', y: 1861, more: 'Tsar Alexander II frigjorde miljontals bönder.' },
 { e: 'Tjernobylolyckan', y: 1986, more: 'Reaktor fyra exploderade i Ukraina, och radioaktivt nedfall spreds över Europa.' }
]);
add('kina', [
 { e: 'Qin Shi Huangdi förenar Kina', y: -221, more: 'Han blev Kinas förste kejsare och samlade riket under en härskare.' },
 { e: 'Kinesiska muren börjar byggas samman', y: -214, more: 'Qin Shi Huangdi lät förena äldre murar till ett långt försvarsverk.' },
 { e: 'Sidenvägen öppnas under Han dynastin', y: -130, more: 'Handel av siden, kryddor och idéer förband Kina med Medelhavet.' },
 { e: 'Opiumkriget börjar', y: 1839, more: 'Storbritannien och Kina stred om opiumhandeln, och Kina tvingades till eftergifter.' },
 { e: 'Folkrepubliken Kina utropas', y: 1949, more: 'Mao Zedong förklarade republiken på Himmelska fridens torg.' }
]);
add('japan', [
 { e: 'Tokugawa Ieyasu blir shogun', y: 1603, more: 'Hans släkt styrde Japan i över 250 år.' },
 { e: 'Perrys svarta skepp anländer till Japan', y: 1853, more: 'USA tvingade Japan att öppna sina hamnar för handel efter nära tvåhundra år av isolering.' },
 { e: 'Japan anfaller Pearl Harbor', y: 1941, more: 'Attacken drog in USA i andra världskriget.' },
 { e: 'Tokyo hyser sommarolympiaden första gången', y: 1964, more: 'Spelen visade upp ett återuppbyggt Japan och sändes för första gången via satellit.' }
]);
add('indien', [
 { e: 'Taj Mahal börjar byggas', y: 1632, more: 'Shah Jahan lät uppföra mausoleet till minne av sin hustru Mumtaz Mahal.' },
 { e: 'Gandhis saltmarsch', y: 1930, more: 'Han vandrade 390 kilometer till havet för att protestera mot den brittiska saltskatten.' },
 { e: 'Mahatma Gandhi mördas', y: 1948, more: 'Han sköts i Delhi av en hinduisk extremist.' }
]);
add('lusofon', [
 { e: 'Prins Henrik sjöfararen grundar sjöfartsskolan i Sagres', y: 1419, more: 'Portugisiska expeditioner utforskade Afrikas kust.' },
 { e: 'Lissabon drabbas av jordbävning', y: 1755, more: 'Jordbävningen, flodvågen och bränderna förstörde stora delar av staden.' },
 { e: 'Brasilien förklarar sig självständigt', y: 1822, more: 'Dom Pedro utropade självständighet från Portugal.' },
 { e: 'Nejlikerevolutionen i Portugal', y: 1974, more: 'Militärkuppen störtade diktaturen utan blodsutgjutelse och soldater bar nejlikor i gevären.' }
]);
add('varlden2', [
 { e: 'Haiti blir självständigt efter slavuppror', y: 1804, more: 'Haiti blev den första fria svarta republiken efter en lyckad revolt mot Frankrike.' },
 { e: 'Suezkanalen öppnas', y: 1869, more: 'Kanalen förkortade sjövägen mellan Europa och Asien kraftigt.' },
 { e: 'Panamakanalen öppnas', y: 1914, more: 'Kanalen sammanband Atlanten och Stilla havet.' },
 { e: 'Apartheid avskaffas i Sydafrika', y: 1991, more: 'De sista rasåtskillnadslagarna hävdes, vilket banade väg för demokratiska val.' },
 { e: 'Kvinnor får rösta i Nya Zeeland', y: 1893, more: 'Nya Zeeland blev första landet i världen med allmän kvinnlig rösträtt.' },
 { e: 'Sverige ger kvinnor rösträtt', y: 1919, more: 'Riksdagen beslutade om allmän rösträtt, och kvinnor röstade första gången 1921.' }
]);
})();
