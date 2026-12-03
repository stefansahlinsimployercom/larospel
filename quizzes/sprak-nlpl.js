// Holländska (nl) och polska (pl) i Språk – läggs på varje ord via det svenska ordet. Format: 'sv': ['nl', 'pl'].
// Flera godkända svar med snedstreck, som i sprak.js. Laddas efter sprak.js och sprak-mer.js.
(function () {
  const s = (window.TRACKS || []).find(t => t.id === 'sprak');
  if (!s) return;
  s.languages.nl = 'Holländska';
  s.languages.pl = 'Polska';
  const W = {
    // Vardagsord
    'hus': ['huis', 'dom'], 'hund': ['hond', 'pies'], 'katt': ['kat', 'kot'], 'vatten': ['water', 'woda'], 'bröd': ['brood', 'chleb'],
    'bok': ['boek', 'książka'], 'bil': ['auto', 'samochód'], 'träd': ['boom', 'drzewo'], 'fönster': ['raam', 'okno'], 'stol': ['stoel', 'krzesło'],
    'bord': ['tafel', 'stół'], 'mjölk': ['melk', 'mleko'], 'sol': ['zon', 'słońce'], 'måne': ['maan', 'księżyc'], 'vän/kompis': ['vriend/vriendin', 'przyjaciel/przyjaciółka/kolega'],
    'gata': ['straat', 'ulica'], 'stad': ['stad', 'miasto'], 'äpple': ['appel', 'jabłko'], 'nyckel': ['sleutel', 'klucz'], 'dörr': ['deur', 'drzwi'],
    // Siffror
    'ett/en': ['één/een', 'jeden/jedna/jedno'], 'två': ['twee', 'dwa'], 'tre': ['drie', 'trzy'], 'fyra': ['vier', 'cztery'], 'fem': ['vijf', 'pięć'],
    'sex': ['zes', 'sześć'], 'sju': ['zeven', 'siedem'], 'åtta': ['acht', 'osiem'], 'nio': ['negen', 'dziewięć'], 'tio': ['tien', 'dziesięć'],
    // Färger
    'röd': ['rood', 'czerwony'], 'blå': ['blauw', 'niebieski'], 'grön': ['groen', 'zielony'], 'gul': ['geel', 'żółty'], 'svart': ['zwart', 'czarny'],
    'vit': ['wit', 'biały'], 'brun': ['bruin', 'brązowy'], 'rosa': ['roze', 'różowy'], 'orange': ['oranje', 'pomarańczowy'], 'grå': ['grijs', 'szary'],
    // Djur
    'häst': ['paard', 'koń'], 'ko': ['koe', 'krowa'], 'gris': ['varken', 'świnia'], 'fågel': ['vogel', 'ptak'], 'fisk': ['vis', 'ryba'], 'mus': ['muis', 'mysz'],
    'björn': ['beer', 'niedźwiedź'], 'varg': ['wolf', 'wilk'], 'räv': ['vos', 'lis'], 'kanin': ['konijn', 'królik'], 'får': ['schaap', 'owca'], 'get': ['geit', 'koza'],
    // Mat & dryck
    'ost': ['kaas', 'ser'], 'smör': ['boter', 'masło'], 'ägg': ['ei', 'jajko/jajo'], 'kött': ['vlees', 'mięso'], 'ris': ['rijst', 'ryż'], 'socker': ['suiker', 'cukier'],
    'salt': ['zout', 'sól'], 'kaffe': ['koffie', 'kawa'], 'te': ['thee', 'herbata'], 'juice': ['sap', 'sok'], 'soppa': ['soep', 'zupa'],
    'potatis': ['aardappel', 'ziemniak/kartofel'], 'tomat': ['tomaat', 'pomidor'], 'banan': ['banaan', 'banan'],
    // Kroppen
    'huvud': ['hoofd', 'głowa'], 'öga': ['oog', 'oko'], 'öra': ['oor', 'ucho'], 'näsa': ['neus', 'nos'], 'mun': ['mond', 'usta'], 'tand': ['tand', 'ząb'],
    'hand': ['hand', 'ręka/dłoń'], 'finger': ['vinger', 'palec'], 'ben': ['been', 'noga'], 'hjärta': ['hart', 'serce'], 'hår': ['haar', 'włosy'],
    'mage': ['buik/maag', 'brzuch/żołądek'], 'rygg': ['rug', 'plecy'],
    // Familjen
    'mamma/mor': ['moeder/mama', 'matka/mama'], 'pappa/far': ['vader/papa', 'ojciec/tata'], 'bror': ['broer', 'brat'], 'syster': ['zus/zuster', 'siostra'],
    'son': ['zoon', 'syn'], 'dotter': ['dochter', 'córka'], 'mormor/farmor': ['oma/grootmoeder', 'babcia'], 'morfar/farfar': ['opa/grootvader', 'dziadek'],
    'barn': ['kind', 'dziecko'], 'familj': ['familie/gezin', 'rodzina'], 'make/man': ['man/echtgenoot', 'mąż'], 'fru/hustru': ['vrouw/echtgenote', 'żona'],
    // Kläder
    'tröja': ['trui', 'sweter'], 'byxor': ['broek', 'spodnie'], 'skor': ['schoenen', 'buty'], 'jacka': ['jas', 'kurtka'], 'mössa': ['muts', 'czapka'],
    'klänning': ['jurk', 'sukienka'], 'kjol': ['rok', 'spódnica'], 'skjorta': ['overhemd/hemd', 'koszula'], 'strumpor': ['sokken', 'skarpetki'],
    'handskar': ['handschoenen', 'rękawiczki'], 'halsduk': ['sjaal', 'szalik'],
    // Dagar & tid
    'måndag': ['maandag', 'poniedziałek'], 'tisdag': ['dinsdag', 'wtorek'], 'onsdag': ['woensdag', 'środa'], 'torsdag': ['donderdag', 'czwartek'],
    'fredag': ['vrijdag', 'piątek'], 'lördag': ['zaterdag', 'sobota'], 'söndag': ['zondag', 'niedziela'], 'idag': ['vandaag', 'dzisiaj/dziś'],
    'igår': ['gisteren', 'wczoraj'], 'imorgon': ['morgen', 'jutro'], 'vecka': ['week', 'tydzień'],
    // Väder & natur
    'regn': ['regen', 'deszcz'], 'snö': ['sneeuw', 'śnieg'], 'vind': ['wind', 'wiatr'], 'moln': ['wolk', 'chmura'], 'himmel': ['lucht/hemel', 'niebo'],
    'stjärna': ['ster', 'gwiazda'], 'hav': ['zee/oceaan', 'morze/ocean'], 'berg': ['berg', 'góra'], 'skog': ['bos', 'las'], 'sjö': ['meer', 'jezioro'],
    'flod/älv': ['rivier', 'rzeka'], 'blomma': ['bloem', 'kwiat'],
    // Vanliga verb
    'äta': ['eten', 'jeść'], 'dricka': ['drinken', 'pić'], 'sova': ['slapen', 'spać'], 'gå': ['lopen/gaan', 'iść/chodzić'], 'springa': ['rennen', 'biegać/biec'],
    'läsa': ['lezen', 'czytać'], 'skriva': ['schrijven', 'pisać'], 'prata/tala': ['praten/spreken', 'mówić/rozmawiać'], 'se': ['zien', 'widzieć'],
    'höra': ['horen', 'słyszeć'], 'köpa': ['kopen', 'kupować/kupić'], 'arbeta/jobba': ['werken', 'pracować'], 'leka/spela': ['spelen', 'bawić się/grać'],
    // Motsatser
    'stor': ['groot', 'duży'], 'liten': ['klein', 'mały'], 'varm': ['warm/heet', 'ciepły/gorący'], 'kall': ['koud', 'zimny'], 'ny': ['nieuw', 'nowy'],
    'gammal': ['oud', 'stary'], 'bra': ['goed', 'dobry'], 'dålig': ['slecht', 'zły'], 'snabb': ['snel', 'szybki'], 'långsam': ['langzaam', 'wolny'],
    'lång': ['lang', 'długi'], 'kort': ['kort', 'krótki'], 'glad': ['blij/gelukkig', 'szczęśliwy/wesoły'], 'ledsen': ['verdrietig', 'smutny'],
    // Tal 11–1000
    'elva': ['elf', 'jedenaście'], 'tolv': ['twaalf', 'dwanaście'], 'tretton': ['dertien', 'trzynaście'], 'fjorton': ['veertien', 'czternaście'],
    'femton': ['vijftien', 'piętnaście'], 'tjugo': ['twintig', 'dwadzieścia'], 'trettio': ['dertig', 'trzydzieści'], 'femtio': ['vijftig', 'pięćdziesiąt'],
    'hundra': ['honderd', 'sto'], 'tusen': ['duizend', 'tysiąc'],
    // Fraser & hälsningar
    'hej': ['hallo/hoi', 'cześć'], 'god morgon': ['goedemorgen', 'dzień dobry'], 'god natt': ['goedenacht/welterusten', 'dobranoc'],
    'hej då': ['dag/doei/tot ziens', 'do widzenia/pa'], 'tack': ['dank je/dank u/bedankt', 'dziękuję'], 'varsågod': ['graag gedaan', 'nie ma za co'],
    'förlåt': ['sorry/het spijt me', 'przepraszam'], 'snälla': ['alsjeblieft/alstublieft', 'proszę'], 'ja': ['ja', 'tak'], 'nej': ['nee', 'nie'],
    'hur mår du': ['hoe gaat het', 'jak się masz'], 'trevligt att träffas': ['leuk je te ontmoeten/aangenaam', 'miło mi/miło cię poznać'],
    // Frågeord & småord
    'vad': ['wat', 'co'], 'vem': ['wie', 'kto'], 'var': ['waar', 'gdzie'], 'när': ['wanneer', 'kiedy'], 'varför': ['waarom', 'dlaczego'], 'hur': ['hoe', 'jak'],
    'vilken': ['welke/welk', 'który'], 'hur mycket': ['hoeveel', 'ile'], 'och': ['en', 'i'], 'men': ['maar', 'ale'], 'eller': ['of', 'albo/lub'],
    'här': ['hier', 'tutaj/tu'], 'där': ['daar', 'tam'], 'också': ['ook', 'też/także'],
    // Månader & årstider
    'januari': ['januari', 'styczeń'], 'februari': ['februari', 'luty'], 'mars': ['maart', 'marzec'], 'april': ['april', 'kwiecień'], 'maj': ['mei', 'maj'],
    'juni': ['juni', 'czerwiec'], 'juli': ['juli', 'lipiec'], 'augusti': ['augustus', 'sierpień'], 'september': ['september', 'wrzesień'],
    'oktober': ['oktober', 'październik'], 'november': ['november', 'listopad'], 'december': ['december', 'grudzień'],
    'vår': ['lente/voorjaar', 'wiosna'], 'sommar': ['zomer', 'lato'], 'höst': ['herfst/najaar', 'jesień'], 'vinter': ['winter', 'zima'],
    // Hemmet
    'kök': ['keuken', 'kuchnia'], 'sovrum': ['slaapkamer', 'sypialnia'], 'badrum': ['badkamer', 'łazienka'], 'säng': ['bed', 'łóżko'],
    'soffa': ['bank/sofa', 'kanapa/sofa'], 'lampa': ['lamp', 'lampa'], 'spegel': ['spiegel', 'lustro'], 'kudde': ['kussen', 'poduszka'],
    'kylskåp': ['koelkast', 'lodówka'], 'golv': ['vloer', 'podłoga'], 'vägg': ['muur/wand', 'ściana'], 'trappa': ['trap', 'schody'],
    // Resor
    'tåg': ['trein', 'pociąg'], 'flygplan': ['vliegtuig', 'samolot'], 'buss': ['bus', 'autobus'], 'båt': ['boot', 'łódź/łódka'], 'cykel': ['fiets', 'rower'],
    'flygplats': ['luchthaven/vliegveld', 'lotnisko'], 'station': ['station', 'stacja/dworzec'], 'hotell': ['hotel', 'hotel'], 'biljett': ['kaartje/ticket', 'bilet'],
    'karta': ['kaart/plattegrond', 'mapa'], 'resväska': ['koffer', 'walizka'], 'strand': ['strand', 'plaża'],
  };
  s.categories.forEach(c => c.words.forEach(w => { const t = W[w.sv]; if (t) { w.nl = t[0]; w.pl = t[1]; } }));
})();
