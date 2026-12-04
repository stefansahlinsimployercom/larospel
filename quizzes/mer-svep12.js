// Påfyllning: bygget Huset, kedjan Boken, två ordlistor på sju språk, Högre/lägre: öar, bilder: insekter, en Zorbia-fråga till.
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);

  const b = TR('bygg');
  if (b) b.builds.push({
    id: 'hus', name: 'Huset', icon: '🏠', icons: true, start: 'Flytta in',
    intro: 'En villa i genomskärning. Dra in delarna där de hör hemma – från grunden till taket.',
    shapes: [
      { t: 'rect', x: 8, y: 50, w: 84, h: 7, cls: 'board' },
      { t: 'rect', x: 12, y: 24, w: 76, h: 26, cls: 'case' },
      { t: 'path', d: 'M6 25 L50 4 L94 25 Z', cls: 'part' },
      { t: 'line', x1: 12, y1: 37, x2: 88, y2: 37, cls: 'thin' },
      { t: 'rect', x: 20, y: 28, w: 10, h: 7, cls: 'chip' }, { t: 'rect', x: 66, y: 28, w: 10, h: 7, cls: 'chip' },
      { t: 'rect', x: 45, y: 39, w: 9, h: 11, cls: 'chip' },
      { t: 'rect', x: 70, y: 8, w: 6, h: 10, cls: 'part' },
    ],
    slots: [
      { id: 'grund', x: 50, y: 56, n: 'Grund', e: '🧱', hint: 'Längst ner – bär hela huset.', info: 'Grunden fördelar husets tyngd på marken. Platta på mark, krypgrund eller källare är vanligast i Sverige.' },
      { id: 'stomme', x: 16, y: 44, n: 'Stomme', e: '🪵', hint: 'Skelettet i väggarna.', info: 'De flesta svenska villor har en stomme av trä – reglar som bär tak och bjälklag.' },
      { id: 'isolering', x: 84, y: 44, n: 'Isolering', e: '🧶', hint: 'Inne i väggar och tak – håller värmen kvar.', info: 'Mineralull eller cellulosa stänger in luft som leder värme dåligt. Ju tjockare, desto lägre uppvärmningskostnad.' },
      { id: 'tak', x: 34, y: 12, n: 'Tak', e: '🏚️', hint: 'Högst upp – skyddar mot regn och snö.', info: 'Taket lutar så att vatten och snö rinner av. Under takpannorna sitter ett tätskikt.' },
      { id: 'fonster', x: 25, y: 31, n: 'Fönster', e: '🪟', hint: 'Släpper in ljus.', info: 'Moderna fönster har två eller tre glas med gas emellan – så läcker mindre värme ut.' },
      { id: 'dorr', x: 49, y: 44, n: 'Ytterdörr', e: '🚪', hint: 'Där du går in.', info: 'Ytterdörren ska vara tät, isolerad och gå att låsa ordentligt.' },
      { id: 'el', x: 71, y: 31, n: 'Elcentral', e: '⚡', hint: 'Fördelar strömmen till rummen – med säkringar.', info: 'Säkringarna bryter strömmen om en ledning blir överbelastad, så att den inte blir varm och börjar brinna.' },
      { id: 'varme', x: 62, y: 44, n: 'Värmepump', e: '🌡️', hint: 'Värmer huset – ofta med värme från luft eller berg.', info: 'En värmepump flyttar värme från luften, marken eller berget in i huset och ger flera gånger mer värme än den el den använder.' },
      { id: 'vent', x: 73, y: 13, n: 'Ventilation', e: '🌬️', hint: 'Byter ut den inre luften.', info: 'Utan ventilation blir luften fuktig och dålig. Många hus har en fläkt som drar ut luft och tar tillvara värmen.' },
      { id: 'avlopp', x: 34, y: 54, n: 'Vatten och avlopp', e: '🚰', hint: 'Rören in och ut – under golvet.', info: 'Rent vatten kommer in under tryck. Avloppet rinner ut med självfall till kommunens ledning eller en egen anläggning.' },
    ],
    decoys: [
      { n: 'Propeller', e: '🌀', why: 'Ett hus står still – ingen propeller behövs.', more: '' },
      { n: 'Bromsar', e: '🛑', why: 'Bromsar finns på fordon, inte i hus.', more: '' },
    ],
    tour: [
      ['grund', 'Först gjuts grunden …'],
      ['stomme', '… stommen reses …'],
      ['tak', '… taket läggs på …'],
      ['isolering', '… och väggarna isoleras.'],
      ['fonster', 'Fönster …'],
      ['dorr', '… och dörr sätts in.'],
      ['avlopp', 'Vatten och avlopp kopplas in …'],
      ['el', '… elen dras till elcentralen …'],
      ['varme', '… värmepumpen startar …'],
      ['vent', '… och ventilationen ger frisk luft. Välkommen hem! 🎉'],
    ],
  });

  const k = TR('kedjor');
  if (k) k.chains.push({ id: 'bok', name: 'Boken – från idé till läsare', icon: '📚',
    intro: 'En bok passerar många händer innan den hamnar i din hand eller dina hörlurar. Bygg kedjan och lär dig vem som gör vad.',
    actorLabel: 'företag', actorDef: 'företagen', actorOne: 'ett företag',
    steps: [
      { id: 'forf', n: 'Författaren', e: '✍️', o: 1, desc: 'Skriver manuset – ofta under flera år.', more: 'Författaren får oftast ett förskott och sedan en procentandel (royalty) av varje såld bok.' },
      { id: 'forlag', n: 'Förlaget', e: '🏢', o: 2, desc: 'Väljer ut, redigerar, ger omslag och marknadsför boken.', more: 'Förlagets redaktör hjälper till att förbättra texten. Förlaget tar den ekonomiska risken.' },
      { id: 'tryck', n: 'Tryckeriet', e: '🖨️', o: 3, desc: 'Trycker och binder de fysiska böckerna.', more: 'Många svenska böcker trycks i dag i Baltikum eller Polen där det är billigare.' },
      { id: 'ljud', n: 'Ljudbok och e-bok', e: '🎧', o: 3, desc: 'Boken läses in av en uppläsare eller görs om till e-bok.', more: 'I Sverige är ljudböcker mycket populära – en stor del av all bokläsning sker i dag med hörlurar.' },
      { id: 'handel', n: 'Bokhandel och tjänster', e: '🛒', o: 4, desc: 'Säljer boken i butik, på nätet eller som abonnemang.', more: 'Nätbokhandlarna säljer i dag fler tryckta böcker än de fysiska bokhandlarna i Sverige.' },
      { id: 'bibl', n: 'Biblioteket', e: '🏛️', o: 4, desc: 'Lånar ut boken gratis – författaren får ersättning per lån.', more: 'Biblioteksersättningen betalas av staten till författare och översättare för att deras böcker lånas ut gratis.' },
      { id: 'lasare', n: 'Läsaren', e: '📖', o: 5, desc: 'Du läser, lyssnar – och kanske tipsar någon annan.', more: 'Tips från vänner och recensioner är fortfarande ett av de viktigaste sätten som böcker sprids på.' },
    ],
    decoys: [
      { n: 'Oljeraffinaderi', e: '🛢️', why: 'Böcker görs inte av olja – papper kommer från skogen.', more: '' },
      { n: 'Slakteri', e: '🥩', why: 'Hör till köttets kedja, inte bokens.', more: '' },
    ],
    actors: [
      { n: 'Bonnierförlagen', b: 'forlag', note: 'Sverige – Sveriges största förlagsgrupp, bl.a. Albert Bonniers förlag.' },
      { n: 'Norstedts', b: 'forlag', note: 'Sverige – ett av Sveriges äldsta förlag, grundat 1823.' },
      { n: 'Natur & Kultur', b: 'forlag', note: 'Sverige – skönlitteratur, fackböcker och läromedel, ägs av en stiftelse.' },
      { n: 'Storytel', b: 'ljud', note: 'Sverige – strömningstjänst för ljudböcker och e-böcker.' },
      { n: 'BookBeat', b: 'ljud', note: 'Sverige – ljudbokstjänst som ägs av Bonnier.' },
      { n: 'Adlibris', b: 'handel', note: 'Sverige – Nordens största nätbokhandel.' },
      { n: 'Bokus', b: 'handel', note: 'Sverige – nätbokhandel.' },
      { n: 'Akademibokhandeln', b: 'handel', note: 'Sverige – största kedjan av fysiska bokhandlar.' },
    ] });

  const sp = TR('sprak');
  const L = ['sv', 'en', 'es', 'pt', 'de', 'fr', 'it'];
  const cat = (id, name, icon, txt) => sp && sp.categories.push({ id, name, icon, langs: L,
    words: txt.trim().split('\n').map(r => Object.fromEntries(r.split('=').map((x, i) => [L[i], x.trim()]))) });
  cat('frukt', 'Frukt och grönsaker', '🍎', `
    äpple = apple = manzana = maçã = Apfel = pomme = mela
    päron = pear = pera = pera = Birne = poire = pera
    banan = banana = plátano/banana = banana = Banane = banane = banana
    apelsin = orange = naranja = laranja = Orange/Apfelsine = orange = arancia
    citron = lemon = limón = limão = Zitrone = citron = limone
    jordgubbe = strawberry = fresa/frutilla = morango = Erdbeere = fraise = fragola
    vindruva = grape = uva = uva = Traube/Weintraube = raisin = uva
    körsbär = cherry = cereza = cereja = Kirsche = cerise = ciliegia
    morot = carrot = zanahoria = cenoura = Karotte/Möhre = carotte = carota
    potatis = potato = patata/papa = batata = Kartoffel = pomme de terre = patata
    tomat = tomato = tomate = tomate = Tomate = tomate = pomodoro
    gurka = cucumber = pepino = pepino = Gurke = concombre = cetriolo
    lök = onion = cebolla = cebola = Zwiebel = oignon = cipolla
    vitlök = garlic = ajo = alho = Knoblauch = ail = aglio
    sallad = lettuce/salad = lechuga/ensalada = alface/salada = Salat = salade/laitue = lattuga/insalata`);
  cat('vagen', 'Hitta vägen', '🧭', `
    vänster = left = izquierda = esquerda = links = gauche = sinistra
    höger = right = derecha = direita = rechts = droite = destra
    rakt fram = straight ahead/straight on = todo recto/derecho = em frente/sempre em frente = geradeaus = tout droit = sempre dritto/dritto
    korsning = crossroads/intersection/junction = cruce = cruzamento = Kreuzung = carrefour = incrocio
    hörn = corner = esquina = esquina = Ecke = coin = angolo
    bro = bridge = puente = ponte = Brücke = pont = ponte
    gata = street = calle = rua = Straße = rue = strada/via
    torg = square = plaza = praça = Platz/Marktplatz = place = piazza
    karta = map = mapa = mapa = Karte/Landkarte/Stadtplan = carte/plan = mappa/cartina
    nära = near/close = cerca = perto = nah/in der Nähe = près = vicino
    långt = far = lejos = longe = weit = loin = lontano
    norr = north = norte = norte = Norden = nord = nord
    söder = south = sur = sul = Süden = sud = sud
    öster = east = este = leste/este = Osten = est = est
    väster = west = oeste = oeste = Westen = ouest = ovest`);

  const hl = TR('hogrelagre');
  if (hl) {
    const at = hl.categories.findIndex(c => c.id === 'historia');
    const add = c => (at >= 0 ? hl.categories.splice(hl.categories.length - 1, 0, c) : hl.categories.push(c));
    add({ id: 'oar', name: 'Världens öar (yta)', icon: '🏝️', unit: 'km²', more: 'Större', less: 'Mindre', items: [
      { n: 'Grönland', v: 2166000, e: '🧊', note: 'Världens största ö – mest täckt av is.' },
      { n: 'Nya Guinea', v: 786000, e: '🌴', note: 'Delad mellan Indonesien och Papua Nya Guinea.' },
      { n: 'Borneo', v: 748000, e: '🦧', note: 'Delad mellan tre länder: Indonesien, Malaysia och Brunei.' },
      { n: 'Madagaskar', v: 587000, e: '🦎', note: 'Lemurerna finns bara här.' },
      { n: 'Baffinön', v: 507000, e: '❄️', note: 'Kanadas största ö.' },
      { n: 'Sumatra', v: 443000, e: '🐅', note: 'Indonesien – här lever sumatratigern.' },
      { n: 'Honshu', v: 228000, e: '🗻', note: 'Japans största ö, med Tokyo och berget Fuji.' },
      { n: 'Storbritannien (ön)', v: 209000, e: '🇬🇧', note: 'Ön där England, Skottland och Wales ligger.' },
      { n: 'Kuba', v: 105000, e: '🇨🇺', note: 'Karibiens största ö.' },
      { n: 'Island', v: 101000, e: '🌋', note: 'Ön ligger mitt på gränsen mellan två kontinentalplattor.' },
      { n: 'Irland', v: 84000, e: '🍀', note: 'Delad mellan Irland och Nordirland.' },
      { n: 'Sicilien', v: 25700, e: '🍋', note: 'Medelhavets största ö.' },
      { n: 'Gotland', v: 3000, e: '🐑', note: 'Sveriges största ö (själva huvudön).' },
      { n: 'Öland', v: 1340, e: '🌾', note: 'Sveriges näst största ö.' },
    ] });
  }

  const p = TR('bilder');
  if (p) p.sets.push({ id: 'insekter', name: 'Insekter', icon: '🐝', items: [
    ['Honungsbi', 'sv:Honungsbi'], ['Humla', 'sv:Humlor'], ['Sjuprickig nyckelpiga', 'sv:Sjuprickig nyckelpiga'], ['Citronfjäril', 'sv:Citronfjäril'],
    ['Påfågelöga', 'sv:Påfågelöga'], ['Trollslända', 'sv:Trollsländor'], ['Myra', 'sv:Myror'], ['Geting', 'sv:Getingar'], ['Tordyvel', 'sv:Tordyvel'],
    ['Gräshoppa', 'sv:Vårtbitare'], ['Ekoxe', 'sv:Ekoxe'], ['Mygga', 'sv:Stickmyggor'],
  ].map(([n, w]) => ({ n, w })) });

  const s = TR('samhalle');
  if (s) (s.issues ||= []).push({ id: 'sockerskatt', e: '🍬', prop: 'Zorbia vill införa skatt på läsk och godis med mycket socker.', qs: [
    { ask: 'Vilket är det starkaste argumentet FÖR sockerskatten?', opts: [
      { t: 'När priset går upp köper folk mindre – i länder som provat har läskförsäljningen sjunkit och tillverkarna minskat sockret. Pengarna kan gå till skolidrott.', q: 'bra', why: 'Stålmannen: bygger på erfarenheter, förklarar hur det verkar och vad pengarna används till.' },
      { t: 'Socker är onyttigt.', q: 'meh', why: 'Sant, men säger inget om varför just en skatt skulle hjälpa.' },
      { t: 'Den som är emot vill att barn ska bli sjuka.', q: 'bad', why: 'Halmgubbe – tillskriver motståndarna onda motiv.' } ] },
    { ask: 'Vilket är det starkaste argumentet MOT sockerskatten?', opts: [
      { t: 'Skatten slår hårdast mot dem med lägst inkomst, och folk kan byta till annat sött som inte beskattas. Bättre information och mat i skolan kan ge mer utan att höja priserna.', q: 'bra', why: 'Stålmannen: rättvisa, kringgående och ett alternativ.' },
      { t: 'Jag gillar godis.', q: 'meh', why: 'En känsla, inte ett argument.' },
      { t: 'Politikerna vill bara ha mer pengar.', q: 'bad', why: 'Tillskriver motiv i stället för att bemöta skälen.' } ] },
    { ask: 'Vilken fråga skulle kunna få någon att byta sida?', opts: [
      { t: 'Minskade sockret i det folk faktiskt åt – eller köpte de bara annat sött – i länderna som provat?', q: 'bra', why: 'Rätt: svaret avgör om skatten gör det den lovar.' },
      { t: 'Vilken läsk som är godast.', q: 'bad', why: 'Spelar ingen roll för frågan.' },
      { t: 'Hur mycket en läsk kostar i dag.', q: 'meh', why: 'Bra att veta, men avgör inte frågan.' } ] },
  ] });
})();
