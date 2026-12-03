// Spår: Smalltalker – bli vass (och bekväm) på mingel. Prototyp i tre delar, motor: smalltalk.js.
// scenes: situation + vad den andra sa (frivilligt) → välj bästa repliken. q: 'bra' | 'meh' | 'daligt'.
// topics: ämnen → säkert (gron) / beror på (gul) / undvik med okända (rod).
(window.TRACKS ||= []).push({
  id: 'smalltalk', name: 'Smalltalker', icon: '🥂', type: 'smalltalk', group: 'ovrigt',
  scenes: [
    { id: 'kaffe', sit: 'Kaffebordet på en konferens. Ni står båda och väntar på kaffet.', opts: [
      { t: 'Har du hunnit gå på någon dragning i dag som var värd det?', q: 'bra', why: 'Öppen fråga om något ni delar just nu – lätt att svara på och lätt att bygga vidare på.' },
      { t: 'Gillar du kaffe?', q: 'meh', why: 'Snällt men stängt – ja eller nej, och sedan är det tyst igen.' },
      { t: 'Vad tjänar man på ett jobb som ditt?', q: 'daligt', why: 'Pengar är ett av de klassiska ämnena att undvika med någon man precis mött.' },
      { t: 'Jag blev precis befordrad, vill du höra hur det gick till?', q: 'daligt', why: 'Börjar med dig själv i stället för den andra – det känns som en monolog.' } ] },
    { id: 'brollop', sit: 'Mingel på ett bröllop. Du står bredvid någon du inte känner.', opts: [
      { t: 'Hur känner du brudparet?', q: 'bra', why: 'Klassikern: alla har ett svar – och oftast en historia.' },
      { t: 'Fint väder i dag.', q: 'meh', why: 'Ofarligt, men ger inget att bygga vidare på om du inte följer upp.' },
      { t: 'Tror du att de kommer hålla ihop?', q: 'daligt', why: 'Skvaller och negativitet – fel ton på en fest.' },
      { t: 'Maten är väl lite torr?', q: 'daligt', why: 'Att börja med kritik gör att du verkar negativ – och värden kan stå bakom dig.' } ] },
    { id: 'logistik', sit: 'Du frågade vad personen jobbar med.', said: '"Jag jobbar med logistik."', opts: [
      { t: 'Spännande! Vad är det roligaste med det?', q: 'bra', why: 'Öppen och positiv följdfråga – personen får berätta om något den kan.' },
      { t: 'Okej.', q: 'meh', why: 'Samtalet stannar – det är nu din tur att ge en tråd.' },
      { t: 'Låter tråkigt!', q: 'daligt', why: 'Skämtet kan landa fel – det är lätt att uppfatta som en förolämpning.' },
      { t: 'Min kusin jobbar med logistik, han hatar det.', q: 'daligt', why: 'Du kapar samtalet – och med något negativt.' } ] },
    { id: 'japan', sit: 'Ni pratar om semestrar.', said: '"Jag kom precis hem från Japan."', opts: [
      { t: 'Vad överraskade dig mest där?', q: 'bra', why: 'Bjuder in till en historia – mycket roligare att svara på än "var det kul?".' },
      { t: 'Var det kul?', q: 'meh', why: 'Snällt men stängt – "ja, jättekul" och sedan tyst.' },
      { t: 'Jag har också varit i Japan, två gånger faktiskt …', q: 'daligt', why: 'Att trumfa över tar över samtalet. Spara din egen historia till senare.' },
      { t: 'Var det inte väldigt dyrt?', q: 'daligt', why: 'Pengar igen – och lite negativt vinklat.' } ] },
    { id: 'tyst', sit: 'Det har blivit tyst. Tidigare nämnde personen att hon precis flyttat.', opts: [
      { t: 'Du sa att du precis flyttat – hur trivs du på nya stället?', q: 'bra', why: 'Att plocka upp en tidigare tråd visar att du lyssnat. Bästa sättet att bryta tystnad.' },
      { t: 'Så … vad tycker du om regeringen?', q: 'daligt', why: 'Politik med en nästan okänd – risk för konflikt eller obekväm stämning.' },
      { t: 'Mm.', q: 'meh', why: 'Tystnaden fortsätter. Det är ok med korta pauser, men någon behöver ge en ny tråd.' },
      { t: 'Ursäkta, jag måste kolla mobilen.', q: 'daligt', why: 'Mobilen signalerar att du hellre är någon annanstans.' } ] },
    { id: 'avsluta', sit: 'Ni har pratat en stund och du vill gå vidare.', opts: [
      { t: 'Vad roligt att prata med dig! Jag ska hämta lite mat – vi ses!', q: 'bra', why: 'Vänligt, tydligt och med en anledning. Ingen blir lämnad hängande.' },
      { t: '(Du går bara därifrån.)', q: 'daligt', why: 'Det känns som ett avvisande, även om du inte menar det.' },
      { t: 'Jag ser någon viktigare där borta.', q: 'daligt', why: 'Ärligt kanske – men aldrig snällt.' },
      { t: 'Jag måste nog gå på toa.', q: 'meh', why: 'Funkar, men lite tafatt. Avsluta hellre positivt.' } ] },
    { id: 'ingen', sit: 'Någon kommer fram till dig vid buffén.', said: '"Jag känner ingen här."', opts: [
      { t: 'Perfekt, då är vi två! Hur hamnade du här i kväll?', q: 'bra', why: 'Glimten i ögat plus en öppen fråga – ni blir allierade direkt.' },
      { t: 'Inte jag heller.', q: 'meh', why: 'Sant och sympatiskt – men lägg till en fråga så att det inte dör.' },
      { t: 'Konstigt, alla andra verkar känna varandra.', q: 'daligt', why: 'Gör personen mer obekväm, inte mindre.' },
      { t: 'Ok.', q: 'daligt', why: 'Avvisande – personen tog mod till sig att prata med dig.' } ] },
    { id: 'cykel', sit: 'Personen berättar om sin nya hobby.', said: '"Jag har precis börjat cykla till jobbet."', opts: [
      { t: 'Snyggt! Cykeln är faktiskt ett av de energisnålaste färdmedel som finns. Hur lång är din väg?', q: 'bra', why: 'En kort kul fakta plus en fråga tillbaka – kunskap som öppnar, inte föreläser.' },
      { t: 'Coolt.', q: 'meh', why: 'Vänligt men stängt.' },
      { t: 'Visste du att cykeln uppfanns … (fem minuter senare) … och därför är kedjan …', q: 'daligt', why: 'Fakta är guld – men i små doser. Lämna plats för den andra.' },
      { t: 'Är inte det farligt i trafiken?', q: 'meh', why: 'Omtänksamt, men drar samtalet åt det negativa. Fråga hellre om något positivt först.' } ] },
  ],
  topics: [
    ['Vädret', 'gron', 'Klassiskt och ofarligt – bäst som avstamp till något annat.'], ['Resor och semestrar', 'gron', 'Nästan alla har en historia.'],
    ['Mat och restauranger', 'gron', 'Lätt, positivt och alla har åsikter.'], ['Husdjur', 'gron', 'Får de flesta att lysa upp.'],
    ['Serier, filmer och böcker', 'gron', 'Bra – fråga "vad har du sett som var bra?"'], ['Hobbyer', 'gron', 'Låter personen prata om något den gillar.'],
    ['Hur man känner värden', 'gron', 'Perfekt på fester – alla har ett svar.'], ['Kul kuriosa', 'gron', 'Smalltalk-guld – i små doser.'],
    ['Lokala evenemang', 'gron', 'Något ni båda kan ha koll på.'], ['Sport', 'gul', 'Funkar ofta – men kan väcka starka känslor (och alla gillar inte sport).'],
    ['Jobbet', 'gul', 'Bra start, men alla vill inte prata jobb på fritiden.'], ['Barn och familj', 'gul', 'Ofta uppskattat – men känsligt för den som inte har eller vill ha barn.'],
    ['Politik', 'rod', 'Undvik med okända – risk för konflikt.'], ['Religion', 'rod', 'Personligt och laddat för många.'], ['Lön och pengar', 'rod', 'Känsligt och kan uppfattas som påträngande.'],
    ['Sjukdomar och hälsa', 'rod', 'Privat – vänta tills personen själv tar upp det.'], ['Utseende och vikt', 'rod', 'Kommentera aldrig någons kropp.'],
    ['Ex-partners', 'rod', 'För privat – och sällan positivt.'], ['Skvaller om andra', 'rod', 'Gör att du verkar opålitlig.'],
  ],
});
