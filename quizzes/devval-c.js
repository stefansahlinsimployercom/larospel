(window.DEVVAL ||= []).push(
  { id:'dv-sakerhet', name:'Säkerhet och tillförlitlighet', icon:'🛡️', desc:'Autentisering, hemligheter, felhantering och drift: vad väljer du när kraven och riskerna skiljer sig åt?', cases:[
    { q:'Ni bygger en traditionell server-renderad webbapp för 40 interna användare. En enda backend, ingen mobilapp, ingen extern integration. Teamet på tre personer vill ha enkel utloggning och möjlighet att spärra en användare direkt.', opts:[
      {n:'Serverlagrade sessioner med session-cookie (HttpOnly, Secure, SameSite)', v:'best', why:'Servern kan ogiltigförklara en session direkt, och cookien når inte JavaScript. Du betalar med sessionslagring och viss sticky-/delningshantering om ni senare skalar ut.'},
      {n:'Egenhändigt utfärdade JWT med 30 dagars giltighet', v:'bad', why:'Du får ingen enkel spärr: en stulen eller avstängd användares token gäller tills den går ut om du inte bygger en svartlista, och då har du återskapat sessioner med mer komplexitet.'},
      {n:'Full OAuth2/OIDC mot en egen auktoriseringsserver', v:'ok', why:'Fungerar och ger single sign-on på sikt, men är överarbetat för en enda app och tre personer. Du tar på dig drift och konfiguration utan att behovet finns än.'}
    ], lesson:'Börja med det enklaste som uppfyller kraven: en enda app med behov av omedelbar spärr passar serversessioner.' },

    { q:'Ert bolag har 12 olika interna appar och en kundportal. Användarna ska logga in en gång, HR vill kunna stänga av en anställd centralt och ni vill slippa hantera lösenord i varje app.', opts:[
      {n:'Varje app har egen användartabell och egen inloggning för att hålla dem oberoende', v:'bad', why:'Frikopplingen känns trygg, men avstängning måste göras på tolv ställen och lösenord lagras tolv gånger. Du betalar med glömda konton och större attackyta.'},
      {n:'Delad databas med inloggningsuppgifter som alla appar läser direkt', v:'bad', why:'Det ger en inloggning men kopplar ihop alla appar hårt och sprider lösenordshashar till tolv kodbaser. En svaghet i en app exponerar allt.'},
      {n:'En identitetsleverantör med OIDC och SSO; apparna litar på dess token', v:'best', why:'Central avstängning, MFA på ett ställe och inga lösenord i apparna. Priset är ett beroende av identitetsleverantören och en tydlig integrationsinsats per app.'}
    ], lesson:'Många appar och en gemensam användarpopulation är precis där federerad identitet (OIDC) lönar sig.' },

    { q:'En single-page-app (React) pratar med ditt eget API på samma huvuddomän. Appen visar kunduppgifter och en XSS-lucka i något tredjepartsbibliotek kan inte uteslutas. Var lagrar du åtkomsttoken?', opts:[
      {n:'localStorage, för att det är enklast och fungerar överallt', v:'bad', why:'Vilket skript som helst på sidan kan läsa det, så en XSS-lucka ger direkt tokenstöld. Du sparar några rader kod men betalar med att hela kontot kan kapas.'},
      {n:'HttpOnly, Secure, SameSite-cookie som sätts av servern, med CSRF-skydd', v:'best', why:'JavaScript når inte cookien, så XSS kan inte stjäla själva token (även om den kan göra anrop som användaren). Du måste hantera CSRF och cookie-domäner.'},
      {n:'Token i minnet (JavaScript-variabel) med refresh via cookie', v:'ok', why:'Ger bättre skydd än localStorage men försvinner vid omladdning och kräver ett tyst refresh-flöde. Mer rörliga delar än en ren cookie när API:t ligger på samma domän.'}
    ], lesson:'Token som skript kan läsa kan stjälas av skript: föredra HttpOnly-cookie när ni kontrollerar både klient och server.' },

    { q:'Din backend behöver en databaslösenordssträng och en API-nyckel till en betaltjänst. Ni har tre miljöer, nycklar ska kunna roteras utan nydeploy och en revisor vill se vem som läst vad.', opts:[
      {n:'Checka in dem krypterade i repot med en delad nyckel i teamets chatt', v:'bad', why:'Krypteringen flyttar bara problemet till nyckeln, som nu ligger i en chatt. Rotation kräver commit och deploy, och åtkomstlogg saknas helt.'},
      {n:'Miljövariabler som sätts manuellt på servern av driftpersonen', v:'ok', why:'Håller hemligheterna borta från koden och är enkelt. Rotation och spårbarhet är dock manuella och revisorns fråga blir svår att besvara.'},
      {n:'En secrets manager med åtkomstpolicyer, åtkomstlogg och automatisk rotation', v:'best', why:'Ger central rotation, loggning av vem som läst och minsta möjliga behörighet per miljö. Du betalar med en extra tjänst och ett beroende vid uppstart.'}
    ], lesson:'När hemligheter måste roteras och granskas är ett verktyg för det billigare än disciplin.' },

    { q:'Ni är två personer med en liten hobbytjänst på en enda server, inga kunder, inga personuppgifter, en enda API-nyckel till en väder-API:t som gratis kan återskapas. Någon föreslår att sätta upp en komplett secrets manager.', opts:[
      {n:'Sätt upp en dedikerad secrets manager med högtillgänglighet och rotationsrutiner', v:'bad', why:'Driften av hemlighetsverktyget blir större än värdet det skyddar. Du betalar med tid och en ny felkälla för en nyckel som är billig att byta.'},
      {n:'Miljövariabel utanför repot, .env i .gitignore och en kort rutin för att byta nyckeln vid behov', v:'best', why:'Enkelt, ingen hemlighet i git och låg risk i det här läget. Du accepterar manuell rotation eftersom skadan vid läckage är liten.'},
      {n:'Hårdkoda nyckeln i källkoden, repot är ju privat', v:'bad', why:'Privata repon blir publika, klonas till laptops och hamnar i loggar. Även för en liten nyckel är vanan farlig och svår att ångra när historiken är full av hemligheter.'}
    ], lesson:'Skyddet ska stå i proportion till det som skyddas, men hemligheter hör aldrig hemma i källkoden.' },

    { q:'Ditt publika API har fått en kund som av misstag skickar tusentals anrop per sekund i en loop och sänker svarstiderna för alla andra. Ni har några hundra betalande kunder.', opts:[
      {n:'Rate limiting per API-nyckel med 429 och Retry-After-header', v:'best', why:'Begränsar en kunds påverkan och talar om för klienten när den kan försöka igen. Du måste välja gränser och förklara dem, och rättvisa gränser kan kräva tuning.'},
      {n:'Blockera kundens IP-adress manuellt när någon upptäcker det', v:'ok', why:'Löser akuta fall men är reaktivt och drabbar flera användare bakom samma IP. Det skalar inte när det händer nästa natt.'},
      {n:'Skala upp servrarna tills lasten rymms', v:'bad', why:'Du betalar för att absorbera en bugg, och nästa kund med en loop kostar lika mycket. Det saknar också skydd mot avsiktlig överbelastning.'}
    ], lesson:'Begränsa per konsument i stället för att skala för värsta tänkbara klient.' },

    { q:'Din tjänst anropar ett externt betal-API som ibland svarar långsamt eller felar i några minuter. Under en incident hade era retry-försök gjort att ni själva förvärrade överbelastningen hos leverantören.', opts:[
      {n:'Retry direkt tre gånger vid varje fel för maximal chans att lyckas', v:'bad', why:'Alla klienter försöker samtidigt och tillsammans förvärrar de en redan belastad tjänst. Du vinner lite vid enstaka fel och förlorar vid avbrott.'},
      {n:'Exponentiell backoff med jitter, begränsat antal försök och en circuit breaker som öppnar vid ihållande fel', v:'best', why:'Jitter sprider ut återförsöken, och brytaren ger leverantören andrum och ger dig snabba fel i stället för hängande anrop. Du betalar med mer logik och behov av att välja trösklar.'},
      {n:'Aldrig retry, returnera fel direkt till användaren', v:'ok', why:'Skyddar leverantören men gör kortvariga hickningar synliga för användarna i onödan. Bra för icke-idempotenta anrop utan nycklar, sämre annars.'}
    ], lesson:'Återförsök behöver backoff, jitter och en spärr, annars blir de en del av problemet.' },

    { q:'En kund klickar på Betala och nätet hänger. Appen försöker automatiskt igen. Betalningen har kanske redan gått igenom hos leverantören. Ni vill aldrig debitera dubbelt.', opts:[
      {n:'Klienten skickar en idempotensnyckel per betalningsförsök och servern returnerar samma resultat vid upprepning', v:'best', why:'Säkra återförsök blir möjliga eftersom samma nyckel ger samma utfall. Du måste lagra nycklar en tid och definiera vad som är samma förfrågan.'},
      {n:'Inaktivera knappen i gränssnittet efter första klicket', v:'ok', why:'Hjälper mot dubbelklick men skyddar inte mot nätverksfel, återförsök i backend eller flera flikar. Det är ett komplement, inte ett skydd.'},
      {n:'Kontrollera om en liknande betalning skett senaste minuten och avvisa i så fall', v:'bad', why:'Heuristiken stoppar legitima köp av samma belopp och missar riktiga dubbletter utanför tidsfönstret. Ingen entydig identitet för förfrågan finns.'}
    ], lesson:'När ett anrop kan upprepas ska operationen vara idempotent, och det löser man med nycklar snarare än gissningar.' },

    { q:'Ni tar emot webhooks från en betalleverantör som triggar orderbekräftelser. Endpointen är publik. Någon kan skicka falska händelser som markerar ordrar som betalda.', opts:[
      {n:'Hålla webhook-URL:en hemlig genom att göra den svårgissad', v:'bad', why:'Obskyritet ger inget skydd när URL:en läcker i loggar eller proxyservrar. Du har ingen verifiering av avsändaren.'},
      {n:'Tillåtlista leverantörens IP-adresser och inget mer', v:'ok', why:'Ett nyttigt extra lager, men IP-listor ändras och delas ibland med andra kunder. Det bevisar inte att just detta innehåll är äkta.'},
      {n:'Verifiera signaturen (HMAC) över råa kroppen med delad hemlighet, kontrollera tidsstämpel och deduplicera på händelse-id', v:'best', why:'Bevisar äkthet och att innehållet inte ändrats, och tidsstämpeln stoppar replay. Du betalar med att hantera hemligheten och att läsa den råa kroppen före parsning.'}
    ], lesson:'Lita på signaturen, inte på adressen: verifiera, kontrollera tid och deduplicera.' },

    { q:'Din frontend på app.exempel.se anropar API:t på api.exempel.se. Webbläsaren blockerar anropen med ett CORS-fel och en kollega föreslår snabbfix så att demon går att visa i eftermiddag.', opts:[
      {n:'Sätt Access-Control-Allow-Origin till * även med inloggade cookies', v:'bad', why:'Det löser felet för stunden men öppnar för att vilken sajt som helst kan anropa API:t från användarens webbläsare. Och webbläsaren tillåter inte ens wildcard tillsammans med credentials.'},
      {n:'Tillåt uttryckligen app.exempel.se som origin, med credentials vid behov och begränsade metoder och headers', v:'best', why:'Rätt origin får åtkomst och andra stängs ute. Du lägger några minuter på konfigurationen och måste hålla listan uppdaterad per miljö.'},
      {n:'Lägg frontend och API bakom samma origin via en omvänd proxy', v:'ok', why:'Tar bort CORS-behovet helt och förenklar cookies, men kräver infrastrukturändring och är kanske mer än en demo motiverar.'}
    ], lesson:'CORS är en dörrvakt för webbläsaren: öppna för namngivna origins, inte för alla.' },

    { q:'Ni har en cookie-baserad session och ett formulär som ändrar användarens e-postadress. En penetrationstestare visar att en annan sajt kan få en inloggad användare att skicka formuläret utan att användaren märker det.', opts:[
      {n:'Enbart kontrollera att Content-Type är JSON', v:'bad', why:'Ger falsk trygghet: det hindrar vissa enkla formulär men är ingen utformad säkerhetsgräns. Skyddet bygger på webbläsarbeteende som kan skifta.'},
      {n:'SameSite-cookie plus CSRF-token (eller dubbel cookie) på tillståndsändrande anrop', v:'best', why:'SameSite stoppar de flesta korsanrop och token ger ett andra lager som fungerar även i äldre eller ovanliga lägen. Du betalar med lite klientlogik.'},
      {n:'Kräva att användaren skriver sitt lösenord vid varje ändring', v:'ok', why:'Effektivt för känsliga åtgärder och bra som omautentisering, men det blir tungt för vardagliga ändringar och ersätter inte CSRF-skydd överallt.'}
    ], lesson:'Cookies skickas automatiskt, så tillståndsändrande anrop behöver ett skydd som en främmande sajt inte kan förfalska.' },

    { q:'Ett sökformulär bygger SQL genom att sätta ihop strängar. Ni har fått en rapport om SQL-injektion. Teamet diskuterar om man ska rensa bort farliga tecken som apostrofer eller byta tillvägagångssätt.', opts:[
      {n:'Parametriserade frågor (prepared statements) för alla värden, plus validering av format och längd', v:'best', why:'Data och kod hålls isär så att inmatning aldrig tolkas som SQL. Validering är ett extra lager, och du betalar bara med en omskrivning av frågorna.'},
      {n:'Ta bort apostrofer och nyckelord som SELECT och DROP från all inmatning', v:'bad', why:'Svartlistor går att kringgå med kodningar och varianter, och de förstör legitima värden som efternamnet O Brien. Det är ett ständigt kapplöpningsspel.'},
      {n:'Byta till en ORM och anta att den löser allt', v:'ok', why:'ORM:er parametriserar oftast, vilket hjälper mycket. Men rå SQL, dynamiska sorteringsfält och egna fragment kan fortfarande vara sårbara, så man måste fortfarande veta vad som händer.'}
    ], lesson:'Skilj data från kod med parametrar; filtrera inte bort tecken.' },

    { q:'Ni lagrar kunduppgifter i en molndatabas och tar emot dem över internet. En kund frågar vad som är krypterat och en kollega säger att TLS räcker eftersom allt går över https.', opts:[
      {n:'Bara kryptering under transport, eftersom databasen ligger bakom brandvägg', v:'bad', why:'Brandväggar misslyckas, och kopior, backuper och disk kan hamna i fel händer. Du saknar skydd när någon får tag på lagringen.'},
      {n:'Kryptering under transport (TLS) plus kryptering i vila med hanterade nycklar, och fältkryptering för de allra känsligaste uppgifterna', v:'best', why:'De täcker olika hot: avlyssning på nätet respektive stulna diskar och backuper. Fältkryptering ger extra skydd men gör sökning och nyckelhantering svårare, så den bör sparas till det som verkligen kräver det.'},
      {n:'Kryptera allt på applikationsnivå med egna nycklar överallt', v:'ok', why:'Starkast kontroll, men du äger nyckelhantering, rotation och förlorade sökmöjligheter. För de flesta data är hanterad kryptering i vila tillräcklig.'}
    ], lesson:'Transport och vila skyddar mot olika hot, och du behöver oftast båda.' },

    { q:'En SaaS-produkt har tre roller (admin, redaktör, läsare) idag. Produktchefen vill snart ha regler som redaktörer får bara ändra dokument i sin egen avdelning och bara under kontorstid för externa konsulter.', opts:[
      {n:'Börja med RBAC för rollerna och lägg till attributregler (ABAC) bara där villkoren kräver det', v:'best', why:'Roller är enkla att förstå och granska, och attribut tillförs endast för kontext som avdelning och tid. Du slipper att bygga en komplett policymotor i förväg men får en hybrid att hålla konsekvent.'},
      {n:'Bygga en generell ABAC-motor med policyspråk för allt från dag ett', v:'ok', why:'Flexibelt och framtidssäkert, men policyer blir svåra att läsa och testa. Du betalar med komplexitet för regler ni ännu inte har.'},
      {n:'Skapa en ny roll för varje kombination av avdelning och villkor', v:'bad', why:'Rollexplosion: hundratals roller som ingen överblickar, där fel rättighet snabbt går obemärkt förbi. Det är precis det problem attribut löser.'}
    ], lesson:'Roller räcker tills villkoren beror på kontext; då är attribut billigare än fler roller.' },

    { q:'Supporten klagar på att de inte kan felsöka kundärenden. Utvecklarna vill logga hela request-kroppen, inklusive personnummer och e-post, i den centrala loggtjänsten som 40 personer har läsrättighet till och som sparar i två år.', opts:[
      {n:'Logga allt inklusive personuppgifter, det går alltid att rensa senare', v:'bad', why:'Personuppgifter sprids till backuper och sökindex och blir i praktiken omöjliga att rensa. Du ökar både dataskyddsrisk och skadan vid läckage.'},
      {n:'Logga korrelations-id, händelsetyp och maskade eller pseudonymiserade fält, med kort retention', v:'best', why:'Du kan följa ett ärende genom systemen utan att lagra känsliga värden. Felsökningen blir något mer omständlig när man behöver slå upp själva uppgiften i källsystemet.'},
      {n:'Inte logga något kring kunddata alls', v:'ok', why:'Säkrast ur dataskyddssynpunkt men gör felsökning och revisionsspår nästan omöjliga. Man förlorar förmågan att förstå incidenter.'}
    ], lesson:'Logga det du behöver för att förstå händelsen, inte det du råkar ha tillgång till.' },

    { q:'Ni ska besluta hur beroenden granskas. Projektet har 600 transitiva paket och ett team på fem som släpper varje vecka. Senast kom en kritisk sårbarhet i ett bibliotek som ingen kände till att ni använde.', opts:[
      {n:'Beroendeskanning i CI med låsfiler, automatiska uppdateringsförslag och en tydlig regel för vad som blockerar bygget', v:'best', why:'Du upptäcker kända sårbarheter tidigt och fastställer vad ni faktiskt kör. Priset är brus från varningar och tid för uppgraderingar, vilket en tydlig tröskel hjälper till att hantera.'},
      {n:'Uppdatera alla beroenden till senaste version automatiskt utan granskning', v:'bad', why:'Du får nya sårbarheter, brytande ändringar och risk för komprometterade versioner direkt i produktion. Automatik utan test flyttar risk i stället för att minska den.'},
      {n:'Skanna manuellt en gång per kvartal', v:'ok', why:'Bättre än inget och billigt, men sårbarheter publiceras när som helst, så fönstret mellan upptäckt och åtgärd blir månader långt.'}
    ], lesson:'Kontrollera beroenden kontinuerligt och automatiskt, men med regler för vad som faktiskt stoppar en release.' },

    { q:'Din tjänst anropar tre andra tjänster synkront för varje sidvisning. En av dem, rekommendationstjänsten, är ibland mycket långsam och då hänger hela sidan, trots att rekommendationerna bara är en bonus.', opts:[
      {n:'Kort timeout på varje anrop och graceful degradation: visa sidan utan rekommendationer om de uteblir', v:'best', why:'Kärnfunktionen överlever när en bonusdel faller. Du accepterar en sämre upplevelse tillfälligt och måste bestämma vad som är kritiskt respektive valfritt.'},
      {n:'Höja timeouten till 60 sekunder så att anropen hinner svara', v:'bad', why:'Trådar och anslutningar fylls av väntande anrop och felet sprider sig till hela tjänsten. En lång timeout gömmer problemet tills allt är nere.'},
      {n:'Cacha gamla rekommendationer och visa dem när tjänsten inte svarar', v:'ok', why:'Ger en bättre upplevelse än tomt, men kräver cachestrategi och föråldrade resultat kan vara missvisande. Fungerar bäst som tillägg till timeout.'}
    ], lesson:'Sätt alltid timeouts, och bestäm i förväg vad som får falla bort när ett beroende gör det.' },

    { q:'Ert team tar dagliga databasbackuper som sparas i samma molnkonto. Ingen har någonsin återställt från dem. Verksamheten tål högst fyra timmars driftstopp och ni har nyligen sett ransomware drabba ett annat bolag.', opts:[
      {n:'Förlita sig på att backuperna fungerar eftersom jobbet rapporterar grönt', v:'bad', why:'En backup som aldrig återställts är en gissning: korrupta filer, saknade nycklar eller för långsam återställning upptäcks först i krisen. Grön status mäter att jobbet kördes, inte att datan går att använda.'},
      {n:'Kopiera backuperna oföränderligt till ett separat konto och öva återställning regelbundet mot era mål för tid och dataförlust', v:'best', why:'Separat och oföränderlig kopia klarar både ransomware och kontokapning, och övningen visar om fyra timmar faktiskt räcker. Det kostar lagring och några timmar per övning.'},
      {n:'Tät replikering till en andra region och inga separata backuper', v:'ok', why:'Ger snabb failover vid driftavbrott men replikerar även fel och radering, så en felaktig åtgärd eller ransomware sprids. Det ersätter inte backup.'}
    ], lesson:'En backup är först riktig när du har återställt från den, och helst från en kopia som angriparen inte når.' }
  ]},

  { id:'dv-projekt', name:'IT-projekt och arbetssätt', icon:'📋', desc:'Arbetssätt, organisation och verktygsval i projekt: vad passar teamet, tiden och osäkerheten?', cases:[
    { q:'Ett team på sex ska bygga en ny kundportal där kraven är oklara och kunden vill se framsteg och ändra riktning var tredje vecka. Budgeten är fast men innehållet förhandlingsbart.', opts:[
      {n:'Vattenfall med full kravspecifikation först', v:'bad', why:'Kraven är oklara, så specifikationen blir gissningar som låses. Du upptäcker felen sent, när de är dyrast att rätta.'},
      {n:'Scrum med korta sprintar, löpande demo och prioriterad backlog', v:'best', why:'Regelbunden feedback och möjlighet att byta riktning matchar osäkra krav. Du betalar med ceremonier och med att slutlig omfattning inte kan lovas i förväg.'},
      {n:'Kanban med flödesgränser och löpande prioritering', v:'ok', why:'Fungerar och har lägre ceremoniell börda, men ger mindre naturlig rytm för kundens demo och återkoppling var tredje vecka.'}
    ], lesson:'Osäkra krav och tät återkoppling pekar mot iterativa arbetssätt.' },

    { q:'Ett fyra personer stort driftteam får ett jämnt flöde av små, oförutsägbara ärenden: felrättningar, behörighetsändringar och mindre förbättringar. Prioriteringarna ändras flera gånger per dag.', opts:[
      {n:'Scrum med tvåveckorssprintar och låst sprintbacklog', v:'ok', why:'Möjligt, men ständiga omprioriteringar bryter sprintlöftet och ger onödigt kringarbete. Strukturen passar bättre för planerbara leveranser.'},
      {n:'Kanban med synligt flöde, WIP-gränser och en expeditlinje för brådskande ärenden', v:'best', why:'Flödet och ledtiden står i fokus och prioriteringar kan ändras utan att något löfte bryts. Du saknar sprintens tydliga mål och måste själv se till att förbättringar sker.'},
      {n:'Vattenfall med fasta faser för varje ärende', v:'bad', why:'Överarbete för små ärenden och oförmåga att möta dagliga förändringar. Processen blir större än jobbet.'}
    ], lesson:'Jämnt flöde av oförutsägbart arbete passar Kanban; planerbara leveranser passar sprintar.' },

    { q:'Ni ska bygga ett nytt system för tidrapportering och fakturaunderlag. Ni är 25 anställda. Marknaden har flera mogna produkter som täcker ungefär 85 procent av behoven, och ingen av funktionerna skiljer er från konkurrenterna.', opts:[
      {n:'Bygga eget, så att det passar exakt', v:'bad', why:'Du betalar för utveckling, underhåll och support av något som inte är en konkurrensfördel. De sista 15 procenten är sällan värda bygget.'},
      {n:'Köpa en befintlig produkt och anpassa processerna efter den, med integrationer där det behövs', v:'best', why:'Snabbare värde och delat underhåll. Du betalar med licenser, kompromisser i arbetssätt och ett beroende av leverantören.'},
      {n:'Anpassa ett öppen källkod-system och driva det själva', v:'ok', why:'Ingen licens och full kontroll, men ni tar hela driften, säkerhetsuppdateringarna och anpassningarna. Bra om ni har kompetensen och vill ha den kontrollen.'}
    ], lesson:'Bygg det som skiljer er från andra; köp det som alla behöver.' },

    { q:'Ni är ett startupteam på fyra som ska validera en idé för en bokningstjänst för tandläkare. Pengarna räcker i sex månader. Idén har ingen kund än.', opts:[
      {n:'Bygga bokning, betalning, påminnelser, journalintegration och adminportal innan lansering', v:'bad', why:'Du bränner halva tiden på funktioner som kanske ingen vill ha. Du lär dig för sent om kunderna ens har problemet.'},
      {n:'Bygga bara kärnan: bokning och påminnelse för tre pilotkliniker, hantera resten manuellt eller utelämna', v:'best', why:'Snabb inlärning från riktiga användare till låg kostnad. Du betalar med manuellt arbete, ett ofärdigt intryck och att kanske behöva skriva om delar senare.'},
      {n:'Bara göra en landningssida och samla intresseanmälningar', v:'ok', why:'Billigt sätt att testa efterfrågan, men säger inget om hur väl lösningen fungerar i verkligheten. Bra som första steg, inte hela valideringen.'}
    ], lesson:'En MVP är det minsta som ger verklig inlärning, och det du utelämnar är ett val, inte ett misslyckande.' },

    { q:'En sju år gammal monolit är seg att ändra och full av genvägar. Teamet på åtta vill skriva om allt från grunden i ett modernt ramverk. Samtidigt måste nya funktioner levereras varje månad till betalande kunder.', opts:[
      {n:'Totalomskrivning i ett separat spår, med lansering när den är klar', v:'bad', why:'Det gamla systemet fortsätter att växa medan det nya jagar ikapp, och dolda krav i den gamla koden glöms bort. Många omskrivningar blir försenade eller aldrig klara.'},
      {n:'Gradvis refaktorering och utbyte av delar bakom tydliga gränser, med en fast andel tid för skuld varje iteration', v:'best', why:'Värde levereras hela tiden och risken sprids ut. Du betalar med att leva länge med två stilar och med disciplinen att faktiskt reservera tiden.'},
      {n:'Frysa nya funktioner i sex månader och bara refaktorera', v:'ok', why:'Ger fokus och snabb förbättring, men affären står still och kunder väntar. Fungerar bara om verksamheten tål pausen.'}
    ], lesson:'Skriv hellre om bit för bit än allt på en gång, och skydda tiden för att betala av skulden.' },

    { q:'En produktchef frågar om hur lång tid ett nytt betalmoduls-projekt tar. Ni har aldrig integrerat med den aktuella leverantören och flera krav är oklara. Hon vill ha ett datum att lova kunder.', opts:[
      {n:'Ge ett enda datum baserat på bästa tänkbara scenario så att alla blir nöjda', v:'bad', why:'Du skapar ett löfte som bygger på att inget går fel. Missen blir en förtroendefråga och ofta en kvalitetsfråga när man försöker hinna ikapp.'},
      {n:'Ge ett spann med antaganden och osäkerheter, göra en tidsbegränsad spik på det mest osäkra, och uppdatera estimatet när ni vet mer', v:'best', why:'Osäkerheten blir synlig och hanterbar, och spiken minskar den snabbt. Du betalar med att svaret är mindre bekvämt just nu.'},
      {n:'Vägra estimera tills alla krav är kända', v:'ok', why:'Ärligt men oanvändbart för någon som behöver planera. Du undviker ett fel tal men även ett nyttigt spann.'}
    ], lesson:'Estimat är spann med antaganden, och ju osäkrare det är desto mer lönar det sig att först minska osäkerheten.' },

    { q:'Ni har fem tjänster och två delade bibliotek. Tre team arbetar i dem och ändringar i biblioteken kräver ofta samordnade ändringar i flera tjänster. Versionshanteringen mellan repon skapar ständigt problem.', opts:[
      {n:'Flytta allt till ett monorepo med gemensam byggkedja och atomära ändringar', v:'best', why:'Ändringar över flera tjänster kan göras och testas tillsammans, och beroendeproblemen minskar. Du betalar med verktyg för att bygga selektivt och tydligare ägarskapsregler.'},
      {n:'Behålla separata repon men släppa biblioteken med semantisk versionering och uppgraderingsrutiner', v:'ok', why:'Håller isär ägarskap och fungerar bra när biblioteken är stabila och har många externa användare. I ert fall är koordineringen just den smärtan ni redan har.'},
      {n:'Kopiera biblioteken in i varje tjänst så att de är oberoende', v:'bad', why:'Det tar bort synkproblemet i dag och skapar tre avvikande kopior imorgon. Buggfixar måste göras för hand på alla ställen.'}
    ], lesson:'Tät koppling i ändringar talar för att hålla koden tillsammans.' },

    { q:'Ett team på sex personer släpper webbtjänsten flera gånger per dag, har bra automatiska tester och feature flaggor. Det har långa grenar med merge-konflikter och en release-gren som ingen litar på.', opts:[
      {n:'Trunk-based development med korta grenar, ofta integrering och feature flaggor för ofärdigt arbete', v:'best', why:'Små, ofta integrerade ändringar minskar konflikter och ger snabb feedback. Du förutsätter bra tester och disciplin kring flaggor som annars blir skuld.'},
      {n:'Införa fullständig gitflow med develop, release och hotfix-grenar', v:'bad', why:'Mer grenar betyder mer integrationsarbete, vilket är motsatsen till vad teamet behöver. Gitflow passar bättre versionerad programvara med långa releasecykler.'},
      {n:'Varje utvecklare har en egen långlivad gren som slås ihop när funktionen är klar', v:'ok', why:'Enkelt att förstå, men långa grenar ger just de sena konflikter och överraskningar teamet lider av.'}
    ], lesson:'Snabb och frekvent leverans går bäst med korta grenar; gitflow är till för långsamma, versionerade releaser.' },

    { q:'Du utvecklar en mobilapp som släpps som numrerade versioner via appbutik, med flera versioner i drift samtidigt och buggfixar som måste backporteras till äldre releaser.', opts:[
      {n:'Release-grenar per version med buggfixar som cherry-pickas, ungefär som gitflow', v:'best', why:'Parallella versioner i drift kräver parallella spår för underhåll. Du accepterar merarbete och grenhantering eftersom verkligheten har flera aktiva versioner.'},
      {n:'Ren trunk utan release-grenar och tvinga alla användare till senaste', v:'ok', why:'Enklare, men appbutiker och företagskunder gör att tvingad uppgradering sällan är möjlig. Passar bättre för webbtjänster ni själva driftar.'},
      {n:'Ingen branching alls, bara en gren och manuella patchar', v:'bad', why:'Du kan inte ge en buggfix till version 2.3 utan att ta med allt nytt från 3.0. Det blir snabbt kaos.'}
    ], lesson:'Branching-strategin ska spegla hur många versioner du faktiskt måste underhålla samtidigt.' },

    { q:'Ett litet team på tre bygger en intern rapporteringstjänst. Någon vill införa Jira med anpassade arbetsflöden, tolv statusar, tre projekttyper och månadsvis rapportering. Teamet sitter i samma rum och har ett tjugotal ärenden åt gången.', opts:[
      {n:'Införa fullt anpassat Jira-flöde för spårbarhet och rapportering', v:'bad', why:'Administration och processkrångel blir större än arbetet. Du betalar tid varje dag för rapporter som ingen läser.'},
      {n:'En enkel tavla (digital eller fysisk) med få kolumner, och eskalera verktyget först när behovet växer', v:'best', why:'Låg kostnad och hög synlighet för ett litet, samlokaliserat team. Du kan behöva byta verktyg senare om fler team och rapporteringskrav tillkommer.'},
      {n:'Ett enkelt verktyg med standardflöde och bara tre statusar', v:'ok', why:'Fungerar bra och ger historik och delning på distans. Något mer än en tavla krävs egentligen inte, men det är ingen dålig kompromiss.'}
    ], lesson:'Skala processverktyget efter teamet och behovet, inte efter hur mognad ser ut på papper.' },

    { q:'Ni har tre servrar och en databas på en molnleverantör som ni konfigurerar för hand. Under halvåret har ni haft två incidenter orsakade av avvikande konfiguration mellan test och produktion, och ni planerar fler miljöer för nya kunder.', opts:[
      {n:'Infrastruktur som kod (till exempel Terraform) med granskade ändringar och likadana miljöer', v:'best', why:'Miljöer blir reproducerbara och ändringar granskningsbara, vilket tar bort just avvikelsen. Du betalar med inlärning, tillståndshantering och att du måste hålla koden som enda sanning.'},
      {n:'Fortsätta klicka i konsolen men skriva bättre dokumentation', v:'ok', why:'Billigt och bättre än inget, men dokumentation glider isär från verkligheten. Det räcker kanske för en miljö, inte för flera nya.'},
      {n:'Införa ett fullskaligt plattformsteam och egen intern plattform för självbetjäning', v:'bad', why:'Långt mer än tre servrar kräver. Du betalar i personal och komplexitet för ett problem som ett enkelt IaC-upplägg löser.'}
    ], lesson:'När avvikelser mellan miljöer kostar mer än verktyget är det dags för IaC.' },

    { q:'Du ska schemalägga ett nattligt jobb som hämtar en CSV, transformerar den och lägger resultatet i en tabell. Det är ett enda steg som tar tio minuter och ingen annan är beroende av det. Någon föreslår Airflow eller en arbetsflödesmotor som Temporal.', opts:[
      {n:'Sätta upp Airflow-kluster med DAG:ar för att det är branschstandard', v:'bad', why:'Du tar på dig drift, uppgraderingar och inlärning för ett enda skript. Verktygets styrka, beroenden och återupptagning, behövs inte här.'},
      {n:'Ett schemalagt skript med cron eller molnets schemaläggare, loggning och larm vid fel', v:'best', why:'Enkelt, billigt och lätt att felsöka. Du får inte avancerade beroenden eller återupptagning, men de behövs inte här.'},
      {n:'En hanterad arbetsflödestjänst i molnet', v:'ok', why:'Ger bättre överblick och automatisk omkörning med liten driftbörda, men är mer maskineri än ett enda steg kräver. Rimligt om ni ändå är på väg mot fler jobb.'}
    ], lesson:'Orkestreringsverktyg lönar sig när beroenden, återupptagning och många steg finns; ett enda steg klarar sig utan.' },

    { q:'Din affärsprocess är en lång kedja: reservera lager, debitera kort, boka frakt och skicka bekräftelse, där varje steg kan fallera och vissa behöver ångras med kompensering. Flödet kan pågå i dagar och måste överleva omstarter.', opts:[
      {n:'Hemmasnickrade köer, statusfält i databasen och en cron som plockar upp fastnade order', v:'ok', why:'Fungerar för en handfull steg och ger full kontroll. Men återförsök, kompensation och spårbarhet blir snabbt en egen, ofta buggig motor.'},
      {n:'En arbetsflödesmotor med varaktig körning (till exempel Temporal) som sköter återförsök, tillstånd och kompensering', v:'best', why:'Långlivade, felbenägna flöden med kompensering är exakt vad den är byggd för. Du betalar med ny infrastruktur, en annan programmeringsmodell och inlärning.'},
      {n:'Ett synkront anrop i en enda request som gör allt', v:'bad', why:'Ett fel i mitten lämnar systemet halvfärdigt och timeouts gör dig osäker på vad som hänt. Det går inte att vänta i dagar.'}
    ], lesson:'Ju längre och felbenägnare flödet är, desto mer lönar det sig att låta ett verktyg äga tillståndet.' },

    { q:'Teamet ska bestämma hur kod granskas. Ni är åtta, har en lång kö av pull requests och ett par juniora som sällan får feedback. Samtidigt är en komplicerad ny modul på väg in som bara två personer förstår.', opts:[
      {n:'Granskning av alla ändringar av minst en kollega, små pull requests och parprogrammering på den svåra modulen', v:'best', why:'Små ändringar granskas snabbt, och par sprider kunskap där risken för kunskapssilo är störst. Du betalar med att två personer binds vid samma uppgift.'},
      {n:'Parprogrammering på all kod hela tiden', v:'ok', why:'Ger hög kvalitet och kunskapsspridning, men halverar den parallella kapaciteten och passar inte alla uppgifter eller personer.'},
      {n:'Lita på automatiska tester och släppa granskningen helt för att öka farten', v:'bad', why:'Tester fångar inte designbeslut, läsbarhet eller säkerhetsproblem, och juniorerna förlorar sin viktigaste lärkälla. Farten vinner du bara kortsiktigt.'}
    ], lesson:'Granskning är både kvalitetskontroll och kunskapsspridning; använd par där kunskapen är smalast.' },

    { q:'Ni har en webbtjänst med många små funktioner och en betalflödeskedja som tjänar pengar. Testerna är långsamma och instabila: de flesta är webbläsartester (e2e) som tar 50 minuter och fallerar slumpmässigt.', opts:[
      {n:'Fler e2e-tester, de testar ju hela systemet på riktigt', v:'bad', why:'E2E ger realism men är långsamma, sköra och dyra att felsöka. Fler av dem förvärrar den långsamma och instabila pipelinen.'},
      {n:'Många snabba enhetstester för logik, integrationstester mot riktig databas för kontrakten och ett fåtal e2e för de kritiska flödena', v:'best', why:'Snabb feedback där det går och realism där det spelar roll. Du betalar med att bygga om testsviten och acceptera att de små testerna inte ser helheten.'},
      {n:'Enbart enhetstester med mockade beroenden', v:'ok', why:'Snabbt och stabilt, men missar integrationsfel som felaktiga SQL-frågor och felaktiga antaganden om andra tjänster. Behöver kompletteras för att ge verklig trygghet.'}
    ], lesson:'Lägg de flesta testerna där de är snabba och billiga, och spara de dyra för det som får mest att stå på spel.' },

    { q:'Ett team har under tre år fattat arkitekturbeslut i möten och chatt. Nu frågar nyanställda varför ni valde en meddelandekö framför direktanrop, och ingen minns. Ni vill inte skriva tunga dokument som blir inaktuella.', opts:[
      {n:'Korta ADR:er (architecture decision records) i repot: sammanhang, beslut, alternativ och konsekvenser', v:'best', why:'Sparar varför, inte bara vad, och ligger nära koden där de granskas. Du betalar med lite disciplin per beslut, och en ADR ersätts snarare än skrivs om.'},
      {n:'En stor arkitekturspecifikation som uppdateras kvartalsvis', v:'ok', why:'Ger helhetsbild, men blir snabbt föråldrad och tung att underhålla. Bra som översikt, sämre som beslutshistorik.'},
      {n:'Koden är dokumentationen, det ska synas av sig självt', v:'bad', why:'Koden visar vad som gjordes men inte vilka alternativ som förkastades eller varför. Beslutet ifrågasätts om och om igen.'}
    ], lesson:'Dokumentera besluten och skälen kort och nära koden; helhetsbilden åldras snabbare än beslutshistoriken.' },

    { q:'Natten till måndag föll betalningstjänsten i två timmar efter en felaktig konfigurationsändring. Ledningen vill veta vem som gjorde fel. Teamet är oroligt och risken är att nästa avvikelse göms.', opts:[
      {n:'Utreda vem som gjorde ändringen och ge en tillsägelse så att det inte upprepas', v:'bad', why:'Skuld gör att folk döljer fel och rapporterar sent. Du lär dig ingenting om systemet som tillät felet.'},
      {n:'Skuldfritt postmortem: tidslinje, bidragande faktorer, vad som fungerade och åtgärder med ägare och datum', v:'best', why:'Fokus på system och processer gör att orsaker kommer fram och åtgärder blir verkliga. Du betalar med tid och med att ledningen behöver acceptera att ingen pekas ut.'},
      {n:'Skriva en kort notering och gå vidare, det var ett enstaka fel', v:'ok', why:'Snabbt, men enstaka fel upprepas ofta i ny form. Du missar chansen att stärka det som gjorde att en ändring kunde slå ut betalningar i två timmar.'}
    ], lesson:'Lär av systemet, inte av syndabocken: skuldfria postmortems ger fler sanna rapporter.' },

    { q:'Ni väljer molnstrategi för en ny produkt. Ledningen oroar sig för inlåsning och vill att allt ska kunna flyttas mellan leverantörer utan ändringar. Teamet är sex personer och ni ska lansera om fyra månader.', opts:[
      {n:'Bygga ett eget abstraktionslager över alla tjänster för full portabilitet', v:'bad', why:'Du betalar mycket i tid och bygger lägsta gemensamma nämnare, vilket slår ut leverantörens bästa funktioner. Ofta flyttar man aldrig ändå.'},
      {n:'Använda hanterade tjänster där de ger tydlig fördel, hålla affärslogik utanför leverantörsspecifik kod, välja standardprotokoll och dokumentera en uthopp-plan för de dyraste beroendena', v:'best', why:'Du får fart nu och en realistisk väg ut om det behövs. Lock-in accepteras medvetet där nyttan är stor, och begränsas där kostnaden att lämna vore hög.'},
      {n:'Köra allt på egna servrar för full kontroll', v:'ok', why:'Minimerar leverantörsberoende men flyttar beroendet till egen drift och kompetens. Med fyra månader och sex personer kostar det mer fart än det sparar.'}
    ], lesson:'Lock-in är en kostnad man väljer medvetet: betala den där nyttan är stor och begränsa den där utträdet vore dyrt.' },

    { q:'Mitt i en sprint ber en viktig kund om ännu en funktion som inte ingår i avtalet och säljaren har redan sagt att det nog går bra. Teamet har två veckor kvar till en deadline med vite.', opts:[
      {n:'Säga ja så att kunden är nöjd, och jobba övertid för att hinna', v:'bad', why:'Du köper nöjdhet nu med kvalitet, hälsa och risk för vite senare. Nästa önskemål blir svårare att avslå.'},
      {n:'Säga ja till att ta emot önskemålet, visa vad det kostar i tid och vad som skulle få vika, och låta produktägaren prioritera om', v:'best', why:'Kunden ser avvägningen i stället för ett nej, och scope och deadline hålls ihop. Det kräver ett tydligt ägarskap för prioritering och några obekväma samtal.'},
      {n:'Säga blankt nej och hänvisa till avtalet', v:'ok', why:'Skyddar deadline och är ibland rätt, men sätter relationen på spel och kan missa en verkligt viktig förändring. Bättre om det följs av ett erbjudande om att ta det i nästa leverans.'}
    ], lesson:'Säg inte bara nej: gör priset synligt och låt rätt person välja vad som får vika.' },

    { q:'Ett bolag har fyra team och vill bygga en produkt med frontend, backend, data och integrationer. Arkitekten ritar en uppdelning efter tekniska lager, ett team per lager. Funktioner kräver ofta ändringar i alla fyra teamen.', opts:[
      {n:'Behålla lagerteamen och införa mer samordning med ett stort planeringsmöte varje månad', v:'bad', why:'Organisationen speglar lagerarkitekturen (Conways lag), så varje funktion blir en koordinerad kö mellan team. Mer samordning är ett plåster på uppdelningen.'},
      {n:'Dela upp efter affärsområde så att varje team äger en funktion från gränssnitt till data, med en liten plattformsgrupp för det gemensamma', v:'best', why:'Beroendena flyttas inom teamen så att leveranser behöver färre överlämningar. Du betalar med viss dubblering och krav på bredare kompetens i varje team.'},
      {n:'Slå ihop alla till ett enda team på tjugo personer', v:'ok', why:'Tar bort överlämningarna men skapar ett stort team med dålig kommunikation och beslutströghet. Gruppstorleken blir då nästa problem.'}
    ], lesson:'System speglar organisationen: forma teamen efter de leveranser du vill ha.' },

    { q:'En tjänst har kört stabilt i flera år och teamet av två personer använder den i ett nischat internt flöde. En ny kollega vill dela upp den i tolv mikrotjänster för att den är en monolit och det är modernt.', opts:[
      {n:'Dela upp i tolv mikrotjänster med egna databaser och en tjänstenät-lösning', v:'bad', why:'Två personer får drift, nätverksfel, distribuerade transaktioner och observerbarhet för tolv delar utan att ha problemet som uppdelningen löser. Hypen driver beslutet, inte ett behov.'},
      {n:'Behålla monoliten, hålla koden modulär och dela ut en del först när ett verkligt behov uppstår', v:'best', why:'Låg driftkostnad och enkel utveckling för två personer. Du får bli arg på modulgränserna senare om kraven förändras, men en tydligt modulär kod är enkel att dela då.'},
      {n:'Dela ut bara den modul som skalar annorlunda till en egen tjänst', v:'ok', why:'Rimligt om det finns ett verkligt skalningsskäl, men utan mätningar flyttar du bara komplexitet. Det är ett steg, inte ett mål.'}
    ], lesson:'Dela upp system när det finns en smärta som uppdelningen löser, inte för att arkitekturen ska se modern ut.' }
  ]}
);
