// Fler skämt och fler mekaniska saker – läggs till i spåren 'skamt' och 'mekanik'.
// Skämten är skrivna för spelet eller traditionella, anonyma folkskämt.
(() => {
  const T = id => (window.TRACKS || []).find(t => t.id === id);
  const skamt = T('skamt'), mek = T('mekanik');
  if (skamt) skamt.items.push(
    { id: 'skelett', e: '💀', parts: ['Varför går skelett aldrig på fest?', ' De har ingen kropp att gå med.'], punch: 1, tags: ['dubbel'],
      why: 'Traditionellt: "ingen kropp att gå med" kan låta som en ursäkt – men skelett saknar ju bokstavligen kropp.' },
    { id: 'restaurang', e: '🍲', parts: ['– Kypare, det ligger en fluga i min soppa!', ' – Tyst, annars vill alla ha en.'], punch: 1, tags: ['vandning', 'absurd'],
      why: 'Klassisk kyparskämtsform: klagomålet behandlas som om flugan vore en lyx.' },
    { id: 'bantning', e: '🍰', parts: ['Jag har gått på diet i tre veckor.', ' Hittills har jag förlorat 21 dagar.'], punch: 1, tags: ['dubbel', 'vandning'],
      why: '"Förlorat" väntar vi oss ska handla om kilon – men det är dagarna som försvunnit.' },
    { id: 'gps', e: '🗺️', parts: ['Min GPS sa "sväng vänster om 200 meter".', ' Jag svängde vänster 200 gånger.', ' Nu vet ingen av oss var vi är.'], punch: 1, tags: ['missforstand', 'absurd'],
      why: 'En instruktion tolkas fel – och sedan följs den felaktiga tolkningen till punkt och pricka.' },
    { id: 'vaxt', e: '🪴', parts: ['Jag pratar med mina växter varje dag.', ' De har slutat svara.', ' Det var nog något jag sa.'], punch: 2, tags: ['absurd', 'vandning'],
      why: 'Absurd logik: att växterna inte svarar behandlas som ett relationsproblem.' },
    { id: 'mattebok', e: '📘', parts: ['Varför var matteboken ledsen?', ' Den hade för många problem.'], punch: 1, tags: ['dubbel'],
      why: 'Traditionellt: "problem" är både räkneuppgifter och bekymmer.' },
    { id: 'chef', e: '👔', parts: ['Chefen sa: "Tänk utanför boxen."', ' Så jag satte mig på parkeringen.', ' Nu har jag ett nytt kontor där.'], punch: 1, tags: ['missforstand', 'absurd'],
      why: 'En bildlig uppmaning tas bokstavligt – och leder till ett ännu mer bokstavligt resultat.' },
    { id: 'tre-ord', e: '🧳', parts: ['Jag packade allt jag behövde:', ' pass,', ' biljett', ' och ett lugnt sinne – som jag glömde på flygplatsen.'], punch: 3, tags: ['tre', 'vandning'],
      why: 'Regeln om tre: två konkreta saker, sedan en abstrakt – och den tappas bort som om den vore en väska.' },
    { id: 'snigel', e: '🐌', parts: ['En snigel blev rånad av två sköldpaddor.', ' Polisen frågade vad som hänt.', ' – Jag vet inte, allt gick så fort!'], punch: 2, tags: ['vandning', 'absurd'],
      why: 'Traditionellt: vi tänker på sköldpaddor som långsamma – men ur snigelns perspektiv är de blixtsnabba.' },
    { id: 'vadret', e: '🌧️', parts: ['Det regnade så mycket i helgen', ' att ankorna gick med paraply.'], punch: 1, tags: ['overdrift', 'absurd'],
      why: 'Överdrift: regnet blåses upp tills till och med de som älskar vatten skyddar sig.' },
    { id: 'ordbok', e: '📖', parts: ['Jag skulle slå upp ordet "lat" i ordboken,', ' men orkade inte.'], punch: 1, tags: ['vandning'],
      why: 'Skämtet gestaltar själva ordet: berättaren är precis det hen skulle slå upp.' },
    { id: 'kalender', e: '📅', parts: ['– Hur många dagar har en månad?', ' – Alla har 28.'], punch: 1, tags: ['dubbel', 'vandning'],
      why: 'Traditionell gåta: vi tänker "vilken månad har 28 dagar?" – men alla har minst 28.' },
  );
  if (mek) mek.items.push(
    { id: 'gungbrada', n: 'Gungbräda', e: '🛝', tags: ['havstang'], why: 'En ren hävstång: brädan vrids kring stödet i mitten. Den tyngre flyttar sig närmare mitten för att väga jämnt.' },
    { id: 'tang', n: 'Tång', e: '🗜️', tags: ['havstang'], why: 'Två hävstänger som delar stödpunkt – långa handtag och korta käftar ger stort grepp.' },
    { id: 'spik', n: 'Spik', e: '📌', tags: ['kil'], why: 'Spetsen är en kil som trycker isär träets fibrer.' },
    { id: 'hammare-klo', n: 'Hammare som drar ut spik', e: '🔨', tags: ['havstang', 'kil'], why: 'Klon är en kil som går in under spikhuvudet, och skaftet blir en lång hävstång med huvudet som stödpunkt.' },
    { id: 'rullstolsramp', n: 'Rullstolsramp', e: '♿', tags: ['lutande', 'hjul'], why: 'Rampen är ett lutande plan, och rullstolens hjul och axel gör att den rullar uppför.' },
    { id: 'ratt', n: 'Ratt i en bil', e: '🚘', tags: ['hjul'], why: 'Ratten är ett stort hjul på en tunn axel – en lätt vridning blir en kraftig vridning på styrningen.' },
    { id: 'persienn', n: 'Persienn med snöre', e: '🪟', tags: ['block'], why: 'Snöret löper över små trissor upptill – du drar nedåt, persiennen åker uppåt.' },
    { id: 'segelbat', n: 'Segelbåtens skot', e: '⛵', tags: ['block', 'hjul'], why: 'Skotet går genom block som delar upp kraften. Vinschen är hjul och axel som gör det lättare att dra hem.' },
    { id: 'arkimedes', n: 'Arkimedes skruv (vattenpump)', e: '💧', tags: ['skruv', 'hjul'], why: 'En skruv i ett rör lyfter vatten när den vrids – och veven är hjul och axel.' },
    { id: 'trappa', n: 'Trappa', e: '🪜', tags: ['lutande'], why: 'Ett lutande plan i steg: längre väg än rakt upp, men varje kliv är lätt.' },
    { id: 'pizzaskarare', n: 'Pizzaskärare', e: '🍕', tags: ['hjul', 'kil'], why: 'Ett hjul som rullar – och kanten är en kil som skär.' },
    { id: 'skruvmejsel', n: 'Skruvmejsel', e: '🪛', tags: ['hjul', 'skruv'], why: 'Det tjocka handtaget är hjulet, det smala skaftet axeln – och den skruvar i en skruv.' },
  );
})();
