// Påfyllning (svep 14): kedjan Kaffet, två ordlistor på sju språk, Högre/lägre: byggnadernas ålder, bilder: verktyg, historia: musik.
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);

  const k = TR('kedjor');
  if (k) k.chains.push({ id: 'kaffe', name: 'Kaffet – från buske till kopp', icon: '☕',
    intro: 'Svenskar dricker mycket kaffe – men bönorna växer långt härifrån. Bygg kedjan och lär dig vilka företag som finns på vägen.',
    actorLabel: 'företag', actorDef: 'företagen', actorOne: 'ett företag',
    steps: [
      { id: 'odling', n: 'Odling', e: '🌳', o: 1, desc: 'Kaffebuskar odlas i tropiska länder nära ekvatorn.', more: 'Brasilien är världens största kaffeproducent, följt av bland andra Vietnam och Colombia. Ofta odlas kaffet av småbönder.' },
      { id: 'skord', n: 'Skörd och torkning', e: '🍒', o: 2, desc: 'De röda kaffebären plockas, och bönorna tas ut och torkas.', more: 'Varje kaffebär innehåller oftast två bönor. Gröna, orostade bönor håller länge och fraktas så.' },
      { id: 'handel', n: 'Export och frakt', e: '🚢', o: 3, desc: 'Gröna bönor säljs på världsmarknaden och skeppas i säckar eller containrar.', more: 'Kaffepriset sätts på råvarubörser och kan svänga kraftigt efter skördar och väder.' },
      { id: 'rosteri', n: 'Rosteriet', e: '🔥', o: 4, desc: 'Bönorna rostas, mals och förpackas.', more: 'Rostningen ger färgen och smaken. Ljusrost är vanligast i Sverige, mörkrost i Sydeuropa.' },
      { id: 'butik', n: 'Butik och kafé', e: '🏪', o: 5, desc: 'Kaffet säljs i matbutiken eller serveras på kafé.', more: 'Kaféer köper ofta direkt från rosterier och gör egna blandningar.' },
      { id: 'kopp', n: 'Din kopp', e: '☕', o: 6, desc: 'Du brygger eller köper – och sumpen kan bli kompost.', more: 'Svenskar dricker i snitt flera koppar om dagen – bland de mest kaffedrickande i världen.' },
    ],
    decoys: [
      { n: 'Gruvbrytning', e: '⛏️', why: 'Kaffe växer på buskar – det bryts inte ur berget.', more: '' },
      { n: 'Sågverk', e: '🪵', why: 'Hör till träets kedja, inte kaffets.', more: '' },
    ],
    actors: [
      { n: 'JDE Peet’s', b: 'rosteri', note: 'Nederländerna – äger bland annat Gevalia.' },
      { n: 'Nestlé', b: 'rosteri', note: 'Schweiz – världens största livsmedelsföretag, äger Zoégas och Nescafé.' },
      { n: 'Löfbergs', b: 'rosteri', note: 'Sverige – familjeägt rosteri i Karlstad.' },
      { n: 'Arvid Nordquist', b: 'rosteri', note: 'Sverige – familjeägt rosteri i Stockholm.' },
      { n: 'Espresso House', b: 'butik', note: 'Sverige – kafékedja som grundades i Lund 1996.' },
      { n: 'Starbucks', b: 'butik', note: 'USA – världens största kafékedja.' },
    ] });

  const sp = TR('sprak');
  const L = ['sv', 'en', 'es', 'pt', 'de', 'fr', 'it'];
  const cat = (id, name, icon, txt) => sp && sp.categories.push({ id, name, icon, langs: L,
    words: txt.trim().split('\n').map(r => Object.fromEntries(r.split('=').map((x, i) => [L[i], x.trim()]))) });
  cat('skogen', 'I skogen', '🌲', `
    skog = forest/woods = bosque = floresta/bosque = Wald = forêt = bosco/foresta
    träd = tree = árbol = árvore = Baum = arbre = albero
    gren = branch = rama = ramo/galho = Ast/Zweig = branche = ramo
    blad = leaf = hoja = folha = Blatt = feuille = foglia
    rot = root = raíz = raiz = Wurzel = racine = radice
    mossa = moss = musgo = musgo = Moos = mousse = muschio
    svamp = mushroom = seta/hongo = cogumelo = Pilz = champignon = fungo
    bär = berry = baya = baga = Beere = baie = bacca
    sten = stone/rock = piedra = pedra = Stein = pierre = pietra
    stig = path/trail = sendero = trilha/caminho = Pfad/Weg = sentier = sentiero
    bäck = stream/brook = arroyo = riacho = Bach = ruisseau = ruscello
    tält = tent = tienda de campaña/carpa = tenda/barraca = Zelt = tente = tenda
    eld = fire = fuego = fogo = Feuer = feu = fuoco
    myra = ant = hormiga = formiga = Ameise = fourmi = formica
    kotte = cone/pine cone = piña = pinha = Zapfen/Tannenzapfen = pomme de pin = pigna`);
  cat('trafik', 'Bilen och trafiken', '🚦', `
    bil = car = coche/carro = carro = Auto/Wagen = voiture = macchina/auto
    väg = road = carretera/camino = estrada = Straße = route = strada
    trafikljus = traffic light/traffic lights = semáforo = semáforo = Ampel = feu/feu de circulation = semaforo
    parkering = parking/car park/parking lot = aparcamiento/estacionamiento = estacionamento = Parkplatz = parking = parcheggio
    körkort = driving licence/driver's license = carné de conducir/licencia de conducir = carta de condução/carteira de motorista = Führerschein = permis de conduire = patente
    bensin = petrol/gas/gasoline = gasolina = gasolina = Benzin = essence = benzina
    däck = tyre/tire = neumático/llanta = pneu = Reifen = pneu = pneumatico/gomma
    ratt = steering wheel = volante = volante = Lenkrad = volant = volante
    bälte = seat belt/seatbelt = cinturón = cinto = Gurt/Sicherheitsgurt = ceinture = cintura
    olycka = accident = accidente = acidente = Unfall = accident = incidente
    kö = queue/traffic jam = cola/atasco = fila/engarrafamento = Stau/Schlange = embouteillage/queue = coda/ingorgo
    köra = drive/to drive = conducir/manejar = conduzir/dirigir = fahren = conduire = guidare
    bromsa = brake/to brake = frenar = travar/frear = bremsen = freiner = frenare
    cykelbana = cycle path/bike lane = carril bici/ciclovía = ciclovia = Radweg = piste cyclable = pista ciclabile
    övergångsställe = pedestrian crossing/crosswalk/zebra crossing = paso de peatones = passadeira/faixa de pedestres = Zebrastreifen = passage piéton = strisce pedonali`);

  const hl = TR('hogrelagre');
  if (hl) {
    const c = { id: 'byggar', name: 'Vilken byggnad är nyast?', icon: '🏛️', unit: '', more: 'Nyare', less: 'Äldre', items: [
      { n: 'Cheopspyramiden', v: -2560, e: '🔺', note: 'Ungefär – byggd för farao Cheops.' },
      { n: 'Parthenon', v: -438, e: '🏛️', note: 'Templet på Akropolis i Aten invigdes.' },
      { n: 'Colosseum', v: 80, e: '🏟️', note: 'Invigdes i Rom.' },
      { n: 'Notre-Dame i Paris', v: 1163, e: '⛪', note: 'Byggstart – det tog nästan 200 år.' },
      { n: 'Taj Mahal', v: 1653, e: '🕌', note: 'Ungefär färdigt.' },
      { n: 'Big Ben (klocktornet)', v: 1859, e: '🕰️', note: 'Klockan började gå.' },
      { n: 'Frihetsgudinnan', v: 1886, e: '🗽', note: 'Gåva från Frankrike till USA.' },
      { n: 'Eiffeltornet', v: 1889, e: '🗼', note: 'Byggt till världsutställningen i Paris.' },
      { n: 'Stockholms stadshus', v: 1923, e: '🏰', note: 'Invigdes på midsommarafton.' },
      { n: 'Empire State Building', v: 1931, e: '🏙️', note: 'Byggdes på drygt ett år.' },
      { n: 'Operahuset i Sydney', v: 1973, e: '🎭', note: 'Ritat av dansken Jørn Utzon.' },
      { n: 'Globen (Avicii Arena)', v: 1989, e: '⚪', note: 'Världens största sfäriska byggnad.' },
      { n: 'Turning Torso', v: 2005, e: '🌀', note: 'Malmös vridna skyskrapa.' },
      { n: 'Burj Khalifa', v: 2010, e: '🏗️', note: 'Världens högsta byggnad.' },
    ] };
    const at = hl.categories.findIndex(x => x.id === 'historia');
    at >= 0 ? hl.categories.splice(at, 0, c) : hl.categories.push(c);
  }

  const p = TR('bilder');
  if (p) p.sets.push({ id: 'verktyg', name: 'Verktyg', icon: '🔧', items: [
    ['Hammare', 'sv:Hammare'], ['Skiftnyckel', 'en:Adjustable_spanner'], ['Skruvmejsel', 'sv:Skruvmejsel'], ['Tång', 'en:Pliers'],
    ['Såg', 'sv:Såg'], ['Borrmaskin', 'sv:Borrmaskin'], ['Vattenpass', 'sv:Vattenpass'], ['Yxa', 'sv:Yxa'],
    ['Hyvel', 'sv:Hyvel'], ['Tumstock', 'sv:Tumstock'], ['Skruvstycke', 'sv:Skruvstycke'], ['Stämjärn', 'sv:Stämjärn'],
  ].map(([n, w]) => ({ n, w })) });

  const h = TR('historia');
  if (h) {
    const have = new Set(h.categories.flatMap(c => c.events || []).map(e => e.e));
    h.categories.push({ id: 'musik', name: 'Musikens historia', icon: '🎵', events: [
      { e: 'Bach skriver Brandenburgkonserterna', y: 1721 },
      { e: 'Mozart föds i Salzburg', y: 1756 },
      { e: 'Beethovens nionde symfoni uruppförs', y: 1824 },
      { e: 'Edison spelar in ljud med fonografen', y: 1877 },
      { e: 'Elvis Presley spelar in sin första skiva', y: 1954 },
      { e: 'The Beatles släpper sin första LP', y: 1963 },
      { e: 'ABBA vinner Eurovision med Waterloo', y: 1974 },
      { e: 'CD-skivan börjar säljas', y: 1982 },
      { e: 'Spotify lanseras i Sverige', y: 2008 },
      { e: 'Loreen vinner Eurovision med Euphoria', y: 2012 },
    ].filter(e => !have.has(e.e)) });
  }
})();
