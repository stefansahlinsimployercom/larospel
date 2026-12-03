// Påfyllning: en ny uppsättning i Algoritmerna, en ny i Zoologi och antiken i Historia.
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);
  const rows = list => list.map(([n, e, b, why]) => ({ n, e, b, why }));
  const a = TR('algoritmer');
  if (a) a.sets.push({ id: 'var2', name: 'Fler idéer i vardagen', icon: '🧰', speed: 0.45,
    desc: 'Sex idéer till. Hashning: gör om data till ett kort "fingeravtryck". Felrättande koder: lägg till lite extra så att fel kan lagas. Komprimering: hitta upprepningar och skriv dem kortare. Sökning i sorterad lista: halvera där du letar, om och om igen. Kalmanfilter: väg ihop osäkra mätningar till en bättre gissning. Monte Carlo: slumpa massor av gånger och räkna hur det brukar gå.',
    baskets: [
      { id: 'hash', name: 'Hashning', icon: '🔑' }, { id: 'felkorr', name: 'Felrättande koder', icon: '🩹' }, { id: 'komp', name: 'Komprimering', icon: '🗜️' },
      { id: 'binar', name: 'Sökning genom halvering', icon: '✂️' }, { id: 'kalman', name: 'Kalmanfilter', icon: '🛰️' }, { id: 'monte', name: 'Monte Carlo', icon: '🎰' },
    ],
    items: rows([
      ['Webbplatsen sparar inte ditt lösenord – bara ett fingeravtryck av det', '🔒', 'hash', 'Lösenordet hashas: samma lösenord ger alltid samma fingeravtryck, men det går inte att räkna baklänges.'],
      ['Datorn kollar att en nedladdad fil inte har ändrats', '📥', 'hash', 'Filens hash jämförs med den som utgivaren publicerat – minsta ändring ger ett helt annat fingeravtryck.'],
      ['Blockkedjor som bitcoin', '⛓️', 'hash', 'Varje block innehåller hashen av det förra – ändrar man något bakåt går kedjan sönder.'],
      ['En repad cd-skiva spelar ändå', '💿', 'felkorr', 'Extra kontrolldata (Reed–Solomon-koder) gör att spelaren kan räkna ut det som saknas.'],
      ['QR-koden fungerar fast ett hörn är trasigt', '🔳', 'felkorr', 'QR-koder har inbyggd felrättning – upp till ungefär 30 % kan saknas.'],
      ['Bilder från rymdsonder långt bort', '🛸', 'felkorr', 'Signalen är svag och störd – felrättande koder gör att bilderna kommer fram hela.'],
      ['En zip-fil blir mycket mindre än originalet', '🤐', 'komp', 'Upprepade mönster skrivs kortare – "aaaaaa" blir ungefär "6 × a".'],
      ['Videosamtal fungerar över ett vanligt nät', '📹', 'komp', 'Bara det som ändras mellan bilderna skickas – resten återanvänds.'],
      ['Hitta ett ord i en ordbok på några få försök', '📖', 'binar', 'Slå upp mitten, välj rätt halva, upprepa – 1 000 000 ord kräver bara ungefär 20 steg.'],
      ['Git hittar vilken ändring som skapade en bugg', '🐛', 'binar', '"git bisect" testar mitt emellan en bra och en dålig version och halverar tills felet är hittat.'],
      ['Gissa ett tal mellan 1 och 100 på högst sju försök', '🔢', 'binar', 'Gissa alltid mitt i det som är kvar – 100 → 50 → 25 … två upphöjt till sju är 128.'],
      ['Mobilens blå prick på kartan rör sig mjukt', '📍', 'kalman', 'GPS, rörelsesensorer och tidigare position vägs ihop – varje mätning är osäker men tillsammans blir de bra.'],
      ['Apollo-farkosten navigerade till månen', '🌕', 'kalman', 'Kalmanfiltret användes i Apollos navigationsdator för att kombinera mätningar.'],
      ['Självkörande bilar vet var de är', '🚗', 'kalman', 'Kamera, radar och hjulsensorer vägs ihop till en säkrare bild av var bilen är.'],
      ['Väderprognosen visar många möjliga stormbanor', '🌀', 'monte', 'Man kör modellen många gånger med lite olika startvärden och ser hur utfallen sprider sig.'],
      ['Datorspel som räknar ut ljus och skuggor realistiskt', '🎮', 'monte', 'Massor av slumpade ljusstrålar räknas ut och medelvärdet ger en verklig bild.'],
      ['Räkna ut risken att pensionspengarna tar slut', '📊', 'monte', 'Tusentals slumpade framtider simuleras – andelen där pengarna räcker blir sannolikheten.'],
    ]) });
  const z = TR('zoologi');
  if (z) z.sets.push({ id: 'foda', name: 'Vad äter djuret?', icon: '🍽️', speed: 0.6,
    desc: 'Växtätare, köttätare eller allätare? Se upp – utseendet kan lura (pandan är en rovdjurssläkting som nästan bara äter bambu).',
    baskets: [{ id: 'vaxt', name: 'Växtätare', icon: '🌿' }, { id: 'kott', name: 'Köttätare', icon: '🥩' }, { id: 'all', name: 'Allätare', icon: '🍽️' }],
    items: rows([
      ['Ko', '🐄', 'vaxt', 'Äter gräs – och idisslar för att hinna bryta ner det.'],
      ['Giraff', '🦒', 'vaxt', 'Äter blad högt uppe i träden, gärna akacia.'],
      ['Koala', '🐨', 'vaxt', 'Äter nästan bara eukalyptusblad.'],
      ['Jättepanda', '🐼', 'vaxt', 'Hör till rovdjuren men äter nästan bara bambu.'],
      ['Elefant', '🐘', 'vaxt', 'Äter gräs, blad och bark – upp till 150 kg om dagen.'],
      ['Kanin', '🐇', 'vaxt', 'Äter gräs och örter.'],
      ['Zebra', '🦓', 'vaxt', 'Betar gräs på savannen.'],
      ['Flodhäst', '🦛', 'vaxt', 'Betar gräs på natten – trots att den är farlig.'],
      ['Lejon', '🦁', 'kott', 'Jagar zebror, antiloper och gnuer.'],
      ['Varg', '🐺', 'kott', 'Jagar älg, rådjur och mindre djur.'],
      ['Örn', '🦅', 'kott', 'Rovfågel – fångar fisk, harar och fåglar.'],
      ['Krokodil', '🐊', 'kott', 'Ligger på lur och tar djur som kommer till vattnet.'],
      ['Isbjörn', '🐻‍❄️', 'kott', 'Lever nästan bara på säl – världens största landrovdjur.'],
      ['Späckhuggare', '🐋', 'kott', 'Jagar fisk, sälar och till och med valar.'],
      ['Gepard', '🐆', 'kott', 'Jagar mindre antiloper i hög fart.'],
      ['Orm', '🐍', 'kott', 'Alla ormar äter andra djur – möss, ägg, grodor.'],
      ['Brunbjörn', '🐻', 'all', 'Äter bär, rötter, myror, fisk och kadaver – mycket mer växter än man tror.'],
      ['Gris', '🐖', 'all', 'Äter nästan allt.'],
      ['Tvättbjörn', '🦝', 'all', 'Äter frukt, insekter, grodor och gärna sopor.'],
      ['Råtta', '🐀', 'all', 'Äter allt från säd till matrester.'],
      ['Kråka', '🐦‍⬛', 'all', 'Äter insekter, frön, ägg och kadaver.'],
      ['Schimpans', '🐒', 'all', 'Mest frukt – men jagar ibland mindre apor.'],
      ['Räv', '🦊', 'all', 'Smågnagare, men också bär, frukt och matrester.'],
    ]) });
  const h = TR('historia');
  if (h) h.categories.push({ id: 'antiken2', name: 'Antiken: fler händelser', icon: '🏺', events: [
    { e: 'Cheopspyramiden byggs', y: -2560, more: 'Ungefär – den var världens högsta byggnad i nästan 4 000 år.' },
    { e: 'Konfucius föds', y: -551 },
    { e: 'Slaget vid Marathon', y: -490, more: 'Sägnen om löparen som sprang till Aten gav namn åt maratonloppet.' },
    { e: 'Parthenon i Aten invigs', y: -438 },
    { e: 'Sokrates döms till döden', y: -399 },
    { e: 'Hannibal korsar Alperna med elefanter', y: -218 },
    { e: 'Kleopatra dör', y: -30 },
    { e: 'Vesuvius begraver Pompeji', y: 79 },
    { e: 'Colosseum invigs', y: 80 },
    { e: 'Konstantinopel blir romersk huvudstad', y: 330 },
    { e: 'Kristendomen blir romersk statsreligion', y: 380 },
  ] });
})();
