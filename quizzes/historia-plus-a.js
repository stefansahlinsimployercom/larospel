// Historia: fler händelser i sverige, antiken, modern, sverige2, upptack, varlden2, lusofon, nobel, medeltid, sekel20, monarker, antiken2, uppfinn, sporthist.
(() => {
  const h = (window.TRACKS || []).find(t => t.id === 'historia'); if (!h) return;
  const have = new Set(h.categories.flatMap(c => (c.events || []).map(e => e.e)));
  const add = (catId, list) => { const c = h.categories.find(x => x.id === catId); if (!c) return; list.forEach(x => { if (!have.has(x.e)) { have.add(x.e); c.events.push(x); } }); };

  add('sverige', [
    { e: "Första boken trycks i Sverige", y: 1483, more: "Dialogus creaturarum trycktes i Stockholm av Johann Snell och räknas som Sveriges äldsta bevarade tryckta bok." },
    { e: "Engelbrektsupproret mot unionskungen börjar", y: 1434, more: "Bergslagens bönder och gruvarbetare reste sig under Engelbrekt Engelbrektsson mot Erik av Pommerns hårda skatter och fogdar. Upproret blev starten på en lång rad frihetskamper mot unionen." },
    { e: "Sten Sture den äldre besegrar den danske kungen vid Brunkeberg", y: 1471, more: "Segern över Kristian I utanför Stockholm stärkte Sturarnas ställning som riksföreståndare och den svenska självständigheten." },
    { e: "Gustav Vasas bibel ger Sverige ett enhetligt skriftspråk", y: 1541, more: "Bibelöversättningen, den första kompletta på svenska, blev en grund för det moderna svenska skriftspråket och för reformationen i landet." },
    { e: "Arvriket införs i Västerås", y: 1544, more: "Riksdagen beslutade att kronan skulle ärvas i släkten Vasa, så att kungen inte längre valdes. Det gjorde Sverige till ett arvkungadöme." },
    { e: "Freden i Brömsebro – Sverige får Gotland och Jämtland", y: 1645, more: "Danmark avstod bland annat Gotland, Ösel, Jämtland och Härjedalen efter Torstensonskriget, vilket stärkte Sveriges stormaktsställning." },
    { e: "Slaget vid Lund – Karl XI besegrar danskarna", y: 1676, more: "Under skånska kriget var slaget vid Lund ett av Nordens blodigaste. Segern hjälpte Sverige att behålla Skåne." },
    { e: "Karl XII vinner slaget vid Narva", y: 1700, more: "Med en betydligt mindre armé slog Karl XII en rysk styrka i början av stora nordiska kriget, en seger som gjorde honom känd i hela Europa." },
    { e: "Freden i Nystad avslutar stora nordiska kriget", y: 1721, more: "Sverige avstod Estland, Livland, Ingermanland och delar av Karelen till Ryssland, som därmed blev Östersjöns främsta makt." },
    { e: "Gustav III:s statskupp avslutar frihetstiden", y: 1772, more: "Kungen genomförde en blodfri kupp och införde en ny regeringsform som gav honom större makt än riksdagen." },
    { e: "Regeringsformen antas efter Gustav IV Adolfs avsättning", y: 1809, more: "Den nya grundlagen delade makten mellan kung och riksdag och byggde på maktfördelning. Den gällde i över 160 år." },
    { e: "Enkammarriksdag ersätter tvåkammarsystemet", y: 1971, more: "Första och andra kammaren slogs ihop till en enda kammare, vilket gjorde det svenska parlamentet enklare och mer proportionellt." }
  ]);

  add('antiken', [
    { e: "Romerska republiken utropas efter att kungarna fördrivits", y: -509, more: "Enligt traditionen avsattes den siste kungen Tarquinius Superbus och Rom styrdes därefter av folkvalda ämbetsmän, konsuler." },
    { e: "Slaget vid Salamis – grekerna slår den persiska flottan", y: -480, more: "Atenarna och deras allierade besegrade Xerxes flotta i sundet vid Salamis, vilket vände kriget till grekernas fördel." },
    { e: "Alexander besegrar Dareios vid Gaugamela", y: -331, more: "Segern öppnade vägen till Babylon och Persepolis och innebar slutet för det persiska Akemenidriket." },
    { e: "Karthago jämnas med marken", y: -146, more: "Efter tredje puniska kriget förstörde Rom Karthago fullständigt och blev den obestridda stormakten i västra Medelhavet." },
    { e: "Octavianus blir Augustus – Roms förste kejsare", y: -27, more: "Senaten gav Octavianus hederstiteln Augustus, och republiken övergick i praktiken till kejsardöme." },
    { e: "Romarriket når sin största utsträckning", y: 117, more: "Under kejsar Trajanus erövringar sträckte sig riket från Brittannien till Mesopotamien." },
    { e: "Konstantin och Licinius utfärdar Milanoediktet", y: 313, more: "Ediktet gav kristna religionsfrihet i Romarriket och avslutade de stora förföljelserna." },
    { e: "Västgoterna plundrar Rom", y: 410, more: "Under Alarik intog västgoterna den eviga staden, första gången på nästan 800 år, vilket chockade hela den antika världen." },
    { e: "Karl Martell stoppar araberna vid Tours", y: 732, more: "Frankerna slog tillbaka ett muslimskt framstöd från Spanien in i Frankrike, vilket ofta ses som en vändpunkt för Västeuropa." },
    { e: "Stora schismen delar kristenheten", y: 1054, more: "Kyrkan i väst under påven och kyrkan i öst under patriarken i Konstantinopel utbytte bannlysningar och blev katolsk respektive ortodox." },
    { e: "Korsfarare erövrar Jerusalem", y: 1099, more: "Det första korståget nådde sitt mål och Jerusalem blev huvudstad i ett kristet kungarike i det heliga landet." },
    { e: "Mongolerna plundrar Bagdad", y: 1258, more: "Hulagu Khans arméer störtade det abbasidiska kalifatet och förstörde stadens berömda bibliotek, vilket blev slutet på islams gyllene tidsålder." }
  ]);

  add('modern', [
    { e: "Henrik VIII blir överhuvud för Engelska kyrkan", y: 1534, more: "Genom suprematiakten bröt England med påven i Rom och skapade en egen kyrka, anglikanska kyrkan." },
    { e: "Spanska armadan besegras", y: 1588, more: "Den engelska flottan och stormarna drev tillbaka Spaniens stora invasionsflotta, vilket gjorde England till en växande sjömakt." },
    { e: "Trettioåriga kriget bryter ut med Prags fönsterkastning", y: 1618, more: "Böhmiska adelsmän kastade ut kejsarens ståthållare genom ett fönster. Konflikten växte till ett av Europas mest förödande krig." },
    { e: "Engelska inbördeskriget bryter ut", y: 1642, more: "Konflikten mellan kung Karl I och parlamentet ledde till att kungen avrättades 1649 och England en tid blev republik." },
    { e: "Ärorika revolutionen avsätter Jakob II", y: 1688, more: "Parlamentet bjöd in Vilhelm av Oranien som kung och befäste att kungen styr under lagen, en grund för Englands konstitutionella monarki." },
    { e: "Haiti blir självständigt efter ett slavuppror", y: 1804, more: "Haiti blev den första självständiga staten som grundats av tidigare slavar och ses som den enda framgångsrika slavrevolutionen." },
    { e: "Revolutionerna sveper över Europa", y: 1848, more: "Folkresningar i bland annat Frankrike, Tyskland och Österrike krävde friare styrelseskick, även om många slogs ned snabbt." },
    { e: "Tyska riket utropas i Versailles", y: 1871, more: "Efter segern över Frankrike förenades de tyska staterna under Preussen med Vilhelm I som kejsare och Bismarck som kansler." },
    { e: "Versaillesfreden avslutar första världskriget", y: 1919, more: "Fredsavtalet tvingade Tyskland till territoriella förluster och skadestånd, vilket skapade bitterhet som senare utnyttjades av nazisterna." },
    { e: "Hitler utses till tysk rikskansler", y: 1933, more: "Han ledde snart landet in i en diktatur där demokratin och oppositionen avskaffades." },
    { e: "Romfördraget grundar EEG", y: 1957, more: "Sex länder bildade Europeiska ekonomiska gemenskapen, föregångaren till dagens EU." }
  ]);

  add('sverige2', [
    { e: "Göta kanal invigs", y: 1832, more: "Kanalen mellan Östersjön och Kattegatt byggdes i över 20 år, till stor del för hand, och blev en viktig transportled." },
    { e: "Stambanan mellan Stockholm och Göteborg är klar", y: 1862, more: "Statens järnvägar började byggas på 1850-talet, och järnvägen knöt ihop Sveriges största städer och påskyndade industrialiseringen." },
    { e: "Storstrejken lamslår Sverige", y: 1909, more: "Strejken, som engagerade över 300 000 arbetare, förlorades av facket men fick stor betydelse för arbetarrörelsens organisering." },
    { e: "Åttatimmarsdagen införs i Sverige", y: 1919, more: "En lag begränsade arbetsdagen till åtta timmar, ett stort steg för arbetares villkor." },
    { e: "Första kvinnorna tar plats i riksdagen", y: 1922, more: "Efter valet 1921 invaldes fem kvinnor, som därmed blev Sveriges första kvinnliga riksdagsledamöter." },
    { e: "Kreugerkraschen skakar Sverige", y: 1932, more: "Tändsticksmagnaten Ivar Kreuger tog sitt liv i Paris, och hans stora finansimperium föll samman och drabbade många sparare." },
    { e: "ABBA vinner Eurovision Song Contest", y: 1974, more: "Med låten Waterloo i Brighton blev gruppen världskända och Sverige fick sin första vinst i tävlingen." },
    { e: "Sverige förbjuder barnaga som första land", y: 1979, more: "Lagen sade att barn inte får utsättas för kroppsliga bestraffningar. Den blev förebild för många andra länder." },
    { e: "Svenskarna säger nej till euron", y: 2003, more: "I folkomröstningen röstade en majoritet mot att införa euron, så Sverige behöll kronan." },
    { e: "Anna Lindh mördas", y: 2003, more: "Utrikesministern knivhöggs i varuhuset NK i Stockholm och dog dagen därpå, strax före euroomröstningen." }
  ]);

  add('upptack', [
    { e: "Vesalius ger ut sin anatomibok", y: 1543, more: "Boken De humani corporis fabrica byggde på egna dissektioner och rättade många av antikens felaktiga föreställningar om människokroppen." },
    { e: "William Harvey beskriver blodets kretslopp", y: 1628, more: "Han visade att hjärtat pumpar runt blodet i en sluten krets, en grund för modern fysiologi." },
    { e: "Hooke ger ut Micrographia och ger cellen dess namn", y: 1665, more: "Genom mikroskop såg han små kammare i kork och kallade dem celler, och boken väckte stort intresse för mikroskopi." },
    { e: "Leeuwenhoek upptäcker bakterier", y: 1676, more: "Holländaren byggde egna mikroskop och blev först med att se mikroskopiska organismer, som han kallade animalcules." },
    { e: "Priestley isolerar syre", y: 1774, more: "Engelsmannen upptäckte gasen som han kallade deflogistonerad luft. Lavoisier gav den senare namnet oxygen." },
    { e: "Faraday upptäcker elektromagnetisk induktion", y: 1831, more: "Han visade att en föränderlig magnetism kan skapa elektrisk ström, principen bakom generatorer och transformatorer." },
    { e: "Mendel lägger fram sina ärftlighetslagar", y: 1865, more: "Genom ärtkorsningar visade munken att egenskaper ärvs i bestämda enheter, men hans arbete uppmärksammades först efter hans död." },
    { e: "Becquerel upptäcker radioaktiviteten", y: 1896, more: "Franske fysikern såg att uransalter sände ut strålning utan yttre energi, vilket Marie och Pierre Curie sedan utforskade." },
    { e: "Thomson upptäcker elektronen", y: 1897, more: "Han visade att katodstrålar består av små negativt laddade partiklar, den första kända delen av atomen." },
    { e: "Einstein publicerar den speciella relativitetsteorin", y: 1905, more: "Teorin med formeln E=mc² förändrade synen på rum, tid och energi. Samma år förklarade han även den fotoelektriska effekten." },
    { e: "Rutherford upptäcker atomkärnan", y: 1911, more: "Ett experiment med alfapartiklar mot guldfolie visade att atomens massa sitter i en liten, tät kärna." },
    { e: "Einstein lägger fram den allmänna relativitetsteorin", y: 1915, more: "Den beskriver gravitation som krökning av rumtiden och bekräftades 1919 vid en solförmörkelse." },
    { e: "Hubble visar att universum expanderar", y: 1929, more: "Edwin Hubble såg att avlägsna galaxer rör sig bort från oss, vilket blev ett stöd för teorin om Big Bang." },
    { e: "Watson och Crick beskriver DNA:s struktur", y: 1953, more: "Med hjälp av Rosalind Franklins röntgenbilder föreslog de dubbelspiralen, som förklarade hur arvsmassan kopieras." },
    { e: "Fåret Dolly klonas", y: 1996, more: "Dolly blev det första däggdjuret som klonats från en vuxen cell, vilket väckte debatt om etik och genteknik." },
    { e: "Higgspartikeln påvisas vid CERN", y: 2012, more: "Partikeln förklarar hur andra partiklar får massa. Den hade förutsagts på 1960-talet." },
    { e: "Första bilden av ett svart hål offentliggörs", y: 2019, more: "Event Horizon Telescope fångade skuggan av det svarta hålet i galaxen M87, ett gemensamt arbete av många teleskop." }
  ]);

  add('varlden2', [
    { e: "Babur segrar vid Panipat och grundar Mogulriket", y: 1526, more: "Segern över sultanen i Delhi blev början på mogulernas välde över stora delar av Indien i flera hundra år." },
    { e: "Första opiumkriget bryter ut mellan Storbritannien och Kina", y: 1839, more: "Kriget handlade om Kinas försök att stoppa opiumhandeln och slutade med ett fördrag som gav britterna Hongkong." },
    { e: "Perry tvingar Japan att öppna sina hamnar", y: 1853, more: "Amerikanska krigsfartyg under Matthew Perry avslutade Japans långa isolering och bidrog till Meijirestaurationen." },
    { e: "Sepoyupproret mot det brittiska styret i Indien", y: 1857, more: "Indiska soldater i brittisk tjänst gjorde uppror, och efteråt tog den brittiska kronan över styret från Ostindiska kompaniet." },
    { e: "Xinhairevolutionen störtar det kinesiska kejsardömet", y: 1911, more: "Den sista kejsaren abdikerade 1912 och Kina blev republik med Sun Yat-sen som en ledande gestalt." },
    { e: "Apartheid införs i Sydafrika", y: 1948, more: "Efter Nationella partiets valseger lagstiftades om rasåtskillnad som pågick i över 40 år." },
    { e: "Kubanska revolutionen – Fidel Castro tar makten", y: 1959, more: "Castros gerillarörelse störtade diktatorn Batista och Kuba blev en kommunistisk stat nära Sovjetunionen." },
    { e: "Kulturrevolutionen inleds i Kina", y: 1966, more: "Mao Zedong mobiliserade ungdomar, de röda gardena, mot påstådda motståndare, vilket orsakade stort lidande och förstörelse." },
    { e: "Oljekrisen får priserna att rusa", y: 1973, more: "Arabländerna införde ett oljeembargo mot länder som stödde Israel, vilket skapade bensinbrist och ekonomisk kris i väst." },
    { e: "Iranska revolutionen avsätter shahen", y: 1979, more: "Ayatollah Khomeini återvände och Iran blev en islamisk republik." },
    { e: "Massakern på Himmelska fridens torg", y: 1989, more: "Kinesiska militären slog ner studentledda demonstrationer för demokrati i Peking." },
    { e: "Folkmordet i Rwanda", y: 1994, more: "Under omkring 100 dagar dödades hundratusentals tutsier och moderata hutuer, medan omvärlden i stort sett stod passiv." },
    { e: "Arabiska våren börjar i Tunisien", y: 2011, more: "Protester som utlöstes i Tunisien spreds till flera arabländer och störtade ledare i bland annat Tunisien och Egypten." },
    { e: "Storbritannien röstar för att lämna EU", y: 2016, more: "Folkomröstningen, känd som Brexit, ledde till att landet lämnade unionen 2020." },
    { e: "Ryssland invaderar Ukraina fullt ut", y: 2022, more: "Invasionen i februari inledde det största kriget i Europa sedan andra världskriget och ledde till omfattande sanktioner mot Ryssland." }
  ]);

  add('lusofon', [
    { e: "Portugal erövrar Ceuta", y: 1415, more: "Erövringen i Nordafrika blev starten på det portugisiska imperiebygget och de stora upptäcktsresorna." },
    { e: "Bartolomeu Dias rundar Godahoppsudden", y: 1488, more: "Han visade att det gick att segla runt Afrikas sydspets, vilket öppnade sjövägen till Indien." },
    { e: "Portugal erövrar Goa", y: 1510, more: "Afonso de Albuquerque tog staden i Indien, som blev centrum för portugisiskt välde i Asien i mer än 450 år." },
    { e: "Portugiser når Japan", y: 1543, more: "Portugisiska handlare var bland de första européerna i Japan och introducerade bland annat musköter." },
    { e: "Salvador grundas som Brasiliens första huvudstad", y: 1549, more: "Staden grundades av Tomé de Sousa och var koloniens centrum och en stor hamn för sockerhandeln och slavhandeln." },
    { e: "Rio de Janeiro grundas", y: 1565, more: "Portugiserna grundade staden vid Guanabarabukten, som senare blev Brasiliens huvudstad och största kulturcentrum." },
    { e: "Kung Sebastião stupar i slaget vid Alcácer Quibir", y: 1578, more: "Den unge kungen dog barnlös i Marocko, vilket ledde till en tronföljdskris." },
    { e: "Portugal hamnar under spanska kronan", y: 1580, more: "Filip II av Spanien blev även kung av Portugal, och de båda rikena förenades i 60 år." },
    { e: "Portugal återfår sin självständighet från Spanien", y: 1640, more: "Hertigen av Braganza utropades till Johan IV, och Braganzahuset styrde Portugal in på 1900-talet." },
    { e: "Portugal blir republik", y: 1910, more: "Monarkin störtades och Manuel II gick i exil. Republiken blev instabil och efterträddes av en diktatur." },
    { e: "Estado Novo – Salazars diktatur får sin konstitution", y: 1933, more: "António de Oliveira Salazar byggde en auktoritär enpartistat som varade till nejlikerevolutionen." },
    { e: "Indien tar över Goa från Portugal", y: 1961, more: "Indiska trupper annekterade de portugisiska områdena, vilket avslutade över 450 års portugisiskt styre där." },
    { e: "Angola och Moçambique blir självständiga", y: 1975, more: "Efter nejlikerevolutionen lämnade Portugal sina afrikanska kolonier, som ofta drogs in i långa inbördeskrig." },
    { e: "Brasilien får civilt styre efter militärdiktaturen", y: 1985, more: "Efter över 20 år av militärstyre valdes en civil president, och landet gick mot demokrati." },
    { e: "Lusofona länders gemenskap CPLP bildas", y: 1996, more: "Portugisisktalande länder inrättade en gemensam organisation för språk, kultur och samarbete." },
    { e: "Macau överlämnas till Kina", y: 1999, more: "Den sista europeiska kolonin i Asien återgick till Kina och avslutade över 400 års portugisisk närvaro." },
    { e: "Östtimor blir självständigt", y: 2002, more: "Efter Indonesiens ockupation och FN-styre blev landet självständigt, och portugisiska är ett av dess officiella språk." }
  ]);

  add('nobel', [
    { e: "Nobelpris: tuberkelbacillen identifieras", y: 1905, more: "Robert Koch fick medicinpriset för att ha hittat bakterien bakom tuberkulos, vilket banade väg för diagnostik och behandling." },
    { e: "Nobelpris: trådlös telegrafi – radions födelse", y: 1909, more: "Marconi och Braun belönades för utvecklingen av radiosändningar utan trådar." },
    { e: "Nobelpris: röntgenkristallografi – atomernas ordning i kristaller", y: 1915, more: "Fadern och sonen Bragg visade hur röntgenstrålar kan användas för att kartlägga atomernas placering i material." },
    { e: "Nobelpris: Bohrs atommodell", y: 1922, more: "Niels Bohr belönades för sin förklaring av hur elektroner ordnar sig i atomens skal." },
    { e: "Nobelpris: streptomycin – första medlet mot tuberkulos", y: 1952, more: "Selman Waksman upptäckte ett antibiotikum som blev det första effektiva läkemedlet mot sjukdomen." },
    { e: "Nobelpris: datortomografi – tredimensionella bilder av kroppen", y: 1979, more: "Hounsfield och Cormack utvecklade tekniken som gör att läkare kan se genomskärningar av kroppen med röntgen." },
    { e: "Nobelpris: fullerener – kolatomer i bollform", y: 1996, more: "Upptäckten av en ny form av rent kol öppnade ett helt nytt forskningsfält inom nanoteknik." },
    { e: "Nobelpris: grafen – ett lager av kolatomer", y: 2010, more: "Geim och Novoselov isolerade det tunnaste material som finns, ett enda atomlager tjockt och mycket starkt." },
    { e: "Nobelpris: provrörsbefruktning", y: 2010, more: "Robert Edwards belönades för utvecklingen av IVF, som har hjälpt miljontals par att få barn." },
    { e: "Nobelpris: universums accelererande utvidgning", y: 2011, more: "Mätningar av avlägsna supernovor visade att universum expanderar allt snabbare, vilket pekar på mörk energi." },
    { e: "Nobelpris: vuxna celler kan göras om till stamceller", y: 2012, more: "Gurdon och Yamanaka visade att specialiserade celler kan återställas till ett tidigt stadium, vilket öppnar för ny medicin." },
    { e: "Nobelpris: Higgsmekanismen", y: 2013, more: "Englert och Higgs belönades för teorin om hur partiklar får massa, som bekräftades året innan vid CERN." },
    { e: "Nobelpris: immunterapi mot cancer", y: 2018, more: "Allison och Honjo upptäckte hur man kan släppa bromsarna på immunförsvaret så att det angriper tumörer." },
    { e: "Nobelpris: klimatmodeller och komplexa system", y: 2021, more: "Manabe, Hasselmann och Parisi belönades för arbete som lade grunden för att förutsäga global uppvärmning." }
  ]);

  add('medeltid', [
    { e: "Thomas Becket mördas i Canterbury", y: 1170, more: "Ärkebiskopen dödades av riddare efter konflikt med kung Henrik II, och blev helgon och pilgrimsmål." },
    { e: "Korsfarare plundrar Konstantinopel", y: 1204, more: "Det fjärde korståget vände sig mot den kristna bysantinska huvudstaden, vilket försvagade riket och fördjupade splittringen med väst." },
    { e: "Mamlukerna stoppar mongolerna vid Ain Jalut", y: 1260, more: "Egyptiska mamluker slog en mongolisk armé i Palestina, vilket stoppade mongolernas framryckning mot Egypten." },
    { e: "Akko faller – korsfararnas sista fäste i heliga landet", y: 1291, more: "Mamluksultanen intog staden, vilket innebar slutet för de kristna korsfararstaterna i regionen." },
    { e: "Stora hungersnöden drabbar Europa", y: 1315, more: "Regniga somrar gav missväxt över stora delar av Nordeuropa, och hundratusentals människor svalt ihjäl under flera år." },
    { e: "Slaget vid Grunwald – Polen och Litauen slår Tyska orden", y: 1410, more: "Den förenade styrkan besegrade riddarorden i ett av medeltidens största slag och bröt ordens makt." },
    { e: "Slaget vid Azincourt", y: 1415, more: "Engelska bågskyttar under Henrik V besegrade en större fransk riddararmé under hundraårskriget." },
    { e: "Jeanne d’Arc befriar Orléans", y: 1429, more: "Den unga bondflickan ledde fransmännen till seger över belägrarna, vilket vände utvecklingen i hundraårskriget." },
    { e: "Slaget vid Bosworth avslutar Rosornas krig", y: 1485, more: "Richard III stupade och Henrik Tudor blev kung, vilket grundade den Tudorska ätten." },
    { e: "Granada faller – Reconquistan är klar", y: 1492, more: "Spanska katolska monarker erövrade det sista muslimska riket på Iberiska halvön efter flera århundraden av strider." }
  ]);

  add('sekel20', [
    { e: "Vapenstilleståndet i Compiègne tystar vapnen", y: 1918, more: "Tyskland kapitulerade den 11 november och första världskriget var över efter över fyra års strider." },
    { e: "Mussolini tar makten genom marschen mot Rom", y: 1922, more: "Fascisterna hotade med våld och kungen utsåg Mussolini till premiärminister, vilket inledde fascistisk diktatur i Italien." },
    { e: "Spanska inbördeskriget börjar", y: 1936, more: "Militärens uppror mot republiken ledde till ett blodigt krig som slutade med Francos diktatur." },
    { e: "Tyskarna kapitulerar vid Stalingrad", y: 1943, more: "Slaget om staden blev en vändpunkt på östfronten, där Sovjetunionen från och med nu hade övertaget." },
    { e: "D-dagen – de allierade landstiger i Normandie", y: 1944, more: "Det största sjöburna anfallet i historien öppnade en ny front i väst mot Nazityskland." },
    { e: "Atombomberna fälls över Hiroshima och Nagasaki", y: 1945, more: "Två amerikanska atombomber dödade hundratusentals människor och ledde snart till Japans kapitulation." },
    { e: "Berlinmuren byggs", y: 1961, more: "Östtyskland spärrade av gränsen mot Västberlin för att stoppa flyktingströmmen, och muren blev en symbol för kalla kriget." },
    { e: "President Kennedy mördas i Dallas", y: 1963, more: "Presidentens död chockade världen och lämnade många olösta frågor." },
    { e: "Pragvåren stoppas av Warszawapaktens trupper", y: 1968, more: "Reformer mot ett mer mänskligt socialistiskt Tjeckoslovakien krossades när sovjetiska stridsvagnar rullade in." },
    { e: "Rymdfärjan Challenger exploderar", y: 1986, more: "Färjan förstördes sekunder efter uppskjutningen, och sju astronauter omkom." },
    { e: "Tyskland återförenas", y: 1990, more: "Östtyskland upphörde och uppgick i Förbundsrepubliken, knappt ett år efter att Berlinmuren öppnades." },
    { e: "Gulfkriget – koalitionen driver ut Irak ur Kuwait", y: 1991, more: "En FN-godkänd koalition ledd av USA slog Saddam Husseins armé på några veckor." },
    { e: "Hongkong överlämnas till Kina", y: 1997, more: "Storbritannien lämnade tillbaka kolonin enligt principen ett land, två system." },
    { e: "Maastrichtfördraget träder i kraft och EU bildas", y: 1993, more: "Fördraget lade grunden för den gemensamma valutan och för samarbetet kring utrikes- och rättspolitik." }
  ]);

  add('monarker', [
    { e: "Sverker den äldre blir kung", y: 1130, more: "Han räknas som den förste kungen i den sverkerska ätten och var motpol till de erikska kungarna." },
    { e: "Karl Sverkersson blir kung", y: 1161, more: "Sverkers son blev kung efter Erik den heliges död men mördades några år senare." },
    { e: "Knut Eriksson blir kung", y: 1167, more: "Erik den heliges son styrde Sverige i närmare trettio år och ses som en kraftfull härskare." },
    { e: "Sverker den yngre blir kung", y: 1196, more: "Han blev kung efter Knut Erikssons död och den sverkerska ätten kom tillbaka till makten." },
    { e: "Erik Knutsson blir kung", y: 1208, more: "Han vann tronen efter slaget vid Lena, där Sverker den yngre besegrades." },
    { e: "Erik Eriksson blir kung", y: 1222, more: "Erik Läspe och Halte, den siste kungen från den erikska ätten, regerade fram till 1250." },
    { e: "Valdemar Birgersson blir kung", y: 1250, more: "Birger Jarls son blev kung och inledde Folkungaätten, som styrde Sverige i över hundra år." },
    { e: "Birger Magnusson blir kung", y: 1290, more: "Magnus Ladulås son blev kung som barn, med Torgils Knutsson som förmyndare." },
    { e: "Erik av Pommern blir kung", y: 1396, more: "Margaretas adoptivson valdes till kung av Sverige, Danmark och Norge och blev unionens första gemensamma kung." },
    { e: "Kristofer av Bayern blir kung", y: 1441, more: "Han valdes efter Erik av Pommerns avsättning och regerade över Kalmarunionens tre riken." },
    { e: "Kristian I blir kung", y: 1457, more: "Den danske kungen valdes även till kung av Sverige, men Sturarna utmanade hans makt." },
    { e: "Hans blir kung", y: 1497, more: "Han blev unionskung efter att ha besegrat Sten Sture den äldre, men styrde i Sverige bara en kort tid." },
    { e: "Kristian II blir kung", y: 1520, more: "Efter segern över Sverige kröntes han till kung och lät därefter genomföra Stockholms blodbad." }
  ]);

  add('antiken2', [
    { e: "Slaget vid Kadesh mellan Egypten och hettiterna", y: -1274, more: "Ramses II mötte hettiterna i ett av antikens största vagnstrider. Det följde ett av världens äldsta kända fredsavtal." },
    { e: "Kleisthenes inför demokratiska reformer i Aten", y: -508, more: "Reformerna gav medborgarna ett större inflytande och lade grunden för den atenska demokratin." },
    { e: "Spartanerna står emot perserna vid Termopyle", y: -480, more: "Leonidas och hans styrka höll bergspasset i flera dagar mot den persiska övermakten innan de föll." },
    { e: "Slaget vid Issos", y: -333, more: "Alexander den store besegrade den persiske kungen Dareios III och erövrade stora delar av Mindre Asien och Främre Orienten." },
    { e: "Första puniska kriget börjar", y: -264, more: "Rom och Karthago började kriga om Sicilien, och konflikten lärde Rom att bygga en stor flotta." },
    { e: "Slaget vid Zama avgör andra puniska kriget", y: -202, more: "Scipio besegrade Hannibal på afrikansk mark och Rom blev ledande makt i västra Medelhavet." },
    { e: "Spartacus leder slavuppror mot Rom", y: -73, more: "Gladiatorn Spartacus samlade tiotusentals slavar och besegrade flera romerska arméer innan upproret krossades." },
    { e: "Caesar korsar Rubicon", y: -49, more: "Med sin armé gick Caesar in i Italien i strid med senaten, vilket startade inbördeskriget som slutade med hans makt." },
    { e: "Slaget vid Actium avgör Roms framtid", y: -31, more: "Octavianus besegrade Marcus Antonius och Kleopatras flotta och blev ensam härskare över Rom." },
    { e: "Stora branden i Rom", y: 64, more: "Elden förstörde stora delar av staden under Nero, som misstänktes ha startat den men skyllde på de kristna." },
    { e: "Romarna förstör templet i Jerusalem", y: 70, more: "Efter det judiska upproret revs det andra templet, och endast Västra muren finns kvar." },
    { e: "Bygget av Hadrianus mur börjar", y: 122, more: "Muren i norra Britannien markerade imperiets nordgräns och byggdes på kejsarens order." },
    { e: "Romarriket delas i ett västligt och ett östligt rike", y: 395, more: "Efter kejsar Theodosius död delades riket mellan hans söner, och delningen blev permanent." }
  ]);

  add('uppfinn', [
    { e: "Lippershey ansöker om patent på kikaren", y: 1608, more: "Den holländske glasmakaren sökte patent på ett instrument som förstorade avlägsna föremål, och Galilei byggde snart egna." },
    { e: "Newcomen bygger den första praktiska ångmaskinen", y: 1712, more: "Maskinen pumpade vatten ur gruvor och banade väg för Watts förbättringar och industrialiseringen." },
    { e: "Volta bygger det första elektriska batteriet", y: 1800, more: "Voltas stapel av metallskivor gav för första gången en jämn elektrisk ström." },
    { e: "Edison uppfinner fonografen", y: 1877, more: "Apparaten kunde spela in och spela upp ljud med en vals täckt av tennfolie." },
    { e: "Gustaf de Laval patenterar separatorn", y: 1878, more: "Mjölkseparatorn skiljde grädde från mjölk snabbt och blev grunden för företaget Alfa Laval." },
    { e: "Dunlop patenterar det luftfyllda däcket", y: 1888, more: "Den skotske veterinären John Boyd Dunlop gjorde cykelåkning mjukare, och tekniken kom sedan att användas på bilar." },
    { e: "Primuskokaren uppfinns i Sverige", y: 1892, more: "Frans Lindqvist skapade en tryckförgasande fotogenkök som blev populär över hela världen bland friluftsmänniskor." },
    { e: "Bröderna Lumière visar film för betalande publik", y: 1895, more: "Den första biovisningen i Paris brukar ses som filmens födelse." },
    { e: "Marconi sänder radiosignaler över Atlanten", y: 1901, more: "Signalen från England till Newfoundland visade att trådlös kommunikation kan nå över stora avstånd." },
    { e: "Sven Wingquist uppfinner det självreglerande kullagret", y: 1907, more: "Uppfinningen låg bakom grundandet av SKF och användes sedan i maskiner över hela världen." },
    { e: "Nylon introduceras", y: 1935, more: "Wallace Carothers vid DuPont skapade den första helsyntetiska fibern, som snabbt blev kvinnors nylonstrumpor." },
    { e: "Mikrovågsugnen patenteras", y: 1945, more: "Percy Spencer upptäckte att mikrovågor värmer mat när en chokladkaka smälte i hans ficka." },
    { e: "ARPANET kopplar ihop de första datorerna", y: 1969, more: "Ett nätverk mellan universitet i USA blev föregångaren till internet." },
    { e: "Intel lanserar den första mikroprocessorn", y: 1971, more: "Modellen 4004 samlade en dators hjärna på ett enda chip och banade väg för persondatorn." },
    { e: "Första samtalet från en handhållen mobiltelefon", y: 1973, more: "Martin Cooper på Motorola ringde från en vanlig gata med en prototyp, vilket startade mobiltelefonens era." },
    { e: "Cd-skivan lanseras", y: 1982, more: "Den digitala skivan från Sony och Philips gav musik utan brus och slitage och ersatte med tiden vinylen." }
  ]);

  add('sporthist', [
    { e: "Football Association bildas i England", y: 1863, more: "Klubbarna enades om gemensamma regler för fotboll och skiljde dem från rugby." },
    { e: "Basketboll uppfinns", y: 1891, more: "James Naismith skapade spelet med persikokorgar som mål för att hålla studenter aktiva inomhus på vintern." },
    { e: "Internationella olympiska kommittén bildas", y: 1894, more: "På initiativ av Pierre de Coubertin grundades IOK, som sedan organiserade de moderna olympiska spelen." },
    { e: "Maratondistansen blir 42,195 kilometer", y: 1908, more: "Sträckan vid OS i London anpassades så att loppet startade vid Windsor Castle och slutade framför den kungliga läktaren, och blev sedan standard." },
    { e: "Ingemar Johansson besegrar Floyd Patterson", y: 1959, more: "Svensken slog ner den regerande mästaren med Hammaren av Thor och blev världsmästare i tungvikt." },
    { e: "Abebe Bikila vinner maraton barfota i Rom", y: 1960, more: "Etiopiern blev förste svarte afrikan med OS-guld och vann loppet utan skor." },
    { e: "England vinner fotbolls-VM på hemmaplan", y: 1966, more: "Finalen på Wembley mot Västtyskland slutade 4-2 efter förlängning, Englands enda VM-guld hittills." },
    { e: "Bob Beamon hoppar 8,90 meter i längd", y: 1968, more: "Hoppet i Mexico City slog världsrekordet med över en halv meter och stod sig i över 20 år." },
    { e: "Gisslandramat vid OS i München", y: 1972, more: "Palestinska terrorister tog israeliska idrottare som gisslan och elva israeler dödades, vilket skakade den olympiska rörelsen." },
    { e: "Nadia Comaneci får tio poäng på OS", y: 1976, more: "Den 14-åriga rumänska gymnasten fick spelens första perfekta tia, så resultattavlan visade 1,00." },
    { e: "Ingemar Stenmark tar två OS-guld i Lake Placid", y: 1980, more: "Svensken vann både slalom och storslalom och var den dominerande alpinåkaren under flera år." },
    { e: "Miracle on Ice – USA slår Sovjet i ishockey", y: 1980, more: "Ett amerikanskt studentlag besegrade det mäktiga sovjetiska laget under kalla kriget och vann sedan guldet." },
    { e: "Dream Team vinner OS-guld i Barcelona", y: 1992, more: "USA skickade för första gången NBA-proffs till basketturneringen, och laget vann med stor marginal." },
    { e: "Sverige tar brons i fotbolls-VM i USA", y: 1994, more: "Laget med bland andra Tomas Brolin och Kennet Andersson besegrade Bulgarien i bronsmatchen." },
    { e: "Michael Phelps tar åtta guld i ett OS", y: 2008, more: "Den amerikanske simmaren slog Mark Spitz rekord från 1972 på sju guld vid spelen i Peking." }
  ]);
})();
