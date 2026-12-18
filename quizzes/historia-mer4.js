(() => { const h = (window.TRACKS || []).find(t => t.id === 'historia'); if (!h) return; const have = new Set(h.categories.flatMap(c => c.events.map(e => e.e))); const add = (catId, list) => { const c = h.categories.find(x => x.id === catId); if (!c) return; list.forEach(x => { if (!have.has(x.e)) { have.add(x.e); c.events.push(x); } }); };
add('antiken', [
 { e: 'Slaget vid Marathon: Athen slår perserna', y: -490, more: 'Athenarna besegrade en persisk invasionsstyrka på slätten vid Marathon. Segern blev en symbol för grekisk frihet.' },
 { e: 'Slaget vid Thermopyle', y: -480, more: 'Kung Leonidas och en liten spartansk styrka höll Xerxes enorma här stången i en trång bergspassage innan de föll.' },
 { e: 'Slaget vid Gaugamela', y: -331, more: 'Alexander den store besegrade Dareios III och avgjorde därmed kampen om det persiska riket.' },
 { e: 'Slaget vid Cannae', y: -216, more: 'Hannibal omringade och utplånade en större romersk här. Det är ett av historiens mest studerade slag.' },
 { e: 'Slaget vid Zama avgör andra puniska kriget', y: -202, more: 'Scipio Africanus besegrade Hannibal i Nordafrika och Karthago tvingades kapitulera.' }
]);
add('antiken2', [
 { e: 'Julius Caesar korsar Rubicon', y: -49, more: 'Genom att föra sin armé över floden startade Caesar inbördeskriget mot senaten och Pompejus.' },
 { e: 'Julius Caesar mördas', y: -44, more: 'Ett gäng senatorer knivhögg Caesar på idus martiae, den 15 mars, för att rädda republiken.' },
 { e: 'Slaget vid Actium', y: -31, more: 'Octavianus flotta besegrade Marcus Antonius och Kleopatra. Strax därefter blev han Roms förste kejsare Augustus.' },
 { e: 'Vesuvius förstör Pompeji', y: 79, more: 'Ett vulkanutbrott begravde staden under aska och pimpsten och bevarade den för eftervärlden.' },
 { e: 'Kejsar Konstantin legaliserar kristendomen', y: 313, more: 'Ediktet i Milano gav kristna religionsfrihet i Romarriket.' }
]);
add('medeltid', [
 { e: 'Karl den store kröns till kejsare', y: 800, more: 'Påven kröntede frankernas kung på juldagen i Rom och återupplivade den västerländska kejsartiteln.' },
 { e: 'Slaget vid Hastings', y: 1066, more: 'Vilhelm Erövraren besegrade kung Harald och blev kung av England.' },
 { e: 'Magna Carta undertecknas', y: 1215, more: 'Engelska baroner tvingade kung John att acceptera att även kungen står under lagen.' },
 { e: 'Första korståget erövrar Jerusalem', y: 1099, more: 'Europeiska riddare intog staden efter en lång belägring och grundade korsfararstater.' },
 { e: 'Svarta döden når Europa', y: 1347, more: 'Pesten kom via handelsfartyg och dödade uppskattningsvis en tredjedel av Europas befolkning.' }
]);
add('modern', [
 { e: 'Gutenberg trycker bibeln', y: 1455, more: 'Boktryckarkonsten med rörliga typer gjorde böcker billiga och spred kunskap snabbt över Europa.' },
 { e: 'Martin Luther spikar upp sina teser', y: 1517, more: 'Kritiken mot avlatshandeln blev starten på reformationen.' },
 { e: 'Konstantinopel erövras av osmanerna', y: 1453, more: 'Sultan Mehmed II intog staden och det Östromerska riket upphörde.' },
 { e: 'Spanska armadan besegras', y: 1588, more: 'Englands flotta och dåligt väder slog Filip II:s invasionsflotta.' },
 { e: 'Westfaliska freden avslutar trettioåriga kriget', y: 1648, more: 'Freden grundlade principen om staters suveränitet och gav Sverige landområden i Tyskland.' }
]);
add('varlden2', [
 { e: 'Amerikanska självständighetsförklaringen', y: 1776, more: 'De tretton kolonierna förklarade sig fria från Storbritannien.' },
 { e: 'Franska revolutionen börjar med stormningen av Bastiljen', y: 1789, more: 'Parisbor stormade fängelset den 14 juli, vilket blev symbolen för revolutionens början.' },
 { e: 'James Watt förbättrar ångmaskinen', y: 1769, more: 'Hans separata kondensor gjorde ångmaskinen effektiv och drev på den industriella revolutionen.' },
 { e: 'Slaget vid Trafalgar', y: 1805, more: 'Admiral Nelson besegrade den fransk-spanska flottan men stupade själv.' },
 { e: 'Kapten Cook når Australiens östkust', y: 1770, more: 'James Cook gick i land vid Botany Bay och gjorde anspråk på området för Storbritannien.' }
]);
add('sverige', [
 { e: 'Gustav Vasa väljs till kung', y: 1523, more: 'Riksdagen i Strängnäs valde Gustav Vasa, vilket brukar ses som det moderna Sveriges födelse.' },
 { e: 'Stockholms blodbad', y: 1520, more: 'Kristian II lät avrätta ett åttiotal adelsmän och biskopar, vilket utlöste Gustav Vasas uppror.' },
 { e: 'Slaget vid Lützen och Gustav II Adolfs död', y: 1632, more: 'Kungen stupade under segern över kejsartrupperna i Tyskland.' },
 { e: 'Karl XII stupar vid Fredriksten', y: 1718, more: 'Kungen träffades av en kula under belägringen av fästningen i Norge, vilket avslutade stormaktstiden.' },
 { e: 'Slaget vid Poltava', y: 1709, more: 'Karl XII:s här förlorade mot Peter den store, vilket blev vändpunkten i stora nordiska kriget.' }
]);
add('sverige2', [
 { e: 'Västerås riksdag inför reformationen', y: 1527, more: 'Gustav Vasa fick kontroll över kyrkans egendomar och Sverige blev lutherskt.' },
 { e: 'Kalmarunionen bildas', y: 1397, more: 'Margareta förenade Danmark, Norge och Sverige under en gemensam monark.' },
 { e: 'Vasaskeppet sjunker på jungfrufärden', y: 1628, more: 'Kungens flaggskepp kantrade efter några hundra meter i Stockholms hamn.' },
 { e: 'Gustav III mördas på maskeradbal', y: 1792, more: 'Kungen sköts av Anckarström på Operan i Stockholm och dog en dryg vecka senare.' },
 { e: 'Freden i Roskilde', y: 1658, more: 'Danmark lämnade ifrån sig Skåne, Halland och Blekinge till Sverige.' }
]);
add('kina', [
 { e: 'Qin Shi Huangdi enar Kina', y: -221, more: 'Den första kejsaren slog samman stridande riken och lät bygga tidiga delar av Kinesiska muren.' },
 { e: 'Han-dynastin grundas', y: -206, more: 'Dynastin styrde i drygt fyra sekler och gav Kinas största folkgrupp dess namn.' },
 { e: 'Sidenvägen öppnas under Hankejsare', y: -130, more: 'Handelsvägarna mellan Kina och Västasien fick sin första riktiga uppsving.' },
 { e: 'Mongolerna under Kublai Khan grundar Yuandynastin', y: 1271, more: 'Kublai Khan blev kejsare över Kina och styrde från Beijing.' },
 { e: 'Mingdynastin tar makten', y: 1368, more: 'Mongolerna fördrevs och en ny kinesisk dynasti tog över.' }
]);
add('japan', [
 { e: 'Heian-kyo (Kyoto) blir huvudstad', y: 794, more: 'Staden var Japans kejserliga huvudstad i över tusen år.' },
 { e: 'Minamoto Yoritomo blir shogun', y: 1192, more: 'Kamakura-shogunatet inleddes och Japan styrdes av krigarklassen.' },
 { e: 'Slaget vid Sekigahara', y: 1600, more: 'Tokugawa Ieyasu vann och grundade det shogunat som styrde i över 250 år.' },
 { e: 'Kommodor Perry anländer till Japan', y: 1853, more: 'Amerikanska krigsfartyg tvingade Japan att öppna sina hamnar för handel.' },
 { e: 'Mongolernas invasion av Japan misslyckas', y: 1274, more: 'Stormar och japanskt motstånd stoppade den mongoliska flottan.' }
]);
add('indien', [
 { e: 'Ashoka antar buddhismen', y: -261, more: 'Efter blodiga segern i Kalinga ångrade kejsaren sig och började sprida buddhismen och icke-våld.' },
 { e: 'Vasco da Gama når Indien sjövägen', y: 1498, more: 'Den portugisiske upptäcktsresanden landsteg vid Calicut och öppnade sjövägen mellan Europa och Asien.' },
 { e: 'Slaget vid Plassey', y: 1757, more: 'Robert Clive vann över nawaben av Bengalen, vilket gav Brittiska Ostindiska kompaniet kontroll över Bengalen.' },
 { e: 'Taj Mahal börjar byggas', y: 1632, more: 'Shah Jahan lät uppföra mausoleet över sin hustru Mumtaz Mahal.' }
]);
add('upptackare', [
 { e: 'Columbus når Amerika', y: 1492, more: 'Genuesaren seglade på spansk uppdrag västerut och landsteg på Bahamas.' },
 { e: 'Magellans expedition seglar jorden runt', y: 1522, more: 'Magellan själv dog på Filippinerna men ett av fartygen återvände och fullbordade färden.' },
 { e: 'Bartolomeu Dias rundar Godahoppsudden', y: 1488, more: 'Den portugisiske sjöfararen visade att Afrika kunde seglas runt.' },
 { e: 'Cortés erövrar aztekernas Tenochtitlan', y: 1521, more: 'Spanjorerna och deras indianska allierade intog huvudstaden i dagens Mexico.' },
 { e: 'Pizarro tillfångatar inkakungen Atahualpa', y: 1532, more: 'Fångtagandet vid Cajamarca blev början på slutet för Inkariket.' }
]);
add('konflikter', [
 { e: 'Hundraårskriget börjar', y: 1337, more: 'Kriget mellan England och Frankrike varade med uppehåll i över hundra år.' },
 { e: 'Jeanne d\'Arc bränns på bål', y: 1431, more: 'Den unga franska hjältinnan avrättades i Rouen av engelsmännen och blev senare helgonförklarad.' },
 { e: 'Rosornas krig tar slut vid Bosworth', y: 1485, more: 'Henrik Tudor besegrade Rikard III och blev Henrik VII, den förste Tudorkungen.' },
 { e: 'Slaget vid Lepanto', y: 1571, more: 'En kristen flotta besegrade den osmanska i ett av de största sjöslagen med roddfartyg.' },
 { e: 'Slaget vid Wien stoppar osmanerna', y: 1683, more: 'En europeisk undsättningsarmé under Jan Sobieski besegrade osmanerna och slutade deras expansion in i Centraleuropa.' }
]);
add('monarker', [
 { e: 'Henrik VIII bryter med påven', y: 1534, more: 'Kungen blev överhuvud för engelska kyrkan eftersom påven nekade honom skilsmässa.' },
 { e: 'Elisabet I blir drottning av England', y: 1558, more: 'Hennes långa regeringstid blev en kulturell och politisk blomstringstid.' },
 { e: 'Ludvig XIV tar makten själv', y: 1661, more: 'Solkungen började regera personligen och lät senare bygga Versailles.' },
 { e: 'Katarina den stora blir tsaritsa', y: 1762, more: 'Hon störtade sin make Peter III och styrde Ryssland i över 30 år.' },
 { e: 'Maria Antoinette giljotineras', y: 1793, more: 'Frankrikes avsatta drottning avrättades under revolutionen.' }
]);
add('frankrike', [
 { e: 'Slaget vid Tours stoppar araberna', y: 732, more: 'Karl Martell besegrade en muslimsk armé och stoppade framryckningen norrut i Frankrike.' },
 { e: 'Ludvig XIV flyttar hovet till Versailles', y: 1682, more: 'Slottet blev fransk makts symbol och regeringssäte.' },
 { e: 'Bartolomeinatten', y: 1572, more: 'Tusentals protestanter, hugenotter, mördades i Paris och andra städer.' },
 { e: 'Ediktet i Nantes', y: 1598, more: 'Henrik IV gav hugenotterna religionsfrihet och avslutade de franska religionskrigen.' },
 { e: 'Ludvig XVI avrättas', y: 1793, more: 'Den avsatte kungen giljotinerades på Place de la Révolution i Paris.' }
]);
add('tyskland', [
 { e: 'Otto I kröns till kejsare', y: 962, more: 'Kröningen i Rom brukar ses som starten på det Tysk-romerska riket.' },
 { e: 'Augsburgs religionsfred', y: 1555, more: 'Furstarna fick välja katolicism eller lutherdom för sina riken.' },
 { e: 'Slaget vid Breitenfeld', y: 1631, more: 'Gustav II Adolf besegrade kejsarens armé och svenskarna blev en tung makt i trettioåriga kriget.' },
 { e: 'Fredrik den store blir kung av Preussen', y: 1740, more: 'Han byggde ut Preussen till en stormakt genom krig och reformer.' },
 { e: 'Det Tysk-romerska riket upplöses', y: 1806, more: 'Kejsar Franz II abdikerade efter Napoleons segrar.' }
]);
add('ryssland', [
 { e: 'Rus döps till kristendom under Vladimir', y: 988, more: 'Furst Vladimir av Kiev lät döpa sitt folk efter östkyrkans modell.' },
 { e: 'Ivan den förskräcklige blir förste tsar', y: 1547, more: 'Han kröntes till tsar av hela Ryssland och utökade riket kraftigt.' },
 { e: 'Peter den store grundar Sankt Petersburg', y: 1703, more: 'Staden byggdes som Rysslands nya \u201dfönster mot väst\u201d vid Östersjön.' },
 { e: 'Romanovdynastin tillträder', y: 1613, more: 'Mikhail Romanov valdes till tsar och dynastin regerade fram till 1917.' },
 { e: 'Napoleon marscherar mot Moskva', y: 1812, more: 'Den franska arméns tåg in i Ryssland slutade i katastrofal reträtt.' }
]);
add('usa', [
 { e: 'Mayflower når Amerika', y: 1620, more: 'De så kallade pilgrimerna grundade Plymouthkolonin i dagens Massachusetts.' },
 { e: 'Boston Tea Party', y: 1773, more: 'Kolonister kastade teladdning i hamnen i protest mot brittiska skatter.' },
 { e: 'Slaget vid Yorktown', y: 1781, more: 'Britterna kapitulerade och det amerikanska frihetskriget var i praktiken vunnet.' },
 { e: 'USA:s konstitution undertecknas', y: 1787, more: 'Konstitutionen i Philadelphia lade grunden för landets statsskick som gäller än idag.' },
 { e: 'Louisiana-köpet', y: 1803, more: 'USA köpte enorma landområden av Frankrike och fördubblade nästan sin yta.' }
]);
add('storbritannien', [
 { e: 'Engelska inbördeskriget börjar', y: 1642, more: 'Konflikten mellan kungen och parlamentet pågick under flera år.' },
 { e: 'Karl I avrättas', y: 1649, more: 'Kungen halshöggs efter att ha dömts för landsförräderi, och England blev republik.' },
 { e: 'Den ärorika revolutionen', y: 1688, more: 'Vilhelm av Oranien tog över tronen och parlamentets makt stärktes.' },
 { e: 'Union mellan England och Skottland', y: 1707, more: 'De två kungadömena blev det förenade kungariket Storbritannien.' },
 { e: 'Stora branden i London', y: 1666, more: 'Branden förstörde en stor del av staden, men förhållandevis få människor dog.' }
]);
})();
