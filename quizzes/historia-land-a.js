// Historia: fler händelser i landshistorierna USA, Kina, Ryssland, Frankrike, Tyskland, Storbritannien, Indien och Japan.
(() => {
  const h = (window.TRACKS || []).find(t => t.id === 'historia'); if (!h) return;
  const have = new Set(h.categories.flatMap(c => (c.events || []).map(e => e.e)));
  const add = (catId, list) => {
    const c = h.categories.find(x => x.id === catId); if (!c) return;
    list.forEach(x => { if (!have.has(x.e)) { have.add(x.e); c.events.push(x); } });
  };

  add('usa', [
    { e: 'Jamestown grundas – första bestående engelska kolonin i Nordamerika', y: 1607, more: 'Kolonin i Virginia överlevde svåra år och blev startpunkten för den engelska bosättningen i det som senare blev USA.' },
    { e: 'Boston Tea Party', y: 1773, more: 'Kolonister dumpade te från brittiska skepp i Bostons hamn i protest mot skatterna. Händelsen ledde till hårdare brittiska straffåtgärder och närmade kolonierna revolutionen.' },
    { e: 'Självständighetsförklaringen undertecknas', y: 1776, more: 'De tretton kolonierna förklarade sig fria från Storbritannien. Texten, främst skriven av Thomas Jefferson, blev USA:s grunddokument.' },
    { e: 'USA:s konstitution antas', y: 1787, more: 'Konstitutionen skrevs i Philadelphia och skapade en federal stat med maktdelning mellan president, kongress och domstolar. Den gäller än i dag.' },
    { e: 'Monroedoktrinen förkunnas', y: 1823, more: 'President Monroe varnade europeiska stormakter för att blanda sig i Amerika. Principen formade USA:s utrikespolitik i över ett sekel.' },
    { e: 'Guldrushen i Kalifornien börjar', y: 1848, more: 'Guldfynd vid Sutter’s Mill lockade hundratusentals människor västerut. Kalifornien växte snabbt och blev en delstat 1850.' },
    { e: 'Lincoln utfärdar Emancipationsförklaringen', y: 1863, more: 'Under inbördeskriget förklarade Lincoln slavarna i de upproriska sydstaterna fria. Det gjorde kriget till en kamp mot slaveriet.' },
    { e: 'Spansk-amerikanska kriget', y: 1898, more: 'USA besegrade Spanien på bara några månader och tog över Puerto Rico, Guam och Filippinerna. Landet framträdde som en global stormakt.' },
    { e: 'USA går med i första världskriget', y: 1917, more: 'Efter tyska ubåtsangrepp förklarade USA krig mot Tyskland. De amerikanska trupperna och resurserna bidrog till att avgöra kriget.' },
    { e: 'Franklin Roosevelt tillträder och inleder New Deal', y: 1933, more: 'Mitt i den stora depressionen satte Roosevelt igång statliga arbetsprogram och reformer. Statens roll i ekonomin och sociala trygghet växte kraftigt.' },
    { e: 'Apollo 11 – människan går på månen', y: 1969, more: 'Neil Armstrong och Buzz Aldrin landade på månen medan Michael Collins väntade i omloppsbana. Det blev kulmen på rymdkapplöpningen med Sovjetunionen.' },
    { e: 'Nixon avgår efter Watergateskandalen', y: 1974, more: 'Presidenten avgick för att undvika en riksrätt efter inbrottet och mörkläggningen kring Watergate. Han är den enda amerikanska presidenten som avgått.' },
    { e: 'Terrorattackerna den 11 september', y: 2001, more: 'Al-Qaida kapade fyra flygplan och slog ned bland annat World Trade Center i New York. Attackerna ledde till kriget mot terrorismen och krigen i Afghanistan och Irak.' }
  ]);

  add('kina', [
    { e: 'Konfucius föds', y: -551, more: 'Tänkaren Konfucius lärdomar om etik, ordning och respekt för förfäder och överhet kom att prägla kinesisk kultur och statsförvaltning i över två tusen år.' },
    { e: 'Qin Shi Huangdi enar Kina', y: -221, more: 'Kungen av Qin erövrade de stridande staterna och blev Kinas förste kejsare. Han införde enhetliga mått, skrift och lagar och lät bygga delar av den första Kinesiska muren.' },
    { e: 'Cai Lun förbättrar papperstillverkningen', y: 105, more: 'Hovtjänstemannen Cai Lun presenterade en billig metod att göra papper. Papper spreds sedan längs Sidenvägen och förändrade världens skriftkultur.' },
    { e: 'Stora kanalen börjar byggas', y: 605, more: 'Under Suidynastin började man binda samman Kinas floder med en enorm kanal. Den blev en viktig transportled mellan norr och söder.' },
    { e: 'Songdynastin tar makten', y: 960, more: 'Under Song blomstrade handel, städer och teknik, med uppfinningar som papperspengar och förbättrat krut och kompass.' },
    { e: 'Zheng He leder sin första skattflotta', y: 1405, more: 'Mingdynastins amiral seglade med hundratals fartyg till Sydostasien, Indien och Afrikas östkust. Expeditionerna visade Kinas sjömakt men avbröts senare.' },
    { e: 'Taipingupproret bryter ut', y: 1850, more: 'Ett religiöst och socialt uppror mot Qingdynastin kostade omkring 20 miljoner människoliv. Det är ett av historiens blodigaste inbördeskrig.' },
    { e: 'Boxarupproret', y: 1900, more: 'En nationalistisk rörelse angrep utlänningar och kristna i Kina. Upproret slogs ned av en utländsk allians och försvagade Qingdynastin ytterligare.' },
    { e: 'Folkrepubliken Kina utropas', y: 1949, more: 'Efter kommunisternas seger i inbördeskriget utropade Mao Zedong den nya staten i Peking. Nationalisterna drog sig tillbaka till Taiwan.' },
    { e: 'Stora språnget framåt inleds', y: 1958, more: 'Mao ville snabbt industrialisera Kina med folkkommuner och massproduktion av stål. Resultatet blev en förödande hungersnöd med tiotals miljoner döda.' },
    { e: 'Nixons besök i Kina', y: 1972, more: 'Den amerikanske presidentens resa till Peking vände Kalla krigets maktbalans och inledde en närmare relation mellan USA och Kina.' },
    { e: 'Massakern på Himmelska fridens torg', y: 1989, more: 'Armén slog ned studentledda demonstrationer för reformer i Peking med våld. Många dödades och krav på demokrati tystades i landet.' }
  ]);

  add('ryssland', [
    { e: 'Romanovdynastin börjar regera', y: 1613, more: 'Efter oroligheternas tid valdes Mikael Romanov till tsar. Hans ätt styrde Ryssland i över 300 år, fram till 1917.' },
    { e: 'Slaget vid Poltava', y: 1709, more: 'Peter den store besegrade Karl XII:s armé i Ukraina. Segern gjorde Ryssland till regionens ledande stormakt och Sverige förlorade sin stormaktsställning.' },
    { e: 'Katarina den stora blir kejsarinna', y: 1762, more: 'Hon tog makten efter en kupp mot sin make Peter III. Under hennes tid växte Ryssland kraftigt och landet moderniserades i västerländsk anda.' },
    { e: 'Dekabristupproret', y: 1825, more: 'Officerare gjorde uppror i Sankt Petersburg mot den nye tsaren Nikolaj I. Upproret slogs ned men blev en symbol för kampen mot envälde.' },
    { e: 'Ryssland säljer Alaska till USA', y: 1867, more: 'Tsarriket sålde Alaska för 7,2 miljoner dollar. Området var svårt att försvara och dyrt att styra.' },
    { e: 'Blodiga söndagen i Sankt Petersburg', y: 1905, more: 'Soldater sköt mot fredliga demonstranter som lämnade en petition till tsaren. Massakern utlöste 1905 års revolution och urholkade tsarens auktoritet.' },
    { e: 'Februarirevolutionen avsätter tsaren', y: 1917, more: 'Strejker och brödkravaller i Petrograd ledde till att Nikolaj II abdikerade. Därmed föll tsardömet och en provisorisk regering tog över.' },
    { e: 'Stalins stora terror når sin höjdpunkt', y: 1937, more: 'Hundratusentals människor avrättades och miljoner sattes i läger under säkerhetspolisens förföljelser. Partiet, armén och kulturlivet rensades på påstådda fiender.' },
    { e: 'Sovjetunionen vinner slaget vid Stalingrad', y: 1943, more: 'Den tyska sjätte armén omringades och kapitulerade efter månader av strider. Slaget blev vändpunkten på östfronten under andra världskriget.' },
    { e: 'Sputnik 1 skickas upp', y: 1957, more: 'Sovjetunionen sköt upp världens första konstgjorda satellit. Det chockade USA och startade rymdkapplöpningen.' },
    { e: 'Gorbatjov blir Sovjetunionens ledare', y: 1985, more: 'Mikhail Gorbatjov inledde reformerna glasnost och perestrojka. De ledde till slutet på Kalla kriget men också till Sovjetunionens upplösning.' },
    { e: 'Sovjetunionen upplöses', y: 1991, more: 'De femton republikerna blev självständiga stater och Ryssland tog över som efterträdare. Därmed var Kalla kriget definitivt över.' },
    { e: 'Rysslands fullskaliga invasion av Ukraina', y: 2022, more: 'Rysk militär gick över gränsen och angrep Ukraina från flera håll. Det blev Europas största krig sedan andra världskriget och utlöste omfattande sanktioner.' }
  ]);

  add('frankrike', [
    { e: 'Caesar besegrar galler vid Alesia', y: -52, more: 'Den galliske ledaren Vercingetorix kapitulerade efter en belägring. Romarna lade hela Gallien under sig och området romaniserades.' },
    { e: 'Karl Martell stoppar araberna vid Poitiers', y: 732, more: 'Frankerna besegrade en muslimsk armé som tagit sig norrut från Spanien. Segern anses ha stoppat det muslimska framryckandet i Västeuropa.' },
    { e: 'Karl den store kröns till kejsare', y: 800, more: 'Frankerkungen krönades av påven i Rom juledagen. Han samlade stora delar av Västeuropa i ett rike och återupplivade kejsartiteln i väst.' },
    { e: 'Bartolomeinatten', y: 1572, more: 'Tusentals protestanter, hugenotter, mördades i Paris och på andra håll under religionskrigen. Våldet förvärrade striderna mellan katoliker och protestanter.' },
    { e: 'Nantesediktet ger hugenotterna religionsfrihet', y: 1598, more: 'Henrik IV tillät protestanter att utöva sin tro i Frankrike. Ediktet avslutade religionskrigen men upphävdes av Ludvig XIV 1685.' },
    { e: 'Stormningen av Bastiljen', y: 1789, more: 'Folkmassor intog det kungliga fängelset i Paris och startade därmed franska revolutionen. Bastiljens fall blev en symbol för kampen mot envälde.' },
    { e: 'Ludvig XVI avrättas', y: 1793, more: 'Kungen giljotinerades efter att monarkin avskaffats. Revolutionen gick in i skräckväldets blodiga fas.' },
    { e: 'Versailles blir kungens residens', y: 1682, more: 'Ludvig XIV flyttade hovet till det enorma slottet utanför Paris. Där samlade han adeln under sin kontroll och slottet blev en förebild för Europas furstar.' },
    { e: 'Första franska republiken utropas', y: 1792, more: 'Monarkin avskaffades under revolutionen och Frankrike blev en republik. Samma år skrevs Marseljäsen, som senare blev nationalsång.' },
    { e: 'Eiffeltornet invigs', y: 1889, more: 'Tornet byggdes till världsutställningen i Paris på hundraårsdagen av revolutionen. Det var världens högsta byggnad och blev Frankrikes främsta symbol.' },
    { e: 'Elyséefördraget förenar Frankrike och Västtyskland', y: 1963, more: 'De forna ärkefienderna de Gaulle och Adenauer undertecknade ett fördrag om samarbete. Försoningen blev en grundpelare i det europeiska samarbetet.' },
    { e: 'Napoleon kröner sig själv till kejsare', y: 1804, more: 'Napoleon Bonaparte tog kejsartiteln i Notre-Dame och satte kronan på sitt eget huvud. Han spred sedan franska lagar och idéer över Europa.' },
    { e: 'Napoleon besegras vid Waterloo', y: 1815, more: 'En brittisk och preussisk armé slog Napoleon i Belgien. Han förvisades till ön Sankt Helena och Europas karta ritades om på Wienkongressen.' },
    { e: 'Pariskommunen', y: 1871, more: 'Efter nederlaget mot Tyskland tog radikala parisare makten i huvudstaden. Upproret slogs ned blodigt av regeringsstyrkor.' },
    { e: 'Dreyfusaffären inleds', y: 1894, more: 'Den judiske kaptenen Alfred Dreyfus dömdes oskyldigt för spioneri. Fallet splittrade Frankrike och blev en symbol för antisemitism och rättssäkerhet.' },
    { e: 'Frankrike kapitulerar och Vichyregimen bildas', y: 1940, more: 'Efter den tyska offensiven föll Frankrike på några veckor. Norra delen ockuperades och i söder styrde en samarbetsregering under Pétain.' },
    { e: 'Majrevolten i Paris', y: 1968, more: 'Studentprotester och en generalstrejk skakade Frankrike. Rörelsen krävde mer frihet och förändrade synen på samhälle och kultur.' }
  ]);

  add('tyskland', [
    { e: 'Slaget i Teutoburgerskogen', y: 9, more: 'Germanerna under Arminius förintade tre romerska legioner. Förlusten gjorde att Rom gav upp planerna på att erövra landet öster om Rhen.' },
    { e: 'Gutenberg trycker sin bibel', y: 1455, more: 'Johannes Gutenberg i Mainz använde rörliga bokstäver av metall. Tryckkonsten gjorde att kunskap och idéer kunde spridas snabbt.' },
    { e: 'Westfaliska freden avslutar trettioåriga kriget', y: 1648, more: 'Freden slöt ett av Europas blodigaste krig och försvagade kejsarens makt i Tyskland. Den lade också grunden för idén om suveräna stater.' },
    { e: 'Preussen blir ett kungarike', y: 1701, more: 'Kurfurst Fredrik III kröntes till kung Fredrik I i Königsberg. Preussen växte under de följande århundradena till Tysklands ledande makt.' },
    { e: 'Tysk-romerska riket upplöses', y: 1806, more: 'Efter Napoleons segrar avsade sig Frans II kejsartiteln. Därmed upphörde ett rike som funnits i omkring tusen år.' },
    { e: 'Revolutionerna 1848 i tyska länderna', y: 1848, more: 'Folk i många tyska stater krävde frihet, författningar och ett enat Tyskland. Nationalförsamlingen i Frankfurt misslyckades, men idéerna levde vidare.' },
    { e: 'Bismarck blir Preussens regeringschef', y: 1862, more: 'Otto von Bismarck ville ena Tyskland genom blod och järn. Genom tre krig skapade han ett enat tyskt rike 1871.' },
    { e: 'Ölkällarkuppen i München', y: 1923, more: 'Hitler och nazisterna försökte ta makten med ett väpnat uppror. Kuppen misslyckades och Hitler dömdes till fängelse, där han skrev Mein Kampf.' },
    { e: 'Wannseekonferensen', y: 1942, more: 'Nazistiska ledare samordnade i en villa utanför Berlin planerna på att mörda Europas judar. Mötet är en del av förloppet bakom Förintelsen.' },
    { e: 'Nürnbergrättegångarna', y: 1945, more: 'Nazistiska huvudansvariga ställdes inför en internationell domstol för krigsbrott och brott mot mänskligheten. Rättegångarna lade grunden för modern folkrätt.' },
    { e: 'Västtyskland går med i Nato', y: 1955, more: 'Tio år efter kriget fick Västtyskland ett eget försvar och blev medlem i försvarsalliansen. Östblocket svarade med Warszawapakten.' },
    { e: 'Weimarrepubliken utropas', y: 1919, more: 'Efter kejsarens fall och första världskrigets slut fick Tyskland sin första parlamentariska demokrati. Den var instabil och föll när nazisterna tog makten.' },
    { e: 'Hyperinflationen i Tyskland', y: 1923, more: 'Pengarna förlorade nästan allt värde och folk bar skottkärror med sedlar för att handla. Krisen skadade förtroendet för republiken och medelklassens sparande.' },
    { e: 'Kristallnatten', y: 1938, more: 'Nazister brände synagogor och förstörde judiska affärer över hela Tyskland. Tusentals judar fängslades och förföljelsen trappades upp.' },
    { e: 'Tysklands ovillkorliga kapitulation', y: 1945, more: 'Nazityskland kapitulerade den 8 maj och Europa befriades från kriget. Landet delades upp i fyra ockupationszoner.' },
    { e: 'Berlinblockaden', y: 1948, more: 'Sovjetunionen stängde alla landvägar till Västberlin. Västmakterna försörjde staden med flygbro i nästan ett år.' },
    { e: 'Angela Merkel blir förbundskansler', y: 2005, more: 'Hon blev Tysklands första kvinnliga kansler och styrde i 16 år. Merkel präglade EU:s politik under flera kriser.' }
  ]);

  add('storbritannien', [
    { e: 'Kung Johan undertecknar Magna Carta', y: 1215, more: 'Adelsmän tvingade kungen att acceptera att även han stod under lagen. Dokumentet blev en grundsten för brittisk och senare västerländsk rättstradition.' },
    { e: 'Digerdöden når England', y: 1348, more: 'Pesten dödade en stor del av befolkningen. Arbetskraften blev knapp och bönderna fick bättre villkor, vilket skakade feodalsamhället.' },
    { e: 'Elizabeth I blir drottning av England', y: 1558, more: 'Under hennes långa styre blomstrade kultur med bland annat Shakespeare, och England blev en protestantisk sjömakt. Perioden kallas den elisabetanska tiden.' },
    { e: 'Kronornas union – Jakob VI av Skottland blir kung av England', y: 1603, more: 'När Elizabeth I dog utan barn ärvde den skotske kungen Englands tron. De två rikena fick samma monark men egna parlament.' },
    { e: 'Stora branden i London', y: 1666, more: 'Branden startade i ett bageri och förstörde en stor del av den gamla staden. Efter branden byggdes London upp på nytt, bland annat med Sankt Pauls katedral.' },
    { e: 'Ärorika revolutionen', y: 1688, more: 'Jakob II tvingades fly och Vilhelm av Oranien och Maria övertog tronen. Parlamentets makt över kungen stärktes och en bill of rights följde.' },
    { e: 'Slaget vid Trafalgar', y: 1805, more: 'Amiral Nelson besegrade den franska och spanska flottan utanför Spaniens kust men stupade själv. Segern gav Storbritannien herravälde över haven i ett sekel.' },
    { e: 'Slaveriet avskaffas i det brittiska imperiet', y: 1833, more: 'Parlamentet antog en lag som förbjöd slaveri i kolonierna. Slavägare fick ekonomisk ersättning, de slavar som fick friheten fick ingen.' },
    { e: 'Irländska fristaten bildas', y: 1922, more: 'Efter självständighetskriget fick större delen av Irland självstyre. Nordirland stannade kvar i Storbritannien.' },
    { e: 'Nationella hälsovården NHS grundas', y: 1948, more: 'Sjukvård blev kostnadsfri för alla vid behandlingen. NHS blev en av efterkrigstidens viktigaste välfärdsreformer.' },
    { e: 'Elizabeth II kröns i Westminster Abbey', y: 1953, more: 'Kröningen sändes i tv och följdes av miljoner. Hon blev den längst regerande monarken i brittisk historia.' },
    { e: 'Margaret Thatcher blir premiärminister', y: 1979, more: 'Hon blev Storbritanniens första kvinnliga premiärminister. Hennes regering privatiserade statliga företag och minskade fackens makt.' },
    { e: 'Falklandskriget', y: 1982, more: 'Argentina invaderade de brittiska Falklandsöarna i Sydatlanten. Storbritannien skickade en flotta och återtog öarna på ett par månader.' }
  ]);

  add('indien', [
    { e: 'Alexander den store når Indien', y: -326, more: 'Makedonierna besegrade kung Poros vid floden Hydaspes. Soldaterna vägrade gå längre österut och Alexander vände tillbaka.' },
    { e: 'Guptariket grundas', y: 320, more: 'Chandragupta I startade ett rike som ofta kallas Indiens gyllene tidsålder. Vetenskap, matematik och konst blomstrade, och talet noll utvecklades.' },
    { e: 'Delhisultanatet grundas', y: 1206, more: 'Muslimska härskare tog makten i norra Indien och gjorde Delhi till sin huvudstad. Sultanatet styrde stora delar av landet i över 300 år.' },
    { e: 'Vasco da Gama når Indien sjövägen', y: 1498, more: 'Den portugisiske upptäckaren landade vid Calicut efter att ha seglat runt Afrika. Den nya sjövägen öppnade för europeisk handel och kolonialism.' },
    { e: 'Brittiska Ostindiska kompaniet grundas', y: 1600, more: 'Drottning Elizabeth I gav handelsbolaget monopol på handeln med Östindien. Kompaniet växte med tiden till en militär och politisk makt i Indien.' },
    { e: 'Bygget av Taj Mahal inleds', y: 1632, more: 'Mogulkejsaren Shah Jahan lät bygga ett mausoleum i Agra åt sin avlidna hustru Mumtaz Mahal. Byggnaden är ett av världens mest kända monument.' },
    { e: 'Brittiska kronan tar över styret av Indien', y: 1858, more: 'Efter sepoyupproret upplöstes Ostindiska kompaniet och Indien styrdes direkt av Storbritannien. Landet kallades brittiska Raj.' },
    { e: 'Indiska nationalkongressen grundas', y: 1885, more: 'Partiet bildades för att ge indier röst i styret. Det blev motorn i självständighetsrörelsen.' },
    { e: 'Amritsarmassakern', y: 1919, more: 'Brittiska soldater sköt mot en obeväpnad folksamling i Jallianwala Bagh. Hundratals dödades och massakern stärkte kravet på självständighet.' },
    { e: 'Gandhis saltmarsch', y: 1930, more: 'Gandhi gick till havet för att utvinna salt i protest mot den brittiska saltskatten. Aktionen blev en symbol för icke-våldsmotstånd.' },
    { e: 'Indira Gandhi mördas', y: 1984, more: 'Premiärministern sköts av sina sikhiska livvakter efter operationen mot Gyllene templet. Mordet utlöste våldsamma upplopp mot sikher.' },
    { e: 'Chandrayaan-3 landar nära månens sydpol', y: 2023, more: 'Indien blev det fjärde landet med en mjuklandning på månen och det första vid sydpolsområdet. Det visade landets växande rymdprogram.' }
  ]);

  add('japan', [
    { e: 'Prins Shotoku inför sjutton artiklars konstitution', y: 604, more: 'Dokumentet lade vikt vid enighet, lydnad mot kejsaren och buddhism. Det stärkte den centrala makten under Yamatoriket.' },
    { e: 'Mongolernas första invasionsförsök mot Japan', y: 1274, more: 'Kublai Khans flotta landsteg vid Kyushu men drog sig tillbaka efter en storm. Ett nytt försök 1281 slogs tillbaka av den så kallade gudomliga vinden.' },
    { e: 'Ashikaga-shogunatet grundas', y: 1336, more: 'Ashikaga Takauji tog makten och flyttade shogunatets säte till Kyoto. Perioden kallas Muromachi och präglade bland annat japansk konst och teceremoni.' },
    { e: 'Önin-kriget inleder inbördeskrigens tid', y: 1467, more: 'En maktkamp i Kyoto utvecklades till ett tio år långt krig. Därefter föll Japan i den långa Sengoku-eran, de stridande staternas tid.' },
    { e: 'Slaget vid Sekigahara', y: 1600, more: 'Tokugawa Ieyasu besegrade sina rivaler i ett avgörande fältslag. Segern öppnade vägen för hans shogunat tre år senare.' },
    { e: 'Japan stänger sina gränser', y: 1639, more: 'Shogunatet förbjöd nästan all utländsk handel och förbjöd japaner att resa utomlands. Isoleringen varade i över 200 år.' },
    { e: 'Första kinesisk-japanska kriget börjar', y: 1894, more: 'Japan besegrade Kina och fick bland annat Taiwan. Segern visade att det moderniserade Japan blivit en regional stormakt.' },
    { e: 'Stora Kantojordbävningen', y: 1923, more: 'En våldsam jordbävning och efterföljande bränder ödelade Tokyo och Yokohama. Över 100 000 människor dog.' },
    { e: 'Japan invaderar Manchuriet', y: 1931, more: 'Japanska trupper tog kontroll över den kinesiska regionen och skapade marionettstaten Manchukuo. Det inledde Japans militära expansion i Asien.' },
    { e: 'Japans nya fredskonstitution träder i kraft', y: 1947, more: 'Efter kriget gjordes kejsaren till en symbol och artikel 9 förbjöd landet att föra krig. Japan blev en parlamentarisk demokrati.' },
    { e: 'Tohoku-jordbävningen och tsunamin i Japan', y: 2011, more: 'En av de starkaste jordbävningarna någonsin utlöste en jättevåg som dödade omkring 18 000 människor. Katastrofen orsakade också kärnkraftsolyckan i Fukushima.' },
    { e: 'Kejsar Akihito abdikerar', y: 2019, more: 'Det var första gången på två århundraden som en japansk kejsare lämnade tronen. Hans son Naruhito efterträdde honom och en ny era, Reiwa, började.' }
  ]);
})();
