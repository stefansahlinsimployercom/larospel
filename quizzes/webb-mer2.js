// 🌐 Webbutveckling, del 3: cache (vilken sorts cache används var), protokoll (vilket används till vad)
// och i 🔗 Kedjor & flöden: en HTTPS-handskakning steg för steg.
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);
  const I = ([n, e, b, why]) => ({ n, e, b, why });
  const w = TR('webb');
  if (w) w.sets.push(
    { id: 'cache', name: 'Vilken sorts cache?', icon: '🗃️', speed: 0.35, defTitle: 'Cacharna',
      desc: 'En cache sparar ett svar nära där det behövs, så att nästa fråga går fortare. Men det finns cacher på många ställen – i webbläsaren, på vägen, på servern och i databasen. Var sitter cachen i exemplet?',
      baskets: [
        { id: 'bro', name: 'Webbläsarens cache', icon: '🧭', def: 'Din egen webbläsare sparar filer på din dator och slipper hämta dem igen.', where: 'bilder, CSS, JavaScript, typsnitt' },
        { id: 'cdn', name: 'CDN-cache', icon: '🛰️', def: 'Kopior av sidor på servrar nära användaren, ofta i hundratals städer.', where: 'statiska sidor, video, stora filer' },
        { id: 'srv', name: 'Serverns cache', icon: '🖥️', def: 'Servern sparar färdiga svar eller uträkningar i minnet (t.ex. Redis).', where: 'inloggade sessioner, dyra beräkningar, topplistor' },
        { id: 'dns', name: 'DNS-cache', icon: '📖', def: 'Uppslag från adress till IP-nummer sparas en stund, hos din dator och hos din operatör.', where: 'första steget när du öppnar en adress' },
        { id: 'db', name: 'Databasens cache', icon: '🗄️', def: 'Databasen håller de senast använda raderna och sökresultaten i minnet.', where: 'upprepade frågor mot samma data' },
      ],
      items: [
        ['Logotypen laddas inte om när du går till nästa sida på sajten', '🖼️', 'bro', 'Webbläsaren har den redan sparad lokalt och frågar inte ens servern (så länge cache-rubriken säger att den är färsk).'],
        ['Du trycker Ctrl+Shift+R för att tvinga fram en ny version av sidan', '🔄', 'bro', 'Då hoppar webbläsaren över sin egen cache – du ser det direkt om en gammal version satt kvar.'],
        ['En film streamas från en server i samma stad som du, fast bolaget sitter i USA', '🎬', 'cdn', 'Ett CDN lägger kopior nära användarna – mindre väntan och mindre trafik över havet.'],
        ['Sidan är en statisk kopia som många besökare delar, utan att servern körs varje gång', '📄', 'cdn', 'Statiska sidor är perfekta för CDN – samma svar till alla.'],
        ['En topplista som räknas ut en gång i minuten och visas för alla spelare', '🏆', 'srv', 'Servern sparar det färdiga resultatet i minnet i stället för att räkna om det för varje besökare.'],
        ['Din inloggning kommer ihåg vem du är mellan sidor, utan att slå upp dig i databasen varje gång', '🔑', 'srv', 'Sessionen ligger ofta i en snabb minnescache som Redis.'],
        ['Din dator minns att larospel.se hör till ett visst IP-nummer i några minuter', '🔢', 'dns', 'Uppslaget (TTL) sparas så att inte varje klick börjar med en DNS-fråga.'],
        ['Du bytte server, men vissa användare når fortfarande den gamla ett tag', '⏳', 'dns', 'Gamla DNS-svar lever kvar tills deras TTL (giltighetstid) gått ut – därför tar flytt ibland timmar.'],
        ['Samma SQL-fråga kördes nyss, så svaret finns kvar i databasens minne', '🧮', 'db', 'Databasen sparar ofta senast använda sidor och planer – nästa fråga blir snabbare.'],
        ['En stor tabell blev snabb när databasen fick mer RAM', '💾', 'db', 'Mer minne = mer av datan ryms i databasens egen cache, så färre läsningar från disk.'],
        ['Appen visar gamla uppgifter även i flygplansläge', '✈️', 'bro', 'Lokalt sparade svar (Service Worker eller localStorage) finns i webbläsaren och funkar utan nät.'],
        ['Samma bild hämtas från ett närliggande datacenter i stället för från ursprungsservern', '📍', 'cdn', 'CDN:et svarar åt ursprungsservern så länge kopian är färsk.'],
      ].map(I) },
    { id: 'protokoll', name: 'Vilket protokoll används till vad?', icon: '📡', speed: 0.35, defTitle: 'Protokollen',
      desc: 'Protokoll är avtalade sätt att prata på. Olika jobb kräver olika protokoll – vilket passar i exemplet?',
      baskets: [
        { id: 'http', name: 'HTTP/HTTPS', icon: '🌐', def: 'Fråga-svar för webbsidor och API:er. HTTPS är HTTP med kryptering (TLS).', where: 'webbsidor, REST-API:er, formulär' },
        { id: 'ws', name: 'WebSocket', icon: '🔌', def: 'En öppen tvåvägsförbindelse som båda sidor kan skicka på när som helst.', where: 'chatt, live-spel, aktiekurser i realtid' },
        { id: 'smtp', name: 'E-post (SMTP/IMAP)', icon: '✉️', def: 'SMTP skickar mejl mellan servrar, IMAP läser dem från brevlådan.', where: 'skicka och läsa mejl' },
        { id: 'dns', name: 'DNS', icon: '📖', def: 'Översätter namn till IP-nummer.', where: 'varje gång du öppnar en ny adress' },
        { id: 'ssh', name: 'SSH och FTP', icon: '🖧', def: 'SSH loggar in krypterat på en annan dator, och SFTP/FTP flyttar filer.', where: 'underhåll av servrar, filöverföring' },
      ],
      items: [
        ['Du öppnar en vanlig webbsida', '📃', 'http', 'Webbläsaren skickar en HTTP-förfrågan och får HTML tillbaka.'],
        ['En app hämtar dagens väder som JSON från en REST-tjänst', '⛅', 'http', 'REST-API:er använder HTTP-verben GET, POST, PUT och DELETE.'],
        ['Du laddar upp en profilbild via ett formulär', '📤', 'http', 'En HTTP POST med filen som multipart/form-data.'],
        ['En chatt där nya meddelanden dyker upp utan att du laddar om', '💬', 'ws', 'WebSocket håller förbindelsen öppen så att servern kan skicka direkt.'],
        ['Livekurser på en handelsplats som uppdateras varje sekund', '📈', 'ws', 'Att fråga hela tiden (polling) vore slöseri – en öppen förbindelse är effektivare.'],
        ['Ett flerspelarspel i webbläsaren där alla ser varandras drag direkt', '🕹️', 'ws', 'Tvåvägs, låg fördröjning – typiskt för WebSocket.'],
        ['Din mejlklient hämtar nya brev från brevlådan', '📥', 'smtp', 'IMAP läser från brevlådan och låter flera enheter se samma mejl.'],
        ['En server skickar ett orderbekräftelsemejl', '🧾', 'smtp', 'SMTP flyttar mejlet från ditt bolags server till mottagarens.'],
        ['Datorn frågar vilket IP-nummer larospel.se har', '🔍', 'dns', 'DNS är telefonboken som översätter namn till nummer.'],
        ['En utvecklare loggar in i terminalen på en molnserver', '💻', 'ssh', 'SSH ger en krypterad terminal på en annan dator – kräver nyckel eller lösenord.'],
        ['Webbplatsens filer flyttas krypterat till webbservern', '🚚', 'ssh', 'SFTP går över SSH. Vanlig FTP är okrypterad och bör undvikas.'],
        ['Du ser hänglåset i adressfältet', '🔒', 'http', 'HTTPS = HTTP + TLS. Hänglåset betyder att trafiken är krypterad och att servern visat ett giltigt certifikat.'],
      ].map(I) },
  );

  const k = TR('kedjor');
  if (k && k.chains) k.chains.push({ id: 'https', name: 'Handskakningen bakom hänglåset (HTTPS)', icon: '🔐',
    intro: 'Innan en enda byte av sidan skickas måste din webbläsare och servern bli överens om hur de ska hålla trafiken hemlig. Bygg handskakningen i rätt ordning.',
    actorLabel: 'tjänst eller teknik', actorDef: 'tjänsterna och teknikerna', actorOne: 'en tjänst eller teknik',
    steps: [
      { id: 'tcp', n: 'Uppkoppling (TCP)', e: '🤝', o: 1, desc: 'Webbläsaren kopplar upp sig mot servern med en trevägs-handskakning: SYN, SYN-ACK, ACK.', more: 'Först när linjen är etablerad kan krypteringen förhandlas.' },
      { id: 'hello', n: 'Klienten hälsar (ClientHello)', e: '👋', o: 2, desc: 'Webbläsaren säger vilka TLS-versioner och krypteringsmetoder den kan, och skickar ett slumptal.', more: 'Servern väljer sedan det bästa som båda förstår.' },
      { id: 'cert', n: 'Servern visar certifikat', e: '📜', o: 3, desc: 'Servern svarar med sitt val och ett certifikat som bevisar vem den är – signerat av en betrodd utfärdare.', more: 'Webbläsaren kontrollerar utfärdare, giltighetstid och att namnet stämmer.' },
      { id: 'key', n: 'De kommer överens om en nyckel', e: '🗝️', o: 4, desc: 'Med nyckelutbyte (Diffie–Hellman) räknar båda fram samma hemliga sessionsnyckel – utan att den skickas över nätet.', more: 'Därför hjälper det inte att någon avlyssnar handskakningen.' },
      { id: 'fin', n: 'Klart – krypterad trafik', e: '🔒', o: 5, desc: 'Båda säger "Finished" och bekräftar att de räknat fram samma nyckel. Därefter är allt krypterat med sessionsnyckeln.', more: 'Hänglåset visas först nu.' },
      { id: 'http', n: 'HTTP-förfrågan skickas', e: '📨', o: 6, desc: 'Först nu skickas själva förfrågan – GET /index.html – krypterad så att ingen på vägen kan läsa den.', more: 'Cookies och lösenord är skyddade av samma tunnel.' },
    ],
    decoys: [
      { n: 'Servern skickar lösenordet i klartext', e: '📝', why: 'Lösenordet skickas aldrig bort i klartext – nyckeln räknas fram av båda sidor.', more: 'Att nyckeln aldrig skickas över nätet är hela poängen med nyckelutbyte.' },
      { n: 'Webbläsaren laddar ner hela sidan först', e: '⬇️', why: 'Sidan hämtas först när tunneln är krypterad – annars kunde andra läsa den.', more: 'Handskakningen sker före all innehållsdata.' },
    ],
    actors: [
      { n: 'Let’s Encrypt', b: 'cert', note: 'Ideell certifikatutfärdare – en stor anledning till att nästan alla sidor har hänglås i dag.' },
      { n: 'DigiCert', b: 'cert', note: 'Kommersiell certifikatutfärdare som många företag använder.' },
      { n: 'Diffie–Hellman', b: 'key', note: 'Matematiken som låter två parter enas om en hemlighet över en öppen linje.' },
      { n: 'TLS 1.3', b: 'hello', note: 'Dagens version – kortare handskakning och bara starka krypteringsmetoder.' },
      { n: 'Chrome', b: 'hello', note: 'Webbläsaren som skickar ClientHello.' },
      { n: 'Nginx', b: 'cert', note: 'Webbserver som ofta sköter TLS åt applikationen bakom.' },
    ] });
})();
