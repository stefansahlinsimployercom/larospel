(window.DEVVAL ||= []).push(
  { id:'dv-kodarkitektur', name:'Kodarkitektur: dela upp eller inte?', icon:'🧱', desc:'Abstraktioner, moduler, arv, gränssnitt och refaktorering: när lönar det sig att dela upp koden, och när blir det bara fler lager att läsa igenom?', cases:[
    { q:'Du skriver en andra funktion som exporterar till CSV. Den liknar den första till 80 procent. En kollega vill genast bygga en generisk exportmotor med konfiguration.', opts:[
      {n:'Låt dubbletten vara tills ett tredje liknande fall dyker upp, och abstrahera då', v:'best', why:'Regeln om tre: med två exempel gissar du var likheterna går. Med tre ser du mönstret, och lite duplicering är billigare än fel abstraktion.'},
      {n:'Bygg exportmotorn nu', v:'bad', why:'En abstraktion byggd på två fall blir ofta fel och fylls sedan med flaggor och specialfall som är svårare att ändra än två enkla funktioner.'},
      {n:'Bryt ut bara de få rader som är helt identiska till en hjälpfunktion', v:'ok', why:'Rimligt om raderna verkligen är samma kunskap. Men se upp med att slå ihop kod som bara råkar se likadan ut.'}
    ], lesson:'Duplicering är billigare än fel abstraktion. Vänta på det tredje fallet.' },

    { q:'Ett team på fem utvecklare bygger ett nytt bokningssystem. En utvecklare vill ha sex mikrotjänster från dag ett så att koden blir "rent uppdelad".', opts:[
      {n:'En modulär monolit med tydliga modulgränser och regler för vem som får anropa vem', v:'best', why:'Ni får ren uppdelning i koden utan nätverksanrop, distribuerade transaktioner och sex pipelines. En modul med bra gräns kan brytas ut senare.'},
      {n:'Sex mikrotjänster med egna databaser', v:'bad', why:'Uppdelningen blir dyr att ändra när ni upptäcker att gränserna låg fel, och fem personer får drift av sex system.'},
      {n:'En monolit utan särskild struktur, ni städar senare', v:'ok', why:'Snabbt i början, men utan gränser växer allt ihop och "senare" blir svårt. Lite struktur från start kostar nästan inget.'}
    ], lesson:'Kodens moduler och driftens tjänster är olika saker. Dela upp koden först, driften när ni behöver.' },

    { q:'Ni har klasserna Hund och Robothund. Robothund ärver Hund men måste skriva över äta() och sova() så att de inte gör något.', opts:[
      {n:'Byt arv mot komposition: ge båda ett Ljud- och ett Rörelse-beteende som de håller i', v:'best', why:'Varje klass sätter ihop de beteenden den behöver. Inga tomma överskuggningar, och nya kombinationer kräver ingen ny arvskedja.'},
      {n:'Behåll arvet och låt metoderna kasta "stöds inte"', v:'bad', why:'Bryter Liskov: kod som tar emot en Hund kan krascha. Arvet beskriver inte längre ett riktigt "är en"-förhållande.'},
      {n:'Inför en gemensam basklass Djurliknande med bara de delade metoderna', v:'ok', why:'Bättre än tomma metoder, men djupa hierarkier blir lätt stela när fler varianter tillkommer.'}
    ], lesson:'Använd arv för äkta "är en"-relationer. För att dela beteende, välj komposition.' },

    { q:'Tre team har var sin kopia av samma valideringskod för organisationsnummer. Någon föreslår ett delat bibliotek som alla måste använda.', opts:[
      {n:'Gör ett litet, stabilt bibliotek med versionering, eftersom reglerna är desamma och sällan ändras', v:'best', why:'Samma kunskap och låg ändringstakt gör delning billig. Versionering låter teamen uppgradera i egen takt.'},
      {n:'Fortsätt kopiera, delning skapar beroenden', v:'ok', why:'Kopiering ger oberoende, men när reglerna ändras måste tre team hitta och fixa samma fel. För stabil, gemensam kunskap är det fel avvägning.'},
      {n:'Lägg allt delat (loggning, HTTP, domänmodeller, validering) i ett stort "common"-bibliotek', v:'bad', why:'Ett stort delat bibliotek kopplar ihop alla team: varje ändring kräver samordning och ingen vågar uppdatera.'}
    ], lesson:'Dela det som är samma kunskap och sällan ändras. Kopiera hellre än att koppla ihop team via ett stort common-paket.' },

    { q:'I ett nytt projekt kräver en riktlinje att varje klass ska ha ett gränssnitt: IKundService, IKundRepository, IDatumFormaterare … De flesta har bara en implementation.', opts:[
      {n:'Inför gränssnitt där det finns flera implementationer eller en gräns mot omvärlden (databas, externa API:er)', v:'best', why:'Gränssnitt gör nytta vid gränser och utbytbarhet. För interna klasser med en implementation är de bara extra filer att navigera.'},
      {n:'Gränssnitt för allt, för att vara förberedd', v:'bad', why:'Dubbelt så många filer och indirektion utan vinst. Moderna verktyg kan bryta ut ett gränssnitt på sekunder när behovet faktiskt uppstår.'},
      {n:'Inga gränssnitt alls, bara konkreta klasser', v:'ok', why:'Enkelt, men affärslogik som beror direkt på databasen blir svår att testa och byta ut.'}
    ], lesson:'Abstraktioner hör hemma vid gränser och där det finns verklig variation.' },

    { q:'Er monolit har en PDF-genereringsdel som tar mycket minne, kraschar ibland hela appen och behöver skalas separat vid månadsskiftet.', opts:[
      {n:'Bryt ut PDF-genereringen till en separat tjänst eller worker bakom en kö', v:'best', why:'Tydlig gräns, annan resursprofil och behov av egen skalning är just skälen att bryta ut. En krasch drabbar inte längre resten.'},
      {n:'Låt den vara kvar och öka serverns minne', v:'ok', why:'Kan köpa tid billigt, men löser inte att en krasch tar ner hela appen eller att toppbelastningen skalar allt.'},
      {n:'Passa på att dela upp hela monoliten i tjänster', v:'bad', why:'Ett konkret problem i en del motiverar inte att allt annat delas upp och får nätverks- och driftkostnad.'}
    ], lesson:'Bryt ut en tjänst när en del har egna krav på skalning, isolering eller ägarskap, inte för att det är modernt.' },

    { q:'Varje anrop går Controller → Service → Manager → Repository. Service och Manager gör inget annat än att skicka vidare samma argument.', opts:[
      {n:'Ta bort lagren som bara skickar vidare och lägg till dem igen om de får verklig logik', v:'best', why:'Lager utan innehåll är kostnad utan nytta: fler filer att läsa, fler ställen att ändra och längre stackspår.'},
      {n:'Behåll alla lager för att följa arkitekturen', v:'bad', why:'Arkitekturen ska tjäna koden. Lager som bara skickar vidare ger hagelskott-ändringar när en parameter tillkommer.'},
      {n:'Behåll Service men ta bort Manager', v:'ok', why:'Ett steg i rätt riktning om Service är tänkt som platsen för affärslogik, men låt inte ett tomt lager stå kvar av princip.'}
    ], lesson:'Ett lager ska göra något. Annars är det bara en omväg.' },

    { q:'En liten webbtjänst har 15 klasser. Någon vill införa ett stort dependency injection-ramverk med annoteringar och automatisk skanning.', opts:[
      {n:'Koppla ihop beroendena manuellt i en uppstartsfunktion (konstruktorinjektion)', v:'best', why:'Du får all testbarhet från dependency injection, och kopplingen syns i vanlig kod som är lätt att följa.'},
      {n:'Inför ramverket nu inför framtida tillväxt', v:'ok', why:'Fungerar och hjälper i stora kodbaser, men för 15 klasser blir felen magiska ("ingen böna hittades") och uppstarten svårare att förstå.'},
      {n:'Skippa injektion: låt klasserna skapa sina beroenden själva med new', v:'bad', why:'Hårt kopplat och svårt att testa. Du förlorar möjligheten att byta databasen mot en fejk i test.'}
    ], lesson:'Dependency injection är en princip, inte ett ramverk. Börja manuellt och ta in ramverket när kopplingskoden blir tung.' },

    { q:'Affärsreglerna för prissättning går bara att testa genom att starta hela appen med databas, och testsviten tar 25 minuter.', opts:[
      {n:'Bryt ut prisreglerna till rena funktioner eller en domänklass utan beroenden, och testa dem direkt', v:'best', why:'Svårtestad kod är ofta en signal om hög koppling. Att isolera logiken ger både snabba tester och tydligare arkitektur.'},
      {n:'Mocka databasen och HTTP i varje test', v:'ok', why:'Snabbare, men tunga mockar speglar koden för nära och går sönder vid varje refaktorering. Det döljer kopplingen i stället för att lösa den.'},
      {n:'Testa bara manuellt före release', v:'bad', why:'Prissättning är kritisk logik. Utan automatiska tester blir varje ändring en risk.'}
    ], lesson:'Låt testbarheten styra arkitekturen: det som är svårt att testa är oftast för hårt kopplat.' },

    { q:'Du ska lägga till en liten funktion i en rörig modul. Deadline är på fredag, och modulen kommer ändras mycket nästa kvartal.', opts:[
      {n:'Gör en liten, säker städning av just den kod du rör, och planera den större refaktoreringen till nästa kvartal', v:'best', why:'Scoutregeln: lämna koden lite bättre. Den stora omstruktureringen gör du när ändringarna ändå kommer och med tester på plats.'},
      {n:'Skriv om hela modulen nu', v:'bad', why:'Stor risk precis före deadline, och du vet ännu inte exakt vad nästa kvartals ändringar kräver.'},
      {n:'Lägg till funktionen utan att röra något annat', v:'ok', why:'Säkert på kort sikt, men varje sådan ändring gör modulen lite värre. Okej en gång, inte som vana.'}
    ], lesson:'Refaktorera där du ändå arbetar, i små steg. Stora omskrivningar gör du när du vet vad som behövs.' },

    { q:'En stabil modul för momsberäkning har inte ändrats på tre år, fungerar och har tester. Koden är gammaldags men läsbar.', opts:[
      {n:'Låt den vara', v:'best', why:'Refaktorering ska ha ett syfte, oftast en kommande ändring. Kod som inte ändras och fungerar ger ingen avkastning på städning.'},
      {n:'Modernisera den till senaste mönster och språkfunktioner', v:'bad', why:'Risk för nya fel i fungerande kod utan att något problem löses.'},
      {n:'Lägg till några kommentarer som förklarar de knepigaste delarna', v:'ok', why:'Billigt och ofarligt, men behövs bara om någon faktiskt har svårt att förstå koden.'}
    ], lesson:'Refaktorera kod du ska ändra, inte kod som bara ser gammal ut.' },

    { q:'Kundklassen används av fakturering, support och marknad. Varje avdelning vill ha egna fält och regler, och klassen har vuxit till 60 fält.', opts:[
      {n:'Dela upp i en Kund per sammanhang (faktureringskund, supportkund …) som delar ett id', v:'best', why:'Varje del av systemet får en modell som passar dess behov. Ändringar för marknad påverkar inte fakturering.'},
      {n:'Fortsätt lägga till fält i den gemensamma klassen', v:'bad', why:'En gudklass som alla beror på. Varje ändring riskerar att bryta något för en annan avdelning.'},
      {n:'Låt klassen vara men dela upp den i grupperade delobjekt (Adress, Faktureringsinfo)', v:'ok', why:'Bättre ordning inuti, men alla beror fortfarande på samma stora modell.'}
    ], lesson:'Samma ord kan betyda olika saker i olika delar av systemet. Låt varje sammanhang ha sin egen modell.' },

    { q:'Du måste stödja två betalleverantörer. Koden har en if-sats på tre ställen som väljer leverantör.', opts:[
      {n:'Inför ett Betalning-gränssnitt med en klass per leverantör, valt på ett ställe', v:'best', why:'Två verkliga varianter och tre ställen med samma val är just läget där en abstraktion lönar sig. En tredje leverantör blir en ny klass.'},
      {n:'Behåll if-satserna, det är bara två', v:'ok', why:'Fungerar idag, men tre ställen med samma val är redan en hagelskott-ändring som väntar.'},
      {n:'Bygg ett plugin-system som laddar leverantörer dynamiskt från konfiguration', v:'bad', why:'Mer flexibilitet än behovet. Konfigurationsmagi gör fel svårare att hitta.'}
    ], lesson:'När samma val upprepas på flera ställen är det dags för en abstraktion, men den enklaste som räcker.' },

    { q:'Ett team vill dela upp en 300-raders funktion i 30 funktioner på 10 rader vardera, där de flesta bara anropas en gång.', opts:[
      {n:'Dela upp i några få funktioner som motsvarar tydliga steg med bra namn', v:'best', why:'Funktioner ska ge namn åt begrepp. Ett fåtal välnamngivna steg gör koden läsbar utan att läsaren måste hoppa runt.'},
      {n:'Dela upp i 30 små funktioner', v:'ok', why:'Varje del blir lätt att läsa, men helheten splittras och läsaren tappar tråden när flödet är utspritt på 30 ställen.'},
      {n:'Låt funktionen vara på 300 rader', v:'bad', why:'Svår att förstå, testa och ändra. Någon struktur behövs.'}
    ], lesson:'Dela upp efter begrepp, inte efter radantal.' },

    { q:'En webbshop ska byta från egen lagring till en molndatabas. All affärslogik anropar ORM:ens klasser direkt.', opts:[
      {n:'Inför ett repository-gränssnitt för de entiteter som berörs, och flytta anropen bakom det i samband med bytet', v:'best', why:'Nu finns ett verkligt behov av en gräns. Bytet blir ett tillfälle att samla dataåtkomsten utan att bygga om allt.'},
      {n:'Byt direkt och ändra alla ORM-anrop i hela koden', v:'ok', why:'Fungerar om koden är liten, men i en större kodbas blir det en stor hagelskott-ändring.'},
      {n:'Bygg ett generiskt lager som kan prata med alla tänkbara databaser', v:'bad', why:'Ni behöver en databas till, inte alla. Generiska lager blir den minsta gemensamma nämnaren och döljer de funktioner ni vill använda.'}
    ], lesson:'En konkret förändring är rätt tillfälle att införa en gräns. Bygg den för behovet, inte för alla tänkbara framtider.' },

    { q:'Två moduler, Order och Lager, anropar varandra direkt åt båda hållen. Det skapar cykliska beroenden och det går inte att testa någon av dem separat.', opts:[
      {n:'Låt Order publicera en händelse "order lagd" som Lager lyssnar på, så att beroendet bara går åt ett håll', v:'best', why:'Cykeln bryts och Order behöver inte känna till Lager alls. Modulerna kan testas och ändras var för sig.'},
      {n:'Slå ihop modulerna till en', v:'ok', why:'Tar bort cykeln och kan vara rätt om de egentligen är samma begrepp, men ger en större modul med lägre sammanhållning.'},
      {n:'Låt det vara, det fungerar ju', v:'bad', why:'Cykliska beroenden gör att varje ändring kan få oväntade följder och hindrar framtida uppdelning.'}
    ], lesson:'Beroenden ska gå åt ett håll. Bryt cykler med händelser eller ett gränssnitt.' }
  ]}
);
