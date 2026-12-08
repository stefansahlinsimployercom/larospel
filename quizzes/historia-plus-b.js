(() => { const h = (window.TRACKS || []).find(t => t.id === 'historia'); if (!h) return; const have = new Set(h.categories.flatMap(c => c.events.map(e => e.e))); const add = (catId, list) => { const c = h.categories.find(x => x.id === catId); if (!c) return; list.forEach(x => { if (!have.has(x.e)) { have.add(x.e); c.events.push(x); } }); };
add('rymden', [
 { e: 'Luna 2 blir första farkosten att nå Månen', y: 1959, more: 'Den sovjetiska sonden Luna 2 störtade avsiktligt på Månens yta i september 1959. Det var första gången ett människobyggt föremål nådde en annan himlakropp.' },
 { e: 'Mariner 4 skickar de första närbilderna av Mars', y: 1965, more: 'Den amerikanska sonden Mariner 4 passerade Mars i juli 1965 och sände tillbaka 21 bilder. De visade en kraterfylld, torr värld och ändrade synen på planeten.' },
 { e: 'Apollo 11 landar på Månen', y: 1969, more: 'Neil Armstrong och Buzz Aldrin blev de första människorna på Månen i juli 1969, medan Michael Collins väntade i omloppsbana. Det var höjdpunkten i kapplöpningen mellan USA och Sovjetunionen.' },
 { e: 'Apollo 13 tvingas avbryta Månfärden efter en explosion', y: 1970, more: 'En syrgastank exploderade på väg mot Månen, men besättningen tog sig tillbaka till jorden oskadd. Räddningen blev ett exempel på hur team på marken och i rymden löste en nödsituation.' },
 { e: 'Salyut 1 blir den första rymdstationen', y: 1971, more: 'Sovjetunionen sköt upp Salyut 1 i april 1971 och den blev den första bemannade rymdstationen i omloppsbana. Den öppnade vägen för långa vistelser i rymden.' },
 { e: 'Viking 1 landar på Mars', y: 1976, more: 'Den amerikanska landaren Viking 1 satte sig på Mars i juli 1976 och skickade bilder och mätdata från ytan. Den sökte också efter spår av liv men fann inga entydiga.' },
 { e: 'Rymdfärjan Challenger exploderar efter start', y: 1986, more: 'Challenger bröts sönder 73 sekunder efter starten i januari 1986 och alla sju i besättningen omkom. Olyckan stoppade rymdfärjeflygningarna i över två år.' },
 { e: 'Rymdstationen Mir börjar byggas', y: 1986, more: 'Sovjetunionen sköt upp den första modulen av Mir i februari 1986. Stationen byggdes ut i delar och var bemannad under större delen av tiden i över ett decennium.' },
 { e: 'Huygens landar på Saturnus måne Titan', y: 2005, more: 'Landaren Huygens, som fraktats av sonden Cassini, nådde Titans yta i januari 2005. Det är den landning som skett längst från jorden i solsystemets yttre delar.' },
 { e: 'Landaren Philae sätts ned på en komet', y: 2014, more: 'Den europeiska rymdsonden Rosetta släppte landaren Philae mot kometen Churyumov–Gerasimenko i november 2014. Det var första gången en farkost landade på en komet.' }
]);
add('musik', [
 { e: 'Händels Messias uruppförs i Dublin', y: 1742, more: 'Georg Friedrich Händels oratorium Messias hade premiär i Dublin i april 1742. Verket med Halleluja-kören blev ett av de mest spelade i västerländsk musik.' },
 { e: 'Kungliga Operan i Stockholm invigs av Gustav III', y: 1773, more: 'Gustav III invigde Operahuset i Stockholm i januari 1773 med en opera på svenska. Det blev ett centrum för det svenska musik- och teaterlivet.' },
 { e: 'Beethovens femte symfoni uruppförs', y: 1808, more: 'Symfonin med de berömda fyra första tonerna framfördes i Wien i december 1808 på en lång konsert. Den blev ett av de mest kända verken i klassisk musik.' },
 { e: 'Bizets Carmen har premiär i Paris', y: 1875, more: 'Operan Carmen mötte först en blandad mottagning i Paris, och Georges Bizet dog några månader senare. Senare blev den en av världens mest spelade operor.' },
 { e: 'Tjajkovskijs Svansjön uruppförs i Moskva', y: 1877, more: 'Baletten Svansjön hade premiär på Bolsjojteatern i Moskva 1877. Den blev först ingen succé, men räknas i dag som en av balettens största klassiker.' },
 { e: 'Berliner patenterar grammofonen', y: 1887, more: 'Emile Berliner fick patent på grammofonen, som spelade upp ljud från en platt skiva i stället för en cylinder. Skivan gjorde det lätt att massproducera musik.' },
 { e: 'Rolling Stones bildas i London', y: 1962, more: 'Mick Jagger, Keith Richards och Brian Jones bildade gruppen i London 1962. Den blev en av rockhistoriens mest långlivade grupper.' },
 { e: 'Beatles uppträder i Ed Sullivan Show', y: 1964, more: 'Beatles framträdande i amerikansk tv i februari 1964 sågs av omkring 70 miljoner. Det blev startskottet för den brittiska invasionen av USA:s musikscen.' },
 { e: 'Michael Jackson släpper albumet Thriller', y: 1982, more: 'Thriller släpptes i november 1982 och blev ett av de bäst säljande albumen genom tiderna. Videorna till låtarna förändrade hur musikvideor gjordes.' },
 { e: 'Live Aid hålls i London och Philadelphia', y: 1985, more: 'Den stora välgörenhetskonserten i juli 1985 sändes över hela världen för att samla in pengar till svältdrabbade i Etiopien. Bob Geldof och Midge Ure låg bakom initiativet.' }
]);
add('kungar-kuriosa', [
 { e: 'Kristina konverterar till katolicismen i Innsbruck', y: 1655, more: 'Drottning Kristina, som lämnat tronen, bytte till den katolska tron under en resa genom Europa. Det var en skandal i det protestantiska Sverige.' },
 { e: 'Magnus Ladulås utfärdar Alsnö stadga', y: 1279, more: 'Kungen gav adeln skattefrihet mot att de ställde upp med rustade ryttare. Därmed lades grunden till den svenska frälseklassen.' },
 { e: 'Gustav Vasa väljs till kung i Strängnäs', y: 1523, more: 'Efter befrielsekriget mot Kristian II valdes Gustav Vasa till kung den 6 juni 1523. Dagen firas i dag som Sveriges nationaldag.' },
 { e: 'Gustav Vasa dör', y: 1560, more: 'Gustav Vasa dog på Stockholms slott i september 1560 efter nästan 40 år på tronen. Han hade gjort Sverige till ett arvrike och byggt upp en stark statsmakt.' },
 { e: 'Sturemorden begås av Erik XIV', y: 1567, more: 'Under en period av misstänksamhet lät Erik XIV döda flera adelsmän ur familjen Sture på Uppsala slott. Kort därefter avsattes kungen av sina bröder.' },
 { e: 'Gustav II Adolf stupar vid Lützen', y: 1632, more: 'Kungen föll under slaget vid Lützen i trettioåriga kriget, trots att de svenska trupperna vann slaget. Hans död var en stor förlust för den svenska krigsmakten.' },
 { e: 'Karl X Gustav tågar över isen på Stora Bält', y: 1658, more: 'Den svenska armén marscherade över frusen havsis från Jylland till Själland i danska kriget. Det ledde till freden i Roskilde där Sverige fick Skåne, Halland och Blekinge.' },
 { e: 'Karl XI genomför reduktionen', y: 1680, more: 'Riksdagen gick med på att kronan skulle ta tillbaka gods som adeln fått. Det stärkte kungens ekonomi och makt och gjorde Sverige till en enväldig stat.' },
 { e: 'Kalabaliken i Bender', y: 1713, more: 'Karl XII, som uppehöll sig hos turkarna efter slaget vid Poltava, vägrade lämna Bender och försvarade huset mot turkiska trupper. Striden slutade med att han togs tillfånga.' },
 { e: 'Adolf Fredrik dör efter en stor måltid med semlor', y: 1771, more: 'Enligt traditionen åt kungen en kraftig middag avslutad med flera semlor i februari 1771 och avled kort därefter. Han blev därför känd som kungen som åt ihjäl sig på semlor.' },
 { e: 'Gustav III grundar Svenska Akademien', y: 1786, more: 'Kungen, som själv var intresserad av litteratur och teater, instiftade akademien för att vårda det svenska språket. Den delar i dag ut Nobelpriset i litteratur.' },
 { e: 'Oscar II och unionsupplösningen med Norge', y: 1905, more: 'Norge bröt unionen med Sverige i juni 1905 och Oscar II gav upp kravet på den norska kronan utan krig. Samma år avtalade länderna om en fredlig lösning vid Karlstad.' },
 { e: 'Gustav V håller Borggårdstalet', y: 1914, more: 'Kungen höll talet inför bönder som marscherat till slottet för att kräva starkare försvar. Talet ledde till en regeringskris och liberalernas Karl Staaff avgick.' },
 { e: 'Carl XVI Gustaf blir kung efter sin farfar', y: 1973, more: 'Han tog över tronen vid 27 års ålder när Gustaf VI Adolf dog i september 1973. Han hade blivit tronföljare redan som nio månader gammal efter faderns död.' }
]);
add('upptackare', [
 { e: 'Cabral når Brasilien', y: 1500, more: 'Den portugisiske sjöfararen Pedro Álvares Cabral landade på Brasiliens kust i april 1500 och tog området i Portugals namn. Därmed började landets koloniala historia.' },
 { e: 'Ibn Battuta ger sig av på sina resor', y: 1325, more: 'Den marockanske juristen Ibn Battuta lämnade Tanger för pilgrimsresa och reste sedan i omkring 30 år genom stora delar av den muslimska världen. Hans reseskildring är en viktig historisk källa.' },
 { e: 'Zheng He leder sin första skatteflotta', y: 1405, more: 'Den kinesiske amiralen Zheng He ledde ett stort antal skepp från Kina till Sydostasien och Indiska oceanen. Expeditionerna visade Mingdynastins makt och handel.' },
 { e: 'Columbus når Amerika', y: 1492, more: 'Kristoffer Columbus seglade på uppdrag av Spanien västerut och landade i Västindien i oktober 1492. Det inledde ett varaktigt möte mellan Europa och Amerika.' },
 { e: 'Vasco da Gama når Indien sjövägen', y: 1498, more: 'Den portugisiske sjöfararen rundade Godahoppsudden och nådde Calicut. Därmed öppnades en direkt sjöväg mellan Europa och Asien.' },
 { e: 'Abel Tasman når Tasmanien', y: 1642, more: 'Den nederländske upptäcktsresanden Abel Tasman var den förste européen som kom till ön, som han kallade Van Diemens land. Den fick senare sitt nuvarande namn efter honom.' },
 { e: 'Vitus Bering seglar genom Berings sund', y: 1728, more: 'Den danskfödde Vitus Bering, i rysk tjänst, visade att Asien och Nordamerika skiljdes åt av ett sund. Sundet bär hans namn.' },
 { e: 'Livingstone ser Victoriafallen', y: 1855, more: 'Den skotske missionären och upptäcktsresanden David Livingstone nådde vattenfallet i södra Afrika och gav det namn efter drottning Victoria. Han blev känd för sina färder genom Afrika.' },
 { e: 'Stanley möter Livingstone i Ujiji', y: 1871, more: 'Journalisten Henry Morton Stanley skickades för att leta efter den försvunne Livingstone och hittade honom vid Tanganyikasjön. Mötet blev världsberömt.' },
 { e: 'Shackleton lämnar England med skeppet Endurance', y: 1914, more: 'Ernest Shackletons antarktisexpedition fastnade i packisen och fartyget krossades. Alla männen räddades trots månader på isen och en farlig färd i öppen båt.' },
 { e: 'Thor Heyerdahl seglar med Kon-Tiki', y: 1947, more: 'Norrmannen Thor Heyerdahl färdades på en balsaflotte från Peru mot Polynesien för att visa att sydamerikaner kunnat ta sig över Stilla havet. Färden tog 101 dagar.' }
]);
add('konflikter', [
 { e: 'Grekiska inbördeskriget börjar', y: 1946, more: 'Striden mellan den grekiska regeringen och kommunistiska gerillan pågick till 1949 och slutade med regeringens seger. Kriget var ett av de första i det kalla kriget och USA stödde regeringen.' },
 { e: 'Malayanska nödläget börjar', y: 1948, more: 'Brittiska styrkor bekämpade kommunistiska gerillor i Malaya fram till 1960. Gerillan besegrades och Malaya blev självständigt 1957.' },
 { e: 'Mau Mau-upproret i Kenya börjar', y: 1952, more: 'Upproret mot det brittiska kolonialstyret pågick till 1960 och slogs ned med hårda metoder. Kenya blev ändå självständigt 1963.' },
 { e: 'Ungernrevolten mot sovjetstyret', y: 1956, more: 'Ungrarna reste sig mot det kommunistiska styret i oktober 1956, men sovjetiska trupper slog ned upproret inom några veckor. Tusentals dödades och många flydde landet.' },
 { e: 'Portugals koloniala krig i Afrika börjar', y: 1961, more: 'Upproret i Angola 1961 följdes av krig i Guinea-Bissau och Moçambique. Kriget pågick till 1974 då nejlikerevolutionen störtade diktaturen i Portugal.' },
 { e: 'Kubakrisen', y: 1962, more: 'USA och Sovjetunionen stod nära kärnvapenkrig i oktober 1962 efter att sovjetiska missiler placerats på Kuba. Krisen löstes efter tretton dagar när Sovjet drog tillbaka missilerna.' },
 { e: 'Utnötningskriget mellan Egypten och Israel börjar', y: 1967, more: 'Efter sexdagarskriget fortsatte strider längs Suezkanalen till en vapenvila i augusti 1970. Ingen sida nådde en tydlig seger.' },
 { e: 'Första intifadan börjar', y: 1987, more: 'Palestinierna reste sig mot Israels ockupation av Västbanken och Gazaremsan, med demonstrationer och stenkastning. Upproret pågick till början av 1990-talet och banade väg för Osloavtalen.' },
 { e: 'Inbördeskriget i Sierra Leone börjar', y: 1991, more: 'Rebellgruppen RUF angrep regeringen och kriget pågick till 2002. Tusentals dödades och många barn tvingades bli soldater.' },
 { e: 'Andra intifadan börjar', y: 2000, more: 'Ett nytt palestinskt uppror mot Israel bröt ut i september 2000 och pågick till omkring 2005. Det präglades av våld och självmordsattentat och försvårade fredsprocessen.' }
]);
})();
