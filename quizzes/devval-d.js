// Avvägningar: Systemdesign. Ett påhittat Zorbia-scenario (bokningsappen Färjeplatsen) som växer
// från några få användare till en miljon. Tumregel: börja enkelt, lägg bara till en låda när du kan
// säga vilket problem den löser.
(window.DEVVAL ||= []).push(
  { id:'dv-systemdesign', name:'Systemdesign: vilken låda behövs?', icon:'🏗️', desc:'Färjeplatsen, appen för att boka Zorbias färjor, växer från en handfull användare till en miljon. Vid varje steg: vilken låda behövs, och vilken är för tidig?', cases:[
    { q:'Färjeplatsen startar. Ett tiotal hamnvärdar på Fruktön ska testa att boka platser under en månad.', opts:[
      {n:'En server och en databas', v:'best', why:'Klient, server, databas räcker gott. Det är billigt, lätt att förstå och lätt att ändra när ni lär er vad som behövs.'},
      {n:'Mikrotjänster, meddelandekö, cache och sharding från dag ett', v:'bad', why:'Varje låda kostar drift och felsökning. Ni kan inte säga vilket problem någon av dem löser än.'},
      {n:'En server utan databas, bokningar i en textfil', v:'ok', why:'Fungerar för en demo, men en databas kostar nästan inget extra och klarar samtidiga skrivningar mycket bättre.'}
    ], lesson:'Börja enkelt. Lägg bara till en låda när du kan säga vilket problem den löser.' },

    { q:'Appen ska prata med servern. Teamet diskuterar hur mobilappen ska hämta tidtabellen och skicka bokningar.', opts:[
      {n:'Ett tydligt API över HTTP: GET för att läsa tidtabellen, POST för att skapa en bokning', v:'best', why:'Ett API är ett avtal mellan klient och server. Vanliga HTTP-förfrågningar är enkla att testa och förstå.'},
      {n:'Låt appen ansluta direkt till databasen', v:'bad', why:'Då ligger databasens lösenord i varje telefon och ni kan aldrig ändra tabellerna utan att knäcka gamla appar.'},
      {n:'En egen binär protokolldesign för att spara bytes', v:'ok', why:'Kan bli snabbt, men ni förlorar standardverktyg och felsökning. Vinsten syns inte förrän skalan är mycket större.'}
    ], lesson:'Klienten pratar med servern via ett API. Servern är den enda som pratar med databasen.' },

    { q:'Alla hamnar på Zorbia börjar använda appen. Servern når hög CPU på morgnarna. Ni har en dag på er.', opts:[
      {n:'Byt till en större server (vertikal skalning)', v:'best', why:'Snabbaste lösningen som inte kräver kodändring. Taket är långt bort än.'},
      {n:'Bygg om till tio servrar med lastbalanserare på en dag', v:'ok', why:'Rätt riktning på sikt, men det kräver att servrarna är tillståndslösa. Det hinns knappast på en dag.'},
      {n:'Inför sharding av databasen', v:'bad', why:'Problemet är serverns CPU, inte databasen. Fel låda för symptomet.'}
    ], lesson:'Mät var flaskhalsen sitter innan du väljer låda. Vertikal skalning är ofta ett bra första steg.' },

    { q:'Den största servern räcker inte längre. Dessutom stannar allt när den enda servern startas om vid uppdateringar.', opts:[
      {n:'Flera servrar bakom en lastbalanserare', v:'best', why:'Horisontell skalning ger både mer kapacitet och redundans: en server kan startas om medan de andra tar trafiken.'},
      {n:'Uppdatera bara mitt i natten', v:'ok', why:'Minskar besväret, men löser inte kapacitetsproblemet och ni är fortfarande sårbara när servern kraschar.'},
      {n:'Lägg en cache framför databasen', v:'bad', why:'Problemet är appservern, inte databasen. En cache hjälper inte när servern själv är full eller nere.'}
    ], lesson:'Horisontell skalning ger både mer kapacitet och mindre sårbarhet.' },

    { q:'Med tre servrar loggas kunder ut slumpvis, och kundkorgen försvinner ibland.', opts:[
      {n:'Gör servrarna tillståndslösa och lägg sessionerna i en delad sessionslagring', v:'best', why:'Då kan vilken server som helst svara på vilken förfrågan som helst, och servrar kan läggas till eller tas bort fritt.'},
      {n:'Sticky sessions: lastbalanseraren skickar samma kund till samma server', v:'ok', why:'Fungerar snabbt, men när den servern går ner försvinner kundens session, och lasten blir ojämn.'},
      {n:'Gå tillbaka till en enda server', v:'bad', why:'Ni byter ett problem mot det gamla kapacitetsproblemet.'}
    ], lesson:'Tillståndslösa servrar plus delad sessionslagring gör servrarna utbytbara.' },

    { q:'En av servrarna hänger sig ibland, och då får var tredje kund fel tills någon märker det.', opts:[
      {n:'Låt lastbalanseraren göra hälsokontroller och plocka bort servrar som inte svarar', v:'best', why:'Round robin skickar blint. Hälsokontrollen gör att trafiken bara går till servrar som lever.'},
      {n:'Be supporten starta om servern när kunder ringer', v:'bad', why:'Kunderna blir larmet. Det tar lång tid och mänskliga ingrepp skalar inte.'},
      {n:'Lägg till fler servrar så att felet drabbar en mindre andel', v:'ok', why:'Minskar andelen fel men tar inte bort dem. En hälsokontroll löser själva problemet.'}
    ], lesson:'Lastbalanserare utan hälsokontroll skickar trafik även till döda servrar.' },

    { q:'Nu är det databasen som är seg. Att slå upp en bokning på bokningsnummer tar sekunder, och databasen läser hela tabellen varje gång.', opts:[
      {n:'Lägg ett index på bokningsnumret', v:'best', why:'En full tabellskanning blir ett snabbt uppslag i ett B-träd. Billigt, och det första man ska kolla.'},
      {n:'Inför läsrepliker', v:'ok', why:'Sprider lasten, men varje replik gör fortfarande samma långsamma skanning. Ni betalar för fler maskiner i stället för att laga frågan.'},
      {n:'Sharda databasen', v:'bad', why:'Stort ingrepp för ett problem som ett index löser på några minuter.'}
    ], lesson:'Laga den långsamma frågan först. Index är billigt, sharding är dyrt.' },

    { q:'Tidtabellen läses enormt ofta men ändras en gång i veckan. Databasen svarar på samma fråga om och om igen.', opts:[
      {n:'Cache-aside: kolla cachen först, vid miss läs databasen och spara svaret med en TTL', v:'best', why:'De flesta läsningar blir cacheträffar. Ni väljer själva hur inaktuell tidtabellen får vara, och invaliderar när den ändras.'},
      {n:'Cacha allt, även lediga platser och betalstatus, med lång TTL', v:'bad', why:'Lediga platser ändras hela tiden. Inaktuell data där leder till dubbelbokningar och arga kunder.'},
      {n:'Köp en större databasserver', v:'ok', why:'Hjälper en tid, men ni betalar för att räkna fram samma svar gång på gång.'}
    ], lesson:'Cacha det som läses ofta och ändras sällan. Bestäm vad som får vara inaktuellt.' },

    { q:'Cachen hjälper, men bokningssidorna läser fortfarande mycket från databasen. Skrivningarna är få jämfört med läsningarna.', opts:[
      {n:'Läsrepliker för läsningar, alla skrivningar till primären', v:'best', why:'Passar ett läsintensivt system. Tänk på replikeringsfördröjning: läs från primären direkt efter kundens egen bokning (read-your-writes).'},
      {n:'Läsrepliker, och skriv bokningar till vilken replik som helst', v:'bad', why:'Skrivningar till flera kopior samtidigt ger konflikter och dubbelbokningar. Bara primären tar emot skrivningar.'},
      {n:'Sharding', v:'ok', why:'Fungerar, men är mycket mer komplext. Repliker räcker när det är läsningarna som är problemet.'}
    ], lesson:'Kolla läs/skriv-förhållandet. Mest läsning: repliker. Mest skrivning: då först sharding.' },

    { q:'En kund bokar en hytt, laddar om direkt och ser ingen bokning. Den finns, men sidan läste från en replik.', opts:[
      {n:'Läs från primären en kort stund efter kundens egen skrivning (read-your-writes)', v:'best', why:'Kunden ser alltid sina egna ändringar, medan alla andra läsningar fortfarande går till repliker.'},
      {n:'Ta bort replikerna', v:'bad', why:'Ni kastar bort kapaciteten för ett problem som har en riktad lösning.'},
      {n:'Visa en text: "Det kan ta en stund innan din bokning syns"', v:'ok', why:'Ärligt, men skapar oro och fler supportsamtal. Bättre att laga det tekniskt.'}
    ], lesson:'Repliker är eventuellt konsistenta. Avgör var det spelar roll och lös just där.' },

    { q:'Hyttbilder och biljett-PDF:er sparas i databasen, som växer snabbt. Kunder på Ytteröarna väntar länge på bilderna.', opts:[
      {n:'Filer i objektlagring, databasen sparar bara adressen, ett CDN framför', v:'best', why:'Objektlagring är byggd för stora filer. CDN:et serverar från edge-servrar nära kunden och avlastar origin.'},
      {n:'Spara bilderna på appservrarnas diskar', v:'bad', why:'Bryter tillståndslösheten: bilden finns bara på en server. Och avståndet till Ytteröarna är detsamma.'},
      {n:'Bara objektlagring, inget CDN', v:'ok', why:'Löser databasproblemet men inte avståndet. Bra steg ett om Ytteröarna är få.'}
    ], lesson:'Stora filer hör hemma i objektlagring. Långa avstånd löses med CDN.' },

    { q:'Bokningsknappen tar lång tid eftersom servern skickar mejl och bygger PDF innan den svarar.', opts:[
      {n:'Lägg mejl och PDF i en meddelandekö som workers betar av; svara kunden direkt', v:'best', why:'Kunden väntar bara på det som måste vara klart. Kön jämnar ut toppar, och jobb som felar hamnar i en dead letter-kö.'},
      {n:'Gör mejlutskicket i en ny tråd på servern utan kö', v:'ok', why:'Snabbare svar, men om servern startas om försvinner jobben spårlöst.'},
      {n:'Strunta i bekräftelsemejl', v:'bad', why:'Kunden behöver kvittot. Ni tar bort funktion i stället för att laga designen.'}
    ], lesson:'Det som inte måste ske medan kunden väntar kan läggas i en kö.' },

    { q:'Kön levererar minst en gång. Ibland får kunder två biljetter, och en kund debiterades två gånger efter att ha tryckt på Betala två gånger.', opts:[
      {n:'Gör operationerna idempotenta: en idempotensnyckel per betalning, upsert med unik begränsning för biljetter', v:'best', why:'Samma förfrågan kan komma flera gånger men utförs bara en gång. Det är det enda som håller när nät och köer gör om saker.'},
      {n:'Byt till en kö som lovar "exakt en gång"', v:'ok', why:'Minskar problemet inuti kön, men inte dubbelklick eller omförsök från klienten. Idempotens behövs ändå.'},
      {n:'Inaktivera knappen efter första klicket och lita på det', v:'bad', why:'Hjälper mot dubbelklick i just den vyn, men inte mot omförsök från nätet eller kön.'}
    ], lesson:'Räkna med att saker händer två gånger. Gör dem idempotenta.' },

    { q:'Färjeplatsen har nu hundratusentals användare. En biljettförmedlare kör ett skript som frågar efter lediga platser hela tiden, och alla andra blir långsamma.', opts:[
      {n:'Rate limiting per klient med token bucket; över gränsen svarar servern 429', v:'best', why:'Varje klient får en rättvis andel. Skriptet får sakta ner, vanliga kunder märker inget.'},
      {n:'Fler servrar så att skriptet ryms', v:'ok', why:'Fungerar en tid, men ni betalar för en enda klients beteende och nästa skript kan vara större.'},
      {n:'Blockera hela förmedlarens nät permanent', v:'bad', why:'Trubbigt: ni stänger ute riktiga kunder och partners i stället för att sätta en gräns.'}
    ], lesson:'Skydda delade resurser med gränser per klient.' },

    { q:'Betaltjänsten blir långsam. Färjeplatsens servrar väntar på den utan gräns, klienterna försöker igen direkt, och snart svarar inte ens inloggningen.', opts:[
      {n:'Timeouts, omförsök med exponentiell backoff och jitter, och en circuit breaker runt betaltjänsten', v:'best', why:'Timeouts frigör resurser, backoff och jitter stoppar retry-stormen, och circuit breakern bryter kaskadfelet medan resten av appen fungerar (graceful degradation).'},
      {n:'Försök igen snabbare och oftare tills betaltjänsten svarar', v:'bad', why:'Det är precis så en retry-storm uppstår: ni sänker en redan överbelastad tjänst.'},
      {n:'Bara längre timeouts', v:'ok', why:'Färre falska fel, men fler trådar fastnar i väntan. Kaskadfelet kommer ändå, bara lite senare.'}
    ], lesson:'Ett långsamt beroende får inte ta med sig hela systemet. Sätt gränser och bryt kedjan.' },

    { q:'Färjeplatsen har en miljon användare. Bokningarna får inte längre plats i en databas, och skrivningarna är för många för primären.', opts:[
      {n:'Sharda på kund-id med konsistent hashning', v:'best', why:'Kund-id sprider lasten jämnt och håller ihop varje kunds data. Konsistent hashning gör resharding billigare när fler shards behövs.'},
      {n:'Sharda på avgångshamn', v:'bad', why:'Huvudhamnen tar största delen av trafiken och blir en hot spot medan de andra shardsen står tomma.'},
      {n:'Fler läsrepliker', v:'ok', why:'Hjälper läsningar, men problemet är nu skrivningar och datamängd. Repliker räcker inte längre.'}
    ], lesson:'Sharding är sista utvägen, och shard-nyckeln avgör om lasten sprids eller samlas.' },

    { q:'Kunderna klagar på att appen ibland är seg, men instrumentpanelen visar en fin medelsvarstid. Ni vet inte var tiden går.', opts:[
      {n:'Mät de fyra gyllene signalerna (latens som P99, trafik, fel, mättnad) och lägg till loggar och spårning', v:'best', why:'P99 visar vad de långsammaste upplever, mättnad varnar innan något tar slut, och spårning visar vilken tjänst som är seg.'},
      {n:'Lägg till en cache överallt för säkerhets skull', v:'bad', why:'Ni lägger till en låda utan att veta vilket problem den ska lösa, och får inaktuell data på köpet.'},
      {n:'Bara mer loggning', v:'ok', why:'Loggar hjälper att förstå en enskild händelse, men utan mätvärden ser ni inte mönstret och utan spårning inte vägen.'}
    ], lesson:'Du kan inte laga det du inte ser. Övervaka innan du gissar.' },

    { q:'Teamet ska designa nästa Zorbia-tjänst, en app för att beställa från fruktmarknaden, och står framför en blank whiteboard. Var börjar ni?', opts:[
      {n:'Ställ fem frågor först: Vad ska tjänsten göra? Hur många och hur ofta? Läses det mest eller skrivs det mest? Vad får vara lite gammalt? Vad händer när en del går sönder?', v:'best', why:'Svaren avgör vilka lådor som behövs. Utan dem ritar ni lådor som inte löser något.'},
      {n:'Rita direkt samma diagram som Färjeplatsen har i dag', v:'bad', why:'Färjeplatsens lådor kom till för Färjeplatsens problem. En ny tjänst med andra krav behöver kanske hälften.'},
      {n:'Börja med en server och en databas och se vad som händer', v:'ok', why:'Bra instinkt att börja enkelt, men utan att ha frågat om krav och skala vet ni inte när ni måste växa.'}
    ], lesson:'Börja med frågorna: krav, skala, läs/skriv, vad som får vara inaktuellt och vad som händer vid fel. Lådorna kommer sedan.' },
  ] }
);
