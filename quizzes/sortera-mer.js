// Fler kort i de mindre sorteringsspelen (spelteori, algoritmer, webb, kemi, ekonomi, celler, kroppen).
(() => {
  const add = (track, set, items) => {
    const t = (window.TRACKS || []).find(x => x.id === track), s = t && t.sets.find(x => x.id === set);
    if (s) s.items.push(...items.map(([n, e, b, why]) => ({ n, e, b, why })));
  };
  add('spelteori', 'mekanismer', [
    ['Två glassbilar på en strand flyttar sig båda till mitten', '🍦', 'fangar', 'Var för sig vinner de på att flytta närmare mitten – men tillsammans blir det sämre för badgästerna längst ut.'],
    ['Alla på konserten ställer sig upp för att se – till slut ser ingen bättre', '🎤', 'fangar', 'Det lönar sig för var och en att resa sig, men när alla gör det är alla lika illa ute – och trötta i benen.'],
    ['Betesmarken i byn blir sönderbetad när alla släpper ut en ko till', '🐄', 'allmanning', 'Allmänningens tragedi: vinsten av en ko till går till dig, men skadan delas av alla.'],
    ['Diskhögen i fikarummet växer – ingen diskar sin egen kopp', '☕', 'allmanning', 'En gemensam resurs (ett rent kök) förstörs när ingen känner ansvar för den.'],
    ['Alla tittar på public service men få vill betala avgiften frivilligt', '📺', 'fripass', 'Fripassageraren njuter av det gemensamma utan att bidra – det fungerar bara så länge andra betalar.'],
    ['Några i föreningen kommer aldrig på städdagen men använder lokalen', '🧹', 'fripass', 'Fripassagerare: de får nyttan av andras arbete.'],
    ['Två syskon bråkar om fjärrkontrollen – den som ger upp först förlorar', '📺', 'kyckling', 'Hönsleken: båda förlorar mest om ingen viker sig.'],
    ['Två företag pressar varandra med priskrig tills någon går under', '💸', 'kyckling', 'Hönsleken: att vika sig är dåligt, men att ingen viker sig är värst.'],
    ['Alla i Sverige har en standard för eluttag', '🔌', 'samordning', 'Samordningsspel: det viktigaste är att alla väljer samma – vilken som är mindre viktigt.'],
    ['Alla använder samma språk på internationella flygplatser', '✈️', 'samordning', 'Samordning: en gemensam standard (engelska) gör det lättare för alla.'],
    ['Någon klär upp sig på anställningsintervjun', '👔', 'signal', 'Signalering: det kostar lite ansträngning, och just därför säger det något.'],
    ['En restaurang visar upp sitt hygienbetyg i fönstret', '🍽️', 'signal', 'Signalering: bara den med bra betyg vill visa det.'],
  ]);
  add('algoritmer', 'var', [
    ['Brusreducering i hörlurar', '🎧', 'fourier', 'Ljudet delas upp i frekvenser så att bruset kan tas bort eller motverkas.'],
    ['Röstassistenten hör vad du säger', '🗣️', 'fourier', 'Rösten görs om till frekvenser innan datorn tolkar den.'],
    ['Leveransbilen planerar rutten', '🚚', 'dijkstra', 'Kortaste vägen-algoritmer räknar ut den snabbaste vägen mellan stopp.'],
    ['Kollektivtrafikens reseplanerare', '🚌', 'dijkstra', 'Hållplatserna är noder, resorna är vägar – och algoritmen hittar den snabbaste.'],
    ['Forskare letar efter de viktigaste vetenskapliga artiklarna', '📚', 'pagerank', 'En artikel som många viktiga artiklar hänvisar till blir själv viktig – samma idé som PageRank.'],
    ['Läkaren väger ett testsvar mot hur vanlig sjukdomen är', '🩺', 'bayes', 'Bayes sats: sannolikheten efter testet beror också på hur vanligt det var innan.'],
    ['Väderappen säger 70 % risk för regn', '🌧️', 'bayes', 'Prognoser bygger på sannolikheter som uppdateras när ny data kommer in.'],
    ['Mobilen känner igen ditt ansikte', '📱', 'gradient', 'Ett neuralt nätverk tränas genom att små steg i taget minska felet.'],
    ['Översättningsappen blir bättre och bättre', '🌐', 'gradient', 'Stora språkmodeller tränas med gradientnedstigning.'],
    ['Krypterade meddelanden i chattappar', '💬', 'rsa', 'Kryptering med öppna och hemliga nycklar gör att bara mottagaren kan läsa.'],
  ]);
  add('webb', 'delar', [
    ['Visar sidan i mörkt läge', '🌙', 'browser', 'Webbläsaren läser sidans stilmallar och väljer färger.'],
    ['Visar ett felmeddelande när adressen inte finns', '❓', 'dns', 'Om namnet inte finns i DNS kan webbläsaren inte hitta någon server.'],
    ['Skickar ett bekräftelsemejl när du beställt', '📧', 'server', 'Servern gör jobbet som måste ske "bakom kulisserna".'],
    ['Avgör om du får se sidan eller måste logga in', '🔐', 'server', 'Behörighet kontrolleras på servern – inte i din webbläsare.'],
    ['Sparar alla användares profilbilder och namn', '🗃️', 'db', 'Databasen minns saker mellan besöken.'],
    ['Har kopior av en populär video i många länder', '🌍', 'cdn', 'Ett CDN lägger kopior nära användarna så att det går snabbt.'],
  ]);
  add('webb', 'koder', [
    ['Företaget har bytt namn och den gamla adressen pekar för alltid till den nya', '➡️', '301', 'Moved Permanently: sökmotorer och webbläsare lär sig den nya adressen.'],
    ['Sidan finns, men bara för inloggade lärare', '🚫', '403', 'Forbidden: servern förstår vad du vill, men du har inte behörighet.'],
    ['Servern försöker läsa en fil som är trasig och kraschar', '💥', '500', 'Internal Server Error: något gick fel på servern.'],
    ['Alla försöker köpa konsertbiljetter samtidigt', '🎫', '503', 'Service Unavailable: servern hinner inte med.'],
    ['Du öppnar en vanlig artikel och allt fungerar', '📰', '200', 'OK – allt gick som det skulle.'],
  ]);
  add('kemi', 'familjer', [
    ['Rubidium (Rb)', '💥', 'alkali', 'Alkalimetall – reagerar häftigt med vatten, ännu mer än kalium.'],
    ['Cesium (Cs)', '⏱️', 'alkali', 'Alkalimetall – används i atomur som definierar sekunden.'],
    ['Beryllium (Be)', '🛰️', 'jord', 'Alkalisk jordartsmetall – lätt och styv, används i rymdteleskop.'],
    ['Strontium (Sr)', '🎆', 'jord', 'Alkalisk jordartsmetall – ger röd färg i fyrverkerier.'],
    ['Barium (Ba)', '🩻', 'jord', 'Alkalisk jordartsmetall – bariumsulfat används som kontrastmedel vid röntgen.'],
    ['Silver (Ag)', '🥈', 'overgang', 'Övergångsmetall – leder ström bäst av alla metaller.'],
    ['Zink (Zn)', '🔩', 'overgang', 'Övergångsmetall – skyddar järn mot rost (galvanisering).'],
    ['Nickel (Ni)', '🪙', 'overgang', 'Övergångsmetall – finns i mynt och rostfritt stål.'],
    ['Brom (Br)', '🧪', 'halogen', 'Halogen – en av få grundämnen som är flytande i rumstemperatur.'],
    ['Krypton (Kr)', '💡', 'adel', 'Ädelgas – används i vissa lampor. (Ja, som i Stålmannen – men den riktiga är en gas.)'],
    ['Xenon (Xe)', '🚗', 'adel', 'Ädelgas – ger starkt vitt ljus i vissa billampor.'],
  ]);
  add('kemi', 'blandning', [
    ['Järn', '⚙️', 'grund', 'Ett grundämne – bara järnatomer.'],
    ['Kväve', '🌬️', 'grund', 'Ett grundämne – utgör 78 % av luften.'],
    ['Grafit (i blyerts)', '✏️', 'grund', 'Rent kol – samma grundämne som diamant, bara ordnat annorlunda.'],
    ['Rost', '🟤', 'forening', 'Järnoxid – järn och syre bundna i en kemisk förening.'],
    ['Bakpulver (natriumvätekarbonat)', '🧁', 'forening', 'En kemisk förening av natrium, väte, kol och syre.'],
    ['Ammoniak', '🧴', 'forening', 'En förening av kväve och väte.'],
    ['Saft', '🧃', 'blandning', 'Vatten, socker och smak blandade – går att separera igen.'],
    ['Stål', '🏗️', 'blandning', 'En legering – järn blandat med lite kol och ofta andra metaller.'],
    ['Granit', '🪨', 'blandning', 'En bergart – en blandning av mineral som kvarts och fältspat.'],
  ]);
  add('ekonomi', 'pris', [
    ['En sjukdom drabbar många hönor – äggen', '🥚', 'upp', 'Mindre utbud, samma efterfrågan – priset stiger.'],
    ['Alla vill ha samma julklappsleksak', '🎁', 'upp', 'Efterfrågan rusar – priset stiger, eller så tar varan slut.'],
    ['Kaffe blir trendigt i ett stort land', '☕', 'upp', 'Ökad efterfrågan i världen – kaffepriset stiger.'],
    ['Sommarkläder i september', '👕', 'ner', 'Efterfrågan sjunker när säsongen är slut – rea.'],
    ['En ny teknik gör det mycket billigare att odla tomater', '🍅', 'ner', 'Lägre kostnad och större utbud – priset sjunker.'],
    ['Många säljer sina begagnade cyklar samtidigt', '🚲', 'ner', 'Stort utbud – priset pressas ner.'],
  ]);
  add('ekonomi', 'begrepp', [
    ['Priserna stiger i snitt 2 % om året', '📈', 'inflation', 'Inflation: penningvärdet sjunker när priserna stiger.'],
    ['Du får 3 % extra på pengarna på sparkontot', '🏦', 'ranta', 'Ränta: betalt för att låna ut pengar – här till banken.'],
    ['Det kostar att låna till en bil', '🚗', 'ranta', 'Ränta: priset för att låna pengar.'],
    ['Landets ekonomi krympte under krisen', '📉', 'bnp', 'BNP mäter hur mycket som produceras – den kan både växa och krympa.'],
    ['Man jämför hur rika länder är per invånare', '🌍', 'bnp', 'BNP per invånare används ofta för att jämföra levnadsstandard.'],
    ['Det kostar extra att köpa cigaretter och alkohol', '🚬', 'skatt', 'Punktskatter läggs på vissa varor – både för intäkter och för att styra.'],
  ]);
  add('celler', 'cell', [
    ['Cytoplasma', '💧', 'bada', 'Den geléartade vätskan inne i cellen – finns i både växt- och djurceller.'],
    ['Golgiapparaten', '📦', 'bada', 'Cellens postkontor – paketerar och skickar ut proteiner.'],
    ['Endoplasmatiskt nätverk', '🏭', 'bada', 'Ett nätverk av membran där proteiner och fetter tillverkas.'],
    ['Lysosomer', '♻️', 'djur', 'Cellens återvinningsstation – vanliga i djurceller (växter använder vakuolen till mycket av det jobbet).'],
    ['Plasmodesmer (kanaler mellan cellerna)', '🔗', 'vaxt', 'Små kanaler genom cellväggarna som förbinder växtceller.'],
    ['Stärkelsekorn', '🥔', 'vaxt', 'Växter lagrar energi som stärkelse – djur lagrar i stället glykogen.'],
  ]);
  add('celler', 'vaxt', [
    ['Bildar pollen', '🌼', 'blomma', 'Ståndarna i blomman bildar pollen.'],
    ['Har klyvöppningar som öppnas och stängs', '🍃', 'blad', 'Klyvöppningarna sitter mest på bladens undersida.'],
    ['Har rothår som ökar ytan', '🌿', 'rot', 'Rothåren gör att roten kan ta upp mer vatten.'],
    ['Har årsringar hos träd', '🌳', 'stam', 'Stammen växer i tjocklek varje år – det syns som ringar.'],
    ['Doftar för att locka pollinerare', '🌸', 'blomma', 'Doft och färg lockar insekter som sprider pollen.'],
  ]);
  add('kroppen', 'system', [
    ['Matstrupe (oesophagus)', '🥢', 'mat', 'Röret som för maten från munnen till magsäcken.'],
    ['Tjocktarm (colon)', '🌀', 'mat', 'Här tas vatten upp och avföringen bildas.'],
    ['Kapillärer (vasa capillaria)', '🩸', 'blod', 'De minsta blodkärlen – här byts syre och näring mot avfall.'],
    ['Struphuvud (larynx)', '🗣️', 'andning', 'Sitter överst på luftstrupen – där finns stämbanden.'],
    ['Lillhjärna (cerebellum)', '🤸', 'nerv', 'Styr balans och koordination.'],
    ['Ryggkota (vertebra)', '🦴', 'rorelse', 'Ryggraden består av 33 kotor som skyddar ryggmärgen.'],
    ['Akillessena (tendo calcaneus)', '🦶', 'rorelse', 'Kroppens starkaste sena – fäster vadmuskeln vid hälbenet.'],
    ['Urinledare (ureter)', '💧', 'urin', 'Leder urinen från njurarna till urinblåsan.'],
  ]);
})();

// ♟️ Spelteori: förklaring till varje mekanism (ⓘ på korgen och i "Vad betyder valen?").
(() => {
  const t = (window.TRACKS || []).find(x => x.id === 'spelteori'), s = t && t.sets.find(x => x.id === 'mekanismer'); if (!s) return;
  const D = {
    fangar: ['Två (eller flera) som var för sig tjänar på att svika – men om båda sviker får båda det sämre än om de hade samarbetat. Det egna bästa valet leder till ett gemensamt dåligt läge.',
      'priskrig, kapprustning, reklamkrig, doping i idrott, att alla ställer sig upp på konserten'],
    allmanning: ['En gemensam resurs som alla får använda men ingen äger. Var och en tar lite mer, vinsten blir din men kostnaden delas av alla – tills resursen är förstörd.',
      'överfiske, betesmark, trafikstockning, klimat och utsläpp, fikarummets disk, delade budgetar'],
    fripass: ['Någon får del av något gemensamt utan att bidra till det. Går bra så länge andra betalar – men om alla tänker likadant blir det aldrig av.',
      'skatter och public service, grupparbeten, föreningsarbete, fackföreningar, öppen källkod, vaccination (flockimmunitet)'],
    kyckling: ['Två kör mot varandra: den som viker av förlorar ansiktet, men krockar båda blir det katastrof. Det handlar om att verka mest bestämd – och om vem som backar först.',
      'förhandlingar i sista minuten, budgetstrider, kärnvapenhot, strejker och lockouter, vem som viker undan i en smal gång'],
    samordning: ['Alla vill samma sak – bara man väljer samma alternativ som de andra. Det svåra är inte att lita på varandra utan att veta vad de andra väljer.',
      'vilken sida av vägen man kör på, standarder (USB, språk, filformat), mötesplats utan telefon, vilket socialt nätverk alla är på'],
    signal: ['Man gör något kostsamt för att visa en egenskap som andra inte kan se direkt. Signalen fungerar just för att den är dyr eller svår att fejka.',
      'utbildning och examina, garantier, dyra märkesvaror, påfågelns stjärt, långa anställningsintervjuer, att bjuda på dyr middag'],
  };
  s.baskets.forEach(b => { const d = D[b.id]; if (d && !b.def) { b.def = d[0]; b.where = d[1]; } });
  s.defTitle = 'Vad betyder valen? (tryck på i på en korg)';
})();
