// Påfyllning (svep 17, 2026-12-08): Historia – upptäckare och tre länders historia (USA, Kina, Ryssland), Ekonomi – hur vi får elen.
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);

  const h = TR('historia');
  if (h) {
    const have = new Set(h.categories.flatMap(c => (c.events || []).map(e => e.e)));
    const add = (id, name, icon, events) => {
      if (h.categories.some(c => c.id === id)) return;
      h.categories.push({ id, name, icon, events: events.filter(e => !have.has(e.e)) });
    };
    add('upptackare', 'Upptäckare och upptäcktsresor', '🧭', [
      { e: 'Leif Eriksson når Nordamerika (Vinland)', y: 1000, more: 'Vikingarna bodde en kort tid i L’Anse aux Meadows på Newfoundland – 500 år före Columbus.' },
      { e: 'Marco Polo lämnar Venedig mot Kina', y: 1271, more: 'Hans bok om resan gjorde Kina känt i Europa, men vissa forskare tvivlar på hur mycket han själv såg.' },
      { e: 'Bartolomeu Dias rundar Godahoppsudden', y: 1488, more: 'Därmed fanns en sjöväg runt Afrika, vilket banade väg för Vasco da Gama.' },
      { e: 'Columbus når Amerika', y: 1492, more: 'Han trodde att han kommit till Asien och kallade urinvånarna "indianer".' },
      { e: 'Vasco da Gama når Indien sjövägen', y: 1498, more: 'Sjövägen gjorde Portugal rikt på kryddhandel.' },
      { e: 'Magellans expedition seglar ut för att runda jorden', y: 1519, more: 'Magellan dog på Filippinerna, men ett av fem skepp, Victoria, kom hem 1522 och fullbordade den första jordenruntseglingen.' },
      { e: 'James Cook når Australiens östkust', y: 1770, more: 'Han kartlade också Nya Zeeland och Stilla havet – och bevisade att det inte fanns något stort sydligt "Terra Australis" så som man trott.' },
      { e: 'Lewis och Clark når Stilla havet', y: 1805, more: 'En expedition ledd av två officerare som kartlade västra Nordamerika, med hjälp av guiden Sacagawea.' },
      { e: 'Nordenskiöld rundar Asiens nordkust med Vega', y: 1879, more: 'Svensken Adolf Erik Nordenskiöld var först med att segla Nordostpassagen.' },
      { e: 'Nansen ger sig av med Fram mot Nordpolen', y: 1893, more: 'Skeppet byggdes för att frysa fast och driva med isen över polarhavet.' },
      { e: 'Andrées ballongexpedition mot Nordpolen', y: 1897, more: 'Svenska ingenjören Andrée försvann med två kamrater. Resterna hittades av en slump 1930 på Vitön.' },
      { e: 'Amundsen når Sydpolen', y: 1911, more: 'Han kom fram före britten Scott, som dog på hemvägen 1912.' },
      { e: 'Hillary och Tenzing når Mount Everests topp', y: 1953, more: 'Edmund Hillary och sherpan Tenzing Norgay var de första som bekräftats nå toppen.' },
    ]);
    add('usa', 'USA:s historia', '🗽', [
      { e: 'USA:s självständighetsförklaring', y: 1776 },
      { e: 'George Washington blir USA:s förste president', y: 1789 },
      { e: 'Louisiana-köpet – USA fördubblar sin yta', y: 1803, more: 'USA köpte ett enormt område av Frankrike för ca 15 miljoner dollar.' },
      { e: 'Det amerikanska inbördeskriget börjar', y: 1861 },
      { e: 'Slaveriet avskaffas i hela USA', y: 1865, more: 'Det trettonde tillägget till konstitutionen antogs efter inbördeskriget.' },
      { e: 'Den första transkontinentala järnvägen blir klar', y: 1869 },
      { e: 'Kvinnor får rösträtt i hela USA', y: 1920 },
      { e: 'Wall Street-kraschen', y: 1929, more: 'Startskottet till den stora depressionen.' },
      { e: 'Attacken mot Pearl Harbor', y: 1941, more: 'USA gick in i andra världskriget dagen efter.' },
      { e: 'Martin Luther King håller talet I Have a Dream', y: 1963 },
      { e: 'Terrorattackerna den 11 september', y: 2001 },
      { e: 'Barack Obama väljs till president', y: 2008, more: 'Den förste svarte presidenten i USA.' },
    ]);
    add('kina', 'Kinas historia', '🐉', [
      { e: 'Qin Shi Huang enar Kina', y: -221, more: 'Den förste kejsaren. Han är begravd med terrakottaarmén.' },
      { e: 'Zhang Qian reser västerut – Sidenvägen öppnas', y: -138, more: 'Hans färd ledde till handel mellan Kina och Västasien och Europa.' },
      { e: 'Tangdynastin tar makten', y: 618, more: 'Ofta sedd som en guldålder för kinesisk kultur och poesi.' },
      { e: 'Kublai Khan grundar Yuandynastin', y: 1271, more: 'Mongolerna styrde Kina. Marco Polo besökte hans hov.' },
      { e: 'Mingdynastin börjar', y: 1368, more: 'Under Ming byggdes mycket av den Kinesiska muren och Förbjudna staden.' },
      { e: 'Qingdynastin – den sista kejsarätten – tar makten', y: 1644 },
      { e: 'Första opiumkriget bryter ut', y: 1839, more: 'Storbritannien tvingade Kina att öppna sina hamnar och lämna ifrån sig Hongkong.' },
      { e: 'Kejsardömet faller – Kina blir republik', y: 1912 },
      { e: 'Folkrepubliken Kina utropas', y: 1949, more: 'Mao Zedong utropade den i Peking efter inbördeskriget.' },
      { e: 'Kulturrevolutionen börjar', y: 1966 },
      { e: 'Deng Xiaoping inleder reformer och öppning', y: 1978, more: 'Startade Kinas ekonomiska uppsving.' },
      { e: 'Kina går med i WTO', y: 2001 },
    ]);
    add('ryssland', 'Rysslands historia', '🪆', [
      { e: 'Rurik tar makten i Novgorod – Rus börjar', y: 862, more: 'Enligt krönikorna kom varjager (vikingar) och grundade den första ryska staten.' },
      { e: 'Vladimir av Kiev kristnar Rus', y: 988, more: 'Han lät döpa folket och valde den ortodoxa kristendomen.' },
      { e: 'Mongolerna plundrar Kiev', y: 1240 },
      { e: 'Ivan III gör sig fri från mongolväldet', y: 1480 },
      { e: 'Ivan IV (den förskräcklige) kröns till tsar', y: 1547 },
      { e: 'Sankt Petersburg grundas', y: 1703, more: 'Peter den store byggde staden på ett träsk som "fönster mot Europa".' },
      { e: 'Napoleon invaderar Ryssland', y: 1812, more: 'Hans armé förstördes av avstånden, kylan och sjukdomar.' },
      { e: 'Livegenskapen avskaffas', y: 1861 },
      { e: 'Oktoberrevolutionen', y: 1917, more: 'Bolsjevikerna under Lenin tog makten.' },
      { e: 'Sovjetunionen bildas', y: 1922 },
      { e: 'Tyskland anfaller Sovjetunionen', y: 1941, more: 'Operation Barbarossa – början på det blodigaste fälttåget i kriget.' },
      { e: 'Sovjetunionen upplöses', y: 1991 },
    ]);
  }

  // ---------- 💰 Ekonomi: hur vi får elen ----------
  const ek = TR('ekonomi');
  if (ek && ek.sets) ek.sets.push({ id: 'elkallor', name: 'Hur får vi elen?', icon: '🔌', speed: 0.45,
    desc: 'Elen måste produceras i samma ögonblick som den används. Olika kraftslag ger el på olika sätt – och med olika för- och nackdelar. Vilket kraftslag handlar det om?',
    baskets: [
      { id: 'vatten', name: 'Vattenkraft', icon: '💧' }, { id: 'vind', name: 'Vindkraft', icon: '🌬️' },
      { id: 'sol', name: 'Solceller', icon: '☀️' }, { id: 'karn', name: 'Kärnkraft', icon: '☢️' }, { id: 'fossil', name: 'Fossilt (kol, olja, gas)', icon: '🏭' },
    ],
    items: [
      { n: 'Fallande vatten driver turbiner', e: '🌊', b: 'vatten', why: 'Vattnets lägesenergi blir rörelseenergi och sedan el. Sveriges stora kraftverk ligger i norra älvarna, till exempel Harsprånget och Stornorrfors.' },
      { n: 'Magasin kan spara energi till kalla dagar', e: '🏞️', b: 'vatten', why: 'Vattenkraft går att reglera – man öppnar luckorna när elen behövs.' },
      { n: 'Rotorblad snurrar en generator högt upp', e: '🌀', b: 'vind', why: 'Rörelseenergi i luften blir el. Verket behöver lagom vind – för lite eller för mycket och det står still.' },
      { n: 'Elen varierar med vädret och kan inte beställas', e: '🍃', b: 'vind', why: 'Därför behövs reglerbar kraft eller lagring som komplement.' },
      { n: 'Ljus slår ut elektroner i kisel', e: '🔆', b: 'sol', why: 'Den fotovoltaiska effekten. Panelerna ger likström som en växelriktare gör om till växelström.' },
      { n: 'Ger ingen el på natten och mindre på vintern i Norden', e: '🌙', b: 'sol', why: 'Mest el när solen står högt – ofta när behovet är som lägst i Sverige.' },
      { n: 'Klyvning av uranatomer värmer vatten till ånga', e: '⚛️', b: 'karn', why: 'Ångan driver en turbin, precis som i kolkraft – men värmen kommer från kärnklyvning. Svenska reaktorer finns i Forsmark, Ringhals och Oskarshamn.' },
      { n: 'Bränslestavar och styrstavar styr kedjereaktionen', e: '🧪', b: 'karn', why: 'Styrstavarna fångar neutroner och bromsar reaktionen.' },
      { n: 'Bränsle eldas och ger koldioxid', e: '💨', b: 'fossil', why: 'Kol, olja och naturgas ger energi vid förbränning men släpper ut koldioxid.' },
      { n: 'Gasturbin och ångturbin tillsammans (kombikraftverk)', e: '🔥', b: 'fossil', why: 'Avgaserna från gasturbinen värmer vatten till ånga som driver en andra turbin – hög verkningsgrad.' },
    ] });
})();
