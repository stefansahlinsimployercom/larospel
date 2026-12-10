// Smalltalker – tillägg: fler situationer, ämnen, samtalsträd, snabbval och säsongsämnen.
(() => {
  const T = (window.TRACKS || []).find(t => t.id === 'smalltalk'); if (!T) return;
  T.threads ||= []; T.quick ||= []; T.season ||= {};
  const B = (t, why) => ({ t, q: 'bra', why }), M = (t, why) => ({ t, q: 'meh', why }), D = (t, why) => ({ t, q: 'daligt', why });
  const add = (arr, items, key) => { const have = new Set(arr.map(key)); items.forEach(x => { if (!have.has(key(x))) { have.add(key(x)); arr.push(x); } }); };
  const k0 = x => x.id, kn = x => x[0];

  add(T.scenes, [
    { id: 'svarfar', sit: 'Middag hos svärföräldrarna. Din svärfar lägger upp maten och du vill säga något vänligt.', opts: [
      B('Vad gott det luktar! Är det ett gammalt familjerecept?', 'Ett uppriktigt beröm plus en fråga som bjuder in till en historia – maten är ofta full av minnen.'),
      M('Tack för maten.', 'Artigt men stängt – det ger inget att bygga vidare på.'),
      D('Hemma hos oss brukar vi göra det här lite annorlunda.', 'Jämförelsen låter som kritik, även om du menar väl.'),
      D('Så, när får ni barnbarn att köpa julklappar till?', 'Privata frågor om familjeplaner är ett minfält – låt den andra ta upp det själv.') ] },
    { id: 'vernissage', sit: 'Vernissage. Du står framför en målning du inte förstår något av. Bredvid står en främling.', opts: [
      B('Den här fångar mig, men jag vet inte riktigt varför. Vad ser du i den?', 'Ärligt, nyfiket och utan att låtsas kunna. Det gör den andra trygg att svara.'),
      M('Intressant.', 'Det säger ingenting och leder ingen vart.'),
      D('Det där kan mitt barn också måla.', 'Ett vanligt – och lite nedlåtande – skämt. Konstnären kan stå bredvid dig.'),
      D('Vet du vad den kostar? Det måste vara löjligt mycket.', 'Pengar igen, och med en bismak av att tycka att konsten är dum.') ] },
    { id: 'brollopsbord', sit: 'Bröllopsmiddag. Du sitter vid ett bord där du bara känner en person – den som sitter mitt emot är en främling.', opts: [
      B('Hej, jag heter Sara – jag är kollega med bruden. Hur känner du paret?', 'Du presenterar dig, ger en tråd om dig själv och ställer klassikerfrågan i samma andetag.'),
      M('Vi sitter ju här nu.', 'Sant men tomt – en hälsning och ett namn hade gjort jobbet.'),
      D('(Du pratar bara med personen du känner hela kvällen.)', 'Det stänger ute de andra vid bordet – och du missar kvällens möjligheter.'),
      D('Jag hoppas att talen inte blir för långa.', 'Negativt inför det som ska hända – dålig ton på en fest.') ] },
    { id: 'nyttjobb', sit: 'Din första dag på nya jobbet. Det är lunch och en kollega frågar om du vill sitta med.', opts: [
      B('Gärna, tack! Vad brukar ni göra om lunchen – finns det något jag ska veta om stället?', 'Du tackar ja, visar nyfikenhet på kulturen och låter dem vara guide – det är en roll folk gillar.'),
      M('Ja, ok.', 'Du kommer med, men ger ingen tråd.'),
      D('På mitt förra jobb gjorde vi så här, och det var bättre.', 'Att jämföra första dagen känns som kritik. Vänta med förbättringsförslagen.'),
      D('Nej tack, jag sitter nog vid datorn.', 'En lunch är den bästa genvägen in i gänget – tacka inte nej på dag ett.') ] },
    { id: 'hissen', sit: 'Du står ensam i hissen med din chef. Fem våningar kvar.', opts: [
      B('Hur var helgen? Fick du tid att göra något roligt?', 'Kort, personligt men ofarligt, och chefen får välja själv hur mycket hen delar.'),
      M('Det här är en långsam hiss.', 'Humor om hissen funkar – men leder ingen vart.'),
      D('Ska vi prata om min lön snart?', 'Fel plats och fel tid – hissen är inget mötesrum.'),
      D('(Du stirrar i golvet och tittar på mobilen.)', 'Du slösar en av få chanser till vänligt, informellt samtal.') ] },
    { id: 'fikarum', sit: 'Fikarummet. Två kollegor skrattar åt något, och du vill vara med.', opts: [
      B('Det där lät roligt – vad var det som hände?', 'Ärlig nyfikenhet. Folk vill gärna berätta om något som fått dem att skratta.'),
      M('Hej.', 'En hälsning är bra – men du behöver mer för att komma in.'),
      D('Är det om någon på kontoret?', 'Du antar skvaller – och det bjuder in till det.'),
      D('Jag hade bättre skämt än så.', 'Du försöker trumfa – och sätter dig över dem.') ] },
    { id: 'foraldramote', sit: 'Föräldramöte i skolan. Du känner ingen. Bredvid dig sitter en förälder som tittar i sitt papper.', opts: [
      B('Hej, jag är pappa till Ella i trean – vilken klass går ditt barn i?', 'Ni delar en situation, du presenterar dig och ställer en enkel fråga alla kan svara på.'),
      M('Vad långt det här mötet ser ut att bli.', 'Delar en känsla, men i negativ ton.'),
      D('Hur kan någon ha så rörigt hemma att barnen aldrig har med sig sina grejer?', 'Du pekar finger mot andra föräldrar. Vem som helst kan vara den du talar om.'),
      D('Mitt barn är duktigast i klassen i matte.', 'Skryt gör att de andra tar avstånd.') ] },
    { id: 'student', sit: 'Studentmottagning hos en kompis familj. En släkting till kompisen står ensam vid bordet.', opts: [
      B('Gratulerar till studenten! Vad är det som är bäst med att ha tagit studenten, tror du?', 'Du plockar upp dagens tema och frågar om något positivt – inte om "vad som händer sen".'),
      M('Vad fint dukat.', 'Trevligt, men det är hennes ansvar att svara.'),
      D('Och vad ska du bli sen då? Har du bestämt dig?', 'Frågan som alla unga får tillräckligt av – den skapar press.'),
      D('Min tid var det mycket svårare att få betyg.', 'Du nedvärderar dagens prestation.') ] },
    { id: 'hundpark', sit: 'Hundparken. En okänd person står med en hund som leker med din.', opts: [
      B('Vad snällt att de leker! Hur gammal är han, och vad heter han?', 'Hundar är världens bästa isbrytare – enkla frågor, positivt ämne, och du får veta namnet på hunden.'),
      M('Din hund ser stor ut.', 'En iakttagelse, men ingen fråga.'),
      D('Min hund är nog bättre uppfostrad än din.', 'Du jämför – och dömer.'),
      D('Du borde nog koppla honom.', 'Oombedda råd är nästan alltid dåligt mottagna.') ] },
    { id: 'tag', sit: 'Tåget. Främlingen mittemot har tittat upp från sin bok flera gånger och verkar vilja prata, men boken är fortfarande öppen.', opts: [
      B('Förlåt om jag stör – är boken bra? Jag letar efter något att läsa själv.', 'Du ber om ursäkt först, ger en anledning och frågar om något den redan gör. Och du låter den andra välja om den vill prata.'),
      M('(Du nickar och ler men säger ingenting.)', 'Vänligt – men ni båda förblir tysta.'),
      D('Vart är du på väg, och varför?', 'För många frågor för en främling – det känns som ett förhör.'),
      D('Du måste lyssna på det här jag har hört i dag!', 'Du tvingar på dig – och respekterar inte att den andra läser.') ] },
    { id: 'gym', sit: 'Gymmet. Någon vid maskinen intill ser ut att leta efter något.', opts: [
      B('Behöver du den här en stund till, eller kan jag turas om med dig?', 'Praktisk fråga, artigt ställd – på gymmet är fokus oftast på träningen, och du respekterar det.'),
      M('(Du väntar tyst och suckar lite.)', 'Suckandet säger det du inte säger – och det blir stressigt.'),
      D('Du gör fel, ska jag visa hur man gör?', 'Oombedda råd om träning och kropp kan kännas pinsamma.'),
      D('Du har tränat här länge, va? Syns på dig.', 'Kommentarer om någons kropp – även bra – kan kännas obehagliga.') ] },
    { id: 'begravning', sit: 'Kaffe efter en begravning. Du ser en av den avlidnes vänner stå ensam.', opts: [
      B('Jag är ledsen för er förlust. Hur kände du honom?', 'Kort, varmt och med en öppning för minnen – många vill gärna berätta om den som är borta.'),
      M('Vilken fin ceremoni.', 'Snällt, men det stänger lite – och leder inte vidare.'),
      D('Han hade i alla fall ett långt liv, så det var väl så bra som det kunde bli.', 'Tröstfraser kan kännas som att sorgen viftas bort.'),
      D('Vet du hur arvet ska delas?', 'Helt fel tillfälle – pengar och död ska aldrig blandas.') ] },
    { id: 'natverk', sit: 'Nätverksträff. Du har tio minuter innan nästa programpunkt, och du står med en kopp te.', opts: [
      B('Vad jobbar du med just nu som du är mest nyfiken på?', 'En fråga som ger personen en plats att briljera – och som visar vad hen brinner för.'),
      M('Hej, jag heter Jonas, jag är konsult.', 'Presentationen är ok – men bjuder inte in till något samtal.'),
      D('Kan jag få ditt visitkort? Jag har ett erbjudande till dig.', 'Du säljer före du har skapat relation – det känns som en transaktion.'),
      D('(Du bläddrar i mobilen och hoppas att någon kommer fram.)', 'Du signalerar att du inte vill prata – och då kommer ingen.') ] },
    { id: 'grill', sit: 'Grannens grillkväll. Du känner värden men inte de andra gästerna – en av dem står vid grillen.', opts: [
      B('Det luktar fantastiskt! Är det din marinad eller din grannes?', 'Ett uppriktigt beröm av något synligt, plus en lekfull fråga som gör det lätt att svara.'),
      M('Fint väder för grillning.', 'Ofarligt – men det är en repris.'),
      D('Egentligen är det bättre med gasolgrill än kolgrill.', 'Du säger emot och ger råd, utan att ha frågat.'),
      D('Hur länge har du bott här? Vad betalar du i hyra?', 'Pengar och boende är för personliga frågor för en första gång.') ] },
  ], k0);

  const tp = (n, c, w) => [n, c, w];
  add(T.topics, [
    tp('Dagens väder och helgens planer', 'gron', 'Ofarligt och framåtblickande – ger en naturlig fråga om vad personen ska göra.'),
    tp('Drömresor', 'gron', '"Vart vill du helst åka?" kräver ingen budget och väcker alltid drömmar.'),
    tp('Favoritmat och recept', 'gron', 'Alla äter – och många gillar att dela med sig av en rätt de är stolta över.'),
    tp('Matallergier och kostval', 'gul', 'Bra att veta som värd, men fråga neutralt och gör det aldrig till en diskussion om vad som är rätt.'),
    tp('Hur man hamnade där man bor', 'gron', 'En berättelse alla har – och ofta med en rolig vändning.'),
    tp('Syskon och uppväxt', 'gul', 'Oftast varmt – men familjer kan vara komplicerade, så låt personen styra.'),
    tp('Barndomsminnen', 'gron', 'Nostalgi är en genväg till värme – "vad åt ni för godis som barn?" fungerar överallt.'),
    tp('Drömjobbet som barn', 'gron', 'Lekfullt och roligt – och ger en glimt av vem personen är.'),
    tp('Jobbets bästa och värsta', 'gul', 'Fråga hellre om det bästa – annars blir det lätt en klagokör.'),
    tp('Uppsägningar och arbetslöshet', 'rod', 'Kan vara smärtsamt – vänta tills personen själv berättar.'),
    tp('Fritidsintressen och samlingar', 'gron', 'Det personen gör för sin egen skull – de pratar gärna länge om det.'),
    tp('Träning och motion', 'gul', 'Bra om personen själv tar upp det – men undvik kropp, vikt och mål med hälsa.'),
    tp('Nya appar och prylar', 'gron', 'Lättsamt och vardagligt – alla har en app de älskar eller hatar.'),
    tp('Telefonen och skärmtid', 'gul', 'Kan ge skratt, men känsligt för den som känner sig dömd.'),
    tp('Sociala medier-trender', 'gul', 'Roligt med rätt person – men generationsgapet kan göra det klumpigt.'),
    tp('Senaste serien på tv', 'gron', 'Spoilerfritt: "Vad ser du på just nu?" är i praktiken en bokrekommendation.'),
    tp('Musik och konserter', 'gron', 'Smak är personlig, men nyfikenhet är alltid välkommet.'),
    tp('Lokal sport och egna lag', 'gul', 'Funkar mellan fans – men rivalitet kan bli het.'),
    tp('Favoritdjur och djurupplevelser', 'gron', 'Djur väcker nästan alltid ett leende – och historier.'),
    tp('Husdjurens egenheter', 'gron', 'Alla husdjur har roliga vanor – nästan garanterat skratt.'),
    tp('Nattsömn och drömmar', 'gul', 'Lätt skämt ("jag är en B-människa") – men om det blir en sjukdomsdiskussion, byt ämne.'),
    tp('Fysiska krämpor och operationer', 'rod', 'Privat – vänta på att personen själv tar upp det.'),
    tp('Lokalnyheter och förändringar i staden', 'gron', 'Gemensam grund och sällan laddat – "såg du att de byggt om torget?"'),
    tp('Stora nyhetshändelser', 'gul', 'Håll dig till fakta och det mänskliga – undvik åsikter som delar folk.'),
    tp('Kollektivtrafik och pendling', 'gron', 'Alla har en pendlarhistoria – och en gemensam fiende i förseningar.'),
    tp('Renoveringar och boende', 'gul', 'Lätt att få folk att berätta – men huspriser och inkomst blir lätt för privat.'),
    tp('Högtider och traditioner', 'gron', 'Varje familj har sina egna – och det är en rolig jämförelse.'),
    tp('Nyårslöften och mål', 'gul', 'Lekfullt – men personliga mål kan vara känsliga om det är hälsa eller vikt.'),
    tp('Roliga missförstånd och pinsamma ögonblick', 'gron', 'Att dela något pinsamt om sig själv sänker garden – men aldrig om någon annan.'),
    tp('Hur man känner varandra – gemensamma bekanta', 'gron', 'Världen är liten – ofta finns en gemensam kompis. Men lämna inga skvaller.'),
    tp('Vad den andra ser fram emot', 'gron', 'Framtidsfrågor är positiva – "vad ser du fram emot i höst?"'),
    tp('Ålder och födelseår', 'rod', 'Fråga aldrig om ålder – låt den andra välja att berätta.'),
  ], kn);

  add(T.threads, [
    { id: 'tr-ny', name: 'Ny på jobbet', start: 'Det är din andra vecka på ett nytt jobb. Du står vid kaffemaskinen med en kollega.', turns: [
      { said: '"Hej! Är du den nya? Hur går det?"', opts: [
        B('Det går bra, tack! Alla har varit snälla. Vad har du jobbat här länge?', 'Positivt, en tack-tråd och en fråga som går tillbaka till henne.'),
        M('Ja, det är väl ok.', 'Du ger inget – och samtalet dör.'),
        D('Ärligt talat är det kaos. Ingen vet vad de gör.', 'Du kritiserar arbetsplatsen inför nästan okända kollegor.'),
        D('Jag har redan stora idéer om hur ni kan göra det bättre.', 'Besserwisser på dag åtta – folk drar sig undan.') ] },
      { said: '"Fem år. Det var på tiden att vi fick någon ny med nya idéer."', opts: [
        B('Fem år – det måste du ha sett förändras mycket. Vad har varit bäst?', 'Du frågar om hennes erfarenhet och ger henne plats att berätta.'),
        M('Okej, tack.', 'Artigt men dött.'),
        D('Jo, det märks att många här fastnat i gamla rutiner.', 'Du kritiserar kollegorna.'),
        D('Fem år? Varför har du inte bytt jobb?', 'Frågan kan låta som kritik.') ] },
      { said: '"Teamet. Och fredagsfikat – du ska komma på det."', opts: [
        B('Det låter trevligt! Vad brukar man ta med? Jag vill inte komma med fel sak.', 'Du visar intresse för kulturen och ber om hjälp – folk gillar att hjälpa.'),
        M('Okej, jag kommer.', 'Bra – men en fråga hade ge lite mer.'),
        D('Jag tycker inte om fika på jobbet, det är bortkastad tid.', 'Du avfärdar något folk värdesätter.'),
        D('Jag har ingen tid för sånt, jag har mycket att göra.', 'Du markerar att du står utanför.') ] },
    ] },
    { id: 'tr-granne', name: 'Den nya grannen', start: 'Du möter en ny granne i trapphuset, hen bär på en flyttkartong.', turns: [
      { said: '"Hej! Vi har precis flyttat in i trean."', opts: [
        B('Välkommen! Jag heter Mia och bor i femman. Behöver du hjälp med kartongen?', 'Namn, vänlighet och praktisk hjälp – det bygger förtroende direkt.'),
        M('Hej.', 'En hälsning, men ingenting mer.'),
        D('Ni som bodde här förut var så tysta. Hoppas ni inte blir högljudda.', 'Du säger det som en varning – och första intrycket blir negativt.'),
        D('Åh, ni har tagit lägenheten! Jag ville köpa den.', 'Avundsjukt och obekvämt.') ] },
      { said: '"Tack, det vore snällt! Vi kommer från Göteborg, så allt är nytt."', opts: [
        B('Göteborg! Vad saknar du mest hittills, och vad ska du upptäcka här?', 'Du tar fasta på det hen sagt och ställer en positiv framåtblickande fråga.'),
        M('Göteborg är väl bra.', 'Neutral men ger ingenting.'),
        D('Göteborgare är alltid så stolta – men Stockholm är ju bättre.', 'Du startar en rivalitet i onödan.'),
        D('Varför flyttade ni? Var det ett jobb?', 'Frågar om privata skäl direkt.') ] },
      { said: '"Jag saknar parkerna, men här verkar det finnas fint runt knuten."', opts: [
        B('Det finns en fin park två kvarter bort. Vill du att jag visar den en dag?', 'Konkret erbjudande utan press – grunden till en grannrelation.'),
        M('Ja, parken är trevlig.', 'Sant, men du erbjuder inget.'),
        D('Parkerna är fulla av hundbajs, så var försiktig.', 'Negativt och det avskräcker.'),
        D('Jag har ont om tid för sånt, men lycka till.', 'Du stänger dörren innan hen har klivit in.') ] },
    ] },
    { id: 'tr-tyst', name: 'Den tysta gästen', start: 'På middagsfesten sitter du bredvid en blyg gäst som svarar kort på det mesta.', turns: [
      { said: '"Mm, ja, det är fint här."', opts: [
        B('Ja, verkligen. Hur känner du värdarna?', 'Du ger en enkel fråga som alla kan svara på – ingen press.'),
        M('Hur mår du?', 'Frågan är generell och kan ge ett kort svar.'),
        D('Du är verkligen tyst – är allt ok?', 'Du pekar ut hens blyghet – det gör bara saken värre.'),
        D('Du måste prata mer, folk kommer att tro att du är tråkig.', 'Aldrig – det är kränkande och sänker självkänslan.') ] },
      { said: '"Vi känner varandra från gymnasiet. Det var länge sen."', opts: [
        B('Gymnasiet! Vad var det roligaste ni gjorde då?', 'Minnen är lättare att prata om än nuet, och du ger hen en historia att dela.'),
        M('Okej, det är länge sen.', 'Det hade kunnat bli bättre om du hade frågat.'),
        D('Jaha, då har ni väl vuxit isär.', 'Du lägger in ett antagande utan grund.'),
        D('Då vet du säkert något pinsamt om värden – berätta!', 'Du pressar fram skvaller.') ] },
      { said: '"Han hade en gång en moped som han körde in i ett staket."', opts: [
        B('Haha, vilken scen! Och hur gick det – klarade han sig utan en skråma?', 'Du skrattar med, inte åt, och visar att du bryr dig om slutet på historien.'),
        M('Haha, kul.', 'Skrattet är bra – men du kunde följt upp.'),
        D('Typiskt honom, han har alltid varit klumpig.', 'Du hånar värden bakom ryggen.'),
        D('Jag har en bättre historia – en gång körde jag …', 'Du tar över just när hen börjat prata – och hen blir tyst igen.') ] },
    ] },
    { id: 'tr-avsluta', name: 'Att avsluta med stil', start: 'Du har pratat trevligt med en man på en konferens i tio minuter, men du behöver gå vidare.', turns: [
      { said: '"… och det är därför jag tycker att vi måste tänka om kring hela förpackningen."', opts: [
        B('Det är ett bra perspektiv. Jag vill gärna höra mer, men jag måste tyvärr iväg till nästa session.', 'Du bekräftar innehållet, ger en ärlig anledning och visar att du bryr dig.'),
        M('Okej, jag måste nog gå.', 'Funkar, men utan värme.'),
        D('Jag har hört det förut.', 'Du avfärdar – och det sårar.'),
        D('(Du tittar bort och börjar prata med någon annan.)', 'Du lämnar utan ett ord – avvisande.') ] },
      { said: '"Ja, förstås. Nästa session är kul, du ska gå!"', opts: [
        B('Tack för samtalet, det gav mig mycket att tänka på. Ska vi byta kontaktuppgifter?', 'Du tackar konkret och föreslår ett nästa steg – utan att lova något du inte menar.'),
        M('Hej då.', 'Kort och artigt – men inte minnesvärt.'),
        D('Vi hörs någon gång, kanske.', '"Kanske" är en dold avvisning.'),
        D('Okej, hej, lycka till med allt.', 'Låter lite ironiskt.') ] },
    ] },
  ], x => x.id);

  add(T.quick, [
    { id: 'q-forklara', sit: 'Någon använder ett ord du inte förstår mitt i en förklaring.', opts: [
      B('Ursäkta, vad menar du med det? Jag vill gärna hänga med.', 'Att be om förtydligande visar intresse – och folk uppskattar att bli förstådda.'),
      M('(Du nickar och låtsas förstå.)', 'Du missar resten av samtalet – och det syns.'),
      D('Det där ordet har jag aldrig hört. Varför pratar du så krångligt?', 'Du lägger skulden på den andra.'),
      D('Nej, det är fel.', 'Du rättar utan att veta.') ] },
    { id: 'q-byt', sit: 'Samtalet har fastnat vid något tråkigt och du vill byta ämne.', opts: [
      B('Apropå det, jag tänkte på något – har du sett något bra på sistone?', 'En mjuk brygga ("apropå") och en ny öppen fråga – du byter utan att avbryta.'),
      M('Ok, men nu pratar vi om något annat.', 'Tydligt men lite hårt.'),
      D('Det här är tråkigt, kan vi prata om något annat?', 'Du kritiserar den andras ämne.'),
      D('(Du tittar på klockan.)', 'Det signalerar att du vill iväg.') ] },
    { id: 'q-grupp', sit: 'Fyra personer pratar livligt. Du vill ansluta men vet inte hur.', opts: [
      B('(Du ställer dig i utkanten, ler och lyssnar tills det finns en lucka, sedan: ”Förlåt, vad pratar ni om?”)', 'Lyssna först, gå sedan in med en enkel fråga. Gruppen öppnar sig oftast då.'),
      M('(Du står bredvid i fem minuter och hoppas att någon ser dig.)', 'Det funkar ibland – men oftast ser ingen dig.'),
      D('(Du avbryter mitt i en mening.)', 'Du skapar irritation.'),
      D('(Du berättar högt något om dig själv så att alla hör.)', 'Det ser ut som en uppvisning.') ] },
    { id: 'q-avboj', sit: 'Någon bjuder in dig till något du inte har lust med.', opts: [
      B('Tack så mycket för att du tänkte på mig! Jag kan tyvärr inte den kvällen – men jag hoppas att det blir kul.', 'Tacksamhet, tydligt nej och en positiv slutklämma – utan att hitta på en ursäkt.'),
      M('Jag får se.', '"Jag får se" skapar osäkerhet i stället för klarhet.'),
      D('Nej, det är inte min grej.', 'Det kan kännas som kritik av personen.'),
      D('(Du ljuger om en fiktiv resa.)', 'Du riskerar att bli påkommen – och tappar förtroende.') ] },
    { id: 'q-kompli', sit: 'Din kollega har en ny frisyr.', opts: [
      B('Den där färgen klär dig verkligen!', 'En komplimang om valet, inte om kroppen – trevligt och ofarligt.'),
      M('Har du klippt dig?', 'Observation utan värdering – lite stel.'),
      D('Vad smal du blivit!', 'Kommentarer om vikt kan sticka – även om de menas som beröm.'),
      D('Hade du inte det förut?', 'Låter som kritik.') ] },
    { id: 'q-skamt', sit: 'Du sitter vid ett bord där stämningen är lite stel.', opts: [
      B('Jag är bäst på att prata om allt utom när det gäller att komma på något att säga.', 'Skämt på egen bekostnad – sänker garden hos alla utan att såra.'),
      M('Det är tyst här. Kanske ska vi sjunga?', 'Lite krystat men vänligt.'),
      D('Ni är ju lika tråkiga som mitt förra jobb.', 'Skämt på andras bekostnad sårar.'),
      D('Vem här är mest tråkig, tror ni?', 'Du ber gruppen peka ut någon.') ] },
    { id: 'q-tre', sit: 'Du vill hålla igång ett samtal med en person du nyss träffat. Vilken fråga är den säkraste?', opts: [
      B('Vad brukar du göra när du inte jobbar?', 'En av tre trygga frågor: jobb – fritid – framtid. Öppen och positiv.'),
      M('Är du härifrån?', 'Hyfsad men kan avslutas med ja eller nej.'),
      D('Hur gammal är du?', 'Ålder är privat.'),
      D('Är du gift?', 'För privat för en första fråga.') ] },
    { id: 'q-kontroll', sit: 'Någon pratar om sig själv utan att andas och avbryter alla andra.', opts: [
      B('Det där låter spännande. Men jag vill gärna höra vad Lisa tycker också – Lisa?', 'Du bekräftar och drar in någon annan – en vänlig, tydlig bromsning.'),
      M('(Du nickar tyst.)', 'Du blir en åhörare, och ingen annan kommer in.'),
      D('Kan du vara tyst en stund?', 'Rakt men sårande.'),
      D('Du pratar alldeles för mycket.', 'Kritik av personen i stället för beteendet.') ] },
    { id: 'q-blyg', sit: 'Du pratar med någon blyg som svarar med ett eller två ord.', opts: [
      B('Jag har alltid undrat – vad är det bästa du lagat mat på sistone?', 'Ett konkret, glädjefyllt ämne som är lätt att svara på – blyga gillar tydliga frågor.'),
      M('Vad tycker du om det här?', 'För öppet – det är svårt att veta vad man ska svara.'),
      D('Varför är du så tyst?', 'Det blir en kritik.'),
      D('(Du fyller tystnaden med att prata själv.)', 'Då slipper hen aldrig prata.') ] },
    { id: 'q-nyfiken', sit: 'Någon ställer många frågor till dig, och du känner dig lite ställd.', opts: [
      B('Det är en bra fråga! Jag vill hellre prata om det senare – men berätta, hur är det med dig?', 'Du avböjer vänligt och vänder samtalet utan att anklaga.'),
      M('Det vill jag inte svara på.', 'Tydligt men lite kallt.'),
      D('Vad har du med det att göra?', 'Aggressivt – du skapar konflikt.'),
      D('(Du hittar på något.)', 'Du blir lurig – och lätt påkommen.') ] },
    { id: 'q-lyssna', sit: 'Någon berättar om något som gått dåligt på jobbet.', opts: [
      B('Åh, det låter jobbigt. Hur kändes det för dig?', 'Känslan först, lösningen sedan – du lyssnar utan att rädda.'),
      M('Det ordnar sig säkert.', 'Välmenande, men stänger samtalet.'),
      D('Det där hände mig också, och det var mycket värre …', 'Du tar över.'),
      D('Det var väl ditt eget fel?', 'Skuldbeläggande.') ] },
    { id: 'q-namn', sit: 'Du har glömt namnet på någon du pratat med tidigare.', opts: [
      B('Förlåt, mitt minne sviker mig – vad hette du igen?', 'Ärligt och vänligt. De flesta uppskattar ärlighet mer än att du gissar fel.'),
      M('Du! Hej du!', 'Du undviker det – men det märks.'),
      D('(Du gissar fel namn.)', 'Fel namn är värre än inget namn.'),
      D('Jag minns aldrig namn, det är inte min grej.', 'Det låter som att du inte bryr dig.') ] },
  ], k0);

  const S = T.season;
  const sadd = (m, a) => { (S[m] ||= []); add(S[m], a, kn); };
  sadd(1, [['Nyårslöften', 'Har du något du vill testa i år?'], ['Vintermörkret', 'Vad gör du för att få ljus i vardagen?']]);
  sadd(2, [['Sportlov', 'Har du något spännande planerat – eller bara vila?']]);
  sadd(4, [['Våren och påsk', 'Vad brukar ni ha för påsktraditioner?']]);
  sadd(5, [['Studentfirande', 'Hur firade du din egen examen?']]);
  sadd(6, [['Midsommar', 'Var firar du i år, och vad äter ni?']]);
  sadd(7, [['Semestern', 'Är det en resa eller hemma-semester i år?']]);
  sadd(8, [['Kräftskiva och sensommar', 'Brukar du gå på någon skiva?']]);
  sadd(9, [['Hösten och nya rutiner', 'Vad tar du med dig från sommaren?']]);
  sadd(10, [['Höstlov och mörker', 'Har du hittat någon höstkoppling som gör mörkret mysigt?']]);
  sadd(11, [['Mörkret och mys', 'Vad tänder du ljus för?']]);
  sadd(12, [['Jul', 'Vilken tradition skulle du aldrig vilja vara utan?'], ['Nyårsplaner', 'Fest eller soffa i år?']]);
})();
