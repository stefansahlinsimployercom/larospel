(() => { const h = (window.TRACKS || []).find(t => t.id === 'historia'); if (!h) return; const have = new Set(h.categories.flatMap(c => c.events.map(e => e.e))); const add = (catId, list) => { const c = h.categories.find(x => x.id === catId); if (!c) return; list.forEach(x => { if (!have.has(x.e)) { have.add(x.e); c.events.push(x); } }); };
add('sverige2', [
 { e: 'Sverige och Norge går samman i union', y: 1814, more: 'Efter kriget mot Norge tvingades norrmännen in i en union med Sverige under den svenske kungen.' },
 { e: 'Storstrejken i Sverige', y: 1909, more: 'Arbetare över hela landet lade ned arbetet i en veckor lång konflikt med arbetsgivarna, som förlorades av fackföreningarna.' },
 { e: 'Unionen mellan Sverige och Norge upplöses', y: 1905, more: 'Norge lämnade unionen efter en folkomröstning och blev en egen självständig monarki.' },
 { e: 'Saltsjöbadsavtalet mellan LO och SAF', y: 1938, more: 'Avtalet lade grunden till den svenska modellen för fredliga förhandlingar på arbetsmarknaden.' },
 { e: 'Sverige går med i EU', y: 1995, more: 'Efter en folkomröstning 1994 blev Sverige medlem i Europeiska unionen.' },
 { e: 'Utrikesminister Anna Lindh mördas', y: 2003, more: 'Hon knivhöggs på ett varuhus i Stockholm och avled dagen därpå.' }
]);
add('uppfinn', [
 { e: 'Voltas batteri presenteras', y: 1800, more: 'Alessandro Volta visade den första elektriska batteripelaren, voltaiska stapeln.' },
 { e: 'Telegrafen visas upp av Samuel Morse', y: 1844, more: 'Det första telegrammet skickades mellan Washington och Baltimore med morsekod.' },
 { e: 'Alexander Graham Bell får patent på telefonen', y: 1876, more: 'Patentet gällde ett sätt att överföra tal elektriskt över tråd.' },
 { e: 'Thomas Edison demonstrerar glödlampan', y: 1879, more: 'Edisons glödlampa kunde lysa i många timmar och gjorde elektrisk belysning praktisk.' },
 { e: 'Bröderna Lumière visar film för publik', y: 1895, more: 'Den första betalande biovisningen hölls i Paris och födde filmkonsten.' },
 { e: 'Bröderna Wright flyger första motordrivna flygplanet', y: 1903, more: 'Flygningen vid Kitty Hawk varade bara 12 sekunder men blev flygets startskott.' },
 { e: 'Alexander Fleming upptäcker penicillinet', y: 1928, more: 'Han märkte att mögel dödade bakterier på en glömd odlingsskål.' },
 { e: 'Tim Berners-Lee föreslår World Wide Web', y: 1989, more: 'Förslaget på CERN blev grunden till webben som vi använder i dag.' }
]);
add('konflikter', [
 { e: 'Slaget vid Waterloo', y: 1815, more: 'Napoleon besegrades av Wellington och Blücher och förvisades till Sankt Helena.' },
 { e: 'Krimkriget börjar', y: 1853, more: 'Ryssland stred mot Osmanska riket, Storbritannien och Frankrike.' },
 { e: 'Amerikanska inbördeskriget börjar', y: 1861, more: 'Sydstaterna bröt sig ur unionen och kriget kom att handla om slaveriets framtid.' },
 { e: 'Tysk-franska kriget', y: 1870, more: 'Preussen vann, och Tyskland enades till ett kejsarrike året därpå.' },
 { e: 'Första världskriget bryter ut', y: 1914, more: 'Mordet på ärkehertig Franz Ferdinand i Sarajevo utlöste kriget mellan Europas stormakter.' },
 { e: 'Tyskland invaderar Polen', y: 1939, more: 'Invasionen den 1 september startade andra världskriget i Europa.' },
 { e: 'D-dagen på Normandies stränder', y: 1944, more: 'Allierade trupper landsteg i Frankrike och inledde befrielsen av Västeuropa.' },
]);
add('modern', [
 { e: 'Berlinmuren faller', y: 1989, more: 'Gränsen mellan Öst- och Västberlin öppnades och Tysklands enande blev möjligt.' },
 { e: 'Sovjetunionen upplöses', y: 1991, more: 'Unionen splittrades i femton självständiga stater.' },
 { e: 'Terrorattackerna mot USA den 11 september', y: 2001, more: 'Flygplan kapades och flögs in i World Trade Center och Pentagon.' },
 { e: 'Barack Obama väljs till USA:s president', y: 2008, more: 'Obama blev den förste svarte presidenten i USA.' },
 { e: 'Storbritannien röstar för Brexit', y: 2016, more: 'I en folkomröstning valde en knapp majoritet att lämna EU.' },
 { e: 'Euron införs som kontanter', y: 2002, more: 'Sedlar och mynt i euro ersatte nationella valutor i tolv EU-länder.' }
]);
add('sekel20', [
 { e: 'Titanic går under', y: 1912, more: 'Oceanångaren kolliderade med ett isberg på sin jungfruresa och över 1 500 människor omkom.' },
 { e: 'Ryska revolutionen', y: 1917, more: 'Bolsjevikerna under Lenin tog makten i Ryssland och störtade den provisoriska regeringen.' },
 { e: 'Börskraschen på Wall Street', y: 1929, more: 'Kraschen blev starten på den stora depressionen.' },
 { e: 'Kubakrisen', y: 1962, more: 'Sovjetiska missiler på Kuba förde USA och Sovjetunionen nära kärnvapenkrig.' },
 { e: 'Martin Luther King håller talet I have a dream', y: 1963, more: 'Talet hölls i Washington inför omkring 250 000 människor under medborgarrättsrörelsen.' },
 { e: 'Gruppen Beatles slår igenom i USA', y: 1964, more: 'Bandet uppträdde i Ed Sullivan Show inför miljontals tittare.' },
 { e: 'Muren mellan Öst- och Västberlin byggs', y: 1961, more: 'Östtyskland spärrade av gränsen för att stoppa flykten till väst.' },
 { e: 'Tjernobylolyckan', y: 1986, more: 'En reaktor exploderade i Ukraina och radioaktivt nedfall spreds över Europa.' }
]);
add('rymden', [
 { e: 'Sputnik 1 skjuts upp', y: 1957, more: 'Sovjetunionens satellit blev den första konstgjorda satelliten i omloppsbana.' },
 { e: 'Jurij Gagarin blir första människan i rymden', y: 1961, more: 'Han varvade jorden en gång på 108 minuter ombord på Vostok 1.' },
 { e: 'Apollo 11 landar på månen', y: 1969, more: 'Neil Armstrong och Buzz Aldrin gick på månens yta, och Michael Collins väntade i omloppsbana.' },
 { e: 'Rymdfärjan Columbia gör första flygningen', y: 1981, more: 'Det var första gången en återanvändbar rymdfärja flögs ut i rymden.' },
 { e: 'Hubbleteleskopet skjuts upp', y: 1990, more: 'Teleskopet i omloppsbana har gett oss otroliga bilder av universum.' },
 { e: 'Första delen av Internationella rymdstationen skjuts upp', y: 1998, more: 'Modulen Zarja blev början på rymdstationen som sedan byggts ut i många år.' }
]);
add('sporthist', [
 { e: 'De första moderna olympiska spelen i Aten', y: 1896, more: 'Pierre de Coubertin ville återuppliva de antika spelen, och 14 länder deltog.' },
 { e: 'Stockholm arrangerar olympiska spelen', y: 1912, more: 'Spelen blev kända för elektrisk tidtagning och många nya idrottsnationer.' },
 { e: 'Första fotbolls-VM spelas i Uruguay', y: 1930, more: 'Värdlandet Uruguay vann finalen mot Argentina.' },
 { e: 'Jesse Owens vinner fyra guld i Berlin', y: 1936, more: 'Den amerikanske löparen vann på hemmaplan för nazisternas propagandaspel.' },
 { e: 'Roger Bannister springer mile på under fyra minuter', y: 1954, more: 'Den brittiske löparen klarade 3.59,4 och slog en länge ansedd barriär.' },
 { e: 'Sverige arrangerar fotbolls-VM', y: 1958, more: 'Den 17-årige Pelé blev stjärna när Brasilien tog sitt första VM-guld i Sverige.' },
 { e: 'Björn Borg vinner sin första Wimbledonfinal', y: 1976, more: 'Den svenske tennisstjärnan vann Wimbledon fem år i rad.' },
 { e: 'Tre Kronor vinner ishockey-VM i Wien', y: 1987, more: 'Sverige tog sitt första VM-guld i ishockey på 25 år.' }
]);
add('musik', [
 { e: 'Beethoven får sin nionde symfoni uppförd', y: 1824, more: 'Symfonin med Ode till glädjen framfördes i Wien när tonsättaren var helt döv.' },
 { e: 'Elvis Presley spelar in sin första skiva', y: 1954, more: 'Hos Sun Records i Memphis spelade han in låten That\'s All Right.' },
 { e: 'Woodstockfestivalen hålls', y: 1969, more: 'Omkring 400 000 människor samlades i delstaten New York för tre dagars musik och fred.' },
 { e: 'Abba vinner Eurovision Song Contest', y: 1974, more: 'Med Waterloo vann gruppen tävlingen i Brighton och blev världsstjärnor.' },
 { e: 'Michael Jackson ger ut Thriller', y: 1982, more: 'Albumet blev det bäst säljande albumet genom tiderna.' },
 { e: 'MTV startar sin sändning', y: 1981, more: 'Kanalen började med musikvideor och förändrade popmusiken.' }
]);
add('nobel', [
 { e: 'De första Nobelprisen delas ut', y: 1901, more: 'Röntgen fick det första fysikpriset för upptäckten av röntgenstrålar.' },
 { e: 'Marie Curie får Nobelpriset i fysik', y: 1903, more: 'Hon fick priset tillsammans med Pierre Curie och Henri Becquerel för forskning om radioaktivitet.' },
 { e: 'Albert Einstein får Nobelpriset i fysik', y: 1921, more: 'Priset gavs för upptäckten av den fotoelektriska effekten.' },
 { e: 'Selma Lagerlöf får Nobelpriset i litteratur', y: 1909, more: 'Hon blev första kvinna att få litteraturpriset.' },
 { e: 'Nelson Mandela får Nobels fredspris', y: 1993, more: 'Han delade priset med F.W. de Klerk för att ha avskaffat apartheid.' }
]);
add('usa', [
 { e: 'Louisianaköpet', y: 1803, more: 'USA köpte ett stort område av Frankrike och fördubblade nästan sin yta.' },
 { e: 'Kalifornien guldrusch börjar', y: 1848, more: 'Guldfynd i Kalifornien lockade hundratusentals lyckosökare västerut.' },
 { e: 'Abraham Lincoln mördas', y: 1865, more: 'Presidenten sköts av skådespelaren John Wilkes Booth i en teater i Washington.' },
 { e: 'Kvinnor får rösträtt i USA', y: 1920, more: 'Det nittonde tillägget till konstitutionen gav kvinnor rätt att rösta.' },
 { e: 'Japan attackerar Pearl Harbor', y: 1941, more: 'Attacken fick USA att gå med i andra världskriget.' },
 { e: 'Kennedy-mordet i Dallas', y: 1963, more: 'Mordet chockade världen och Lyndon B. Johnson blev ny president.' },
 { e: 'Watergateskandalen leder till Nixons avgång', y: 1974, more: 'Richard Nixon blev första presidenten att avgå.' }
]);
add('tyskland', [
 { e: 'Tyskland enas till ett kejsarrike', y: 1871, more: 'Wilhelm I utropades till kejsare i Versailles och Bismarck blev rikskansler.' },
 { e: 'Hitler utses till Tysklands rikskansler', y: 1933, more: 'Nazisterna tog makten och demokratin avskaffades snabbt.' },
 { e: 'Kristallnatten', y: 1938, more: 'Judiska butiker och synagogor krossades och brändes över hela Tyskland.' },
 { e: 'Tyskland delas i Förbundsrepubliken och DDR', y: 1949, more: 'Kalla kriget delade landet i en västlig och en östlig stat.' },
 { e: 'Tyskland återförenas', y: 1990, more: 'Östtyskland upphörde och blev en del av Förbundsrepubliken Tyskland.' }
]);
add('frankrike', [
 { e: 'Napoleon kröner sig själv till kejsare', y: 1804, more: 'Ceremonin hölls i Notre-Dame i Paris och han tog kronan ur påvens händer.' },
 { e: 'Julirevolutionen i Frankrike', y: 1830, more: 'Karl X avsattes och Ludvig Filip blev kung.' },
 { e: 'Eiffeltornet invigs', y: 1889, more: 'Tornet byggdes till världsutställningen och var då världens högsta byggnad.' },
 { e: 'Dreyfusaffären inleds', y: 1894, more: 'Kaptenen Alfred Dreyfus dömdes oskyldigt för spioneri och Émile Zola skrev sitt Jag anklagar.' },
 { e: 'Majrevolten i Paris', y: 1968, more: 'Studentprotester och generalstrejk skakade Frankrike.' }
]);
add('storbritannien', [
 { e: 'Drottning Viktoria blir drottning', y: 1837, more: 'Hon regerade i över 63 år och tiden kallas den viktorianska eran.' },
 { e: 'Den första världsutställningen i Crystal Palace', y: 1851, more: 'Utställningen i London visade industrialismens nya uppfinningar.' },
 { e: 'Winston Churchill blir premiärminister', y: 1940, more: 'Han ledde landet genom andra världskriget.' },
 { e: 'Elizabeth II kröns', y: 1953, more: 'Kröningen i Westminster Abbey var den första som visades på tv.' },
 { e: 'Margaret Thatcher blir premiärminister', y: 1979, more: 'Hon blev Storbritanniens första kvinnliga premiärminister.' }
]);
add('ryssland', [
 { e: 'Napoleons ryska fälttåg', y: 1812, more: 'Den franska armén drevs tillbaka av vinter och brända jordens taktik.' },
 { e: 'Livegenskapen avskaffas i Ryssland', y: 1861, more: 'Tsar Alexander II frigjorde miljoner bönder.' },
 { e: 'Tsar Nikolaj II och hans familj avrättas', y: 1918, more: 'Bolsjevikerna sköt familjen i Jekaterinburg.' },
 { e: 'Slaget om Stalingrad slutar', y: 1943, more: 'Sovjetunionens seger blev en vändpunkt i andra världskriget.' },
 { e: 'Michail Gorbatjov blir Sovjetunionens ledare', y: 1985, more: 'Han införde reformerna glasnost och perestrojka.' }
]);
add('kina', [
 { e: 'Första opiumkriget bryter ut', y: 1839, more: 'Storbritannien tvingade Kina att öppna sina hamnar för handel.' },
 { e: 'Kina blir republik', y: 1912, more: 'Den sista kejsaren abdikerade och Sun Yat-sen blev provisorisk president.' },
 { e: 'Folkrepubliken Kina utropas', y: 1949, more: 'Mao Zedong utropade staten på Himmelska fridens torg.' },
 { e: 'Kulturrevolutionen börjar', y: 1966, more: 'Mao drev en politisk kampanj som förde med sig förföljelser och kaos.' },
 { e: 'Massakern på Himmelska fridens torg', y: 1989, more: 'Armén slog ned studentprotester i Peking.' },
 { e: 'Olympiska sommarspelen i Peking', y: 2008, more: 'Spelen invigdes den 8 augusti och Kina tog flest guldmedaljer.' }
]);
add('japan', [
 { e: 'Amerikanska flottan under Perry anländer till Japan', y: 1853, more: 'Besöket tvingade Japan att öppna sig för omvärlden efter sekler av isolering.' },
 { e: 'Meijirestaurationen', y: 1868, more: 'Kejsaren återfick makten och Japan moderniserades snabbt.' },
 { e: 'Stora Kantojordbävningen drabbar Tokyo', y: 1923, more: 'Jordbävningen och bränderna dödade över 100 000 människor.' },
 { e: 'Japan kapitulerar i andra världskriget', y: 1945, more: 'Kejsar Hirohito meddelade kapitulationen i radio.' },
 { e: 'Olympiska sommarspelen i Tokyo', y: 1964, more: 'Spelen visade Japans återhämtning, och shinkansen började rulla samma år.' }
]);
add('indien', [
 { e: 'Sepoyupproret mot britterna', y: 1857, more: 'Upproret ledde till att Brittiska Ostindiska kompaniets styre ersattes av brittiska kronan.' },
 { e: 'Gandhis saltmarsch', y: 1930, more: 'Han vandrade till havet för att göra eget salt i protest mot den brittiska saltskatten.' },
 { e: 'Indien blir självständigt', y: 1947, more: 'Britterna lämnade Indien som delades i Indien och Pakistan.' },
 { e: 'Mahatma Gandhi mördas', y: 1948, more: 'Han sköts i Delhi av en hindunationalist.' },
 { e: 'Indira Gandhi mördas', y: 1984, more: 'Premiärministern sköts av sina egna livvakter.' }
]);
})();
