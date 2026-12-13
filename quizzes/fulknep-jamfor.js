// Fulknep: orättvisa jämförelser. Nytt knep "Ideal mot nidbild" (ena sidans bästa tänkbara version mot den andras sämsta)
// och dess släktingar, så att man lär sig skilja dem åt. Påhittade världar (Zorbia, Snigelligan) – ingen verklig politik.
// Laddas efter fulknep-def.js, därför har korgarna egna def/where här.
(() => {
  const t = (window.TRACKS || []).find(x => x.id === 'fulknep'); if (!t || t.sets.some(s => s.id === 'jamforelser')) return;
  const I = (n, e, b, why) => ({ n, e, b, why });
  t.sets.push({ id: 'jamforelser', speed: 0.35, name: 'Orättvisa jämförelser', icon: '⚖️', defTitle: 'Vad betyder knepen? (definition och var de är vanliga)',
    desc: 'En jämförelse är bara rättvis om båda sidor bedöms på samma nivå: ideal mot ideal, eller verklighet mot verklighet. Vilket knep används?',
    baskets: [
      { id: 'ideal', name: 'Ideal mot nidbild', icon: '🎭', def: 'Man jämför den egna sidans bästa tänkbara version (så som den borde fungera) med den andra sidans sämsta verklighet eller en karikatyr av den. Jämförelsen är skev redan från början.', where: 'debatter om samhällssystem, organisationsmodeller och "vårt sätt mot deras sätt"' },
      { id: 'nirvana', name: 'Nirvana-felslutet', icon: '☁️', def: 'Man förkastar en verklig lösning för att den inte är perfekt, och jämför den med ett felfritt alternativ som inte finns.', where: 'beslut om reformer, produkter och säkerhetsåtgärder' },
      { id: 'skotte', name: 'Ingen sann skotte', icon: '🏴', def: 'När ett motexempel dyker upp definierar man om gruppen eller idén så att exemplet "inte räknas". Då kan idén aldrig motbevisas.', where: 'försvar av en grupp, idé eller ett lag' },
      { id: 'appel', name: 'Äpplen och päron', icon: '🍐', def: 'Man jämför saker som inte går att jämföra rakt av: olika storlek, tid, förutsättningar eller mått, och drar slutsatser som om de vore likvärdiga.', where: 'statistik, topplistor och jämförelser mellan länder eller företag' },
      { id: 'korsbar', name: 'Körsbärsplockning', icon: '🍒', def: 'Man väljer bara ut de fakta och siffror som stöder ens sak och tiger om resten.', where: 'reklam, statistik i debatter och produkttester' },
      { id: 'halm', name: 'Halmgubbe', icon: '🌾', def: 'Man förvränger motpartens åsikt till en svagare eller mer extrem version och angriper den i stället för det som faktiskt sades.', where: 'debatter, kommentarsfält och vinklade rubriker' },
    ],
    items: [
      I('"Med vårt nya färjeschema blir det aldrig förseningar. Det är något annat än de privata färjorna, som alltid är sena och smutsiga."', '⛴️', 'ideal', 'Ideal mot nidbild: ett schema på papper (hur det borde bli) jämförs med det sämsta av verkligheten hos den andra sidan.'),
      I('"I vårt andelsbageri bestämmer alla tillsammans och ingen blir lurad. I kedjebagerierna tänker ägarna bara på att sko sig."', '🥖', 'ideal', 'Ideal mot nidbild: den egna modellen beskrivs som den är tänkt, den andra genom sina värsta exempel. Rättvist vore att jämföra verkliga andelsbagerier med verkliga kedjor.'),
      I('"Snigelligans fria marknad belönar alltid de flitigaste. I Sniglarnas förbund styrs allt av lata byråkrater."', '🐌', 'ideal', 'Ideal mot nidbild: knepet fungerar åt båda hållen. Lärobokens version av den ena modellen ställs mot en karikatyr av den andra.'),
      I('"Vår plan för fruktmarknaden ger rättvisa priser åt alla. Dagens marknad? Kaos och girighet, det vet ju alla."', '🍎', 'ideal', 'Ideal mot nidbild: planen bedöms efter sina mål, den nuvarande marknaden efter sina sämsta sidor.'),
      I('"Den nya bron minskar köerna med en tredjedel, men det blir fortfarande köer. Alltså är den inte värd att bygga."', '🌉', 'nirvana', 'Nirvana-felslutet: bron jämförs med en perfekt lösning som inte finns, i stället för med att inte bygga någon bro alls.'),
      I('"Visst är bageriet i Norrby bra, men tänk dig ett bageri som aldrig tar slut på bröd! Då är Norrby inget att ha."', '🍞', 'nirvana', 'Nirvana-felslutet: ett verkligt bageri döms ut för att det inte är felfritt.'),
      I('"Cykelhjälmar skyddar inte mot alla skador, så vi kan lika gärna strunta i dem."', '🚲', 'nirvana', 'Nirvana-felslutet: en åtgärd som hjälper mycket förkastas för att den inte hjälper mot allt.'),
      I('"Andelsbageriet i Söderby gick i konkurs? Det var inget riktigt andelsbageri, då hade det aldrig hänt."', '🏴', 'skotte', 'Ingen sann skotte: motexemplet definieras bort, så att idén aldrig kan visa sig fel. Det är så idealet skyddas från verkligheten.'),
      I('"Ingen riktig snigelryttare skulle fuska. Han som fuskade i finalen var alltså ingen riktig snigelryttare."', '🐌', 'skotte', 'Ingen sann skotte: gruppen ritas om i efterhand för att slippa motexemplet.'),
      I('"Lilla Ekö har bara 300 invånare och nästan inga inbrott. Storstaden Zorbopol borde göra som Ekö."', '🏝️', 'appel', 'Äpplen och päron: en ö med 300 invånare och en storstad har helt olika förutsättningar.'),
      I('"Fruktbutiken sålde mer i december än i februari – den nya skylten i januari var alltså ett misstag."', '🪧', 'appel', 'Äpplen och päron: julhandel jämförs med en vanlig vintermånad. Säsongen förklarar skillnaden bättre än skylten.'),
      I('"Färjan var i tid tre dagar i rad när borgmästaren åkte med. Färjebolaget sköter sig utmärkt!"', '🍒', 'korsbar', 'Körsbärsplockning: tre utvalda dagar sägs representera hela året.'),
      I('"Ni som vill ha andelsbagerier vill att alla ska baka sitt eget bröd varje morgon."', '🌾', 'halm', 'Halmgubbe: motpartens förslag förvrängs till något orimligt. Skillnaden mot ideal mot nidbild: här förvrängs ARGUMENTET, där förvrängs JÄMFÖRELSEN.'),
    ],
  });
})();
