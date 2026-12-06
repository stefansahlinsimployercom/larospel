// 🌐 Webbutveckling, mer: vilken teknik löser problemet, vanlig kod eller AI (med gråzonen), och i 🔗 Kedjor & flöden:
// vad som händer från att du skriver en adress tills sidan syns.
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);
  const I = ([n, e, b, why]) => ({ n, e, b, why });
  const w = TR('webb');
  if (w) w.sets.push(
    { id: 'teknik', name: 'Vilken teknik löser det?', icon: '🛠️', speed: 0.35, defTitle: 'Teknikerna',
      desc: 'Bakom en vanlig webbplats finns statistik, grafik, säkerhet, algoritmer och lagring. Vilken sorts teknik löser problemet?',
      baskets: [
        { id: 'stat', name: 'Statistik och analys', icon: '📊', def: 'Räkna, jämföra och dra slutsatser ur data om hur sidan används.', where: 'besöksstatistik, A/B-test, svarstider' },
        { id: 'rita', name: 'Rita med kod', icon: '🎨', def: 'Grafik som skapas av kod: SVG, Canvas, WebGL och CSS-animationer.', where: 'diagram, kartor, spel, 3D' },
        { id: 'sak', name: 'Säkerhet', icon: '🔒', def: 'Skydda data och användare: kryptering, hashning, inloggning och spärrar.', where: 'HTTPS, lösenord, tvåstegsverifiering' },
        { id: 'algo', name: 'Algoritmer', icon: '⚙️', def: 'Smarta steg-för-steg-recept för att söka, sortera, hitta vägar och spara tid.', where: 'sök, sortering, cache, kartor' },
        { id: 'data', name: 'Lagring och databaser', icon: '🗄️', def: 'Spara saker – i webbläsaren (cookies, localStorage) eller i en databas på servern.', where: 'varukorgar, konton, ordrar' },
      ],
      items: [
        ['Räkna hur många som besökte sidan i dag', '👣', 'stat', 'Webbanalys räknar besök – helst utan att spåra enskilda personer.'],
        ['Testa om en grön eller blå köpknapp ger fler köp', '🟩', 'stat', 'A/B-test: hälften ser varje variant, och statistiken avgör om skillnaden är på riktigt eller slump.'],
        ['Ta fram medelvärde och spridning för hur snabbt sidan laddar', '⏱️', 'stat', 'Medelvärdet ljuger ibland – de långsammaste 5 % (percentiler) säger ofta mer.'],
        ['Rita ett diagram som uppdateras när datan ändras', '📈', 'rita', 'SVG – grafik som är text och kan ändras med kod.'],
        ['En 3D-modell av en sko som går att snurra', '👟', 'rita', 'WebGL använder grafikkortet direkt från webbläsaren.'],
        ['En laddningssnurra som rör sig', '🌀', 'rita', 'En CSS-animation – inga bilder behövs.'],
        ['Spara lösenord så att inte ens databasen vet vad de är', '🔑', 'sak', 'Lösenord hashas med salt – man kan kontrollera ett lösenord men inte räkna ut det baklänges.'],
        ['Logga in med en kod från mobilen också', '📲', 'sak', 'Tvåstegsverifiering – ett stulet lösenord räcker inte.'],
        ['Hänglåset i adressfältet', '🔐', 'sak', 'HTTPS (TLS) krypterar allt mellan dig och servern.'],
        ['Stoppa någon som gissar lösenord tusen gånger i minuten', '🚫', 'sak', 'Rate limiting – efter några försök får man vänta.'],
        ['Sökrutan föreslår ord medan du skriver', '🔎', 'algo', 'Prefixsökning i ett träd (trie) – snabb även med miljoner ord.'],
        ['Sortera produkterna efter pris', '💲', 'algo', 'Sorteringsalgoritm – en klassiker i datavetenskap.'],
        ['Hitta vägen till närmaste butik', '🗺️', 'algo', 'Kortaste vägen i ett nätverk av gator (Dijkstras algoritm).'],
        ['Visa samma bild snabbare andra gången', '⚡', 'algo', 'Cache – spara en kopia nära användaren och återanvänd den.'],
        ['Komma ihåg varukorgen tills du kommer tillbaka', '🛒', 'data', 'Sparas i en cookie eller i webbläsarens localStorage – som Lärospels progress.'],
        ['Hitta en enda order bland tio miljoner på ett ögonblick', '📦', 'data', 'Ett databasindex fungerar som registret i en bok.'],
        ['Spara användarnas konton och inställningar', '👤', 'data', 'En databas på servern.'],
      ].map(I) },
    { id: 'kodai', name: 'Vanlig kod eller AI?', icon: '🤖', speed: 0.3, defTitle: 'Hur väljer man?', defOpen: true,
      desc: 'Vanlig kod är deterministisk: samma indata ger alltid samma svar, och man kan följa varje steg. AI (maskininlärning, språkmodeller) är bra på det luddiga – språk, bilder, mönster – men svarar med sannolikheter och kan ha fel med full självsäkerhet. Ofta är det bäst att kombinera: AI föreslår, kod och människor kontrollerar.',
      baskets: [
        { id: 'kod', name: 'Vanlig kod', icon: '🧮', def: 'När svaret måste vara exakt, upprepbart och gå att granska – och reglerna går att skriva ner.', where: 'beräkningar, regler, flöden' },
        { id: 'ai', name: 'AI', icon: '🤖', def: 'När uppgiften är luddig och svår att beskriva med regler – språk, bilder, sammanfattningar. Ett ungefärligt svar duger, eller en människa granskar.', where: 'översättning, bildigenkänning, utkast' },
        { id: 'gra', name: 'Gråzon – det beror på', icon: '🌗', def: 'Båda går – eller en kombination. Avgörs av hur dyrt ett fel är, om beslutet måste kunna förklaras, och vad lagen kräver.', where: 'spam, rekommendationer, beslut om människor' },
      ],
      items: [
        ['Räkna ut momsen på en faktura', '🧾', 'kod', 'En exakt formel – en AI som "nästan" räknar rätt duger inte.'],
        ['Sortera kundlistan i bokstavsordning', '🔤', 'kod', 'Sortering är löst sedan länge – snabbt, exakt och gratis.'],
        ['Kolla att ett personnummer har rätt kontrollsiffra', '🆔', 'kod', 'Luhn-algoritmen – några rader kod.'],
        ['Räkna ut lönen enligt kollektivavtalet', '💰', 'kod', 'Måste vara exakt och gå att granska i efterhand.'],
        ['Skicka ett bekräftelsemejl när någon beställer', '📧', 'kod', 'En enkel regel: när X händer, gör Y.'],
        ['Översätta en kundrecension från japanska', '🌐', 'ai', 'Språk är luddigt – här är AI överlägset regler.'],
        ['Sammanfatta ett långt mötesprotokoll', '📝', 'ai', 'Bra utkast – men någon som var med bör läsa igenom.'],
        ['Känna igen vad som finns på en bild', '🖼️', 'ai', 'Bildigenkänning är ett klassiskt AI-område.'],
        ['Föreslå ett svar till en kund i chatten', '💬', 'ai', 'AI skriver utkastet, en människa eller tydliga regler avgör vad som skickas.'],
        ['Avgöra om ett mejl är spam', '🗑️', 'gra', 'Regler (svartlistor) och maskininlärning kombineras – och ibland hamnar viktig post fel.'],
        ['Föreslå produkter: "andra köpte också"', '🛍️', 'gra', 'Kan vara enkel statistik (räkna vad som köps ihop) eller maskininlärning.'],
        ['Rätta stavfel i ett formulär', '✏️', 'gra', 'En ordlista räcker långt – en språkmodell förstår sammanhanget bättre men kan "rätta" rätt ord.'],
        ['Bestämma om någon får låna pengar', '🏦', 'gra', 'Beslut om människor måste gå att förklara – lagen (t.ex. EU:s AI-förordning) ställer krav. AI kan hjälpa, men reglerna och ansvaret måste vara tydliga.'],
        ['Hitta konstiga mönster i serverns loggar', '🕵️', 'gra', 'Regler hittar det kända – AI kan hitta det okända, men larmar också i onödan.'],
      ].map(I) },
  );

  const k = TR('kedjor');
  if (k && k.chains) k.chains.push({ id: 'webbsida', name: 'Från adressfältet till färdig sida', icon: '🌐',
    intro: 'Du skriver en adress och trycker Enter. På en halv sekund har din dator pratat med flera andra datorer runt jorden. Bygg kedjan i rätt ordning.',
    actorLabel: 'företag eller teknik', actorDef: 'företagen och teknikerna', actorOne: 'ett företag eller en teknik',
    steps: [
      { id: 'dns', n: 'DNS-uppslag', e: '📖', o: 1, desc: 'Adressen (larospel.se) översätts till en IP-adress – som att slå upp ett nummer i en telefonkatalog.', more: 'Svaret sparas (cachas) en stund, så nästa gång går det fortare.' },
      { id: 'tls', n: 'Anslutning och kryptering', e: '🔐', o: 2, desc: 'Datorn kopplar upp sig mot servern (TCP) och kommer överens om kryptering (TLS) – därav hänglåset.', more: 'Servern visar ett certifikat som bevisar att den är den den säger sig vara.' },
      { id: 'cdn', n: 'CDN eller server tar emot', e: '🛰️', o: 3, desc: 'Förfrågan (HTTP) går ofta först till ett CDN – en kopia av sidan nära dig.', more: 'Har CDN:et en färsk kopia slipper förfrågan resa hela vägen till ursprungsservern.' },
      { id: 'server', n: 'Servern kör kod', e: '🖥️', o: 4, desc: 'Servern bygger sidan – frågar kanske en databas efter dina uppgifter.', more: 'Här körs till exempel inloggning, varukorg och sökningar.' },
      { id: 'svar', n: 'Svaret kommer tillbaka', e: '📨', o: 5, desc: 'Servern skickar HTML med en statuskod – 200 OK om allt gick bra.', more: 'Felkoder som 404 och 500 skickas samma väg.' },
      { id: 'resurser', n: 'Webbläsaren hämtar resten', e: '🧩', o: 6, desc: 'HTML:en pekar på CSS, JavaScript, bilder och typsnitt – som hämtas parallellt.', more: 'En vanlig sida gör ofta 50–100 sådana förfrågningar.' },
      { id: 'rita', n: 'Sidan ritas upp', e: '🎨', o: 7, desc: 'Webbläsaren bygger upp sidan, räknar ut layouten, målar pixlarna och kör JavaScript.', more: 'Därför syns texten ibland före bilderna.' },
    ],
    decoys: [
      { n: 'Faxa adressen till leverantören', e: '📠', why: 'Inget fax i webbens kedja – allt sker automatiskt mellan datorer.', more: 'Fax skickar bilder av papper över telefonnätet.' },
      { n: 'Skriva ut sidan', e: '🖨️', why: 'Utskrift är något du kan välja efteråt – inget steg för att visa sidan.', more: 'Webbsidor kan ha en egen stil för utskrift (print-CSS).' },
    ],
    actors: [
      { n: 'Cloudflare 1.1.1.1', b: 'dns', note: 'USA – en av de snabbaste offentliga DNS-tjänsterna.' },
      { n: 'Google Public DNS (8.8.8.8)', b: 'dns', note: 'USA – Googles DNS-tjänst.' },
      { n: 'Let’s Encrypt', b: 'tls', note: 'Ideell organisation som delar ut gratis certifikat – en stor anledning till att nästan alla sidor har hänglås i dag.' },
      { n: 'Akamai', b: 'cdn', note: 'USA – ett av de äldsta och största CDN:en.' },
      { n: 'Cloudflare CDN', b: 'cdn', note: 'Kopior av sidor i hundratals städer världen över.' },
      { n: 'Amazon Web Services', b: 'server', note: 'USA – världens största molnleverantör.' },
      { n: 'PostgreSQL', b: 'server', note: 'Fri databas som många servrar frågar.' },
      { n: 'GitHub Pages', b: 'svar', note: 'Gratis statiska sidor – här ligger Lärospel.' },
      { n: 'jsDelivr', b: 'resurser', note: 'Gratis CDN för kodbibliotek och data – Lärospel hämtar kartorna därifrån.' },
      { n: 'Chrome (Blink)', b: 'rita', note: 'Googles webbläsare och dess ritmotor.' },
      { n: 'Firefox (Gecko)', b: 'rita', note: 'Mozillas fria webbläsare.' },
      { n: 'Safari (WebKit)', b: 'rita', note: 'Apples webbläsare.' },
    ] });
})();
