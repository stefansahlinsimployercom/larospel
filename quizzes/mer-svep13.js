// Påfyllning: bygget Vindkraftverket, kedjan Kläderna, två ordlistor på sju språk, Högre/lägre: kalorier, bilder: broar, historia: rymden.
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);

  const b = TR('bygg');
  if (b) b.builds.push({
    id: 'vindkraft', name: 'Vindkraftverket', icon: '🌬️', icons: true, start: 'Låt det blåsa',
    intro: 'Ett vindkraftverk från sidan. Dra in delarna – från fundamentet i marken till bladen högst upp.',
    shapes: [
      { t: 'rect', x: 40, y: 54, w: 20, h: 5, cls: 'board' },
      { t: 'path', d: 'M47 54 L48.5 20 L51.5 20 L53 54 Z', cls: 'case' },
      { t: 'rect', x: 44, y: 14, w: 22, h: 7, cls: 'part' },
      { t: 'circle', cx: 42, cy: 17.5, r: 3, cls: 'chip' },
      { t: 'path', d: 'M42 17.5 L40 1 L44 1 Z', cls: 'case' },
      { t: 'path', d: 'M42 17.5 L27 26 L29 29 Z', cls: 'case' },
      { t: 'path', d: 'M42 17.5 L55 28 L52 30 Z', cls: 'case' },
      { t: 'rect', x: 64, y: 47, w: 10, h: 7, cls: 'chip' },
      { t: 'line', x1: 60, y1: 14, x2: 60, y2: 10, cls: 'thin' },
    ],
    slots: [
      { id: 'blad', x: 36, y: 5, n: 'Rotorblad', e: '🪶', hint: 'De långa bladen som vinden får att snurra.', info: 'Bladen är formade som flygplansvingar. Vinden skapar en lyftkraft som vrider rotorn. Ett blad kan vara över 80 meter långt.' },
      { id: 'nav', x: 36, y: 17, n: 'Nav', e: '⚙️', hint: 'Mitten där bladen sitter fast.', info: 'Navet kan vrida bladen (pitch) så att de tar mer eller mindre vind – vid storm vrids de ur vinden.' },
      { id: 'maskinhus', x: 55, y: 23, n: 'Maskinhus', e: '🏠', hint: 'Lådan högst upp bakom bladen.', info: 'Maskinhuset (nacellen) rymmer växellåda, generator och styrsystem. Det kan väga lika mycket som flera lastbilar.' },
      { id: 'generator', x: 63, y: 17, n: 'Generator', e: '⚡', hint: 'Gör om rörelsen till el.', info: 'Generatorn fungerar som en cykeldynamo i jätteformat: magneter som snurrar inne i kopparspolar ger elektrisk ström.' },
      { id: 'vindmatare', x: 60, y: 7, n: 'Vindmätare', e: '🎐', hint: 'Mäter vindens fart och riktning.', info: 'Styrsystemet använder mätningarna för att vrida maskinhuset mot vinden och stänga av verket om det blåser för mycket.' },
      { id: 'torn', x: 44, y: 38, n: 'Torn', e: '🗼', hint: 'Bär upp allt högt upp där det blåser mer.', info: 'Högre upp blåser det mer och jämnare. Moderna torn är 100–150 meter höga.' },
      { id: 'fundament', x: 50, y: 58, n: 'Fundament', e: '🧱', hint: 'Under marken – håller verket stadigt.', info: 'Fundamentet är tusentals ton betong och armering så att verket inte välter i storm.' },
      { id: 'trafo', x: 69, y: 50, n: 'Transformator', e: '🔌', hint: 'Höjer spänningen innan elen skickas ut i nätet.', info: 'Högre spänning gör att mindre energi går förlorad i ledningarna på vägen.' },
    ],
    decoys: [
      { n: 'Bensintank', e: '⛽', why: 'Vindkraftverket drivs av vinden – inget bränsle behövs.', more: '' },
      { n: 'Avgasrör', e: '💨', why: 'Inget förbränns, så det blir inga avgaser.', more: '' },
    ],
    tour: [
      ['vindmatare', 'Vindmätaren känner att det blåser …'],
      ['maskinhus', '… maskinhuset vrids mot vinden.'],
      ['blad', 'Vinden lyfter bladen …'],
      ['nav', '… navet snurrar …'],
      ['generator', '… och generatorn gör el.'],
      ['torn', 'Elen leds ner genom tornet …'],
      ['trafo', '… transformatorn höjer spänningen …'],
      ['fundament', '… och fundamentet håller allt stadigt. Ström till tusentals hem! 🎉'],
    ],
  });

  const k = TR('kedjor');
  if (k) k.chains.push({ id: 'klader', name: 'Tröjan – från bomull till garderob', icon: '👕',
    intro: 'Din t-tröja har kanske rest runt halva jorden. Bygg kedjan från fält till second hand – och lär dig vilka företag som finns där.',
    actorLabel: 'företag', actorDef: 'företagen', actorOne: 'ett företag',
    steps: [
      { id: 'odling', n: 'Bomullsodling', e: '🌱', o: 1, desc: 'Bomull odlas i varma länder – det kräver mycket vatten.', more: 'Kina, Indien och USA är bland de största bomullsodlarna. En enda t-tröja kan kräva flera tusen liter vatten.' },
      { id: 'garn', n: 'Spinning och vävning', e: '🧵', o: 2, desc: 'Fibrerna spinns till garn som stickas eller vävs till tyg.', more: 'Tyget färgas också – färgningen är ett av de steg som släpper ut mest kemikalier.' },
      { id: 'som', n: 'Sömnad', e: '🪡', o: 3, desc: 'Fabriker syr ihop plaggen – ofta i Asien.', more: 'Bangladesh är ett av världens största länder för klädsömnad. Arbetsvillkoren har granskats hårt efter olyckor i fabriker.' },
      { id: 'frakt', n: 'Frakt', e: '🚢', o: 4, desc: 'Containerfartyg tar kläderna över haven.', more: 'Nästan all världshandel med kläder går med containerfartyg – billigt per plagg, men långsamt.' },
      { id: 'butik', n: 'Klädföretag och butik', e: '🛍️', o: 5, desc: 'Designar, beställer och säljer kläderna.', more: 'Klädföretagen äger sällan fabrikerna själva – de beställer från leverantörer och ställer krav på dem.' },
      { id: 'begagnat', n: 'Second hand och återvinning', e: '♻️', o: 6, desc: 'Plagget säljs vidare, lämnas in eller blir nya fibrer.', more: 'Att använda ett plagg längre är det som sparar mest miljö. Återvinning av textil till nya fibrer är fortfarande svårt.' },
    ],
    decoys: [
      { n: 'Kärnkraftverk', e: '☢️', why: 'Ger el – men är inget steg i hur en tröja görs.', more: '' },
      { n: 'Mejeri', e: '🥛', why: 'Hör till mjölkens kedja.', more: '' },
    ],
    actors: [
      { n: 'Maersk', b: 'frakt', note: 'Danmark – ett av världens största containerrederier.' },
      { n: 'H&M', b: 'butik', note: 'Sverige – ett av världens största klädföretag.' },
      { n: 'Inditex', b: 'butik', note: 'Spanien – äger bland annat Zara.' },
      { n: 'Lindex', b: 'butik', note: 'Sverige – klädkedja med säte i Göteborg.' },
      { n: 'Uniqlo', b: 'butik', note: 'Japan – stor klädkedja.' },
      { n: 'Myrorna', b: 'begagnat', note: 'Sverige – second hand-kedja som drivs av Frälsningsarmén.' },
      { n: 'Sellpy', b: 'begagnat', note: 'Sverige – säljer begagnade kläder på nätet, delägt av H&M.' },
    ] });

  const sp = TR('sprak');
  const L = ['sv', 'en', 'es', 'pt', 'de', 'fr', 'it'];
  const cat = (id, name, icon, txt) => sp && sp.categories.push({ id, name, icon, langs: L,
    words: txt.trim().split('\n').map(r => Object.fromEntries(r.split('=').map((x, i) => [L[i], x.trim()]))) });
  cat('handla', 'Handla', '🛒', `
    affär = shop/store = tienda = loja = Geschäft/Laden = magasin/boutique = negozio
    pris = price = precio = preço = Preis = prix = prezzo
    dyr = expensive = caro = caro = teuer = cher = caro
    billig = cheap = barato = barato = billig = bon marché/pas cher = economico
    köpa = buy/to buy = comprar = comprar = kaufen = acheter = comprare
    sälja = sell/to sell = vender = vender = verkaufen = vendre = vendere
    betala = pay/to pay = pagar = pagar = bezahlen/zahlen = payer = pagare
    kvitto = receipt = recibo/ticket = recibo/talão = Quittung/Kassenbon = reçu/ticket de caisse = ricevuta/scontrino
    kassa = checkout/till = caja = caixa = Kasse = caisse = cassa
    kundvagn = shopping cart/trolley = carrito = carrinho = Einkaufswagen = chariot/caddie = carrello
    storlek = size = talla = tamanho = Größe = taille = taglia
    rea = sale = rebajas = saldos/promoção = Ausverkauf/Schlussverkauf = soldes = saldi
    pengar = money = dinero = dinheiro = Geld = argent = soldi/denaro
    kort = card = tarjeta = cartão = Karte = carte = carta
    öppet = open = abierto = aberto = geöffnet/offen = ouvert = aperto`);
  cat('havet', 'Vid havet', '🏖️', `
    hav = sea/ocean = mar/océano = mar/oceano = Meer/See/Ozean = mer/océan = mare/oceano
    strand = beach = playa = praia = Strand = plage = spiaggia
    våg = wave = ola = onda = Welle = vague = onda
    sand = sand = arena = areia = Sand = sable = sabbia
    snäcka = shell/seashell = concha = concha = Muschel = coquillage = conchiglia
    båt = boat = barco/bote = barco = Boot = bateau = barca
    hamn = harbour/harbor/port = puerto = porto = Hafen = port = porto
    fyr = lighthouse = faro = farol = Leuchtturm = phare = faro
    ö = island = isla = ilha = Insel = île = isola
    kust = coast = costa = costa = Küste = côte = costa
    simma = swim/to swim = nadar = nadar = schwimmen = nager = nuotare
    solkräm = sunscreen/sun cream = protector solar/crema solar = protetor solar = Sonnencreme = crème solaire = crema solare
    handduk = towel = toalla = toalha = Handtuch = serviette = asciugamano
    fisk = fish = pez/pescado = peixe = Fisch = poisson = pesce
    mås = seagull/gull = gaviota = gaivota = Möwe = mouette = gabbiano`);

  const hl = TR('hogrelagre');
  if (hl) {
    const c = { id: 'kalorier', name: 'Kalorier i maten (per 100 g)', icon: '🍽️', unit: 'kcal', more: 'Fler', less: 'Färre', items: [
      { n: 'Olivolja', v: 884, e: '🫒', note: 'Rent fett – mest energi per gram av allt i köket.' },
      { n: 'Smör', v: 717, e: '🧈', note: 'Över 80 % fett.' },
      { n: 'Jordnötter', v: 567, e: '🥜', note: 'Mycket fett och protein.' },
      { n: 'Mjölkchoklad', v: 535, e: '🍫', note: 'Socker och fett tillsammans.' },
      { n: 'Hårdost', v: 400, e: '🧀', note: 'Ungefär – beror på fetthalten.' },
      { n: 'Vitt bröd', v: 265, e: '🍞', note: 'Mest kolhydrater.' },
      { n: 'Kokt pasta', v: 158, e: '🍝', note: 'Torr pasta har ungefär dubbelt så mycket – vattnet späder ut.' },
      { n: 'Ägg', v: 143, e: '🥚', note: 'Ett ägg väger ungefär 60 g.' },
      { n: 'Kokt ris', v: 130, e: '🍚', note: 'Ungefär.' },
      { n: 'Banan', v: 89, e: '🍌', note: 'En av de mest energirika frukterna.' },
      { n: 'Kokt potatis', v: 77, e: '🥔', note: 'Mindre än många tror.' },
      { n: 'Äpple', v: 52, e: '🍎', note: 'Mest vatten och fibrer.' },
      { n: 'Mjölk (mellan)', v: 47, e: '🥛', note: 'Mellanmjölk med 1,5 % fett.' },
      { n: 'Gurka', v: 15, e: '🥒', note: 'Ungefär 95 % vatten.' },
    ] };
    const at = hl.categories.findIndex(x => x.id === 'historia');
    at >= 0 ? hl.categories.splice(at, 0, c) : hl.categories.push(c);
  }

  const p = TR('bilder');
  if (p) p.sets.push({ id: 'broar', name: 'Kända broar', icon: '🌉', items: [
    ['Golden Gate-bron', 'en:Golden_Gate_Bridge'], ['Tower Bridge', 'en:Tower_Bridge'], ['Öresundsbron', 'en:Øresund_Bridge'],
    ['Brooklyn Bridge', 'en:Brooklyn_Bridge'], ['Ponte Vecchio', 'en:Ponte_Vecchio'], ['Karlsbron i Prag', 'en:Charles_Bridge'],
    ['Sydney Harbour Bridge', 'en:Sydney_Harbour_Bridge'], ['Rialtobron', 'en:Rialto_Bridge'], ['Millauviadukten', 'sv:Viaduc_de_Millau'],
    ['Pont du Gard', 'en:Pont_du_Gard'], ['Högakustenbron', 'sv:Högakustenbron'], ['Ölandsbron', 'sv:Ölandsbron'],
  ].map(([n, w]) => ({ n, w })) });

  const h = TR('historia');
  if (h) {
    const have = new Set(h.categories.flatMap(c => c.events || []).map(e => e.e));
    h.categories.push({ id: 'rymden', name: 'Rymdens historia', icon: '🚀', events: [
      { e: 'Sputnik 1 blir den första satelliten', y: 1957, more: 'Sovjetunionens satellit startade rymdkapplöpningen med USA.' },
      { e: 'Jurij Gagarin blir första människan i rymden', y: 1961 },
      { e: 'Valentina Teresjkova blir första kvinnan i rymden', y: 1963 },
      { e: 'Aleksej Leonov gör den första rymdpromenaden', y: 1965 },
      { e: 'Rymdfärjan Columbia flyger för första gången', y: 1981 },
      { e: 'Hubbleteleskopet skjuts upp', y: 1990 },
      { e: 'Internationella rymdstationen börjar byggas', y: 1998 },
      { e: 'Christer Fuglesang blir första svensk i rymden', y: 2006 },
      { e: 'Voyager 1 når den interstellära rymden', y: 2012, more: 'Sonden sköts upp 1977 och är det människotillverkade föremål som är längst bort.' },
      { e: 'Marsbilen Curiosity landar på Mars', y: 2012 },
      { e: 'James Webb-teleskopet skjuts upp', y: 2021 },
    ].filter(e => !have.has(e.e)) });
  }
})();
