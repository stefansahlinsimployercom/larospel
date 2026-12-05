// Algoritmerna: vad varje idé är och var den används – visas i rutan "ⓘ Vad är idéerna?" i sorteringsspelen (basket.def/where i sort.js).
(() => {
  const t = (window.TRACKS || []).find(x => x.id === 'algoritmer'); if (!t) return;
  const D = {
    fourier: ['Fouriertransformen delar upp en signal – ljud, bild eller radiovåg – i enkla svängningar (sinusvågor) med olika frekvens. Då ser man vilka toner eller mönster som finns i den.', 'MP3 och JPEG, Shazam, brusreducering, mobilnät och medicinska bilder (MR)'],
    dijkstra: ['Dijkstras algoritm hittar kortaste (eller snabbaste) vägen i ett nätverk av punkter och vägar genom att hela tiden gå vidare från den punkt som ligger närmast starten.', 'GPS och kartappar, internettrafik som skickas mellan routrar, spel där figurer hittar vägen'],
    pagerank: ['PageRank räknar ut hur viktig en sida är utifrån hur många viktiga sidor som länkar till den – en länk är som en röst.', 'sökmotorer, rekommendationer och analys av vem som är central i ett nätverk'],
    bayes: ['Bayes sats uppdaterar en sannolikhet när man får nya ledtrådar: hur troligt något var från början vägs ihop med hur väl ledtråden passar.', 'skräppostfilter, medicinska tester, väderprognoser och självkörande bilar'],
    gradient: ['Gradientnedstigning letar upp det bästa svaret genom att ta små steg i den riktning där felet minskar mest – som att gå nedför en backe i dimma.', 'träning av AI och neurala nätverk, och optimering inom teknik och ekonomi'],
    rsa: ['RSA är kryptering med två nycklar: en publik som alla får använda för att låsa, och en hemlig som bara mottagaren har för att låsa upp. Säkerheten bygger på att det är extremt svårt att dela upp stora tal i faktorer.', 'säkra webbsidor (hänglåset, https), bank-id, e-post och digitala signaturer'],
    hash: ['Hashning gör om vilken data som helst till ett kort "fingeravtryck" med fast längd. Samma data ger alltid samma fingeravtryck, men det går inte att räkna baklänges.', 'lagring av lösenord, kontroll av nedladdade filer, blockkedjor och snabba uppslag i databaser'],
    felkorr: ['Felrättande koder lägger till lite extra, smart utvald information så att mottagaren kan upptäcka och laga fel som uppstår på vägen.', 'QR-koder, cd- och dvd-skivor, mobilnät, wifi och rymdsonder'],
    komp: ['Komprimering hittar upprepningar och mönster och skriver dem kortare, så att filen tar mindre plats. Ibland kastas detaljer man ändå inte märker (som i MP3).', 'zip-filer, bilder, musik, video och videosamtal'],
    binar: ['Sökning genom halvering (binärsökning) letar i en sorterad lista genom att titta i mitten och slänga den halva där svaret inte kan finnas – om och om igen. En miljon saker tar bara cirka 20 steg.', 'uppslag i databaser och ordböcker, felsökning ("vilken ändring förstörde?") och spel som "gissa talet"'],
    kalman: ['Kalmanfiltret väger ihop osäkra mätningar och en förutsägelse om var något borde vara, och ger en bättre gissning än varje mätning för sig.', 'GPS i mobilen, flygplan och rymdfarkoster, drönare och självkörande bilar'],
    monte: ['Monte Carlo-metoden slumpar fram massor av möjliga utfall och räknar hur ofta något händer, när det är för svårt att räkna exakt.', 'väderprognoser, risker inom försäkring och ekonomi, fysik, datorgrafik och spel-AI'],
  };
  t.sets.forEach(s => {
    if (!s.baskets.some(b => D[b.id])) return;
    s.defTitle = 'Vad är idéerna och var används de?';
    s.baskets.forEach(b => { const d = D[b.id]; if (d) [b.def, b.where] = d; });
  });
})();
