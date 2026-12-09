// Fulknep, del 3: vardagsknep i butik och app, fler felslut, statistik, social påverkan, bedrägerier och desinformation.
// Kompakt format: varje korg = [id, namn, ikon, definition, var det dyker upp, [[påstående, förklaring], ...]]. Påhittade världar och varumärken.
(() => {
  const t = (window.TRACKS || []).find(x => x.id === 'fulknep'); if (!t) return;
  const mk = (id, name, icon, desc, rows) => ({
    id, speed: 0.35, name, icon, desc, defTitle: 'Vad betyder knepen? (definition och var de är vanliga)',
    baskets: rows.map(r => ({ id: r[0], name: r[1], icon: r[2], def: r[3], where: r[4] })),
    items: rows.flatMap(r => r[5].map(x => ({ n: x[0], e: r[2], b: r[0], why: x[1] }))),
  });
  const add = (...s) => s.forEach(x => { if (!t.sets.some(y => y.id === x.id)) t.sets.push(x); });

  add(
  mk('prisknep', 'Prisknep i butiken', '🏷️', 'Hur priser och erbjudanden formas för att du ska uppfatta dem som bättre än de är. Sortera efter knep.', [
    ['ankring', 'Ankring', '⚓', 'Ett högt första tal (ett "ordinarie pris") sätter ribban, så att nästa pris känns som en bra affär.', 'prislappar, förhandlingar och menyer', [
      ['Snigelskor: "Ord. pris 4 000 kr – nu 1 500 kr!" (ingen har någonsin sålt dem för 4 000)', 'Ankring: det höga talet får 1 500 att kännas billigt.'],
      ['Första budet på bilen är 90 000 kr, så att 70 000 känns som en kompromiss.', 'Ankring: första siffran styr vad som känns rimligt. Ta reda på marknadspriset först.']]],
    ['lockvara', 'Lockvara och lockbete', '🪤', 'En attraktiv vara (ofta slut eller bara i få exemplar) lockar in dig, sedan erbjuds något dyrare.', 'butiksannonser, bilhandlare och resor', [
      ['Annons: "Tv för 990 kr!" I butiken finns bara en kvar, och säljaren visar en för 4 990.', 'Lockvara: den billiga varan fanns bara för att få in dig.'],
      ['Hotellrum "från 199 kr" är slut vid bokningen, men ett för 899 kr finns kvar.', 'Lockvara: priset i annonsen var aldrig verkligt tillgängligt.']]],
    ['knapphet', 'Falsk knapphet', '⏳', 'Man får det att se ut som att något snart tar slut, så att du köper utan att tänka.', 'bokningssajter och webbutiker', [
      ['"Bara 2 kvar i lager!" visas på alla produkter, hela året.', 'Falsk knapphet: när varningen alltid syns är den ett säljknep.'],
      ['"7 personer tittar på det här rummet just nu!"', 'Falsk knapphet: siffran går inte att kontrollera och är ofta påhittad.']]],
    ['nior', 'Priser som slutar på 9', '9️⃣', 'Ett pris som 299 kr uppfattas som mycket lägre än 300 kr eftersom vi läser första siffran.', 'butiker, menyer och webbshoppar', [
      ['Snigelkaffe kostar 4,99 zorb – inte 5 zorb.', 'Prisknep: första siffran tar över, så 4,99 känns som "fyra och något".'],
      ['Soffan kostar 9 990 kr och inte 10 000 kr.', 'Prisknep: skillnaden är tio kronor men upplevs som mycket större.']]],
    ['dold', 'Dold avgift (drip pricing)', '💧', 'Ett lågt pris visas först, och avgifter läggs på steg för steg tills du är nästan klar.', 'biljetter, hotell och leveranser', [
      ['Konsertbiljett "250 kr". Vid betalning tillkommer serviceavgift, bokningsavgift och leverans: 410 kr.', 'Dold avgift: totalpriset avslöjas för sent. Jämför alltid slutsumman.'],
      ['Hyrbil "99 kr/dag", men obligatorisk städning, tankning och "flygplatsavgift" läggs på i kassan.', 'Dold avgift: det riktiga priset döljs bakom ett lockande grundpris.']]],
    ['rea', 'Falsk rea och jämförelsepris', '🔖', 'Ett "ordinarie pris" höjs eller påhittas så att ett vanligt pris ser ut som en rabatt.', 'rea, black week och outlets', [
      ['Butiken höjer priset veckan före Black Week och sänker sedan "70 % rabatt" till det vanliga.', 'Falsk rea: jämförelsepriset var inte verkligt. Kolla prishistoriken.'],
      ['"Outletpris!" på en tröja som tillverkats bara för outletbutiken.', 'Falsk rea: det finns inget ordinarie pris att jämföra med.']]],
  ]),
  mk('saljare', 'Säljarens psykologi', '🛍️', 'Knep som utnyttjar hur vi tänker om pengar, förlust och vad andra gör.', [
    ['gratis', 'Gratis med haken', '🎁', 'Något "gratis" kräver något annat av dig: uppgifter, ett köp, en bindning eller en tjänst du inte ville ha.', 'erbjudanden, appar och mässor', [
      ['"Gratis present vid köp över 800 kr" gör att du handlar för mer än du tänkt.', 'Gratis med haken: du ger upp pengar, inte ingenting.'],
      ['"Ladda ner vår gratisapp" – som kräver tillgång till dina kontakter och din plats.', 'Gratis med haken: du betalar med personuppgifter.']]],
    ['prenum', 'Prenumerationsfälla', '🪝', 'Det är enkelt att börja och svårt att sluta, ofta med automatisk förnyelse.', 'streaming, gym och digitala tjänster', [
      ['Du tecknade avtal på nätet på 20 sekunder, men uppsägning kräver brev med rekommenderad post.', 'Prenumerationsfälla: skillnaden mellan att börja och sluta är avsiktlig.'],
      ['"Prova gratis i 7 dagar" – därefter dras 299 kr/mån automatiskt.', 'Prenumerationsfälla: många glömmer avsluta. Sätt en påminnelse när du startar.']]],
    ['forlust', 'Förlustaversion', '🧊', 'Vi ogillar att förlora något mer än vi gillar att vinna något lika stort, och säljare använder det.', 'provperioder, bonuspoäng och "missa inte"', [
      ['Efter 30 dagars gratis provperiod känns det som att "förlora" något du redan har att avsluta.', 'Förlustaversion: du känner ägande innan du köpt.'],
      ['"Dina 400 poäng försvinner i morgon!"', 'Förlustaversion: rädsla för att förlora driver till köp du inte planerat.']]],
    ['socialt', 'Social bevisföring', '👥', 'Vi tolkar att många andra gör något som att det är rätt val.', 'webbshoppar, appar och restauranger', [
      ['"12 000 nöjda kunder har redan valt Snigelpaketet."', 'Social bevisföring: ett antal är inte detsamma som kvalitet.'],
      ['Restaurangen har kö utanför och du antar att maten är bra – men kön är arrangerad.', 'Social bevisföring: andras beteende är en genväg som kan iscensättas.']]],
    ['brådska', 'Falsk brådska', '🚨', 'En tidsgräns som är konstruerad eller förnyas ständigt för att stoppa jämförelser.', 'webbshoppar och telefonförsäljning', [
      ['Nedräkningsklocka: "Erbjudandet går ut om 09:59" – och startar om vid omladdning.', 'Falsk brådska: klockan är ett knep. Äkta erbjudanden går att kontrollera.'],
      ['"Ring inom en timme för att få rabatten!"', 'Falsk brådska: en seriös säljare tål att du tänker över det.']]],
    ['paket', 'Paketpris och bundling', '📦', 'Flera varor säljs ihop så att du inte kan se vad varje del kostar eller får köpa sådant du inte vill ha.', 'mobilabonnemang, bilar och tv-paket', [
      ['Tv-paketet innehåller 80 kanaler du aldrig tittar på, men enskilda kanaler går inte att köpa.', 'Bundling: paketet döljer vad det du vill ha kostar.'],
      ['Bilens "komfortpaket" för 15 000 kr är det enda sättet att få bakkameran.', 'Bundling: du betalar för tillval du inte ville ha.']]],
  ]),
  mk('glansbild', 'Glansbilder och småstilt', '🌿', 'Ord och löften som låter bra men säger lite. Sortera efter knepet.', [
    ['gront', 'Greenwashing', '🌱', 'Något målas upp som miljövänligt utan att leva upp till det, eller en liten del lyfts fram för att dölja resten.', 'reklam, förpackningar och företagsrapporter', [
      ['Ett oljebolag visar vindkraftverk i reklamen, men 98 % av verksamheten är olja.', 'Greenwashing: en liten gren används som fasad.'],
      ['"Klimatneutral produkt" – genom kompensation som ingen kan granska.', 'Greenwashing: ordet låter exakt men betyder lite. Be om underlag och certifiering.']]],
    ['uppto', '"Upp till" och "från"', '📉', 'Det högsta (eller lägsta) värdet lyfts fram, fast få når det.', 'rea, löner och internetabonnemang', [
      ['"Upp till 70 % rabatt!" – på tre produkter. Resten har 10 %.', '"Upp till": det bästa fallet visas, inte det vanliga.'],
      ['"Bredband med hastighet upp till 1000 Mbit/s" – du får oftast 150.', '"Upp till": kolla vad som är typiskt, inte maxvärdet.']]],
    ['halsotvatt', 'Hälsotvätt', '🥗', 'En produkt får en hälsosam framtoning med ord och bilder fast innehållet inte är särskilt nyttigt.', 'livsmedel och kosttillskott', [
      ['"Naturligt, utan tillsatt socker!" på en juice med 40 g fruktsocker per flaska.', 'Hälsotvätt: ett löfte lyfts fram, det viktiga lämnas ute.'],
      ['Chokladkulor med "protein" i stora bokstäver och 25 g socker på baksidan.', 'Hälsotvätt: läs innehållsdeklarationen, inte framsidan.']]],
    ['superl', 'Tomma superlativ', '🏆', 'Ord som "bäst" eller "världens mest" utan att jämföras med något eller vara mätbara.', 'reklam och slogans', [
      ['"Världens godaste snigelchips."', 'Tomma superlativ: ingen mätning, ingen jämförelse.'],
      ['"Nr 1 i Zorbia!" (på en produkt i en nischkategori med tre varumärken)', 'Tomma superlativ: kategorin är vald för att låta stor.']]],
    ['stil', 'Liten stil', '🔍', 'Det viktigaste villkoret göms i liten text, långa avtal eller efter en stjärna.', 'avtal, annonser och appar', [
      ['"Nollränta*" med en asterisk. Där står att räntan blir 29 % efter tre månader.', 'Liten stil: det som ändrar affären står där ingen läser.'],
      ['Ett 40 sidor långt villkor "godkänns" med ett klick.', 'Liten stil: längd och språk gör att ingen läser. Leta efter avgifter och uppsägning.']]],
    ['bete', 'Bait and switch', '🎣', 'Du lockas med ett erbjudande som sedan byts mot något sämre.', 'hantverkare, nätshoppar och resor', [
      ['Annonsen: "Takbyte för 20 000 kr." Efter besöket upptäcker firman "dolda skador" och landar på 70 000.', 'Bait and switch: lockerbjudandet var bara en ingång.'],
      ['Du beställer en modell och får en "likvärdig" men billigare.', 'Bait and switch: ersättningen gynnar säljaren.']]],
  ]),
  mk('morka', 'Mörka mönster i appar', '🕳️', 'Design som lurar dig att göra sådant du inte tänkt, i appar och på webbplatser.', [
    ['confirm', 'Confirmshaming', '😔', 'Knappen för att tacka nej är formulerad så att du känner skam.', 'nyhetsbrev, popups och appar', [
      ['Popup: [Ja, jag vill spara pengar] / [Nej, jag gillar att betala för mycket].', 'Confirmshaming: nej-valet formuleras för att göra dig generad.'],
      ['"Nej tack, jag bryr mig inte om min hälsa."', 'Confirmshaming: skammen ersätter ett rakt val.']]],
    ['fylld', 'Förifyllda rutor och dold avmarkering', '☑️', 'Det mindre fördelaktiga valet är redan ikryssat, eller att avstå kräver att du hittar en dold ruta.', 'betalning, bokning och reseförsäkring', [
      ['Vid flygbokningen är "Avbeställningsskydd 249 kr" redan ikryssat.', 'Förifylld ruta: tröghet gör att många låter den vara.'],
      ['"Jag vill inte få erbjudanden" står med liten grå text under en stor grön knapp.', 'Dold avmarkering: designen gör att du missar valet.']]],
    ['scroll', 'Oändlig scroll och autoplay', '♾️', 'Flödet har inget slut och nästa avsnitt startar automatiskt, så att du aldrig hinner välja att sluta.', 'sociala medier och streaming', [
      ['Appen laddar nytt innehåll så fort du når botten, och det finns aldrig någon slutpunkt.', 'Oändlig scroll: avsaknad av naturligt stopp ökar skärmtiden.'],
      ['Nästa avsnitt startar efter 5 sekunder om du inte avbryter.', 'Autoplay: den lata standarden är att fortsätta.']]],
    ['notis', 'Notiser som lockbete', '🔔', 'Aviseringar utformas för att dra tillbaka dig, ofta med påhittad brådska eller social press.', 'sociala appar och spel', [
      ['"Anna har skrivit något nytt!" – men det är bara en rekommendation.', 'Notislockbete: sociala signaler används för att få dig att öppna appen.'],
      ['"Din snigelfarm lider! Kom tillbaka."', 'Notislockbete: skuld och oro som krok.']]],
    ['cookie', 'Cookie-trick', '🍪', '"Godkänn alla" är stort och enkelt, men att välja bort kräver många klick och dolda inställningar.', 'webbplatser och appar', [
      ['Cookiebanner: en grön knapp "Godkänn alla" och en liten länk "Hantera inställningar" med 40 reglage.', 'Cookie-trick: asymmetrin är byggd för att du ska ge upp.'],
      ['Nej-knappen finns, men bara efter att du klickat dig genom fyra sidor.', 'Cookie-trick: friktion gör att du accepterar.']]],
    ['falskrec', 'Falska recensioner', '⭐', 'Betalda, påhittade eller utvalda omdömen ger intryck av genuin kundnöjdhet.', 'webbshoppar, appbutiker och hotellsajter', [
      ['Hundratals femstjärniga omdömen kom samma dag med liknande formuleringar.', 'Falska recensioner: mönstret avslöjar köpta omdömen.'],
      ['Bolaget raderar alla recensioner under 4 stjärnor.', 'Falska recensioner: urvalet är manipulerat. Läs de medelbra och dåliga omdömena först.']]],
  ]),
  mk('felslut2', 'Fler felslut', '🧩', 'Fler logiska fel som återkommer i debatter och på nätet.', [
    ['sharp', 'Texas sharpshooter', '🎯', 'Man hittar ett mönster i redan insamlade data och ritar sedan måltavlan runt det som råkade träffas.', 'statistik, hälsoråd och konspirationsteorier', [
      ['"Tre av fyra snigelbönder i byn Mudd blev sjuka – något måste finnas i Mudd!" (men det finns tusen byar)', 'Sharpshooter: med tillräckligt många byar finns alltid ett kluster av en slump.'],
      ['Man letar likheter mellan olycksdagar tills man hittar en och kallar den orsaken.', 'Sharpshooter: hypotesen skapades efter datan, inte före.']]],
    ['gish', 'Gishgalopp', '🏇', 'Många snabba påståenden på kort tid, så att motparten inte hinner bemöta alla.', 'debatter och poddar', [
      ['Debattören ger 20 påståenden på tre minuter. Motparten hinner svara på två.', 'Gishgalopp: mängd ersätter kvalitet. Be att få ta ett påstående i taget.'],
      ['"Och dessutom, och därtill, och vad med X, Y, Z..."', 'Gishgalopp: du hinner aldrig granska något, och tystnad tolkas som att det stämmer.']]],
    ['tuquoque', 'Tu quoque', '🔁', '"Du också": man avfärdar kritik med att kritikern själv gjort eller gör samma sak.', 'föräldrar–barn, politik och arbetsplatser', [
      ['"Du säger att jag ska äta nyttigare, men du äter ju själv godis." (Därför är rådet fel.)', 'Tu quoque: att någon är hycklare gör inte rådet fel.'],
      ['"Du kritiserar vår miljöpolitik men har själv flugit."', 'Tu quoque: kritiken ska bedömas på sina skäl.']]],
    ['rodsill', 'Rödsill', '🐟', 'En avledande detalj dras in för att ta bort uppmärksamheten från den egentliga frågan.', 'debatter och utfrågningar', [
      ['Fråga: "Varför ökar köerna?" Svar: "Vet du hur många nya cyklar vi köpt in?"', 'Rödsill: svaret byter ämne utan att bemöta frågan.'],
      ['När ordföranden ställs mot väggen tar hon upp en gammal tvist om parkeringen.', 'Rödsill: ett annat ämne dras in för att styra bort från det obekväma.']]],
    ['natur', 'Appell till naturen', '🌳', 'Något sägs vara bra för att det är "naturligt" eller dåligt för att det är "onaturligt".', 'hälsoprodukter och mat', [
      ['"Det här örtmedlet är helt naturligt, så det kan inte skada." (Många giftiga växter är naturliga.)', 'Appell till naturen: naturligt är inte samma sak som ofarligt.'],
      ['"Vaccin är onaturliga och därför dåliga."', 'Appell till naturen: många farliga saker är naturliga, många hjälpsamma är konstgjorda.']]],
    ['anekdot', 'Anekdot som bevis', '🗣️', 'Ett enskilt exempel eller en berättelse används som bevis för en allmän regel.', 'hälsoråd, recensioner och diskussioner', [
      ['"Min farbror rökte hela livet och blev 95 – så rökning är inte farligt."', 'Anekdot: ett enskilt fall säger inget om risker i stort.'],
      ['"Jag åkte buss och blev sjuk, så bussarna sprider sjukdom."', 'Anekdot: ett fall räcker inte för en generell slutsats.']]],
  ]),
  mk('statknep', 'Siffror som lurar', '📊', 'Siffror och diagram som ser objektiva ut men har vinklats.', [
    ['yaxel', 'Stympad y-axel', '📈', 'Diagrammets axel börjar inte vid noll, så små skillnader ser enorma ut.', 'diagram i reklam, nyheter och presentationer', [
      ['Stapeldiagram för snigelhastighet: axeln går från 49 till 51, och skillnaden ser enorm ut.', 'Stympad axel: titta alltid på var axeln börjar.'],
      ['Linjediagram över pris där y-axeln zoomats in så att en 2 %-höjning ser ut som ett rusande pris.', 'Stympad axel: skalan är vald för effekt.']]],
    ['medel', 'Medelvärde i stället för median', '🧮', 'Några extremvärden drar upp medelvärdet så att det inte visar vad en typisk person har.', 'löner, förmögenheter och priser', [
      ['"Medellönen i firman är 90 000 kr" – VD tjänar 1 miljon och de andra 30 000.', 'Medelvärde vs median: extremvärden gör snittet missvisande. Fråga efter medianen.'],
      ['"Snittföretaget har 500 anställda" – ett jätteföretag drar upp talet.', 'Medelvärde vs median: det vanliga fallet syns inte.']]],
    ['urval', 'Skevt urval', '🥣', 'Datan kommer från en grupp som inte representerar helheten, eller som valt sig själv.', 'enkäter och opinionsmätningar', [
      ['En snabbmatskedja frågar sina stamkunder: "98 % gillar våra burgare."', 'Skevt urval: bara nöjda kunder tillfrågades.'],
      ['Webbpoll på en sajt för sniglar: "92 % tycker att sniglar ska få rösta."', 'Skevt urval: de som svarar är redan intresserade.']]],
    ['relrisk', 'Relativ risk utan basnivå', '🎲', 'Man anger en stor procentuell ökning utan att säga hur liten den ursprungliga risken var.', 'hälsonyheter och reklam', [
      ['"Risken ökar med 100 %!" – från 1 av 100 000 till 2 av 100 000.', 'Relativ vs absolut risk: dubbelt av nästan ingenting är fortfarande nästan ingenting.'],
      ['"50 % färre olyckor" – från 2 till 1 på ett år.', 'Relativ vs absolut risk: be om de verkliga talen.']]],
    ['litet', 'Litet underlag', '🔬', 'En slutsats dras av så få fall att slumpen kan förklara resultatet.', 'produkttester och kampanjer', [
      ['"9 av 10 tandläkare rekommenderar" – efter att ha frågat tio tandläkare vid en mässa.', 'Litet underlag: för få svar för att dra slutsatser.'],
      ['"Efter 3 veckor tappade tre testpersoner 5 kilo – metoden fungerar!"', 'Litet underlag: tre personer räcker inte.']]],
    ['overlev', 'Överlevnadsbias', '🛩️', 'Man tittar bara på dem som klarade sig och missar alla som föll bort.', 'affärsråd, karriärer och historiska exempel', [
      ['"Alla framgångsrika entreprenörer hoppade av skolan – så det är vägen dit." (de som misslyckades syns inte)', 'Överlevnadsbias: de som föll bort ger ingen intervju.'],
      ['"Gamla hus är byggda bättre än nya." (de dåliga revs för länge sedan)', 'Överlevnadsbias: bara de bra husen finns kvar att jämföra.']]],
  ]),
  mk('socialt2', 'Förhandling och påverkan', '🤝', 'Knep som används ansikte mot ansikte, i förhandlingar och relationer.', [
    ['dirk', 'Door-in-the-face', '🚪', 'Man ber först om något stort som du säger nej till, och sedan om något mindre som känns rimligt.', 'insamlingar, försäljning och förhandling', [
      ['Först: "Kan du skänka 5 000 kr i månaden?" Nej. Sedan: "Då kanske 200 kr?"', 'Door-in-the-face: det lilla kravet känns som ett tillmötesgående.'],
      ['Hyresvärden ber om 30 % höjning, men "kompromissar" till 10 %.', 'Door-in-the-face: ett överdrivet första bud får nästa bud att kännas bra.']]],
    ['fit', 'Foot-in-the-door', '🦶', 'Man får dig att säga ja till något litet så att du lättare säger ja till något större.', 'telefonförsäljning och kampanjer', [
      ['Först: "Kan du skriva under att du gillar skogen?" Sedan: "Kan du skänka en slant?"', 'Foot-in-the-door: ditt första ja skapar en känsla av konsekvens.'],
      ['Gratisprovet leder till en samtalsbokning och sedan ett avtal.', 'Foot-in-the-door: små steg gör att du kliver längre än du ville.']]],
    ['gasljus', 'Gaslighting', '💡', 'Någon får dig att tvivla på ditt eget minne eller din uppfattning genom att förneka eller vända på det som hänt.', 'relationer och arbetsplatser', [
      ['"Det där hände aldrig, du hittar på. Du är alldeles för känslig."', 'Gaslighting: du får tvivla på din egen bild av verkligheten. Skriv ner det som sägs.'],
      ['Chefen nekar till ett löfte som gavs på ett möte med vittnen.', 'Gaslighting: förnekande av saker du vet är sanna.']]],
    ['goodbad', 'Good cop / bad cop', '👮', 'En person är hård och en annan mild, så att du tar den milda när det är läge.', 'förhör, förhandling och försäljning', [
      ['Säljare 1 är avvisande. Säljare 2 "hjälper dig i smyg" till ett pris som i själva verket är högt.', 'Good cop/bad cop: kontrasten får det milda erbjudandet att kännas som en tjänst.'],
      ['Chef A kräver 20 % nedskärning, chef B "kämpar" och landar på 10 %.', 'Good cop/bad cop: båda spelar för samma mål.']]],
    ['recip', 'Reciprocitetsfällan', '🎀', 'Du får en liten gåva eller tjänst och känner dig skyldig att ge något tillbaka.', 'mässor, välgörenhet och försäljning', [
      ['Någon sätter en gratis blomma i handen på dig och ber sedan om en gåva.', 'Reciprocitet: skuldkänslan driver fram ett ja. Du får tacka nej och behålla blomman.'],
      ['Säljaren bjuder på kaffe och en rabatt "bara för dig", och väntar sig ett köp.', 'Reciprocitet: den lilla gåvan är en investering.']]],
    ['smicker', 'Smicker', '💐', 'Överdrivet beröm för att sänka din vaksamhet innan en begäran.', 'försäljning, flirt och bedrägerier', [
      ['"Du verkar så smart och erfaren – det här erbjudandet passar bara de insiktsfulla."', 'Smicker: berömmet ska göra det svårt att säga nej.'],
      ['"Bara du kan hjälpa mig med det här, du är den enda jag litar på."', 'Smicker: berömmet öppnar för en begäran.']]],
    ['lowball', 'Lowball', '🔻', 'Du får ett lågt pris att säga ja till, och först när du bestämt dig ändras villkoren.', 'bilhandel och hantverkare', [
      ['Bilen "kostar 80 000". Efter att du tackat ja tillkommer "obligatorisk service" för 12 000.', 'Lowball: när du väl valt är det svårare att backa.'],
      ['Flyttfirman ger en låg offert men höjer priset när lådorna är lastade.', 'Lowball: priset ändras efter att du är bunden.']]],
  ]),
  mk('bedrageri', 'Bedrägerier', '🎣', 'Hur bedragare tar sig in, och vad du ska göra. Sortera efter typ.', [
    ['phishing', 'Phishing', '📧', 'Falska mejl, sms eller sidor som ser ut att komma från bank eller myndighet för att få dig att ge ifrån dig uppgifter.', 'mejl, sms och falska webbsidor', [
      ['Sms: "Ditt paket är försenat – betala 19 kr här: snigel-post.example"', 'Phishing: länken leder till en falsk sida. Gå direkt till avsändarens riktiga sida i stället.'],
      ['Mejl: "Ditt konto spärras om du inte loggar in inom 24 timmar."', 'Phishing: hot och tidspress är klassiska kännetecken.']]],
    ['nigeria', 'Förskottsbedrägeri', '💌', 'Du ska få en stor summa eller ett arv men först betala en "avgift" eller lämna uppgifter.', 'mejl och sociala medier', [
      ['"Du har ärvt 4 miljoner zorb från en släkting du aldrig träffat. Betala 5 000 för att frigöra summan."', 'Förskottsbedrägeri: arvet finns inte, avgiften är bedrägeriet.'],
      ['"Du har vunnit i ett lotteri du inte deltagit i."', 'Förskottsbedrägeri: man kan inte vinna i ett lotteri man inte spelat i.']]],
    ['romans', 'Romansbedrägeri', '💔', 'Någon bygger en känslomässig relation online för att sedan be om pengar.', 'dejtingappar och sociala medier', [
      ['"Jag älskar dig, men min mamma är sjuk och jag behöver 20 000 till behandlingen." (ni har aldrig setts)', 'Romansbedrägeri: relationen bygger på känslor som används för att pressa dig.'],
      ['Personen vill aldrig ses på video, men ber om pengar till en flygbiljett.', 'Romansbedrägeri: skicka aldrig pengar till någon du inte träffat.']]],
    ['faktura', 'Falsk faktura', '🧾', 'En faktura för något du aldrig beställt, eller ett kontonummer som i hemlighet bytts ut.', 'företag, föreningar och privatpersoner', [
      ['Ett företag får en faktura på "domänförnyelse" från ett bolag de aldrig haft kontakt med.', 'Falsk faktura: kontrollera att varan eller tjänsten finns.'],
      ['Ett mejl "från leverantören" meddelar nytt kontonummer inför nästa betalning.', 'Falsk faktura: ring leverantören på ett känt nummer och verifiera.']]],
    ['bankring', 'Telefonbedrägeri', '☎️', 'Någon ringer och utger sig för att vara banken, polisen eller en tekniker och vill att du flyttar pengar eller loggar in.', 'telefonsamtal och sms', [
      ['"Hej, det är din bank. Vi ser konstiga transaktioner – godkänn med din kod så skyddar vi dig."', 'Telefonbedrägeri: banken ber aldrig om koder eller att du flyttar pengar. Lägg på och ring själv.'],
      ['"Jag ringer från datorsupporten. Din dator har virus. Installera det här programmet."', 'Telefonbedrägeri: seriös support ringer inte ur det blå.']]],
    ['invest', 'Investeringsbedrägeri', '🪙', 'Ett lovat högt och säkert avkastning lockar dig att sätta in pengar som försvinner.', 'sociala medier och annonser', [
      ['"Tjäna 30 % på en månad, garanterat! En känd skådespelare gör det också."', 'Investeringsbedrägeri: hög avkastning utan risk finns inte.'],
      ['En "rådgivare" ringer och föreslår att du sätter in pengar i en ny kryptoplattform med snabb vinst.', 'Investeringsbedrägeri: kontrollera om bolaget har tillstånd hos tillsynsmyndigheten.']]],
    ['pyramid', 'Pyramidspel', '🔺', 'Intäkterna kommer från nya som värvas in, inte från en verklig produkt eller verksamhet.', 'nätverk, "affärsmöjligheter" och krypto', [
      ['"Värva fem kompisar som betalar 2 000 var, så får du tillbaka din insats och mer."', 'Pyramidspel: någon måste förlora när det tar slut.'],
      ['"Bli din egen chef!" – men intäkterna kommer mest från nya medlemmars avgifter.', 'Pyramidspel: det finns ingen verklig vara som säljs.']]],
  ]),
  mk('desinfo', 'Desinformation och nätet', '📰', 'Hur falsk eller vinklad information sprids, och varför den fastnar.', [
    ['deepfake', 'Deepfake', '🎭', 'Förfalskad video eller ljud där någons ansikte eller röst är skapad eller förändrad av AI.', 'sociala medier och bedrägerier', [
      ['En video visar zorbiska borgmästaren säga något hon aldrig sagt. Munrörelserna är lite fel.', 'Deepfake: kontrollera källan och om flera pålitliga medier rapporterar samma sak.'],
      ['Ett röstmeddelande från "din chef" ber om en snabb betalning.', 'Deepfake: röster kan klonas. Ring tillbaka på ett känt nummer.']]],
    ['klickbete', 'Klickbete', '🪝', 'En rubrik lovar mer än innehållet för att få dig att klicka.', 'nyhetssajter och sociala medier', [
      ['"Du kommer inte tro vad som hände sedan!" – artikeln handlar om ett nytt bussschema.', 'Klickbete: rubriken skapar nyfikenhet, inte information.'],
      ['"Läkarna hatar henne – tricket som botar allt."', 'Klickbete: överdriven rubrik, inga belägg.']]],
    ['rage', 'Ragebait', '😡', 'Innehåll skapat för att väcka ilska, eftersom upprördhet ger delningar.', 'sociala medier och kommentarsfält', [
      ['Ett inlägg med medveten provokation: "Så här dum är den som röstar på X."', 'Ragebait: reaktionen är målet. Fundera innan du delar.'],
      ['En rubrik med ett "skandalcitat" taget ur sitt sammanhang.', 'Ragebait: ilskan dämpar kritiskt tänkande.']]],
    ['eko', 'Ekokammare', '🔊', 'Du ser mest det du redan tycker, och människor som tycker annorlunda syns sällan.', 'sociala flöden och forum', [
      ['Flödet visar bara inlägg som håller med dig, så du tror att "alla" tycker som du.', 'Ekokammare: algoritmen visar det du redan gillar. Sök aktivt andra källor.'],
      ['Din grupp i appen delar bara åsikter som bekräftar varandra.', 'Ekokammare: oenighet filtreras bort och du blir säkrare utan skäl.']]],
    ['balans', 'Falsk balans', '⚖️', 'Två sidor ges lika mycket utrymme fast bevisen är mycket ojämnt fördelade.', 'debatter och nyhetsinslag', [
      ['I tv-debatten får en enda sniglforskare lika lång tid som 97 forskare, och framstår som lika stark.', 'Falsk balans: lika tid ger intryck av lika styrka.'],
      ['Artikeln: "Vissa säger X, andra Y" utan att nämna att 99 % av studierna stöder X.', 'Falsk balans: neutralt tonläge döljer att läget är ojämnt.']]],
    ['kontext', 'Citat och bild ur sammanhang', '✂️', 'En äkta bild, siffra eller mening används så att den betyder något annat än ursprungligen.', 'sociala medier och nyheter', [
      ['En bild från förra årets översvämning delas som "bild från igår".', 'Ur sammanhang: omvänd bildsökning avslöjar ursprunget.'],
      ['Ett citat klipps så att "Jag är emot våld" blir "Jag är för våld".', 'Ur sammanhang: kontrollera hela citatet.']]],
  ]));
  // Max 6 korgar per set: flytta ut lowball (förhandling) och pyramidspel till ett eget set.
  const g = id => t.sets.find(s => s.id === id), sp = g('socialt2'), bd = g('bedrageri');
  if (sp && bd && !g('fallor')) {
    const pick = (s, bid) => { const i = s.baskets.findIndex(b => b.id === bid); const bk = s.baskets.splice(i, 1)[0]; const its = s.items.filter(x => x.b === bid); s.items = s.items.filter(x => x.b !== bid); return [bk, its]; };
    const a = pick(sp, 'lowball'), b = pick(bd, 'pyramid');
    t.sets.push({ id: 'fallor', speed: 0.35, name: 'Fler fällor', icon: '🪤', desc: 'Två klassiska fällor där villkoren ändras eller pengarna kommer från fel håll.',
      defTitle: 'Vad betyder knepen? (definition och var de är vanliga)', baskets: [a[0], b[0]], items: [...a[1], ...b[1]] });
  }
})();
