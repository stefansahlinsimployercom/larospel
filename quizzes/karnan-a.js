// Kärnan: se vad något egentligen ÄR när kultur, namn och utseende skalas bort. 48 objekt, 16 kärnmönster som återkommer i olika areor.
(window.KARNAN ||= []).push(
  // ---------- DJUR ----------
  { id: 'filtrering-valar', name: 'Bardval', area: 'Djur', pattern: 'Filtrera det värdefulla ur flödet', levels: [
      'Något stort som sållar enorma mängder av sin omgivning för att få tag i något litet och näringsrikt.',
      'Lever i vatten, andas luft, saknar tänder men har ett slags kam.',
      'Blåser en hög vattenstråle; blåvalen är det största djuret som levt.'
    ], decoys: ['Späckhuggare', 'Pelikan', 'Havsörn'], why: 'Kärnan är filtrering: massor av flöde in, lite näring ut. Samma sak som ett kaffefilter eller en sammanfattning som sållar bort det oviktiga.' },

  { id: 'lagra-kamel', name: 'Kamel', area: 'Djur', pattern: 'Lagra för sämre tider', levels: [
      'Bär med sig en reserv inuti sig själv, så att den klarar långa sträckor där inget tillförs.',
      'Ett däggdjur som lever där det är torrt och kargt; reserven sitter synligt på ryggen.',
      'Har en eller två pucklar av fett och används som lastdjur i öknar.'
    ], decoys: ['Elefant', 'Lama', 'Åsna'], why: 'Kärnan är att lagra överskott nu för att klara bristen sen. Samma sak som en spargris eller Josefs spannmålsförråd i Egypten.' },

  { id: 'bud-honungsbi', name: 'Honungsbi', area: 'Djur', pattern: 'Bud som bär information', levels: [
      'Ett litet kroppsspråk där riktning och längd på en rörelse berättar var något värdefullt finns.',
      'Utförs av en insekt inne i en mörk bostad, för andra i samma samhälle.',
      'Dansar en åtta-dans där vinkeln mot lodlinjen visar riktningen till blommorna i förhållande till solen.'
    ], decoys: ['Humla', 'Geting', 'Skalbagge'], why: 'Kärnan är ett bud som flyttar information från den som vet till den som ska agera. Samma sak som Hermes, brevet och skriften.' },

  { id: 'skydd-svavfluga', name: 'Svävfluga', area: 'Djur', pattern: 'Skydd genom att se farlig ut', levels: [
      'Har inget eget vapen men får andra att tro att den har ett.',
      'En liten insekt som är helt ofarlig men bär varningsfärger.',
      'Randig i gult och svart och ser ut som en geting, men kan inte sticka.'
    ], decoys: ['Geting', 'Humla', 'Mygga'], why: 'Kärnan är att skyddet sitter i hur det ser ut, inte i vad det kan. Samma sak som en fågelskrämma eller Medusas ansikte på en sköld.' },

  { id: 'forvandling-fjaril', name: 'Fjäril', area: 'Djur', pattern: 'Förvandling i steg', levels: [
      'Något som blir helt omgjort i omgångar: först äter det bara, sedan stängs det in, sedan kommer något helt annat ut.',
      'En insekt som genomgår en total omvandling i ett slutet skal.',
      'Börjar som larv, blir puppa och kommer ut med stora vingar täckta av små fjäll.'
    ], decoys: ['Trollslända', 'Groda', 'Skalbagge'], why: 'Kärnan är en förvandling som går genom distinkta steg där slutet inte liknar början. Samma sak som smedens järn som blir verktyg eller alkemisternas dröm om guld.' },

  { id: 'aterkoppling-lodjur', name: 'Lodjur och snöskohare', area: 'Djur', pattern: 'Återkoppling som håller balansen', levels: [
      'Två antal som svänger i takt: när det ena ökar, ökar det andra efter ett tag och trycker ner det första, som sedan låter det andra sjunka.',
      'Ett rovdjur och dess byte i norra skogar, där siffrorna följt varandra i cykler på cirka tio år.',
      'En vildkatt med tofsar på öronen och en hare som blir vit på vintern.'
    ], decoys: ['Varg och ren', 'Uggla och lämmel', 'Räv och sork'], why: 'Kärnan är negativ återkoppling: ökningen skapar sin egen motkraft. Samma sak som en termostat eller priset på en vara som blivit knapp.' },

  { id: 'ledarlost-myrstack', name: 'Myrstack', area: 'Djur', pattern: 'Gemensam intelligens utan ledare', levels: [
      'Tusentals små enheter som var och en följer enkla regler, och ändå löser helheten stora problem utan att någon bestämmer.',
      'Insekter som bygger, hittar mat och försvarar sig tillsammans med spår som de lämnar efter sig.',
      'Lämnar doftspår och bygger stora stackar av barr i skogen; drottningen lägger ägg men styr inte.'
    ], decoys: ['Bikupa', 'Getingbo', 'Vargflock'], why: 'Kärnan är att intelligensen finns i samspelet, inte i någon enskild del. Samma sak som Wikipedia eller ett språk som ingen designat.' },

  { id: 'spiral-pafagel', name: 'Påfågel', area: 'Djur', pattern: 'Självförstärkande spiral', levels: [
      'Ett drag som belönas, vilket gör att nästa generation får ännu mer av det, tills det blivit en börda.',
      'Ett djur där ena könet väljer partner efter ett utseende, så att det som väljs blir mer och mer extremt.',
      'Hannen har en enorm, ögonmönstrad fjäderprydnad som mest är till för att imponera.'
    ], decoys: ['Flamingo', 'Fasan', 'Papegoja'], why: 'Kärnan är en spiral där resultatet förstärker sin egen orsak. Samma sak som rundgång i en mikrofon eller ett rykte som växer för varje gång det berättas.' },

  { id: 'forkladnad-gok', name: 'Gök', area: 'Djur', pattern: 'Förklädnad som tar sig in', levels: [
      'Något som lägger sin börda hos andra genom att se ut som en av dem.',
      'En flyttfågel som aldrig bygger eget bo.',
      'Hörs som "ko-ko" på våren och lägger sina ägg i andra fåglars bon.'
    ], decoys: ['Svala', 'Duva', 'Trast'], why: 'Kärnan är att komma in genom att likna det som redan är välkommet. Samma sak som den trojanska hästen eller ett falskt mejl från banken.' },

  { id: 'samarbete-stadarfisk', name: 'Städarfisk', area: 'Djur', pattern: 'Samarbete som gagnar båda', levels: [
      'En liten som äter något som är till besvär för en stor och får mat och skydd i gengäld.',
      'Fisk i varma hav som plockar från andras hud och gälar.',
      'Små blå fiskar som rensar rovfiskar från parasiter vid så kallade städstationer.'
    ], decoys: ['Piraya', 'Clownfisk', 'Havskatt'], why: 'Kärnan är ett byte där båda parter får något de vill ha. Samma sak som handel mellan två länder.' },

  // ---------- MYTER ----------
  { id: 'lagra-josef', name: 'Josef och de sju magra åren', area: 'Myter', pattern: 'Lagra för sämre tider', levels: [
      'Någon ser en god period följas av en dålig och ordnar så att överskottet från den första bär genom den andra.',
      'En berättelse från forntiden där ett rike klarar en lång missväxt.',
      'Berättelse ur Första Mosebok där en drömtolkare i Egypten samlar spannmål under sju goda år.'
    ], decoys: ['Noaks ark', 'Davids kamp mot Goliat', 'Jonas och valfisken'], why: 'Kärnan är att spara medan det går för att klara det som kommer. Samma sak som en kamels puckel eller en spargris.' },

  { id: 'bud-hermes', name: 'Hermes', area: 'Myter', pattern: 'Bud som bär information', levels: [
      'Någon som snabbt bär meddelanden mellan parter som inte själva kan nå varandra.',
      'Gestalt i antik berättelse, med fötter som flyger.',
      'Grekisk gud med bevingade sandaler och en stav med ormar, gudarnas budbärare.'
    ], decoys: ['Ares', 'Apollon', 'Hefaistos'], why: 'Kärnan är en förmedlare som flyttar information mellan två punkter. Samma sak som bidansen, ett brev eller skriften.' },

  { id: 'port-cerberus', name: 'Cerberus', area: 'Myter', pattern: 'Port som släpper igenom bara vissa', levels: [
      'En vakt som släpper in alla men ingen ut igen.',
      'Vaktar ingången till en plats som ingen frivilligt vill gå till.',
      'Hund med tre huvuden vid dödsrikets port.'
    ], decoys: ['Fenrisulven', 'Minotauros', 'Sfinxen'], why: 'Kärnan är en grind som styr vem som får passera och i vilken riktning. Samma sak som tullen och cellens hinna.' },

  { id: 'skydd-medusa', name: 'Medusa', area: 'Myter', pattern: 'Skydd genom att se farlig ut', levels: [
      'En fruktansvärd anblick som gör att fienden aldrig kommer nära.',
      'Gestalt i antik berättelse vars blick var livsfarlig; hennes ansikte målades på sköldar och murar som skydd.',
      'Gorgon med ormar som hår, som förstenar den som tittar; besegrad av Perseus.'
    ], decoys: ['Sirenerna', 'Hydran', 'Harpyorna'], why: 'Kärnan är att rädslan stoppar angriparen innan något hänt. Samma sak som svävflugans gula och svarta randar eller en fågelskrämma.' },

  { id: 'forvandling-stenen', name: 'De vises sten', area: 'Myter', pattern: 'Förvandling i steg', levels: [
      'Ett eftertraktat slutmål som sägs få ett vanligt material att bli något värdefullt, efter långt arbete i flera faser.',
      'En tanke från medeltidens laboratorier om att förädla.',
      'Alkemisternas sten som skulle göra bly till guld.'
    ], decoys: ['Den heliga gralen', 'Gyllene skinnet', 'Ungdomens källa'], why: 'Kärnan är förvandling steg för steg, där slutresultatet är något annat än råvaran. Samma sak som larv till fjäril eller järn till svärd.' },

  { id: 'granssnitt-janus', name: 'Janus', area: 'Myter', pattern: 'Gränssnitt mellan två världar', levels: [
      'En gestalt som tittar åt två håll samtidigt, bakåt och framåt, in och ut.',
      'Gud för övergångar i Rom; hans tempeldörrar stod öppna i krigstid.',
      'Romersk gud med två ansikten, månaden januari är uppkallad efter honom.'
    ], decoys: ['Vesta', 'Merkurius', 'Saturnus'], why: 'Kärnan är en punkt som vetter åt två olika sidor och förbinder dem. Samma sak som en dörr eller en översättare.' },

  { id: 'aldrig-klart-sisyfos', name: 'Sisyfos', area: 'Myter', pattern: 'Arbete som aldrig blir klart', levels: [
      'En uppgift som precis när den är nästan klar börjar om från början, för evigt.',
      'Ett straff i en antik berättelse, med en backe.',
      'En kung som i underjorden rullar en sten uppför en backe, och stenen rullar alltid ner igen.'
    ], decoys: ['Tantalos', 'Prometheus', 'Ixion'], why: 'Kärnan är en uppgift utan slut där ansträngningen aldrig ger framsteg. Samma sak som att springa för att stå kvar i en kapprustning.' },

  { id: 'profetia-odipus', name: 'Ödipus', area: 'Myter', pattern: 'Profetia som uppfyller sig själv', levels: [
      'Försöket att undvika en förutsägelse är själva orsaken till att den inträffar.',
      'Antik tragedi om en kungason, ett orakel och ett beslut att fly.',
      'Oraklet säger att han ska döda sin far och gifta sig med sin mor, så han lämnar de han tror är sina föräldrar i Korinth.'
    ], decoys: ['Orestes', 'Herakles', 'Teseus'], why: 'Kärnan är att tron på utfallet styr handlingarna som skapar det. Samma sak som en bankrusning, där rädslan för kris orsakar krisen.' },

  { id: 'forkladnad-hasten', name: 'Trojanska hästen', area: 'Myter', pattern: 'Förklädnad som tar sig in', levels: [
      'En gåva som bär något dolt, och som släpps in av dem den är riktad mot.',
      'Tio år av belägring slutar med en list.',
      'Stor trähäst med grekiska soldater i, utanför Troja.'
    ], decoys: ['Pandoras ask', 'Det gyllene äpplet', 'Akilles sköld'], why: 'Kärnan är att det farliga tas in av offret självt, tack vare att det ser harmlöst ut. Samma sak som gökägget i ett annat bo eller nätfiske.' },

  { id: 'svagpunkt-akilles', name: 'Akilles', area: 'Myter', pattern: 'Den svagaste punkten avgör', levels: [
      'Nästan osårbar, utom på en enda liten plats som blir hans fall.',
      'Krigare i ett långt krig; hans mor försökte skydda honom som barn.',
      'Grekisk hjälte vars mor doppade honom i floden Styx medan hon höll honom i hälen.'
    ], decoys: ['Hektor', 'Odysseus', 'Ajax'], why: 'Kärnan är att hela styrkan bestäms av den enda svaga punkten. Samma sak som en kedja som aldrig är starkare än sin svagaste länk.' },

  // ---------- REDSKAP ----------
  { id: 'filtrering-kaffefilter', name: 'Kaffefilter', area: 'Redskap', pattern: 'Filtrera det värdefulla ur flödet', levels: [
      'Ett tunt skikt med små hål där det flytande får passera men det fasta stannar kvar.',
      'Ett vardagsföremål som hjälper till vid en morgondryck.',
      'Pappersstrut i bryggaren som släpper igenom vatten och smak men håller kvar sumpen.'
    ], decoys: ['Termos', 'Tratt', 'Slev'], why: 'Kärnan är att släppa igenom det man vill ha ur ett flöde och hålla kvar resten. Samma sak som en bardval i havet.' },

  { id: 'lagra-spargris', name: 'Spargris', area: 'Redskap', pattern: 'Lagra för sämre tider', levels: [
      'Ett slutet kärl som är lätt att fylla på men svårt att ta ur, så att man låter bli att använda innehållet.',
      'Barnens första hjälp med att lära sig vänta.',
      'Keramikfigur med en springa i ryggen där man stoppar mynt.'
    ], decoys: ['Plånbok', 'Kassaskåp', 'Kreditkort'], why: 'Kärnan är att spara nu och göra det svårt att slösa. Samma sak som kamelens puckel.' },

  { id: 'bud-brev', name: 'Brev', area: 'Redskap', pattern: 'Bud som bär information', levels: [
      'Fixerad information som kan skickas bort och läsas av någon som inte var där.',
      'Papper som bär tankar mellan människor på olika platser.',
      'Skrivs, viks, får frimärke och läggs i brevlådan.'
    ], decoys: ['Paket', 'Frimärke', 'Telegram'], why: 'Kärnan är ett bärande medium mellan avsändare och mottagare. Samma sak som Hermes eller en bi som dansar.' },

  { id: 'skydd-fagelskramma', name: 'Fågelskrämma', area: 'Redskap', pattern: 'Skydd genom att se farlig ut', levels: [
      'En attrapp som får djur att undvika en plats genom att se ut som ett hot som inte finns.',
      'Står ensam på ett fält och rör sig i vinden.',
      'En utklädd halmdocka på en käpp som ska skrämma bort kråkor.'
    ], decoys: ['Vindflöjel', 'Plog', 'Såmaskin'], why: 'Kärnan är att utseendet gör jobbet, inte någon verklig fara. Samma sak som svävflugan som ser ut som en geting.' },

  { id: 'forvandling-stad', name: 'Städ', area: 'Redskap', pattern: 'Förvandling i steg', levels: [
      'Ett tungt underlag där något hårt formas om, slag för slag, tills det blivit något annat.',
      'Hör hemma i ett hantverk med eld.',
      'Smedens tunga järnblock där glödgat järn hamras till form.'
    ], decoys: ['Blåsbälg', 'Tång', 'Slipsten'], why: 'Kärnan är en förvandling som sker genom upprepade steg av upphettning och formning. Samma sak som larv till fjäril.' },

  { id: 'aterkoppling-termostat', name: 'Termostat', area: 'Redskap', pattern: 'Återkoppling som håller balansen', levels: [
      'En del som mäter något och automatiskt gör motsatsen när det går för långt åt ena hållet.',
      'Hittas i hem och maskiner.',
      'Håller temperaturen jämn genom att slå på och av värmen.'
    ], decoys: ['Barometer', 'Brandvarnare', 'Timer'], why: 'Kärnan är en regulator som motverkar avvikelser. Samma sak som lodjur och harar eller ett pris som stiger när något blir knappt.' },

  { id: 'karta-karta', name: 'Karta', area: 'Redskap', pattern: 'Kartan är inte landet', levels: [
      'En förenklad avbildning där det viktiga behålls och resten tas bort, och som man inte ska förväxla med det den avbildar.',
      'Papper eller skärm som hjälper dig hitta.',
      'Visar land, vägar och hav med symboler och en skala.'
    ], decoys: ['Kompass', 'Tidtabell', 'Ritning'], why: 'Kärnan är att en modell eller symbol bara är en bild av verkligheten. Samma sak som ett namn eller skuggorna i Platons grotta.' },

  { id: 'granssnitt-dorr', name: 'Dörr', area: 'Redskap', pattern: 'Gränssnitt mellan två världar', levels: [
      'En öppning som kan stängas och som bestämmer när två rum får påverka varandra.',
      'Hör till byggnader.',
      'Hänger på gångjärn och har handtag och ibland lås.'
    ], decoys: ['Fönster', 'Trappa', 'Staket'], why: 'Kärnan är en förbindelse mellan två sidor som man kan öppna och stänga. Samma sak som Janus eller en översättare.' },

  { id: 'svagpunkt-kedja', name: 'Kedja', area: 'Redskap', pattern: 'Den svagaste punkten avgör', levels: [
      'En sammansatt sak vars hållbarhet inte bestäms av snittet utan av den minst hållbara delen.',
      'Metalldelar som hakar i varandra.',
      'Rad av sammanlänkade ringar; sägs aldrig vara starkare än sin svagaste länk.'
    ], decoys: ['Rep', 'Tråd', 'Spännband'], why: 'Kärnan är att hela systemet brister vid den svagaste punkten. Samma sak som Akilles häl eller en flaskhals.' },

  { id: 'spiral-rundgang', name: 'Rundgång', area: 'Redskap', pattern: 'Självförstärkande spiral', levels: [
      'En utsignal som fångas upp och skickas in igen, så att den växer tills den blir olidlig.',
      'Hör ihop med scener och föreläsningar.',
      'Det tjutande ljudet när en mikrofon hamnar för nära högtalaren.'
    ], decoys: ['Eko', 'Efterklang', 'Distorsion'], why: 'Kärnan är positiv återkoppling: resultatet matar sin egen orsak. Samma sak som påfågelns svans eller ett rykte som sprids.' },

  // ---------- ORD OCH BEGREPP ----------
  { id: 'port-shibbolet', name: 'Shibbolet', area: 'Ord och begrepp', pattern: 'Port som släpper igenom bara vissa', levels: [
      'Ett prov som släpper in dem som klarar ett subtilt kännetecken, utan att fråga vad de heter.',
      'Ett ord som används för att avslöja vilka som hör till.',
      'Ord från Domarboken: de som uttalade det som "sibbolet" avslöjades som fienden.'
    ], decoys: ['Slagord', 'Valspråk', 'Täcknamn'], why: 'Kärnan är en grind som avgör vem som får passera utifrån ett kännetecken. Samma sak som Cerberus eller tullen.' },

  { id: 'ledarlost-sprak', name: 'Språk', area: 'Ord och begrepp', pattern: 'Gemensam intelligens utan ledare', levels: [
      'Ett system av regler och betydelser som ingen designat eller styr, men som alla underhåller genom att använda det.',
      'Något alla människor har och som förändras hela tiden.',
      'Svenska, kinesiska, teckenspråk: det vi pratar och förändrar bara genom att använda det.'
    ], decoys: ['Alfabet', 'Grammatik', 'Ordbok'], why: 'Kärnan är att ordning uppstår ur miljontals små val utan någon som bestämmer. Samma sak som en myrstack.' },

  { id: 'karta-namn', name: 'Namn', area: 'Ord och begrepp', pattern: 'Kartan är inte landet', levels: [
      'En etikett som pekar på något men inte är det, och som kan bytas utan att det som pekas på förändras.',
      'Ord vi ger till individer och platser.',
      'Det du fick av dina föräldrar och som står på din dörr.'
    ], decoys: ['Adress', 'Nummer', 'Titel'], why: 'Kärnan är att tecknet inte är det det betecknar. Samma sak som en karta.' },

  { id: 'granssnitt-oversattning', name: 'Översättning', area: 'Ord och begrepp', pattern: 'Gränssnitt mellan två världar', levels: [
      'Något som står mellan två system som inte förstår varandra och gör det ena begripligt i det andra.',
      'Går ut på att flytta mening, inte tecken.',
      'Man gör en text på ett språk till en text på ett annat.'
    ], decoys: ['Avskrift', 'Parafras', 'Transkribering'], why: 'Kärnan är ett led som förbinder två världar som inte talar samma språk. Samma sak som Janus eller en dörr.' },

  { id: 'spiral-rykte', name: 'Rykte', area: 'Ord och begrepp', pattern: 'Självförstärkande spiral', levels: [
      'Information som växer för varje gång den förs vidare och blir sannare ju fler som tror på den.',
      'Sprids muntligt i en grupp utan tydlig källa.',
      'Det folk säger om dig när du inte är där.'
    ], decoys: ['Nyhet', 'Ordspråk', 'Legend'], why: 'Kärnan är att spridningen i sig ökar spridningen. Samma sak som rundgång i en mikrofon.' },

  { id: 'profetia-sjalvuppfyllande', name: 'Självuppfyllande profetia', area: 'Ord och begrepp', pattern: 'Profetia som uppfyller sig själv', levels: [
      'En förväntan som påverkar beteendet så mycket att den blir sann, bara för att någon trodde på den.',
      'En idé inom psykologi och samhällsvetenskap.',
      'Läraren tror att eleven är begåvad, behandlar henne därefter, och eleven presterar bättre.'
    ], decoys: ['Cirkelresonemang', 'Bekräftelsebias', 'Placeboeffekt'], why: 'Kärnan är att tron skapar de handlingar som gör den sann. Samma sak som Ödipus eller en bankrusning.' },

  { id: 'svagpunkt-flaskhals', name: 'Flaskhals', area: 'Ord och begrepp', pattern: 'Den svagaste punkten avgör', levels: [
      'En smal punkt som bestämmer hur mycket som kan passera genom hela systemet, hur stort det än är före och efter.',
      'Uttryck från trafik och produktion.',
      'Den smalaste delen av en flaska, använd om det som begränsar flödet.'
    ], decoys: ['Återvändsgränd', 'Omväg', 'Sidospår'], why: 'Kärnan är att det trängsta stället avgör hela kapaciteten. Samma sak som en kedjas svagaste länk.' },

  { id: 'bud-skrift', name: 'Skrift', area: 'Ord och begrepp', pattern: 'Bud som bär information', levels: [
      'Ett sätt att göra något som sagts oberoende av både tid och plats, så att ingen behöver vara där.',
      'Tecken som fångar tankar.',
      'Kilskrift, runor och alfabet.'
    ], decoys: ['Teckenspråk', 'Morsekod', 'Rebus'], why: 'Kärnan är att meddelandet bär sig självt över tid och rum. Samma sak som Hermes eller en bi som dansar.' },

  { id: 'filtrering-sammanfattning', name: 'Sammanfattning', area: 'Ord och begrepp', pattern: 'Filtrera det värdefulla ur flödet', levels: [
      'Av en stor mängd blir bara det som bär mest mening kvar, resten släpps.',
      'En text som är kortare än originalet.',
      'Det du läser i stället för hela boken.'
    ], decoys: ['Citat', 'Förord', 'Innehållsförteckning'], why: 'Kärnan är att sålla bort det mesta och behålla det som är värt något. Samma sak som ett kaffefilter eller en bardval.' },

  // ---------- IDÉER OCH SYSTEM ----------
  { id: 'samarbete-handel', name: 'Handel', area: 'Idéer och system', pattern: 'Samarbete som gagnar båda', levels: [
      'Två parter ger bort något de har mer än de behöver mot något de saknar, och båda blir bättre ställda.',
      'Mänsklig verksamhet sedan förhistorisk tid, ibland med mynt.',
      'Byte av varor och tjänster, ofta över gränser.'
    ], decoys: ['Gåva', 'Skatt', 'Rån'], why: 'Kärnan är ett byte där båda vinner. Samma sak som städarfisken och rovfisken.' },

  { id: 'port-tullen', name: 'Tullen', area: 'Idéer och system', pattern: 'Port som släpper igenom bara vissa', levels: [
      'En kontrollpunkt som släpper igenom vissa saker, stoppar andra och tar avgift för några.',
      'En myndighet vid ett gränsområde mellan stater.',
      'Kollar väskor på flygplatsen och lastbilar vid gränsen.'
    ], decoys: ['Polisen', 'Kustbevakningen', 'Skatteverket'], why: 'Kärnan är en grind som sorterar vad som får passera. Samma sak som Cerberus eller en cells hinna.' },

  { id: 'port-cellmembran', name: 'Cellmembran', area: 'Idéer och system', pattern: 'Port som släpper igenom bara vissa', levels: [
      'Ett tunt skikt som släpper in näring, släpper ut avfall och håller resten av omgivningen ute.',
      'Omger levande enheter och är byggt av fett.',
      'Hinnan runt varje cell, med kanaler och pumpar som väljer vad som passerar.'
    ], decoys: ['Cellvägg', 'Cellkärna', 'Mitokondrie'], why: 'Kärnan är selektiv passage: gränsen avgör vad som tar sig in och ut. Samma sak som tullen eller Cerberus.' },

  { id: 'ledarlost-wikipedia', name: 'Wikipedia', area: 'Idéer och system', pattern: 'Gemensam intelligens utan ledare', levels: [
      'Miljontals bidrag från främlingar fogas samman till en helhet av hög kvalitet, utan att någon beställer eller betalar.',
      'Ett öppet kunskapsprojekt på nätet.',
      'Uppslagsverk som alla kan redigera, startat 2001.'
    ], decoys: ['Britannica', 'Facebook', 'Youtube'], why: 'Kärnan är att kvaliteten växer ur samspel mellan många utan central styrning. Samma sak som en myrstack eller ett språk.' },

  { id: 'aterkoppling-pris', name: 'Prismekanismen', area: 'Idéer och system', pattern: 'Återkoppling som håller balansen', levels: [
      'När något blir knappt stiger en signal, vilket trycker ner efterfrågan och drar in nya aktörer, tills balans uppstår.',
      'En idé inom samhällsekonomi.',
      'Utbud, efterfrågan och pris som rör sig mot en jämvikt.'
    ], decoys: ['Planekonomi', 'Subvention', 'Skatt'], why: 'Kärnan är negativ återkoppling som styr tillbaka mot balans. Samma sak som en termostat eller lodjur och harar.' },

  { id: 'karta-grottan', name: 'Platons grottliknelse', area: 'Idéer och system', pattern: 'Kartan är inte landet', levels: [
      'Man tror att skuggorna är verkligheten, tills någon får se det som kastar dem.',
      'Berättelse från antik filosofi om synen och sanningen.',
      'Fångar i en grotta som bara ser skuggor på väggen.'
    ], decoys: ['Descartes onda demon', 'Skeppet Theseus', 'Pascals vad'], why: 'Kärnan är att det vi ser är en bild av verkligheten och inte verkligheten själv. Samma sak som en karta eller ett namn.' },

  { id: 'aldrig-klart-drottningen', name: 'Röda drottningens lopp', area: 'Idéer och system', pattern: 'Arbete som aldrig blir klart', levels: [
      'Båda sidor måste springa allt snabbare bara för att stå kvar på samma plats.',
      'En idé från biologi och konkurrens, uppkallad efter en gestalt i en saga.',
      'Rovdjur och byten, parasiter och värddjur utvecklas hela tiden, och ingen vinner för gott.'
    ], decoys: ['Nollsummespel', 'Fångarnas dilemma', 'Tragedin med allmänningen'], why: 'Kärnan är en ständig anpassning där ansträngningen bara håller läget. Samma sak som Sisyfos och hans sten.' },

  { id: 'profetia-bankrusning', name: 'Bankrusning', area: 'Idéer och system', pattern: 'Profetia som uppfyller sig själv', levels: [
      'Något tryggt fungerar bara så länge ingen frågar efter det, men oron i sig gör att alla vill ha det samtidigt.',
      'Ett finansiellt fenomen där en folkmassa avgör utfallet.',
      'Kunder köar för att ta ut sina insättningar, och banken går omkull.'
    ], decoys: ['Börskrasch', 'Inflation', 'Valutakris'], why: 'Kärnan är att rädslan för ett utfall skapar det. Samma sak som Ödipus eller den självuppfyllande profetian.' },

  { id: 'forkladnad-natfiske', name: 'Nätfiske', area: 'Idéer och system', pattern: 'Förklädnad som tar sig in', levels: [
      'Något skadligt som ser ut som något man litar på och som man släpper in själv.',
      'Ett brott på nätet.',
      'Ett falskt mejl från "banken" som får dig att skriva in lösenord på en förfalskad sida.'
    ], decoys: ['Datavirus', 'Spam', 'Brandvägg'], why: 'Kärnan är att fienden tas in av offret självt, tack vare utseendet. Samma sak som den trojanska hästen eller gökägget.' }
);
