// Smalltalker, steg 2: fler situationer (bl.a. att ta sig in i en grupp), samtalstrådar i flera led,
// snabbtänkta repliker (nytt ämne eller fortsättning – fort) och säsongens aktuella ämnen.
// threads: [{ id, name, start, turns: [{ said, opts: [{ t, q, why }] }] }] – varje led bygger på förra.
// quick: [{ id, sit?, said?, opts }] – egna snabbfrågor (utöver scener och trådar som också används).
// season: { månad (1–12): [[ämne, fråga att ställa]] }.
(() => {
  const st = (window.TRACKS || []).find(t => t.id === 'smalltalk'); if (!st) return;
  st.scenes.push(
    { id: 'grupp', sit: 'Tre personer står och pratar och skrattar. Du vill in i samtalet.', opts: [
      { t: '(Ställ dig nära, le, lyssna en stund – och haka på när det passar: "Vad pratar ni om? Det lät roligt!")', q: 'bra', why: 'Att först lyssna och sedan haka på det de redan pratar om är det mjukaste sättet in. Ingen behöver byta spår för din skull.' },
      { t: '"Hej! Jag heter Sam, jag jobbar med ekonomi och gillar golf."', q: 'meh', why: 'Modigt och ärligt – men du avbryter deras tråd och gör dig själv till ämnet.' },
      { t: '(Stå en bit bort och vänta på att någon ska bjuda in dig.)', q: 'daligt', why: 'Det kan ta hela kvällen. Grupper märker sällan den som står utanför.' },
      { t: '"Har ni hört om det nya kontoret?" (helt nytt ämne mitt i deras skratt)', q: 'daligt', why: 'Att byta ämne direkt när man kommer in känns som att kapa samtalet.' } ] },
    { id: 'grupp-oppen', sit: 'En grupp står i en halvcirkel med en lucka åt ditt håll. Någon tittar upp på dig.', opts: [
      { t: '(Ta steget in i luckan, nicka och le.) "Får jag haka på?"', q: 'bra', why: 'En öppen halvcirkel är en inbjudan. Ett kort "får jag haka på?" räcker – sedan lyssnar du in dig.' },
      { t: '(Låtsas att du letar efter någon annan.)', q: 'daligt', why: 'Du missar en öppen dörr – och signalerar ointresse.' },
      { t: '(Gå in och börja direkt berätta om din dag.)', q: 'daligt', why: 'Fel ordning: först in, sedan lyssna, sedan bidra.' },
      { t: '"Hej." (och sedan tyst)', q: 'meh', why: 'Okej start – men följ upp med en fråga om det de pratar om.' } ] },
    { id: 'grupp-namn', sit: 'Du har kommit in i en grupp. Någon säger sitt namn till dig, men du hörde inte.', opts: [
      { t: '"Förlåt, det var lite stimmigt – vad sa du att du hette?"', q: 'bra', why: 'Att fråga direkt är helt okej. Att låtsas och sedan inte kunna namnet är värre.' },
      { t: '(Nicka och hoppas att det kommer upp igen.)', q: 'meh', why: 'Vanligt – men pinsamt när du senare behöver namnet.' },
      { t: '"Jag är usel på namn, så jag kommer ändå glömma det."', q: 'daligt', why: 'Låter som att du inte bryr dig om att komma ihåg dem.' },
      { t: '"Vad heter du nu igen?" (en timme senare)', q: 'meh', why: 'Bättre sent än aldrig – men lättare att fråga direkt.' } ] },
    { id: 'kollega-ny', sit: 'En ny kollega sitter ensam i fikarummet.', opts: [
      { t: '"Hej, du är ny va? Hur har första veckan varit?"', q: 'bra', why: 'Välkomnande, konkret och lätt att svara på.' },
      { t: '(Sätt dig vid ett annat bord.)', q: 'daligt', why: 'Nya personer minns länge vem som tog första steget.' },
      { t: '"Här är det bra att akta sig för chefen …"', q: 'daligt', why: 'Skvaller som första intryck – du verkar opålitlig.' },
      { t: '"Hej!" (och sedan tyst kaffedrickande)', q: 'meh', why: 'Vänligt – men lägg till en fråga.' } ] },
  );
  st.topics.push(
    ['Något roligt du lärt dig nyligen', 'gron', 'Bjuder in till en historia – och du kan dela en egen kort.'], ['Planer för helgen', 'gron', 'Lätt och framåtblickande.'],
    ['Vad man gjorde som barn på sommaren', 'gron', 'Nostalgi – nästan alla har ett minne.'], ['Bästa tips på en stad du varit i', 'gron', 'Personen får vara expert.'],
    ['Vad någon röstade på', 'rod', 'Politik med okända – undvik.'], ['Någons dejtingliv', 'rod', 'För privat tills personen själv tar upp det.'],
    ['Vilken bil någon har', 'gul', 'Ofarligt för de flesta – men kan glida över i status och pengar.'], ['Klimatet', 'gul', 'Viktigt men laddat – håll det nyfiket, inte predikande.'],
  );
  st.threads = [
    { id: 'hund', name: 'Den nya hunden', start: 'Personen visar en bild på mobilen.', turns: [
      { said: '"Vi har precis skaffat valp!"', opts: [
        { t: 'Åh, vad söt! Vad heter den?', q: 'bra', why: 'Enkel öppen fråga – och namnet har alltid en historia.' },
        { t: 'Hundar är så mycket jobb.', q: 'daligt', why: 'Negativt mitt i någons glädje.' },
        { t: 'Gulligt.', q: 'meh', why: 'Snällt, men stänger.' } ] },
      { said: '"Hon heter Pannkaka – barnen fick välja."', opts: [
        { t: 'Haha, perfekt namn! Vad har varit roligast – eller jobbigast – hittills?', q: 'bra', why: 'Du skrattar med och bygger vidare. "Roligast eller jobbigast" ger personen fri väg.' },
        { t: 'Min katt heter Kalle.', q: 'meh', why: 'Det är okej att dela – men ställ en fråga tillbaka, annars tappar du tråden.' },
        { t: 'Konstigt namn på en hund.', q: 'daligt', why: 'Kritik av något familjen är stolt över.' } ] },
      { said: '"Hon äter skor. Alla skor. Mina favoritskor."', opts: [
        { t: 'Nej! Har ni hittat något knep som funkar?', q: 'bra', why: 'Empati plus en fråga som låter personen berätta. Samtalet lever vidare av sig självt.' },
        { t: 'Du borde ha valt en annan ras.', q: 'daligt', why: 'Ett råd ingen bad om – och lite för sent.' },
        { t: 'Haha.', q: 'meh', why: 'Du skrattar, men lämnar över hela jobbet till den andra.' } ] } ] },
    { id: 'lopning', name: 'Löparen', start: 'Ni står vid kaffeautomaten på måndag morgon.', turns: [
      { said: '"Jag sprang mitt första halvmaraton i helgen."', opts: [
        { t: 'Grattis! Hur kändes det på slutet?', q: 'bra', why: 'Fira först, fråga sedan om känslan – där finns historien.' },
        { t: 'Är inte det dåligt för knäna?', q: 'daligt', why: 'Oro i stället för glädje – fel ögonblick.' },
        { t: 'Hur lång tid tog det?', q: 'meh', why: 'Naturlig fråga, men kan bli en jämförelse. Känslan först, tiden sedan.' } ] },
      { said: '"Tungt! Men publiken längs vägen var helt fantastisk."', opts: [
        { t: 'Vad gjorde de – hejade de på dig med namn?', q: 'bra', why: 'Du hakar på det personen själv lyfte (publiken) – det är att lyssna på riktigt.' },
        { t: 'Jag skulle aldrig klara det.', q: 'meh', why: 'Ödmjukt, men flyttar fokus till dig.' },
        { t: 'Ska du springa ett helt maraton nu då?', q: 'meh', why: 'Bra fråga – men lite tidigt. Stanna kvar i det som just hände.' } ] },
      { said: '"Ja, en tjej hade en skylt: Du springer bättre än regeringen styr!"', opts: [
        { t: 'Haha, vad bra! Vilken var den bästa skylten du såg?', q: 'bra', why: 'Du skrattar med – och styr lätt bort från politiken mot något ofarligt och roligt.' },
        { t: 'Ja, regeringen är verkligen usel just nu.', q: 'daligt', why: 'Skämtet var en öppning – men att hugga på politiken med en kollega kan gå snett.' },
        { t: '(Tyst.)', q: 'daligt', why: 'Personen bjöd på ett skämt. Skratta åtminstone!' } ] } ] },
    { id: 'flytt', name: 'Flytten', start: 'Middag hos vänner. Du sitter bredvid någon nyinflyttad.', turns: [
      { said: '"Vi flyttade hit från Umeå i somras."', opts: [
        { t: 'Vad roligt! Vad fick er att flytta hit?', q: 'bra', why: 'Bakom varje flytt finns en historia.' },
        { t: 'Umeå, är det inte jättekallt där?', q: 'meh', why: 'Lätt fördom – kan funka med glimten i ögat, men fråga hellre öppet.' },
        { t: 'Varför i hela friden?', q: 'daligt', why: 'Låter som att du ifrågasätter beslutet.' } ] },
      { said: '"Jag fick nytt jobb – men jag saknar havet."', opts: [
        { t: 'Förstår det. Har du hittat något ställe här som påminner lite?', q: 'bra', why: 'Du tar känslan på allvar och hjälper personen att landa – utan att föreläsa.' },
        { t: 'Vi har ju en sjö här, det är nästan samma sak.', q: 'meh', why: 'Välmenande, men lite avfärdande.' },
        { t: 'Vilket jobb? Vad tjänar man där?', q: 'daligt', why: 'Jobbet är okej – lönen inte.' } ] },
      { said: '"Inte än. Har du något tips?"', opts: [
        { t: 'Ja! Badplatsen vid udden – fin på kvällen. Gillar du att bada eller mer att promenera?', q: 'bra', why: 'Ett konkret tips plus en fråga som bygger vidare. Nu har ni flera nya trådar.' },
        { t: 'Nej, inte direkt.', q: 'daligt', why: 'Personen bjöd in – svara med något, även ett litet tips.' },
        { t: 'Det finns säkert något på nätet.', q: 'meh', why: 'Sant, men ni tappar kontakten i samtalet.' } ] } ] },
  ];
  // Snabbtänkt: nytt ämne efter tystnad, eller fortsättning på något som sagts
  st.quick = [
    { id: 'q-tyst1', sit: 'Tyst sedan några sekunder. Ni står vid buffén.', opts: [
      { t: 'Vilken av rätterna har du provat? Något du rekommenderar?', q: 'bra', why: 'Använd det som finns framför er – det är alltid ett ämne.' },
      { t: 'Så … vad tycker du om skatterna?', q: 'daligt', why: 'Politik som nödutgång – risk för krock.' },
      { t: '(Fortsätt vara tyst.)', q: 'meh', why: 'Korta pauser är okej – men någon behöver ge en ny tråd.' } ] },
    { id: 'q-tyst2', sit: 'Tyst efter en lång diskussion om jobbet.', opts: [
      { t: 'Har du något roligt planerat för helgen?', q: 'bra', why: 'Klassiskt byte från jobb till fritid – lätt och framåtblickande.' },
      { t: 'Ja, ja.', q: 'meh', why: 'Pausfyllnad utan ny tråd.' },
      { t: 'Hur mycket övertid har du?', q: 'daligt', why: 'Tillbaka till jobbet – och mot klagomål.' } ] },
    { id: 'q-ord', said: '"Jag var i fjällen förra veckan."', opts: [
      { t: 'Skidor eller vandring?', q: 'bra', why: 'Snabb, konkret följdfråga som visar att du hängde med.' },
      { t: 'Jag gillar inte kyla.', q: 'meh', why: 'Om dig själv – och lite negativt.' },
      { t: 'Var det inte dyrt?', q: 'daligt', why: 'Pengar och negativt.' } ] },
    { id: 'q-bok', said: '"Jag läser en jättebra bok just nu."', opts: [
      { t: 'Vad handlar den om?', q: 'bra', why: 'Den enklaste och bästa följdfrågan.' },
      { t: 'Jag läser aldrig böcker.', q: 'meh', why: 'Ärligt, men stänger dörren.' },
      { t: 'Böcker är bättre som film.', q: 'daligt', why: 'Avfärdar något personen gillar.' } ] },
    { id: 'q-kock', said: '"Jag har börjat baka surdegsbröd."', opts: [
      { t: 'Åh! Vad heter degen? Alla surdegar har visst namn.', q: 'bra', why: 'Lite kul kuriosa plus en fråga – personen får visa sin nya hobby.' },
      { t: 'Det är väl bara bröd.', q: 'daligt', why: 'Förminskar personens intresse.' },
      { t: 'Gott.', q: 'meh', why: 'Vänligt men slutet.' } ] },
    { id: 'q-regn', sit: 'Ni står under samma tak och väntar på att regnet ska sluta.', opts: [
      { t: 'Hade du något bra planerat i dag som regnet förstörde?', q: 'bra', why: 'Från vädret till personen – det är så vädersamtal blir riktiga samtal.' },
      { t: 'Typiskt svenskt väder.', q: 'meh', why: 'Ofarligt avstamp, men lägg till en fråga.' },
      { t: '(Titta i mobilen.)', q: 'daligt', why: 'Du stänger samtalet innan det börjat.' } ] },
  ];
  st.season = {
    1: [['Nyårslöften', 'Har du något nyårslöfte – och håller det fortfarande?'], ['Vintern', 'Är du en vintermänniska eller räknar du dagarna till våren?']],
    2: [['Sportlovet', 'Gör ni något speciellt på sportlovet?'], ['Semlor', 'Mandelmassa eller vaniljkräm – och är det okej att äta semlor före fettisdagen?']],
    3: [['Våren som kommer', 'Vad är det första vårtecknet du märker?'], ['Vårens planer', 'Har du något du ser fram emot i vår?']],
    4: [['Påsken', 'Firar ni påsk på något speciellt sätt?'], ['Trädgård och balkong', 'Odlar du något i år?']],
    5: [['Valborg och första maj', 'Brukar du gå på valborgsbrasa?'], ['Försommaren', 'Vad är det bästa med maj?']],
    6: [['Midsommar', 'Sill eller grillat – och var firar du midsommar i år?'], ['Semesterplaner', 'Vart går semestern i år?']],
    7: [['Semestern', 'Har du varit någonstans i sommar?'], ['Sommarens bästa', 'Vad har varit sommarens bästa dag hittills?']],
    8: [['Kräftskivor', 'Kräftor – älskar du dem eller står du över?'], ['Tillbaka efter sommaren', 'Hur var det att komma tillbaka efter ledigheten?']],
    9: [['Hösten', 'Är du en höstmänniska?'], ['Svamp och bär', 'Plockar du svamp – och har du något hemligt ställe?']],
    10: [['Höstlovet', 'Gör ni något på höstlovet?'], ['Halloween', 'Klär ni ut er på halloween?']],
    11: [['Novembermörkret', 'Hur överlever du november – har du något knep?'], ['Julens planer', 'Har du börjat tänka på julen än?']],
    12: [['Julen', 'Hur firar ni jul – är det någon tradition du inte vill vara utan?'], ['Årets höjdpunkt', 'Vad var det bästa som hände dig i år?'], ['Pepparkakor och glögg', 'Glögg med eller utan russin och mandel?']],
  };
})();
