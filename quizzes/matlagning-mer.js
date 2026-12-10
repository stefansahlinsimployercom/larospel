// Matlagning – fler lektioner: grundtekniker som ger överblick över hela köket.
// Samma format som quizzes/matlagning.js. Hjälpfunktioner gör datat kompakt.
(() => {
  const tr = (window.TRACKS || []).find(t => t.id === 'matlagning');
  if (!tr) return;
  const I = (n, e, amt, opt) => (opt ? { n, e, amt, opt: true } : { n, e, amt });
  const D = (n, e, why) => ({ n, e, why });
  const S = (t, o) => ({ t, o });
  const W = (t, why) => ({ t, why });
  const V = (q, a, ...o) => ({ q, a, opts: o });
  const F = (sym, e, cause, wrong, why, fix) => ({ sym, e, cause, wrong, why, fix });
  const add = r => { if (!tr.recipes.some(x => x.id === r.id)) tr.recipes.push(r); };

  add({ id: 'grundsasar', name: 'Vitsås (béchamel)', icon: '🥣',
    desc: 'Grunden till gratänger, lasagne och många såser: smör, mjöl och mjölk i lika delar fett och mjöl.',
    ingredients: [I('Smör', '🧈', '50 g'), I('Vetemjöl', '🌾', '1 dl'), I('Mjölk', '🥛', '5 dl'), I('Salt', '🧂', '½ tsk'), I('Muskot', '🌰', '1 krm', true)],
    decoys: [D('Majsstärkelse', '🌽', 'Stärkelse redder en sås, men vitsås görs på en redning av smör och mjöl (roux).'), D('Jäst', '🍞', 'Jäst är till bröd, inte sås.'), D('Vinäger', '🍶', 'Syran skulle få mjölken att skära sig.')],
    steps: [S('Smält smöret i en kastrull på medelvärme', 1), S('Rör ner mjölet och låt det fräsa någon minut utan att bli brunt', 2), S('Tillsätt kall eller ljummen mjölk lite i taget under ständig vispning', 3), S('Låt såsen sjuda 5–10 minuter tills den tjocknat och inte smakar mjöl', 4), S('Smaka av med salt och muskot', 5)],
    wrongSteps: [W('Häll hela mjölkmängden i på en gång i den heta redningen', 'Då bildas klumpar. Tillsätt mjölken sakta och vispa.'), W('Låt redningen bli mörkbrun innan mjölken går i', 'Mörk roux ger brun sås, inte vit.')],
    values: [V('Smör : mjöl : vätska (ungefär)', '50 g : 1 dl : 5 dl', '50 g : 1 dl : 5 dl', '10 g : 5 dl : 1 dl', '200 g : 1 dl : 1 dl'), V('Kokning efter att mjölken är i', '5–10 min', '30 sek', '5–10 min', '1 timme'), V('Värme', 'Medel, sedan låg', 'Högsta', 'Medel, sedan låg', 'Ingen värme')],
    done: { q: 'Hur vet du att vitsåsen är färdig?', a: 'Den täcker baksidan av en sked och smakar inte rått mjöl', opts: ['Den täcker baksidan av en sked och smakar inte rått mjöl', 'Den har blivit brun', 'Den är helt tunn som vatten', 'Den har kokat i 1 minut'], why: 'Stärkelsen i mjölet behöver sjuda en stund för att svälla och förlora mjölsmaken.' },
    faults: [F('Såsen är full av klumpar', '🫠', 'Mjölken tillsattes för snabbt', ['Det var för mycket smör', 'Såsen kokade för länge', 'Det var för lite salt'], 'Mjölet hinner inte fördelas när mycket vätska kommer på en gång.', 'Tillsätt lite mjölk i taget och vispa. Siktning eller mixerstav räddar klumpar.'), F('Såsen smakar mjöl', '🌾', 'Den sjöd för kort tid', ['Smöret var salt', 'Mjölken var för kall', 'Kastrullen var för stor'], 'Rått mjöl behöver några minuters kokning för att stärkelsen ska bli färdig.', 'Låt sjuda minst 5 minuter på låg värme och rör ofta.')] });

  add({ id: 'brunsas', name: 'Brun sås och vinägrett', icon: '🍯',
    desc: 'Brun sås på redning och fond samt en klassisk vinägrett i förhållandet 3:1.',
    ingredients: [I('Smör', '🧈', '3 msk'), I('Vetemjöl', '🌾', '3 msk'), I('Köttbuljong eller fond', '🍖', '5 dl'), I('Soja eller kalvfond', '🥫', '1 msk', true), I('Salt och peppar', '🧂', 'efter smak')],
    decoys: [D('Mjölk', '🥛', 'Brun sås kokas på fond, inte mjölk – det blir vit sås.'), D('Majonnäs', '🥚', 'Majonnäs är en kall emulsion, inte en sås att koka.'), D('Socker i mängd', '🍬', 'Sås ska inte vara söt – högst en nypa för balans.')],
    steps: [S('Smält smöret och bryn mjölet under omrörning till ljusbrun roux', 1), S('Häll i hett fond lite i taget under vispning', 2), S('Låt koka ihop i 10 minuter', 3), S('Smaka av med soja, salt och peppar', 4), S('Sila vid behov', 5)],
    wrongSteps: [W('Tillsätt mjöl direkt i den färdiga heta såsen', 'Det ger klumpar. Mjölet ska först fräsas i fett.'), W('Koka såsen på högsta värme i 40 minuter', 'Den förångas och blir salt och bränd. Sjud lugnt.')],
    values: [V('Vinägrett: olja : syra', '3 : 1', '1 : 3', '3 : 1', '1 : 1', '10 : 1'), V('Roux: bryns till', 'Ljusbrun', 'Vit', 'Ljusbrun', 'Svart'), V('Koktid', 'ca 10 min', 'ca 1 min', 'ca 10 min', 'ca 2 timmar')],
    done: { q: 'När är brunsåsen klar?', a: 'Den täcker baksidan av en sked och smakar balanserat', opts: ['Den täcker baksidan av en sked och smakar balanserat', 'Den är kolsvart', 'Den har kokat torr', 'Den är kall'], why: 'Konsistens och smak avgör, inte klockan.' },
    faults: [F('Brunsåsen är tunn', '💧', 'För lite redning eller för kort koktid', ['För mycket fond i form av is', 'Pannan var för stor', 'Smöret var för kallt'], 'Det behövs stärkelse och förångning för att nå rätt konsistens.', 'Koka ihop längre eller redd med lite rörd stärkelse i kallt vatten.'), F('Vinägretten skiljer sig', '🥗', 'Oljan och syran blandades inte med emulgator', ['Det var för mycket salt', 'Vinägern var gammal', 'Skålen var för kall'], 'Olja och vatten blandas inte av sig själva. En tesked senap binder ihop dem.', 'Vispa i en tsk senap först och droppa i oljan.')] });

  add({ id: 'majonnas', name: 'Majonnäs hemma', icon: '🥚',
    desc: 'En emulsion av äggula och olja – lär dig varför den lyckas eller skär sig.',
    ingredients: [I('Äggula', '🥚', '2 st'), I('Neutral olja', '🫒', '2½ dl'), I('Citronsaft eller vinäger', '🍋', '1 msk'), I('Senap', '🟡', '1 tsk'), I('Salt', '🧂', '½ tsk')],
    decoys: [D('Äggvita', '🥚', 'Det är äggulans lecitin som binder oljan.'), D('Mjölk', '🥛', 'Vatten i form av mjölk ger inte rätt emulsion.'), D('Smör som är kallt', '🧈', 'Smöret stelnar. Hollandaise är en annan sås.')],
    steps: [S('Låt ägg och olja ha rumstemperatur', 1), S('Vispa gulor med senap, syra och salt', 2), S('Droppa i oljan droppvis i början under hård vispning', 3), S('När det tjocknat – tunn stråle i resten av oljan', 4), S('Smaka av och justera med syra och salt', 5)],
    wrongSteps: [W('Häll i all olja på en gång', 'Emulsionen skär sig – oljan måste fördelas i små droppar.'), W('Använd iskall olja direkt från frysen', 'Kyla gör emulsionen svår att bilda.')],
    values: [V('Olja per 2 äggulor', 'ca 2½ dl', 'ca ½ dl', 'ca 2½ dl', 'ca 10 dl'), V('Hållbarhet i kyl', '2–3 dygn', '2–3 dygn', '2 månader', 'Obegränsat'), V('Olja i början', 'Droppvis', 'Droppvis', 'Hela på en gång', 'Ingen')],
    done: { q: 'Hur vet du att majonnäsen är färdig?', a: 'Den är tjock, blank och står kvar på skeden', opts: ['Den är tjock, blank och står kvar på skeden', 'Den är tunn som mjölk', 'Den har skurit sig', 'Den är varm'], why: 'En färdig emulsion är tjock och stabil.' },
    faults: [F('Majonnäsen har skurit sig', '🫗', 'Oljan kom för snabbt', ['Det var för mycket syra', 'Skålen var för stor', 'Äggulorna var för färska'], 'Oljedropparna hinner inte omslutas av lecitinet.', 'Börja om med en ny gula och vispa ner den skurna majonnäsen droppvis.'), F('Majonnäsen är för tunn', '💧', 'För lite olja i förhållande till gulorna', ['För mycket salt', 'Vispen var för stor', 'Oljan var varm'], 'Mer olja ger tjockare konsistens.', 'Vispa i mer olja i tunn stråle.')] });

  add({ id: 'stekakottfisk', name: 'Stekning av kött och fisk', icon: '🥩',
    desc: 'Rätt yta och rätt kärntemperatur – och vila efteråt.',
    ingredients: [I('Kött- eller fiskstycke', '🥩', '2 portioner'), I('Salt', '🧂', '1 tsk'), I('Smör och/eller stekolja', '🧈', '2 msk'), I('Peppar', '⚫', 'efter smak'), I('Timjan eller vitlök', '🌿', 'några kvistar', true)],
    decoys: [D('Kallt kött direkt från kylen i kall panna', '🧊', 'Pannan ska vara het så det bryner direkt.'), D('Mycket vatten i pannan', '💧', 'Vatten ångkokar – det ger ingen stekyta.'), D('Mjöl på köttet', '🌾', 'Mjöl behövs inte till biff.')],
    steps: [S('Ta ut köttet i god tid och torka ytan torr', 1), S('Salta', 2), S('Hetta upp stekpannan med olja', 3), S('Bryn stycket hårt på alla sidor', 4), S('Sänk värmen, tillsätt smör och ös över', 5), S('Mät kärntemperaturen och ta av när den är nära målet', 6), S('Låt vila under folie några minuter', 7)],
    wrongSteps: [W('Sticka i köttet hela tiden för att se hur det går', 'Safterna rinner ut. Vänd med tång.'), W('Skär genast efter stekningen', 'Då rinner saften ut – vila ger saftigare kött.')],
    values: [V('Kärntemperatur medium biff', '55–60 °C', '40 °C', '55–60 °C', '85 °C'), V('Kärntemperatur kyckling', '74 °C', '55 °C', '65 °C', '74 °C'), V('Vila', '5–10 min', '0 min', '5–10 min', '1 timme'), V('Kärntemperatur fisk (lax)', '52–58 °C', '30 °C', '52–58 °C', '90 °C')],
    done: { q: 'Hur vet du säkrast att steken är klar?', a: 'Mät kärntemperaturen med termometer', opts: ['Mät kärntemperaturen med termometer', 'Gissa efter färg på ytan', 'Efter 20 minuter oavsett storlek', 'När det luktar gott'], why: 'Tjocklek och startemperatur varierar – temperaturen avgör.' },
    faults: [F('Köttet blev grått och kokat', '😕', 'Pannan var för kall eller proppfull', ['Köttet saltades för sent', 'Det var för lite smör', 'Fel sorts peppar'], 'Kalla ytor och trängsel ger ånga i stället för stekyta.', 'Hetta upp ordentligt och stek i omgångar.'), F('Köttet blev torrt och segt', '🪵', 'Det steks för långt och vilades inte', ['För mycket salt', 'För lite olja', 'Fel panna'], 'Proteinerna drar ihop sig och pressar ut saften vid hög temp.', 'Ta av 3–5 °C före målet och låt vila.')] });

  add({ id: 'agg', name: 'Ägg på alla sätt', icon: '🍳',
    desc: 'Kokt, stekt, äggröra, pocherat och omelett – tid och temperatur avgör.',
    ingredients: [I('Ägg', '🥚', '4 st'), I('Salt', '🧂', 'en nypa'), I('Smör', '🧈', '1 msk'), I('Vatten till kokning', '💧', '1½ liter'), I('Vinäger till pochering', '🍶', '1 msk', true)],
    decoys: [D('Bakpulver', '🥄', 'Ägg behöver inget bakpulver.'), D('Mjöl', '🌾', 'Mjöl behövs inte för äggrätter.'), D('Jäst', '🍞', 'Jäst hör inte till äggrätter.')],
    steps: [S('Låt vattnet koka upp och sänk ner äggen försiktigt', 1), S('Koka 6 min för lite lösa, 8–9 min för mjuka gulor, 10 min för hårda', 2), S('Kyl av direkt i kallt vatten', 3), S('Smält smör i panna för stekta ägg på medelvärme', 4), S('Rör äggröra på låg värme tills den är krämig', 5)],
    wrongSteps: [W('Koka äggen i 20 minuter', 'Då blir de gummiaktiga med grå kant.'), W('Stek äggrörans ägg på högsta värme', 'Äggrörans proteiner blir torra och gummiaktiga.')],
    values: [V('Mjuka äggulor (kokt)', '6–7 min', '2 min', '6–7 min', '20 min'), V('Hårdkokt', '10 min', '3 min', '10 min', '25 min'), V('Pocherat ägg', '3 min', '30 sek', '3 min', '20 min'), V('Äggröra', 'Låg värme', 'Låg värme', 'Maxvärme', 'Ugn 250 °C')],
    done: { q: 'Hur vet du att äggröran är klar?', a: 'Den är krämig och precis stelnad, tas av lite innan', opts: ['Den är krämig och precis stelnad, tas av lite innan', 'Den är helt torr', 'Den är brun', 'Den har kokat i 15 minuter'], why: 'Äggröran fortsätter stelna av resterande värme.' },
    faults: [F('Grå kant runt gulan', '🩶', 'Äggen kokades för länge eller kyldes inte', ['Äggen var för färska', 'Vattnet var för litet', 'Det var för lite salt'], 'Järn och svavel reagerar och ger grå kant.', 'Koka rätt tid och kyl i kallt vatten.'), F('Pocherat ägg fransar sig', '🌀', 'Vattnet kokade hårt eller ägget var gammalt', ['Det var för lite salt', 'Gryta var för liten', 'Ägget var för stort'], 'Gammal äggvita är tunn och sprider sig.', 'Använd färska ägg och sjud svagt, gärna med lite vinäger.')] });

  add({ id: 'pastarisotto', name: 'Pasta och risotto', icon: '🍝',
    desc: 'Al dente-pasta och krämig risotto genom stärkelse.',
    ingredients: [I('Pasta', '🍝', '400 g'), I('Vatten', '💧', '4 liter'), I('Salt', '🧂', '2 msk'), I('Arborioris', '🍚', '3 dl', true), I('Het buljong', '🥣', '8 dl', true)],
    decoys: [D('Olja i pastavattnet', '🫒', 'Oljan hjälper inte. Rör om i stället.'), D('Spolning i kallt vatten', '🚿', 'Då sköljs stärkelsen bort och såsen fastnar inte.'), D('Långkornigt ris till risotto', '🍚', 'Arborio eller carnaroli har den stärkelse som krävs.')],
    steps: [S('Koka upp ordentligt med vatten och salta rikligt', 1), S('Lägg i pastan och rör om första minuten', 2), S('Smaka några minuter före angiven tid', 3), S('Spara en kopp av pastavattnet och häll av', 4), S('Blanda med såsen och späd med lite av pastavattnet', 5)],
    wrongSteps: [W('Skölj pastan i kallt vatten efter kokningen', 'Stärkelsen som binder såsen försvinner.'), W('Koka pastan i 20 minuter extra', 'Den blir mjuk och klibbig.')],
    values: [V('Vatten per 100 g pasta', 'ca 1 liter', 'ca 1 dl', 'ca 1 liter', 'ca 10 liter'), V('Salt per liter', 'ca 10 g', 'inget', 'ca 10 g', 'ca 200 g'), V('Risotto: buljong tillsätts', 'Lite i taget', 'Allt på en gång', 'Lite i taget', 'Kall i slutet')],
    done: { q: 'Vad betyder al dente?', a: 'Pastan har lite motstånd kvar i mitten', opts: ['Pastan har lite motstånd kvar i mitten', 'Pastan är helt mjuk', 'Pastan är rå', 'Pastan är kall'], why: 'Al dente = till tanden.' },
    faults: [F('Pastan klibbar ihop', '🧲', 'För lite vatten eller ingen omrörning', ['För mycket salt', 'Pastan var för färsk', 'Fel sorts såspanna'], 'Ytstärkelsen limmar ihop trådarna.', 'Använd mycket vatten och rör första minuten.'), F('Risotton blev kladdig och tung', '🧱', 'Fel ris eller för mycket vätska för tidigt', ['För lite salt', 'För mycket vin', 'Pannan var för stor'], 'Stärkelsen ska komma gradvis ut.', 'Tillsätt het buljong lite i taget och rör.')] });

  add({ id: 'gronsaker', name: 'Grönsaker: rosta, blanchera, wokka', icon: '🥦',
    desc: 'Tre tekniker som ger färg, smak och rätt tuggmotstånd.',
    ingredients: [I('Grönsaker', '🥕', '500 g'), I('Olja', '🫒', '2 msk'), I('Salt', '🧂', '1 tsk'), I('Isvatten', '🧊', '1 skål'), I('Vitlök eller ingefära', '🧄', 'efter smak', true)],
    decoys: [D('Lock på woken', '🍲', 'Ånga mjukar upp – wok ska vara het och öppen.'), D('Kokning i 20 minuter', '⏲️', 'Grönsakerna blir grå och slaka.'), D('Kalla grönsaker i kall panna', '🧊', 'Ingen färg utan hög värme.')],
    steps: [S('Skär grönsakerna lika stora', 1), S('Rosta: olja, salt och 220 °C i 20–30 min', 2), S('Blanchera: 1–3 min i kokande saltat vatten', 3), S('Chocka direkt i isvatten', 4), S('Wokka: stekhet panna, små mängder i taget och rör hela tiden', 5)],
    wrongSteps: [W('Rosta alla grönsaker på en tätt packad plåt', 'De ångar och blir blöta i stället för brynta.'), W('Låt blancherade gröna grönsaker svalna i luft', 'De fortsätter tillagas och blir grå.')],
    values: [V('Rosttemperatur', '200–225 °C', '100 °C', '200–225 °C', '300 °C'), V('Blanchering', '1–3 min', '1–3 min', '20 min', '1 sek'), V('Salt i blancheringsvattnet', 'Ja, rikligt', 'Nej', 'Ja, rikligt')],
    done: { q: 'Hur vet du att blancherade grönsaker är klara?', a: 'De är ljusgröna och har lite tuggmotstånd', opts: ['De är ljusgröna och har lite tuggmotstånd', 'De är grå och slappa', 'De är hårda', 'De har kokat 30 minuter'], why: 'Isbadet stoppar processen.' },
    faults: [F('Rostade grönsaker blev blöta', '💧', 'Plåten var för full', ['Ugnen var för varm', 'För mycket salt', 'För lite olja'], 'Fukt behöver komma bort – annars ånga.', 'Lägg i ett lager med luft emellan.'), F('Broccolin blev grå och slapp', '🥦', 'Den kokades för länge utan isbad', ['För lite salt', 'Fel sorts vatten', 'För liten kastrull'], 'Syror frigörs och klorofyllet bryts ned.', 'Blanchera kort och chockkyl.')] });

  add({ id: 'soppafond', name: 'Soppor och fond', icon: '🍲',
    desc: 'Fond som bas och en soppa som blir full av smak.',
    ingredients: [I('Ben eller grönsaker', '🦴', '1 kg'), I('Morot, lök, selleri', '🥕', '3 st'), I('Vatten', '💧', '3 liter'), I('Lagerblad och peppar', '🍃', 'några'), I('Salt', '🧂', 'mot slutet')],
    decoys: [D('Hård kokning', '🔥', 'Fonden blir grumlig av hård kokning.'), D('Mycket salt från början', '🧂', 'Fonden reduceras och blir för salt.'), D('Kokt grädde från början', '🥛', 'Grädde läggs mot slutet.')],
    steps: [S('Lägg ingredienserna i kallt vatten', 1), S('Värm till små bubblor och skumma', 2), S('Låt sjuda 3–4 timmar för kött, 45 min för grönsaker', 3), S('Sila av', 4), S('Smaksätt först i slutet', 5)],
    wrongSteps: [W('Koka på full effekt i hela tiden', 'Fonden blir grumlig och smaklös.'), W('Salta rikligt direkt', 'Salt koncentreras när vätskan kokar bort.')],
    values: [V('Köttfond sjuder', '3–4 timmar', '10 min', '3–4 timmar', '24 timmar'), V('Grönsaksfond', '45 min', '45 min', '8 timmar', '1 min'), V('Förvaring av fond i kyl', '3–4 dygn', '1 timme', '3–4 dygn', '3 veckor')],
    done: { q: 'När är fonden klar?', a: 'Den har fått färg och smak och är klar', opts: ['Den har fått färg och smak och är klar', 'Vattnet är kallt', 'Den har kokat bort', 'Direkt'], why: 'Smak och tid avgör.' },
    faults: [F('Fonden är grumlig', '🌫️', 'Den kokades för hårt', ['Fel sorts lök', 'För lite vatten', 'För mycket salt'], 'Hård kokning vispar in fett och partiklar.', 'Sjud svagt och skumma av.'), F('Soppan blev för salt', '🧂', 'Det salts tidigt och sedan reducerades', ['För mycket peppar', 'Fel kastrull', 'För lite vatten'], 'Salt finns kvar när vattnet försvinner.', 'Salta i slutet.')] });

  add({ id: 'brod', name: 'Bröd: jäst, mjöl och ugn', icon: '🍞',
    desc: 'Grundbröd med jäst – knådning, jäsning och ugn.',
    ingredients: [I('Vetemjöl', '🌾', '1 kg'), I('Vatten (ca 37 °C)', '💧', '6 dl'), I('Färsk jäst', '🍞', '25 g'), I('Salt', '🧂', '2 tsk'), I('Olja', '🫒', '1 msk', true)],
    decoys: [D('Bakpulver', '🥄', 'Bröd jäser av jäst – bakpulver ger fel resultat.'), D('Hett vatten (60 °C)', '♨️', 'Det dödar jästen.'), D('Jäst direkt på saltet', '🧂', 'Direktkontakt med salt hämmar jästen.')],
    steps: [S('Lös jästen i ljummet vatten', 1), S('Rör ner mjöl och salt', 2), S('Knåda 8–10 minuter till smidig deg', 3), S('Jäsa under duk 45–60 min tills dubblad', 4), S('Forma och låt jäsa en gång till', 5), S('Grädda i 225 °C 25–35 min', 6)],
    wrongSteps: [W('Grädda genast utan att låta degen jäsa', 'Brödet blir tungt.'), W('Använd iskallt vatten och jäs direkt', 'Jästen blir inaktiv.')],
    values: [V('Vattentemperatur', '37 °C', '37 °C', '60 °C', '5 °C'), V('Första jäsning', '45–60 min', '5 min', '45–60 min', '12 timmar'), V('Ugn', '225 °C', '100 °C', '225 °C', '300 °C'), V('Bakning', '25–35 min', '5 min', '25–35 min', '90 min')],
    done: { q: 'Hur vet du att brödet är gräddat?', a: 'Det låter ihåligt vid knackning och har 96 °C i kärnan', opts: ['Det låter ihåligt vid knackning och har 96 °C i kärnan', 'Det är mjukt som deg', 'Det har tappat all färg', 'Efter 5 minuter'], why: 'Ihåligt ljud betyder färdigt.' },
    faults: [F('Brödet blev tungt och kompakt', '🧱', 'För kort jäsning eller död jäst', ['För lite salt', 'För mycket mjöl', 'Ugnen var för varm'], 'Jästen producerar gas som luckrar.', 'Låt degen dubblas och använd ljummet vatten.'), F('Brödet fick hård skorpa och är rått inuti', '🔥', 'Ugnen var för het eller tiden för kort', ['För lite jäst', 'Fel mjöl', 'För lite salt'], 'Ytan hinner klar före mitten.', 'Sänk temperaturen något och grädda längre.')] });

  add({ id: 'bakpulverkaka', name: 'Kaka: bakpulver och ägg', icon: '🎂',
    desc: 'Så fungerar luckrare i kaka: ägg, bakpulver och smör.',
    ingredients: [I('Ägg', '🥚', '3 st'), I('Socker', '🍬', '3 dl'), I('Mjöl', '🌾', '3 dl'), I('Bakpulver', '🥄', '2 tsk'), I('Smör', '🧈', '100 g')],
    decoys: [D('Jäst', '🍞', 'Kakor luckras med bakpulver eller ägg.'), D('Bikarbonat i mängd', '🧂', 'Bikarbonat kräver syra och ger tvålsmak om det är för mycket.'), D('Salt i mängd', '🧂', 'Bara en nypa.')],
    steps: [S('Sätt på ugnen 175 °C', 1), S('Vispa ägg och socker pösigt', 2), S('Blanda mjöl och bakpulver', 3), S('Vänd ner mjölet försiktigt', 4), S('Grädda 35–45 min', 5)],
    wrongSteps: [W('Vispa kraftigt när mjölet är i', 'Kakan blir seg.'), W('Öppna ugnsluckan efter 10 minuter', 'Kakan sjunker.')],
    values: [V('Ugn', '175 °C', '100 °C', '175 °C', '250 °C'), V('Bakpulver per 3 dl mjöl', '2 tsk', '2 msk', '2 tsk', '1 dl'), V('Tid', '35–45 min', '5 min', '35–45 min', '2 timmar')],
    done: { q: 'Hur testar du kakan?', a: 'Sticka i mitten – rent = klart', opts: ['Sticka i mitten – rent = klart', 'Titta på timern bara', 'Känn med fingret på formen', 'Vänta tills den svartnat'], why: 'Rå smet fastnar på pinnen.' },
    faults: [F('Kakan sjönk', '📉', 'Luckan öppnades tidigt', ['För lite socker', 'För mycket smör', 'Fel form'], 'Strukturen hann inte stelna.', 'Vänta tills sista kvarten.'), F('Kakan är torr', '🏜️', 'Den gräddades för länge', ['För mycket ägg', 'För mycket smör', 'För lite bakpulver'], 'Fukt avgår vid långa tider.', 'Kontrollera med sticka i tid.')] });

  add({ id: 'smet', name: 'Deg och smet: pannkakor', icon: '🥞',
    desc: 'Skillnaden mellan smet och deg och hur du får släta pannkakor.',
    ingredients: [I('Mjöl', '🌾', '2½ dl'), I('Mjölk', '🥛', '6 dl'), I('Ägg', '🥚', '3 st'), I('Salt', '🧂', '½ tsk'), I('Smör', '🧈', 'till stekning')],
    decoys: [D('Bakpulver', '🥄', 'Pannkakor ska vara tunna.'), D('Jäst', '🍞', 'Jäst hör till bröd.'), D('Mycket socker', '🍬', 'Sockret bränns.')],
    steps: [S('Blanda mjöl och salt', 1), S('Vispa i mjölk i omgångar', 2), S('Vispa i ägg', 3), S('Vila 20–30 min', 4), S('Stek i het smord panna', 5)],
    wrongSteps: [W('Häll all mjölk direkt', 'Klumpar.'), W('Stek direkt utan vila och med kall panna', 'Mjölet svullnar inte, pannkakan fastnar.')],
    values: [V('Mjölk per 2½ dl mjöl', '6 dl', '1 dl', '6 dl', '2 liter'), V('Vila', '20–30 min', '0 min', '20–30 min', '3 dagar'), V('Smeten ska vara', 'Rinnig', 'Rinnig', 'Seg deg')],
    done: { q: 'När vänder du?', a: 'När ytan matt och kanten släpper', opts: ['När ytan matt och kanten släpper', 'Efter 10 min', 'Direkt', 'När det ryker'], why: 'Då har den stelnat.' },
    faults: [F('Pannkakorna är klumpiga', '🫠', 'Vätskan kom för snabbt', ['För lite ägg', 'För mycket salt', 'Fel panna'], 'Mjöl klumpar sig i för lite vätska.', 'Börja med lite mjölk och vispa slätt.'), F('Pannkakan rivs sönder', '🪡', 'Pannan var kall eller smeten för tunn', ['För mycket ägg', 'För lite socker', 'Ugn på'], 'Det behövs hetta för att stelna snabbt.', 'Värm ordentligt och använd smör.')] });

  add({ id: 'potatis', name: 'Potatis på 6 sätt', icon: '🥔',
    desc: 'Kokt, ugnsbakad, rostad, stekt, mos och gratäng.',
    ingredients: [I('Potatis', '🥔', '1 kg'), I('Salt', '🧂', '1 msk'), I('Smör', '🧈', '50 g'), I('Olja', '🫒', '2 msk'), I('Mjölk', '🥛', '1 dl', true)],
    decoys: [D('Jäst', '🍞', 'Fel recept.'), D('Hett vatten för kall potatis', '♨️', 'Stoppa ner potatisen i kallt vatten för jämn tillagning.'), D('Bakpulver', '🥄', 'Behövs inte.')],
    steps: [S('Kokt: kallt saltat vatten, 15–20 min', 1), S('Ugnsbakad: 200 °C 60 min', 2), S('Rostad: skuren, olja, 225 °C 35–40 min', 3), S('Stekt: förkokt, stekt i smör', 4), S('Mos: mjölk och smör i varm potatis', 5), S('Gratäng: skivor i grädde 175 °C 60 min', 6)],
    wrongSteps: [W('Mixa potatismoset med mixer länge', 'Det blir klistrigt.'), W('Koka potatisen i 1 timme', 'Den faller sönder.')],
    values: [V('Kokt potatis', '15–20 min', '2 min', '15–20 min', '90 min'), V('Rostad', '225 °C', '100 °C', '225 °C', '500 °C'), V('Gratäng', '175 °C', '50 °C', '175 °C', '300 °C')],
    done: { q: 'Hur vet du att kokt potatis är färdig?', a: 'En kniv glider lätt in', opts: ['En kniv glider lätt in', 'Efter 3 minuter', 'När vattnet är borta', 'När de flyter'], why: 'Mjuk betyder klar.' },
    faults: [F('Moset blev klistrigt', '🧴', 'Potatisen mixades hårt', ['Det var för lite smör', 'För lite mjölk', 'Fel salt'], 'Stärkelsen skadas och blir slemmig.', 'Använd potatispress.'), F('Rostpotatisen blev inte krispig', '🥔', 'Plåten var full eller ugnen för kall', ['För lite salt', 'Fel sorts potatis', 'För lite mjöl'], 'Ånga mjukar upp ytan.', 'Ett lager, 225 °C.')] });

  add({ id: 'risspannmal', name: 'Ris och spannmål', icon: '🍚',
    desc: 'Rätt vattenmängd och tid för ris, bulgur och quinoa.',
    ingredients: [I('Ris', '🍚', '3 dl'), I('Vatten', '💧', '6 dl'), I('Salt', '🧂', '1 tsk'), I('Smör', '🧈', '1 msk', true)],
    decoys: [D('Lyft på locket', '🍲', 'Ångan behövs.'), D('Rör hela tiden', '🥄', 'Riset blir klibbigt.'), D('Mycket mer vatten', '💧', 'Riset blir slaskigt.')],
    steps: [S('Skölj riset', 1), S('Mät vatten (1:2)', 2), S('Koka upp, sätt på lock och sänk värmen', 3), S('Koka 10–15 min', 4), S('Låt stå med lock 5–10 min', 5)],
    wrongSteps: [W('Lyft locket varje minut', 'Ånga försvinner och riset blir hårt.'), W('Rör om kraftigt', 'Stärkelse frigörs.')],
    values: [V('Ris:vatten', '1:2', '1:1', '1:2', '1:6'), V('Bulgur:vatten', '1:2', '1:2', '1:5', '1:0'), V('Quinoa:vatten', '1:2', '1:2', '1:7', '1:0'), V('Vila', '5–10 min', '0', '5–10 min', '1 h')],
    done: { q: 'När är riset klart?', a: 'Vattnet är upptaget och riset mjukt', opts: ['Vattnet är upptaget och riset mjukt', 'Det flyter', 'Det är hårt', 'Efter 2 min'], why: 'Allt vatten ska ha absorberats.' },
    faults: [F('Riset blev kladdigt', '🍙', 'För mycket vatten eller omrörning', ['För lite salt', 'För hög värme', 'För litet lock'], 'Överskott löser upp stärkelse.', 'Mät vatten och skölj riset.'), F('Riset är hårt', '🪨', 'För lite vatten eller locket lyftes', ['För mycket salt', 'För lite värme', 'Fel gryta'], 'Ångan är det som tillagar.', 'Håll locket på och vila.')] });

  add({ id: 'marinera', name: 'Marinera och balansera smak', icon: '⚖️',
    desc: 'Syra, salt, fett och sötma – hur du får balans.',
    ingredients: [I('Olja', '🫒', '1 dl'), I('Citron eller vinäger', '🍋', '2 msk'), I('Salt', '🧂', '1 tsk'), I('Honung eller socker', '🍯', '1 tsk'), I('Vitlök', '🧄', '1 klyfta')],
    decoys: [D('Mycket syra i 24 timmar', '🍋', 'Syran gör köttet mosigt.'), D('Återanvänd råmarinad', '♻️', 'Bakterier från råvaran.'), D('Bara salt', '🧂', 'Behöver balans.')],
    steps: [S('Blanda olja, syra och kryddor', 1), S('Smaka av och justera', 2), S('Lägg i köttet eller grönsakerna i kylen', 3), S('Marinera i lämplig tid', 4), S('Torka av innan stekning', 5)],
    wrongSteps: [W('Marinera i rumstemperatur 8 timmar', 'Risk för bakterier.'), W('Stek med marinaden på', 'Det bränns lätt.')],
    values: [V('Marineringstid för kyckling', '2–12 tim', '1 min', '2–12 tim', '5 dagar'), V('Fisk i syra', '15–30 min', '15–30 min', '12 tim', '3 dagar'), V('Förvaring', 'Kyl', 'Kyl', 'Bänk', 'Sol')],
    done: { q: 'Maten smakar platt – vad saknas oftast?', a: 'Salt eller syra', opts: ['Salt eller syra', 'Mer vatten', 'Mer mjöl', 'Mer tid'], why: 'Salt och syra lyfter smak.' },
    faults: [F('Köttet blev mosigt', '🥴', 'Det låg för länge i syra', ['För mycket olja', 'För lite salt', 'Kall marinad'], 'Syra bryter ned proteiner.', 'Korta tiden.'), F('Marinaden brändes', '🔥', 'Socker och marinad bränns i het panna', ['För mycket salt', 'För kall panna', 'För lite olja'], 'Socker karamelliserar snabbt.', 'Torka av eller sänk värmen.')] });

  add({ id: 'kryddor', name: 'Kryddor och örter', icon: '🌿',
    desc: 'Vad passar till vad, och när du tillsätter dem.',
    ingredients: [I('Färska örter', '🌿', '1 knippe'), I('Torkade kryddor', '🧂', '1 tsk'), I('Vitlök', '🧄', '1 klyfta'), I('Citron', '🍋', '1 st', true)],
    decoys: [D('Torkad basilika i slutet', '🌿', 'Förlorar smak i slutet.'), D('Mycket kanel i fisk', '🥠', 'Passar inte.'), D('Hela kryddor utan stekning', '🌶️', 'Smakar inte.')],
    steps: [S('Hårda örter (timjan, rosmarin) tidigt', 1), S('Mjuka örter (persilja, basilika) sent', 2), S('Rosta torra kryddor i fett', 3), S('Smaka av', 4), S('Justera med salt eller syra', 5)],
    wrongSteps: [W('Koka basilika i 1 timme', 'Smaken försvinner.'), W('Strö kryddor på direkt vid eld', 'De bränns.')],
    values: [V('Dill passar till', 'Fisk, potatis', 'Fisk, potatis', 'Choklad', 'Kaffe'), V('Rosmarin passar till', 'Lamm, potatis', 'Lamm, potatis', 'Glass', 'Fil'), V('Torkat vs färskt', 'Torkat 1/3 mängd', 'Torkat 1/3 mängd', 'Torkat 5x', 'Samma')],
    done: { q: 'Mjuka örter tillsätts…', a: 'I slutet', opts: ['I slutet', 'I början', 'Aldrig', 'Före stekning'], why: 'Smak bevaras.' },
    faults: [F('Rätten smakar bittert', '😖', 'Kryddor eller vitlök brändes', ['För mycket salt', 'För lite olja', 'Fel panna'], 'Bränd vitlök blir bitter.', 'Sänk värmen.'), F('Örterna smakar inget', '🍃', 'De kokades för länge', ['För mycket vatten', 'För lite salt', 'Kall panna'], 'Eteriska oljor förångas.', 'Tillsätt i slutet.')] });

  add({ id: 'knivar', name: 'Köksknivar och skärteknik', icon: '🔪',
    desc: 'Rätt kniv, rätt grepp och säkert arbete.',
    ingredients: [I('Kockkniv', '🔪', '1 st'), I('Skärbräda', '🪵', '1 st'), I('Slipstål', '🔧', '1 st'), I('Fuktig trasa', '🧽', '1 st')],
    decoys: [D('Slö kniv', '😬', 'Slö kniv glider och skär dig.'), D('Glasbräda', '🪟', 'Förstör eggen.'), D('Diskmaskin', '🚿', 'Skadar eggen.')],
    steps: [S('Lägg trasa under brädan', 1), S('Gör en plan yta på rotfrukten', 2), S('Kloformat grepp med fingrarna', 3), S('Skär med vågrörelse', 4), S('Dra över stålet ofta', 5), S('Diska för hand och torka', 6)],
    wrongSteps: [W('Skär mot kroppen', 'Risk för skada.'), W('Fånga fallande kniv', 'Låt den falla.')],
    values: [V('Kniv för grönsaker', 'Kockkniv', 'Kockkniv', 'Brödkniv', 'Smörkniv'), V('Kniv för bröd', 'Brödkniv', 'Brödkniv', 'Urbeningskniv', 'Kockkniv'), V('Julienne', 'Tunna stavar', 'Tunna stavar', 'Tärningar', 'Skivor')],
    done: { q: 'Vilken kniv är farligast?', a: 'En slö kniv', opts: ['En slö kniv', 'En vass', 'Ingen', 'Alla lika'], why: 'Slö kniv slinter.' },
    faults: [F('Tomaten krossas', '🍅', 'Kniven är slö', ['Tomaten är för mogen', 'Brädan är för stor', 'Fel hand'], 'Slö egg trycker i stället för skär.', 'Slipa och dra över stål.'), F('Skärbrädan glider', '🛝', 'Ingen trasa under', ['För stor kniv', 'För stor tomat', 'Fel grönsak'], 'Friktion saknas.', 'Fuktig trasa.')] });

  add({ id: 'matsakerhet', name: 'Mat­säkerhet och förvaring', icon: '🧊',
    desc: 'Kylkedjan, kärntemperaturer och restrutiner.',
    ingredients: [I('Kökstermometer', '🌡️', '1 st'), I('Kyl (max 4 °C)', '🧊', '1 st'), I('Frys (-18 °C)', '❄️', '1 st'), I('Luftiga lådor', '🥡', 'flera')],
    decoys: [D('Rester på bänk över natten', '🏠', 'Bakterier växer.'), D('Samma bräda för rått och färdigt', '🪵', 'Korskontaminering.'), D('Tina på bänk', '💦', 'Utsida tinar för tidigt.')],
    steps: [S('Håll kylen vid 4 °C eller kallare', 1), S('Tvätta händerna', 2), S('Separera rått och färdigt', 3), S('Tillaga till rätt kärntemp', 4), S('Kyl rester snabbt (inom 2 tim)', 5)],
    wrongSteps: [W('Spara maten varm i 6 timmar', 'Farozon.'), W('Värma om flera gånger', 'Risk.')],
    values: [V('Kylskåp', '4 °C eller lägre', '4 °C eller lägre', '12 °C', '20 °C'), V('Kyckling kärntemp', '74 °C', '74 °C', '40 °C', '50 °C'), V('Farozon', '8–60 °C', '8–60 °C', '-20–0 °C', '70–100 °C'), V('Rester i kyl', '3–4 dygn', '3–4 dygn', '2 veckor', '1 månad')],
    done: { q: 'Hur länge får mat stå ute?', a: 'Max 2 timmar', opts: ['Max 2 timmar', '12 timmar', 'Natt', 'En vecka'], why: 'Bakterier växer snabbt.' },
    faults: [F('Magsjuka efter kyckling', '🤢', 'Köttet var inte genomstekt', ['För lite salt', 'För mycket kryddor', 'Fel panna'], 'Salmonella överlever vid låg temp.', 'Mät 74 °C.'), F('Rester blev dåliga', '🦠', 'Maten kyldes för sakta', ['För mycket salt', 'Fel burk', 'För lite fett'], 'Bakterier trivs i varm mat.', 'Dela upp i grunda lådor.')] });

  add({ id: 'radda', name: 'Rädda en misslyckad rätt', icon: '🛟',
    desc: 'För salt, för surt, bränt eller tunn sås – åtgärder.',
    ingredients: [I('Grädde eller mjölk', '🥛', 'lite'), I('Potatis', '🥔', '1 st'), I('Socker', '🍬', 'en nypa'), I('Stärkelse', '🌽', '1 msk'), I('Citron', '🍋', 'lite')],
    decoys: [D('Mer salt', '🧂', 'Förvärrar.'), D('Skrapa brända botten', '🍳', 'Sprider brandsmak.'), D('Hälla på vatten för allt', '💧', 'Späder smak.')],
    steps: [S('Smaka av', 1), S('Identifiera problemet', 2), S('Åtgärda med lämplig metod', 3), S('Smaka igen', 4)],
    wrongSteps: [W('Mer krydda på bränd mat', 'Smakar bränt ändå.'), W('Skippa smakning', 'Du ser aldrig problemet.')],
    values: [V('För salt', 'Späd med fett/vätska', 'Mer salt', 'Späd med fett/vätska', 'Mer socker'), V('För surt', 'Lite socker eller fett', 'Lite socker eller fett', 'Mer citron', 'Mer vinäger'), V('Bränd botten', 'Flytta till ny kastrull', 'Skrapa', 'Flytta till ny kastrull', 'Mer eld'), V('Tunn sås', 'Reducera eller red', 'Reducera eller red', 'Mer vatten', 'Kyl')],
    done: { q: 'Vad gör du om det är bränt på botten?', a: 'Byt kastrull utan att röra', opts: ['Byt kastrull utan att röra', 'Rör i botten', 'Mer eld', 'Mer salt'], why: 'Brandsmaken ligger i botten.' },
    faults: [F('Soppan är för salt', '🧂', 'För mycket salt eller reducerad', ['För mycket vatten', 'För lite olja', 'Fel kastrull'], 'Saltet blir koncentrerat.', 'Späd och balansera med fett eller syra.'), F('Såsen är tunn', '💧', 'För lite förtjockning', ['För mycket salt', 'För lite kryddor', 'Fel panna'], 'Behöver stärkelse eller reduktion.', 'Reducera eller red.')] });
})();
