(window.DEVVAL ||= []).push(
  { id:'dv-arkitektur', name:'Webbarkitektur och integration', icon:'🏗️', desc:'Webhook eller polling, REST eller gRPC, monolit eller mikrotjänster, kö eller logg, cache och rendering. Rätt val beror på förutsättningarna.', cases:[
    { q:'Ert betalsystem ska få besked när en betalning hos leverantören går igenom. Leverantören erbjuder både webhooks och ett lista-API. Händelser är glesa (några hundra per dag) och ordern ska markeras som betald inom några sekunder. Ni har en publik HTTPS-endpoint.',
      opts:[
        {n:'Öppna en WebSocket mot leverantören', v:'bad', why:'Leverantören erbjuder det inte, och en permanent anslutning är onödig tyngd för hundratals händelser per dag.'},
        {n:'Polla lista-API:t varje sekund', v:'bad', why:'Enkelt att bygga, men ni betalar med tusentals tomma anrop per händelse, riskerar rate limits och får ändå upp till en sekunds fördröjning.'},
        {n:'Webhook med signaturkontroll, omleverans och idempotens', v:'best', why:'Låg fördröjning och nästan noll tomgångskostnad eftersom leverantören pushar. Priset är att ni måste tåla dubbletter, fel ordning och missade leveranser.'},
        {n:'Polla var femte minut', v:'ok', why:'Robust och lätt att felsöka, och ni kontrollerar takten. Men fördröjningen på upp till fem minuter räcker inte för kravet.'}
      ], lesson:'Webhook när avsändaren kan pusha och du vill ha låg fördröjning, polla när du kontrollerar båda sidor och händelser är sällsynta – men bygg alltid för omleverans och idempotens.' },

    { q:'Ett internt adminverktyg visar en jobbstatus som ändras var tionde sekund. Servern skickar bara data till webbläsaren, aldrig tvärtom. Ni har en vanlig lastbalanserare med HTTP/1.1 och vill ha minsta möjliga komplexitet.',
      opts:[
        {n:'Webhook mot webbläsaren', v:'bad', why:'Webbläsare har ingen publik endpoint att ta emot anrop på, så modellen passar inte klientsidan alls.'},
        {n:'Polla varje sekund', v:'ok', why:'Trivialt att bygga och brandväggsvänligt, men ger många onödiga anrop när data bara ändras var tionde sekund.'},
        {n:'WebSocket', v:'ok', why:'Fungerar och ger dubbelriktning, men ni betalar för mer komplexitet (ping, återanslutning, sticky sessions) än envägsflödet kräver.'},
        {n:'Server-Sent Events (SSE)', v:'best', why:'Envägs push över vanlig HTTP med inbyggd återanslutning i webbläsaren. Ni vinner enkelhet och betalar med att det bara går åt ett håll och att antalet öppna anslutningar per domän kan begränsa under HTTP/1.1.'}
      ], lesson:'Envägsström från server till webbläsare: SSE. Behöver klienten också skicka mycket och snabbt: WebSocket.' },

    { q:'Ett chattverktyg har 50 000 samtidiga användare. Meddelanden skickas åt båda håll och ska levereras på under 200 ms. Ni har även användare bakom företagsproxys som ibland kapar långlivade anslutningar.',
      opts:[
        {n:'WebSocket med återanslutning och fallback till långpollning', v:'best', why:'Dubbelriktat och lågt overhead per meddelande. Ni betalar med tillståndsfulla anslutningar som är svårare att skala och med att ni måste hantera återanslutning och fallback.'},
        {n:'Polla varje sekund', v:'bad', why:'Med 50 000 användare blir det 50 000 anrop i sekunden i tomgång och ändå upp till en sekunds fördröjning.'},
        {n:'Bara långpollning', v:'ok', why:'Funkar genom de flesta proxys, men varje meddelande kostar en ny HTTP-förfrågan med headers och latensen blir ojämn.'},
        {n:'SSE för ner och vanlig POST för upp', v:'ok', why:'Enklare infrastruktur och bra nog för många chattar, men två kanaler att hålla synkade och högre overhead per skickat meddelande.'}
      ], lesson:'Frekvent dubbelriktad kommunikation med låg fördröjning: WebSocket. Ha en plan för återanslutning och fallback.' },

    { q:'Ni bygger ett publikt API för partners. De kräver enkel cachning, att de kan testa med curl och att API:t hålls stabilt i flera år. Resurserna är tydliga: kunder, ordrar, fakturor. Teamet är fem personer.',
      opts:[
        {n:'GraphQL', v:'ok', why:'Klienter hämtar exakt det de behöver, men ni får svårare cachning, kostnadsbegränsning av frågor och mer att dokumentera för externa partners.'},
        {n:'gRPC', v:'bad', why:'Effektivt och starkt typat, men dåligt stöd direkt från webbläsare och curl, och en högre tröskel för externa partners.'},
        {n:'REST med versionering', v:'best', why:'HTTP-cachning, verktygsstöd och låg tröskel för partners. Ni betalar med att klienter ibland får för mycket eller för lite data per anrop.'}
      ], lesson:'Publikt, långlivat API med varierande klienter: REST är ofta den lägsta gemensamma nämnaren. Välj något annat när ni har ett konkret problem det löser.' },

    { q:'Ni har en mobilapp, en webb och en smartklocka som alla visar olika vyer av samma data. Appen gör i dag sex REST-anrop per skärm över dålig mobiltäckning, och frontend-teamen ändrar vyerna varje vecka.',
      opts:[
        {n:'Ökad cache-tid på alla anrop', v:'bad', why:'Frestande, men data är personlig och ändras ofta; antalet rundturer är det verkliga problemet, inte att svaren är långsamma.'},
        {n:'Lägg till fler specialendpoints i REST för varje skärm', v:'ok', why:'Snabb vinst för en skärm, men antalet endpoints växer och backend blir en flaskhals för varje UI-ändring.'},
        {n:'GraphQL eller en BFF som aggregerar per klient', v:'best', why:'Ett anrop per skärm med exakt data minskar rundturer på dålig täckning. Ni betalar med ett extra lager att drifta och med att man måste skydda sig mot dyra frågor.'},
        {n:'gRPC direkt från appen', v:'bad', why:'Löser inte problemet med många rundturer och passar sämre för webben, medan komplexiteten ökar.'}
      ], lesson:'Många klienter med olika databehov och dyra rundturer: en BFF eller GraphQL kan samla anrop. Betalningen är ett extra lager att äga.' },

    { q:'Ni har 20 interna tjänster som anropar varandra med protobuf-meddelanden. Latens och genomströmning är viktiga, alla tjänster ägs av samma organisation och ni vill ha genererade klienter och strikta kontrakt.',
      opts:[
        {n:'gRPC', v:'best', why:'Binär serialisering, strikta kontrakt och kodgenerering ger låg overhead. Ni betalar med sämre läsbarhet vid felsökning och svagare webbläsarstöd.'},
        {n:'REST med JSON', v:'ok', why:'Lättare att felsöka och universellt, men mer overhead och inga kontrakt som tvingas fram av verktygen.'},
        {n:'GraphQL mellan tjänsterna', v:'bad', why:'Flexibla frågor behövs sällan mellan interna tjänster som ni själva äger, och det tillför komplexitet och risk för dyra frågor.'}
      ], lesson:'Intern tjänst-till-tjänst med krav på prestanda och strikta kontrakt: gRPC. Utåt mot okända klienter: REST.' },

    { q:'Ett startup-team på fyra personer bygger en ny produkt. Affärsmodellen är oklar och domänen ändras varje månad. Ni har ingen dedikerad driftkompetens och vill släppa ofta.',
      opts:[
        {n:'Mikrotjänster från start', v:'bad', why:'Ser skalbart ut, men ni betalar med nätverksfel, distribuerade transaktioner och driftbörda långt innan ni vet var gränserna ska gå.'},
        {n:'Vanlig monolit utan struktur', v:'ok', why:'Snabbast i början, men utan tydliga gränser blir koden en röra som är svår att dela senare.'},
        {n:'Modulär monolit med tydliga modulgränser', v:'best', why:'En deploy och en databas ger låg driftkostnad, medan modulgränserna gör det möjligt att bryta ut delar senare. Ni betalar med disciplin för att hålla gränserna.'}
      ], lesson:'Små team och osäker domän: modulär monolit. Bryt ut tjänster när det finns ett konkret skäl, som oberoende skalning eller team.' },

    { q:'Tjugo team arbetar i samma monolit. Releaser tar tre veckor eftersom allt måste testas ihop, och en bugg i fakturamodulen fäller hela systemet. Modulgränserna är redan väl definierade och moduler har egna dataägare.',
      opts:[
        {n:'Lägg till fler tester och en större servermaskin', v:'ok', why:'Kan korta releasetiden något, men löser inte koordinationsproblemet mellan tjugo team.'},
        {n:'Bryt ut de moduler som ändras oftast och behöver oberoende release till egna tjänster', v:'best', why:'Ni vinner oberoende releaser och felisolering där det gör mest nytta. Ni betalar med nätverk, observability och versionshantering av kontrakt.'},
        {n:'Skriv om hela systemet som mikrotjänster', v:'bad', why:'Frestande som stort grepp, men en omskrivning av allt på en gång stoppar leveranser och flyttar problemen snarare än löser dem.'}
      ], lesson:'Mikrotjänster löser organisations- och releaseproblem, inte kodproblem. Bryt ut stegvis där smärtan finns.' },

    { q:'Användaren klickar Beställ. Systemet ska spara ordern, skicka bekräftelsemejl, uppdatera lager och skapa ett PDF-kvitto. Mejlleverantören har ibland avbrott på någon minut, men ordern får aldrig gå förlorad.',
      opts:[
        {n:'Spara ordern synkront, lägg mejl och PDF som meddelanden i en kö', v:'best', why:'Användaren får snabbt svar och mejlavbrott kan återförsökas. Ni betalar med eventuell konsistens och att hanteringen måste vara idempotent.'},
        {n:'Skicka mejl i en bakgrundstråd i samma process', v:'ok', why:'Snabbt att göra, men jobb försvinner om processen startas om och ni får ingen riktig återförsöksmekanik.'},
        {n:'Allt synkront i samma anrop', v:'bad', why:'Enkelt att resonera om, men ett mejlavbrott eller långsam PDF-generering gör att kunden får fel eller väntar, trots att ordern kunde sparats.'}
      ], lesson:'Gör det kritiska synkront och resten asynkront via en kö. Då överlever arbetet avbrott, men du måste hantera dubbletter.' },

    { q:'Ni har ett jobbsystem där 10 000 uppgifter per timme ska utföras av en pool arbetare. Varje uppgift ska göras exakt av en arbetare, vissa kräver återförsök och ni behöver ingen historik efter att uppgiften är klar.',
      opts:[
        {n:'Kafka med en konsumentgrupp', v:'ok', why:'Fungerar och ger omspelning, men ni får tyngre drift och svårare enskilda återförsök per uppgift än vad behovet kräver.'},
        {n:'En databastabell som ni pollar med SELECT', v:'ok', why:'Fungerar bra vid låg volym och ger transaktionell koppling, men låsning och polling-last blir ett problem när volymen växer.'},
        {n:'Meddelandekö som RabbitMQ eller SQS', v:'best', why:'Arbetarna tar uppgifter, kvitterar och misslyckade återförsöks eller hamnar i dead-letter-kö. Ni betalar med att meddelanden tas bort efter konsumtion, så ingen omspelning.'}
      ], lesson:'Uppgifter som ska utföras en gång av en av många arbetare: meddelandekö. Händelser som flera ska läsa och spela om: strömmande logg.' },

    { q:'Flera team vill läsa samma ström av klickhändelser, vissa i realtid och andra som i efterhand vill bygga om sina vyer från början. Volymen är 50 000 händelser per sekund och ni vill kunna spela om de senaste 30 dagarna.',
      opts:[
        {n:'Meddelandekö med en kö per team', v:'ok', why:'Fungerar, men varje team får en kopia att underhålla och ingen enkel omspelning från början.'},
        {n:'Strömmande logg som Kafka', v:'best', why:'Händelserna lagras ordnat per partition och varje konsument håller sin egen position, vilket ger omspelning. Ni betalar med större driftansvar och att ordning bara garanteras inom en partition.'},
        {n:'Skriv direkt till varje teams databas', v:'bad', why:'Ger tät koppling och ni måste ändra producenten varje gång ett team tillkommer.'}
      ], lesson:'Många konsumenter, hög volym och behov av omspelning: logg. Enskilda uppgifter med kvittens: kö.' },

    { q:'Din sajt har produktbilder och JavaScript som ändras sällan, men prislistan ändras var tionde minut och är personlig för inloggade kunder. Användarna finns över hela världen och ursprungsservern står i Frankfurt.',
      opts:[
        {n:'Cacha allt i CDN i 24 timmar', v:'bad', why:'Frestande och snabbt, men personlig och föränderlig data kan visas fel eller läcka mellan användare.'},
        {n:'CDN för statiska filer med långt cache-liv och versionerade filnamn, kort eller ingen cache för personlig data', v:'best', why:'Statiskt får global låg latens, medan personlig data hålls färsk och säker. Ni betalar med att hålla koll på vad som får cachas var.'},
        {n:'Ingen cache alls', v:'ok', why:'Säkert och enkelt, men varje användare hämtar allt från Frankfurt vilket ger onödig latens och last.'},
        {n:'Bara cache i applikationen', v:'ok', why:'Avlastar databasen men gör inget åt nätverkslatensen för statiska filer.'}
      ], lesson:'Cacha på det yttersta lagret där innehållet är detsamma för alla, och håll personligt innehåll borta från delad cache.' },

    { q:'Ett API anropas 5 000 gånger i sekunden med samma GET-förfrågan om en publik kurslista som ändras några gånger per dag. Databasen går på knäna. Det är acceptabelt att data är upp till en minut gammal.',
      opts:[
        {n:'Cacha i klientens localStorage i en månad', v:'bad', why:'Avlastar servern, men ni tappar all kontroll över färskhet hos användarna.'},
        {n:'Skala upp databasen', v:'ok', why:'Fungerar men blir dyrt, och ni betalar för samma beräkning om och om igen.'},
        {n:'Reverse proxy eller app-cache med kort TTL på svaret', v:'best', why:'Nästan alla anrop träffar cachen och databasen avlastas. Ni betalar med att svar kan vara upp till en minut gamla och att ogiltigförklaring behöver planeras.'}
      ], lesson:'Cacha i lagret närmast användaren som tål datans färskhetskrav. Välj TTL efter hur gammal data får vara.' },

    { q:'Ni bygger en blogg och en dokumentationssajt där innehållet ändras några gånger i veckan. Sökmotoroptimering och snabb första visning är viktigt, och budgeten för drift är minimal.',
      opts:[
        {n:'SSR på varje förfrågan', v:'ok', why:'Bra för SEO och färsk data, men ni betalar för serverberäkning vid varje besök trots att innehållet knappt ändras.'},
        {n:'SSG (förbygg sidor) bakom CDN', v:'best', why:'Färdig HTML serveras billigt och snabbt, och driften är minimal. Ni betalar med byggtid och att ändringar kräver ombyggnad eller inkrementell regenerering.'},
        {n:'Ren CSR (SPA som renderar i webbläsaren)', v:'bad', why:'Bekvämt för utvecklare, men första visningen kräver nedladdning av JavaScript innan innehåll syns, och indexering blir mer osäker.'}
      ], lesson:'Innehåll som sällan ändras: SSG. Personligt eller ofta föränderligt: SSR. Interaktiva appar bakom inloggning: CSR räcker ofta.' },

    { q:'En webhook-mottagare får bara några hundra anrop per dag, med mycket ojämn trafik: ibland inget på timmar, ibland 500 på en minut. Ni vill inte betala för tomgång och svarstiden för enskilda anrop är inte kritisk.',
      opts:[
        {n:'Serverless-funktion', v:'best', why:'Ni betalar per anrop och slipper tomgång och skalning. Priset är kallstarter, körtidsgränser och ibland svårare lokal felsökning.'},
        {n:'Stor långlivad server som alltid körs', v:'ok', why:'Förutsägbar latens, men ni betalar dygnet runt för kapacitet som mest står oanvänd.'},
        {n:'Kubernetes-kluster med autoskalning', v:'bad', why:'Överkill för en liten mottagare och driftkomplexiteten överstiger vinsten.'}
      ], lesson:'Ojämn och låg trafik utan hårda latenskrav: serverless. Jämn hög last och lång körtid: långlivad server.' },

    { q:'Ni kör en tjänst med jämn hög trafik, 2 000 anrop per sekund dygnet runt, som håller stora minnesresidenta cacher och öppna databasanslutningar. Svarstiden ska vara jämn och förutsägbar och månadsfakturan är stor.',
      opts:[
        {n:'Edge-funktioner nära användaren', v:'ok', why:'Låg latens geografiskt, men begränsad körtid och tillgång till tillstånd gör dem sämre för tung logik med stora cacher.'},
        {n:'Serverless-funktion per anrop', v:'bad', why:'Ser billigt ut vid låg last, men vid jämn hög trafik blir kostnaden per anrop hög, cacher tappas mellan anrop och kallstarter ger ojämn latens.'},
        {n:'Långlivade containrar eller servrar med reserverad kapacitet', v:'best', why:'Varm cache, återanvända anslutningar och lägre kostnad per anrop vid jämn last. Ni betalar med att själva planera kapacitet och skalning.'}
      ], lesson:'Jämn hög last och behov av varm cache: långlivad server. Spetsig och sällsynt last: serverless.' }
  ] },

  { id:'dv-prestanda', name:'Prestandafällor', icon:'⚡', desc:'Symptom först, åtgärd sedan: N+1, index, paginering, pooler, cache stampede, frontend-render. Och viktigast: mät före du optimerar.', cases:[
    { q:'Sidan som listar 100 ordrar med kundnamn tar 3 sekunder. Loggen visar 101 SQL-frågor per sidladdning: en för ordrarna och sedan en per order för att hämta kunden.',
      opts:[
        {n:'Lägg till en cache framför varje kundfråga', v:'ok', why:'Minskar kostnaden per fråga men lämnar 101 rundturer kvar och lägger till invalideringsproblem.'},
        {n:'Hämta kunderna i samma fråga med JOIN eller i en gemensam IN-fråga (eager loading)', v:'best', why:'Antalet frågor går från 101 till 1 eller 2. Ni betalar med lite större resultatmängd och att ni måste välja rätt laddningsstrategi.'},
        {n:'Köp en snabbare databasserver', v:'bad', why:'Frestande, men problemet är antalet rundturer, inte serverns snabbhet, så vinsten blir liten.'}
      ], lesson:'Många liknande frågor i en loop är N+1: hämta relaterad data i bulk i stället för en rad i taget.' },

    { q:'Sidan blir långsam när tabellen har 2 miljoner rader. Frågan SELECT * FROM events WHERE user_id = 42 ORDER BY created_at DESC LIMIT 20 tar 2 sekunder. Det var snabbt när tabellen var liten.',
      opts:[
        {n:'Lägg till en enkel cache på hela svaret', v:'ok', why:'Döljer problemet för upprepade anrop men första anropet är fortfarande långsamt och cachen måste hållas färsk.'},
        {n:'Öka serverns RAM', v:'bad', why:'Kan hjälpa något, men en full skanning av två miljoner rader blir kvar när frågan saknar index.'},
        {n:'Indexera varje kolumn i tabellen', v:'bad', why:'Låter försiktigt men gör skrivningar långsamma, tar mycket plats och löser inte nödvändigtvis den här frågan.'},
        {n:'Lägg till ett sammansatt index på (user_id, created_at)', v:'best', why:'Databasen kan hoppa direkt till rätt användare och läsa i redan sorterad ordning. Ni betalar med lite långsammare skrivningar och mer lagringsutrymme.'}
      ], lesson:'Titta på frågeplanen (EXPLAIN) först. Ett index som matchar filter och sortering slår ofta allt annat.' },

    { q:'Mobilappen laddar en lista med 50 produkter för att visa namn och miniatyr, men API-svaret är 2 MB eftersom varje produkt returnerar alla fält inklusive långa beskrivningar och historik. Användarna har ibland dålig täckning.',
      opts:[
        {n:'Slå på gzip och behåll svaret', v:'ok', why:'Minskar storleken märkbart, men ni skickar och packar fortfarande upp data som aldrig visas.'},
        {n:'Öka timeouten i appen', v:'bad', why:'Gör att färre anrop faller, men användaren väntar lika länge eller längre på data som inte behövs.'},
        {n:'Returnera bara de fält listan behöver, med separat detaljanrop', v:'best', why:'Mindre data över nätet ger snabbare laddning. Ni betalar med fler endpoints eller fältval att underhålla och ett extra anrop för detaljvyn.'}
      ], lesson:'Skicka inte mer data än vyn visar. Komprimering hjälper, men minst data slår bäst komprimerad data.' },

    { q:'En admin-lista paginerar med LIMIT 50 OFFSET n. Sida 1 går på 20 ms men när man hoppar till sida 20 000 tar det 4 sekunder. Nya rader kommer in hela tiden så sidorna glider också.',
      opts:[
        {n:'Cacha varje sida i en timme', v:'bad', why:'Ser smart ut, men det finns tusentals sidor, de glider när data ändras och första träffen är fortfarande långsam.'},
        {n:'Cursor- eller keyset-paginering med WHERE id < senaste_id', v:'best', why:'Kostnaden blir konstant oavsett djup och sidorna glider inte vid nya rader. Ni betalar med att man inte kan hoppa till godtycklig sida.'},
        {n:'Öka sidstorleken till 500', v:'ok', why:'Färre sidor, men varje djup OFFSET är fortfarande lika dyrt och svaren blir större.'}
      ], lesson:'OFFSET måste hoppa över alla tidigare rader. Cursor-paginering skalar, men ger inte slumpmässiga sidhopp.' },

    { q:'Ett API-anrop gör en synkron fillistning och läser en stor fil från disk med blockerande I/O i en enda tråd (Node.js). När en användare laddar upp en stor fil fryser alla andra användares anrop i flera sekunder.',
      opts:[
        {n:'Byt till asynkron strömmande I/O eller flytta tunga filjobb till arbetare', v:'best', why:'Händelseloopen frigörs så att andra anrop kan serveras. Ni betalar med mer komplicerad kod och felhantering.'},
        {n:'Ge servern en snabbare processor', v:'bad', why:'Gör att blockeringen blir kortare men inte att den försvinner, och andra anrop väntar fortfarande.'},
        {n:'Starta fler servrar bakom lastbalanseraren', v:'ok', why:'Sprider ut problemet så att färre drabbas, men varje server fryser fortfarande vid stora filer.'}
      ], lesson:'En blockerande operation i en delad tråd stoppar alla. Flytta tungt arbete bort från anropsvägen.' },

    { q:'Under rusning får appen felen timeout acquiring connection. Databasen har 100 tillåtna anslutningar och appen har 20 instanser med en pool på 20 vardera, men varje förfrågan håller en anslutning medan den anropar ett långsamt externt API.',
      opts:[
        {n:'Starta om appen varje timme', v:'ok', why:'Rensar tillfälligt läckor och köer, men grundorsaken återkommer vid nästa rusning.'},
        {n:'Höj poolstorleken till 200 per instans', v:'bad', why:'Frestande, men databasen tillåter bara 100 anslutningar totalt och fler anslutningar ger mer kontextbyte och sämre prestanda.'},
        {n:'Släpp anslutningen innan det externa anropet och kortta transaktionstiderna', v:'best', why:'Anslutningar hålls bara när de behövs så att poolen räcker till fler. Ni betalar med att koden måste struktureras om så att transaktioner blir korta.'}
      ], lesson:'Håll databasanslutningar kort. Att öka poolen löser sällan ett problem som beror på att anslutningar hålls för länge.' },

    { q:'Ett serverless-API har bra genomsnittlig svarstid, men första anropet efter en tyst stund tar 3 sekunder. Det drabbar ett kassaflöde där användaren märker väntan och trafiken är jämn under kontorstid.',
      opts:[
        {n:'Minska paketets storlek och initieringskod, och överväg förvärmd eller reserverad kapacitet', v:'best', why:'Kallstarten blir kortare och varma instanser undviker den helt. Ni betalar med arbete på uppstartskoden och extra kostnad för reserverad kapacitet.'},
        {n:'Ge funktionen en längre timeout', v:'bad', why:'Löser inte väntetiden för användaren, den tillåter bara att den får vara längre.'},
        {n:'Lägg till en cache i funktionen', v:'ok', why:'Hjälper efter uppvärmningen men gör inget åt själva kallstarten.'},
        {n:'Byt databas', v:'bad', why:'Kallstarten uppstår innan databasen anropas, så ett byte flyttar inte problemet.'}
      ], lesson:'Kallstarter minskar du genom mindre initiering eller förvärmning. Det är en avvägning mellan kostnad och latens.' },

    { q:'En populär startsida cachar en dyr beräkning i 60 sekunder. Varje gång cachen går ut slår 3 000 samtidiga förfrågningar mot databasen samtidigt, och databasen tippar över i korta toppar varje minut.',
      opts:[
        {n:'Lås så bara en förfrågan räknar om, eller förnya i förväg med slumpad TTL', v:'best', why:'Bara en av de samtidiga bygger om medan övriga får gammalt värde eller väntar kort. Ni betalar med extra logik för lås och risk att data är något gammal.'},
        {n:'Förläng TTL till 24 timmar', v:'ok', why:'Minskar antalet toppar men data blir gammal, och stampeden kommer ändå när nyckeln går ut.'},
        {n:'Ta bort cachen', v:'bad', why:'Gör att varje förfrågan träffar databasen hela tiden, vilket är värre.'}
      ], lesson:'Cache stampede uppstår när många missar samtidigt. Samla ihop dem med lås, förnya i förväg och sprid ut utgångstider.' },

    { q:'En sökruta anropar API:t vid varje tangenttryckning och användare som skriver snabbt orsakar 10 anrop per sekund. Gamla svar kommer ibland tillbaka efter nya och visar fel resultat. Servern belastas onödigt.',
      opts:[
        {n:'Skicka anrop vid varje tecken men öka servern', v:'bad', why:'Skalar bort symptomet och lämnar kvar problemet med fel ordning på svaren.'},
        {n:'Throttle till en gång per sekund', v:'ok', why:'Begränsar antalet anrop, men söktexten kan fortfarande vara inaktuell när anropet går iväg och första tecknen fördröjs.'},
        {n:'Debounce på cirka 250 ms och avbryt tidigare anrop', v:'best', why:'Ni söker först när användaren pausat och gamla svar kan inte skriva över nya. Ni betalar med en liten fördröjning innan resultatet kommer.'}
      ], lesson:'Debounce för att vänta tills något slutat hända (sökning), throttle för att begränsa takten under pågående händelser (scroll).' },

    { q:'Startsidan har 30 stora produktbilder i fullstorlek (3 MB vardera). Sidan tar 12 sekunder på mobilnät och poängen i Largest Contentful Paint är dålig. De flesta bilder ligger långt under vyn.',
      opts:[
        {n:'Komprimera allt till en lägre kvalitet', v:'ok', why:'Minskar storleken men ni laddar fortfarande bilder användaren kanske aldrig scrollar till.'},
        {n:'Responsiva bilder i moderna format, rätt storlek per skärm och lazy loading för det som ligger utanför vyn', v:'best', why:'Mindre filer och bara det synliga laddas direkt. Ni betalar med byggsteg för bildvarianter och att hero-bilden inte får lazy-laddas.'},
        {n:'Ladda en snabbare CDN-plan', v:'bad', why:'Snabbare leverans hjälper lite, men ni skickar ändå flera tiotals megabyte i onödan.'}
      ], lesson:'Skicka rätt storlek och format, och ladda det som är utanför vyn först när det behövs.' },

    { q:'En tabell med 5 000 rader laggar när man scrollar och ändrar storlek. Profilern visar att en loop läser offsetHeight på varje rad och sedan skriver style.height, vilket tvingar webbläsaren att räkna ut layouten om och om igen.',
      opts:[
        {n:'Gruppera alla läsningar först och alla skrivningar efteråt, eller använd CSS i stället', v:'best', why:'Layouten räknas ut en gång i stället för 5 000 gånger. Ni betalar med att koden måste omorganiseras kring läs- och skrivfaser.'},
        {n:'Lägg till setTimeout i loopen', v:'bad', why:'Sprider ut jobbet men varje iteration tvingar fortfarande fram layout, och användaren upplever hackigheten ändå.'},
        {n:'Rendera bara de rader som syns (virtualisering)', v:'ok', why:'Minskar mycket arbete, men orsaken till layout thrashing finns kvar i koden för de rader som renderas.'}
      ], lesson:'Blanda inte läs och skriv av layout i en loop. Gruppera läsningar och skrivningar, eller virtualisera långa listor.' },

    { q:'Webbappen skickar en JavaScript-bundle på 4 MB och tar 8 sekunder att bli interaktiv på en medelsnabb mobil. Bundle-analysen visar att en stor diagrambibliotek och en datumhanterare används på bara en sällan besökt sida.',
      opts:[
        {n:'Minifiera bunten hårdare', v:'ok', why:'Ger en liten vinst, men största delen av storleken är bibliotek som faktiskt inte behövs direkt.'},
        {n:'Köp snabbare CDN', v:'bad', why:'Snabbare nedladdning hjälper inte mot parsning och körning av 4 MB JavaScript på en mobil.'},
        {n:'Koddelning: ladda den sällan använda sidans kod först när den behövs', v:'best', why:'Startbunten krymper kraftigt och de flesta användare slipper ladda koden. Ni betalar med en kort laddning första gången sidan öppnas.'}
      ], lesson:'Ladda bara den kod som behövs för första vyn. Mät bundlen så ni vet vad som tar plats.' },

    { q:'Ett importjobb läser 50 000 rader från en CSV och gör en INSERT per rad med eget anrop mot databasen över nätverket. Det tar 40 minuter. Databasen ligger inte under hög last, den väntar mest på nästa anrop.',
      opts:[
        {n:'Starta 50 parallella trådar som skickar en rad var', v:'ok', why:'Kortar tiden, men belastar databasen och poolen och är ändå mindre effektivt än att batcha.'},
        {n:'Batcha: bulk-insert i omgångar om flera hundra eller tusen rader per anrop', v:'best', why:'Rundturerna minskar från 50 000 till några tiotal och jobbet går på minuter. Ni betalar med mer minne och att ett fel kan påverka hela omgången.'},
        {n:'Köra jobbet på en snabbare server', v:'bad', why:'Väntetiden är nätverksrundturer, så en snabbare processor märks knappt.'}
      ], lesson:'Många små anrop är dyra på grund av rundturer. Batcha så att overhead delas på många rader.' },

    { q:'Användaren trycker Exportera rapport och webbläsaren hänger i 90 sekunder medan servern bygger en stor Excel-fil. Ibland ger lastbalanseraren timeout efter 60 sekunder och användaren ser ett fel.',
      opts:[
        {n:'Lägg jobbet i en kö, svara direkt med ett jobb-id och meddela användaren eller låt klienten polla när filen är klar', v:'best', why:'Användaren hänger inte och arbetet kan återförsökas och skalas separat. Ni betalar med mer infrastruktur och ett statusflöde i gränssnittet.'},
        {n:'Skicka filen i mindre bitar utan att ändra något annat', v:'bad', why:'Frestande, men beräkningen tar fortfarande 90 sekunder innan något kan skickas.'},
        {n:'Höj timeouten på lastbalanseraren till 5 minuter', v:'ok', why:'Gör att felet försvinner för tillfället, men anslutningar och trådar är upptagna länge och det skalar dåligt.'}
      ], lesson:'Tunga operationer hör hemma i bakgrundsjobb. Svara snabbt och låt användaren få besked när resultatet finns.' },

    { q:'Kunder klagar på att kassan är långsam. Teamet är övertygat om att databasen är flaskhalsen och vill börja skriva om frågor och lägga in cachning på flera ställen. Ingen har mätt var tiden går.',
      opts:[
        {n:'Lägg en cache framför databasen som säkerhetsåtgärd', v:'ok', why:'Kan hjälpa om gissningen stämmer, men ger invalideringsproblem och döljer orsaken om den ligger någon annanstans.'},
        {n:'Skriv om alla frågor som verkar ineffektiva', v:'bad', why:'Känns produktivt, men utan mätning optimerar ni sannolikt fel sak och ökar komplexiteten utan effekt.'},
        {n:'Profilera och spåra en riktig förfrågan (traces, frågetider) för att hitta var tiden går', v:'best', why:'Ni ser den verkliga flaskhalsen, som kanske är ett externt API eller en bild, innan ni lägger tid. Ni betalar med en kort tid för att få mätningen på plats.'}
      ], lesson:'Mät före du optimerar. Gissa inte flaskhalsen, profilera och åtgärda den som faktiskt tar tid.' },

    { q:'Ett team vill byta språk från Python till Rust för att göra API:t snabbare. Mätning visar att 85 procent av svarstiden är väntan på två externa anrop som körs efter varandra, trots att de är oberoende.',
      opts:[
        {n:'Öka antalet servrar', v:'ok', why:'Hjälper vid hög belastning, men varje enskild förfrågan blir inte snabbare eftersom den väntar på samma anrop.'},
        {n:'Kör de två externa anropen parallellt (och ev. cacha svar som sällan ändras)', v:'best', why:'Svarstiden närmar sig det långsammaste anropet i stället för summan. Ni betalar med lite mer komplex felhantering när ett av dem misslyckas.'},
        {n:'Skriv om tjänsten i Rust', v:'bad', why:'Snabbare kod påverkar bara de 15 procent som är egen beräkning, och omskrivningen kostar månader.'}
      ], lesson:'Titta på var väntan sitter. Parallellisera oberoende I/O innan ni överväger att byta teknik.' }
  ] }
);
