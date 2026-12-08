// Påfyllning (svep 18, 2026-12-08): nya spår Flygplan och Meteorologi (sorteringsspel) och fem länders historia till.
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);
  const o = ([n, e, b, why]) => ({ n, e, b, why });

  // ---------- ✈️ Hur flygplan fungerar ----------
  (window.TRACKS ||= []).push({ id: 'flygplan', name: 'Hur flygplan fungerar', icon: '✈️', type: 'sort', sets: [
    { id: 'delar', name: 'Vad gör delen?', icon: '🛩️', speed: 0.45,
      desc: 'Ett flygplan är en samling delar som var och en har ett jobb: skapa lyft, driva framåt, styra, hålla planet stabilt och landa säkert. Vad gör delen?',
      baskets: [
        { id: 'lyft', name: 'Skapar lyft', icon: '⬆️' }, { id: 'drift', name: 'Framdrivning', icon: '🔥' },
        { id: 'styr', name: 'Styrning', icon: '🕹️' }, { id: 'stab', name: 'Stabilitet', icon: '⚖️' }, { id: 'land', name: 'Landning och bromsning', icon: '🛬' },
      ],
      items: [
        ['Vingens kurvade profil', '🪽', 'lyft', 'Vingen leder luften så att trycket blir lägre ovanpå och högre under – och luftströmmen böjs nedåt. Det ger en kraft uppåt (Bernoulli och Newtons tredje lag).'],
        ['Klaffar som fälls ut från vingens bakkant vid start och landning', '📐', 'lyft', 'De gör vingen mer välvd och större, så planet får lyft även vid låg fart.'],
        ['Jetmotorn som trycker ut het gas bakåt', '🛫', 'drift', 'Gasen pressas bakåt och planet trycks framåt (Newtons tredje lag).'],
        ['Propellern som skruvar sig genom luften', '🌀', 'drift', 'Propellerbladen är små vingar som drar luft bakåt och planet framåt.'],
        ['Skevrodren längst ut på vingarna', '↔️', 'styr', 'De får planet att rulla – ett skevroder går upp och det andra ner.'],
        ['Höjdrodret på stjärten', '↕️', 'styr', 'Styr nosen uppåt eller nedåt (stigning).'],
        ['Sidorodret på fenan', '🧭', 'styr', 'Svänger nosen åt sidan (girning).'],
        ['Fenan, den lodräta stjärtytan', '🔺', 'stab', 'Håller planet rakt – som pilfjädrar på en pil.'],
        ['Den vågräta stabilisatorn bak', '➖', 'stab', 'Gör att planet återgår till jämvikt i luften efter en liten störning.'],
        ['Landningsstället', '🛞', 'land', 'Hjulen bär planet på marken och tar emot stöten vid landning.'],
        ['Luftbromsar (spoilers) på vingens ovansida', '🛑', 'land', 'De förstör lyftet efter landning, så att planet trycks mot marken och bromsarna får grepp.'],
        ['Reverserade motorer efter landning', '↩️', 'land', 'Motorns gas riktas framåt i stället och hjälper till att bromsa.'],
      ].map(o) },
    { id: 'krafter', name: 'Vilken kraft?', icon: '⚖️', speed: 0.45,
      desc: 'Fyra krafter verkar på ett flygplan: lyftkraft, tyngdkraft, dragkraft och luftmotstånd. Vilken kraft handlar det om?',
      baskets: [
        { id: 'lyft', name: 'Lyftkraft', icon: '⬆️' }, { id: 'tyngd', name: 'Tyngdkraft', icon: '⬇️' },
        { id: 'drag', name: 'Dragkraft', icon: '➡️' }, { id: 'motst', name: 'Luftmotstånd', icon: '⬅️' },
      ],
      items: [
        ['Verkar rakt nedåt mot jordens mitt', '🌍', 'tyngd', 'Beror på planets massa – tankar man mer bränsle blir den större.'],
        ['Skapas av vingen när luften strömmar över den', '🪽', 'lyft', 'Måste vara lika stor som tyngden för att planet ska flyga i konstant höjd.'],
        ['Skapas av motorn eller propellern', '🛫', 'drag', 'Måste vara större än luftmotståndet för att planet ska öka farten.'],
        ['Blir större om planet är trubbigt och ojämnt i stället för strömlinjeformat', '🧱', 'motst', 'Ju mer luft planet "slår emot", desto mer bromsar det.'],
        ['Hänger ihop med lufttrycket ovanför och under vingen (Bernoulli)', '🌬️', 'lyft', 'Lägre tryck ovanför, högre under – plus att vingen böjer luften nedåt.'],
        ['Ökar när landningsstället och klaffarna är utfällda', '🛞', 'motst', 'Fler delar i luftströmmen ger mer motstånd – bra vid landning.'],
        ['Planet med full tank och full last har mer av den', '🧳', 'tyngd', 'Därför behövs en längre startbana.'],
        ['I plan flygning med konstant fart är den lika stor som luftmotståndet', '⚖️', 'drag', 'Då är krafterna i balans och planet varken accelererar eller bromsar.'],
      ].map(o) },
  ] });

  // ---------- 🌦️ Meteorologi ----------
  (window.TRACKS ||= []).push({ id: 'meteorologi', name: 'Meteorologi', icon: '🌦️', type: 'sort', sets: [
    { id: 'moln', name: 'Vilket moln?', icon: '☁️', speed: 0.45,
      desc: 'Molnen delas efter form och höjd. Cumulus är stackmoln, stratus skiktmoln, cirrus fjädermoln och cumulonimbus åskmoln. Vilket moln är det?',
      baskets: [
        { id: 'cu', name: 'Cumulus (stackmoln)', icon: '⛅' }, { id: 'st', name: 'Stratus (skiktmoln)', icon: '🌫️' },
        { id: 'ci', name: 'Cirrus (fjädermoln)', icon: '🪶' }, { id: 'cb', name: 'Cumulonimbus (åskmoln)', icon: '⛈️' },
      ],
      items: [
        ['Vita blomkålsliknande moln en solig sommardag', '☀️', 'cu', 'Bildas av varm luft som stiger från marken – ofta bra väder.'],
        ['Små fluffiga moln med platta undersidor', '🐑', 'cu', 'Den platta basen är där luften svalnat så mycket att vattenånga blir moln.'],
        ['En jämn grå himmel med duggregn', '🌧️', 'st', 'Stratus är ett lågt, utbrett molnlager.'],
        ['Dimma som inte lättar förrän mitt på dagen', '🌁', 'st', 'Dimma är i princip ett stratusmoln vid marken.'],
        ['Tunna vita streck högt upp, byggda av iskristaller', '✨', 'ci', 'Cirrus finns högre än sex kilometer och består av is.'],
        ['Fjäderlika moln som ofta syns före en varmfront', '🔭', 'ci', 'Kan vara ett tecken på att vädret snart omslår.'],
        ['Ett högt, mörkt moln med ambolsformad topp', '🔨', 'cb', 'Den platta toppen bildas när uppvinden når tropopausen och breder ut sig.'],
        ['Det moln som ger åska, hagel och kraftiga skurar', '⚡', 'cb', 'Stora tekniska skillnader i laddning inuti molnet ger blixtar.'],
      ].map(o) },
    { id: 'vader', name: 'Vad är det för väder?', icon: '🌡️', speed: 0.45,
      desc: 'Vädret styrs av lufttryck och möten mellan varm och kall luft. Högtryck och lågtryck, varmfront och kallfront ger olika sorters väder. Vilket handlar det om?',
      baskets: [
        { id: 'hog', name: 'Högtryck', icon: '☀️' }, { id: 'lag', name: 'Lågtryck', icon: '🌀' },
        { id: 'varm', name: 'Varmfront', icon: '🟠' }, { id: 'kall', name: 'Kallfront', icon: '🔵' },
      ],
      items: [
        ['Klart och stilla väder, ofta sol', '😎', 'hog', 'Luften sjunker, värms upp och molnen löses upp.'],
        ['Luften sjunker och blir torrare', '⬇️', 'hog', 'Sjunkande luft hindrar moln från att bildas.'],
        ['Moln och nederbörd, vindar som snurrar moturs på norra halvklotet', '🌬️', 'lag', 'Luften stiger, svalnar och bildar moln.'],
        ['Luften stiger och kondenserar till moln', '⬆️', 'lag', 'Det är därför lågtryck ofta ger regn.'],
        ['Varm luft glider upp över kall luft och ger lång, jämn regn', '🌦️', 'varm', 'Molnen tjocknar i många timmar före regnet.'],
        ['Molnen tjocknar sakta i många timmar före nederbörden', '⏳', 'varm', 'Fronten rör sig långsamt och lutar svagt.'],
        ['Kall luft trycker in under varm luft – kraftiga skurar och byar', '💥', 'kall', 'Fronten är brant, så varm luft tvingas snabbt uppåt.'],
        ['Temperaturen faller snabbt efter att fronten passerat', '🥶', 'kall', 'Den kalla luften tar över efter passagen.'],
      ].map(o) },
  ] });

  // ---------- 🏛️ Historia: fem länders historia till ----------
  const h = TR('historia');
  if (h) {
    const have = new Set(h.categories.flatMap(c => (c.events || []).map(e => e.e)));
    const add = (id, name, icon, events) => { if (!h.categories.some(c => c.id === id)) h.categories.push({ id, name, icon, events: events.filter(e => !have.has(e.e)) }); };
    add('frankrike', 'Frankrikes historia', '🥖', [
      { e: 'Klodvig döps – frankerriket blir kristet', y: 496 },
      { e: 'Karl den store kröns till kejsare', y: 800 },
      { e: 'Hundraårskriget mot England börjar', y: 1337 },
      { e: 'Jeanne d’Arc bränns på bål', y: 1431, more: 'Hon ledde franska arméer i kriget mot England och dömdes som kättare.' },
      { e: 'Ludvig XIV blir kung', y: 1643, more: 'Solkungen styrde i 72 år – den längsta regeringstiden i Europas historia.' },
      { e: 'Napoleon kröns till kejsare', y: 1804 },
      { e: 'Slaget vid Waterloo', y: 1815, more: 'Napoleons sista strid, mot britter och preussare.' },
      { e: 'Paris befrias från tyskarna', y: 1944 },
      { e: 'Femte republiken grundas', y: 1958, more: 'Charles de Gaulle fick en president med stor makt, och landet styrs så än i dag.' },
    ]);
    add('tyskland', 'Tysklands historia', '🥨', [
      { e: 'Otto I kröns till kejsare – Tysk-romerska riket tar form', y: 962 },
      { e: 'Luther spikar upp sina teser – reformationen börjar', y: 1517 },
      { e: 'Westfaliska freden avslutar trettioåriga kriget', y: 1648 },
      { e: 'Tyska riket grundas', y: 1871, more: 'Otto von Bismarck enade landet och kung Vilhelm av Preussen blev kejsare.' },
      { e: 'Hitler blir rikskansler', y: 1933 },
      { e: 'Tyskland delas i Västtyskland och Östtyskland', y: 1949 },
      { e: 'Berlinmuren byggs', y: 1961 },
      { e: 'Berlinmuren faller', y: 1989 },
      { e: 'Tyskland återförenas', y: 1990 },
    ]);
    add('storbritannien', 'Storbritanniens historia', '🇬🇧', [
      { e: 'Normandiska erövringen – Vilhelm erövraren vinner vid Hastings', y: 1066 },
      { e: 'Magna Carta undertecknas', y: 1215, more: 'Kungen tvingades erkänna att också han måste följa lagen.' },
      { e: 'Henrik VIII bryter med påven – Church of England', y: 1534 },
      { e: 'Den spanska armadan besegras', y: 1588 },
      { e: 'Karl I avrättas', y: 1649, more: 'Den engelska kungen dömdes och halshöggs efter inbördeskriget.' },
      { e: 'England och Skottland förenas till Storbritannien', y: 1707 },
      { e: 'Viktoria blir drottning', y: 1837, more: 'Hon regerade i 63 år, fram till 1901.' },
      { e: 'Slaget om Storbritannien', y: 1940, more: 'RAF försvarade landet i luften mot den tyska Luftwaffe.' },
      { e: 'Storbritannien går med i EG', y: 1973 },
      { e: 'Storbritannien lämnar EU', y: 2020 },
    ]);
    add('indien', 'Indiens historia', '🕌', [
      { e: 'Ashoka blir kung över Mauryariket', y: -268, more: 'Efter ett blodigt krig övergick han till buddhismen och spred läran.' },
      { e: 'Mogulriket grundas av Babur', y: 1526 },
      { e: 'Slaget vid Plassey – Ostindiska kompaniet tar kontroll', y: 1757 },
      { e: 'Sepoyupproret mot britterna', y: 1857 },
      { e: 'Indien blir självständigt och delas i Indien och Pakistan', y: 1947 },
      { e: 'Gandhi mördas', y: 1948 },
      { e: 'Indiens konstitution träder i kraft', y: 1950 },
      { e: 'Indien genomför sitt första kärnvapenprov', y: 1974 },
      { e: 'Ekonomiska reformer öppnar Indiens ekonomi', y: 1991 },
    ]);
    add('japan', 'Japans historia', '🗾', [
      { e: 'Nara blir huvudstad', y: 710 },
      { e: 'Huvudstaden flyttas till Heian (Kyoto)', y: 794 },
      { e: 'Kamakura-shogunatet grundas', y: 1185, more: 'Krigarna (samurajerna) tog den verkliga makten från kejsaren.' },
      { e: 'Portugiser kommer till Japan', y: 1543, more: 'De tog med skjutvapen, som snabbt kopierades.' },
      { e: 'Tokugawa-shogunatet grundas', y: 1603, more: 'Följdes av över 250 år av fred och slutenhet.' },
      { e: 'Commodore Perry tvingar fram öppning av Japan', y: 1853 },
      { e: 'Meijirestaurationen', y: 1868, more: 'Kejsaren fick makten tillbaka och landet moderniserades snabbt.' },
      { e: 'Japan vinner kriget mot Ryssland', y: 1905 },
      { e: 'Atombomberna över Hiroshima och Nagasaki', y: 1945 },
      { e: 'Olympiska spelen i Tokyo', y: 1964 },
    ]);
  }
})();
