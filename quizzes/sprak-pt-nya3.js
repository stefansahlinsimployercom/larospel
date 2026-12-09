// 350 nya ord på svenska, engelska och portugisiska – Världen omkring (natur, mat, resor, hem, sport, teknik, vetenskap m.m.).
// Portugisiska: europeisk portugisiska först, brasiliansk variant efter "/" där den skiljer sig.
// Format per rad: svenska = engelska = portugisiska ("/" = flera godkända svar, det första visas).
// Ett ord vars svenska redan finns någonstans i Språk hoppas över.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const key = s => String(s).toLowerCase().trim();
  const have = new Set(sprak.categories.flatMap(c => c.words.flatMap(w => String(w.sv).split('/').map(key))));
  const cat = (id, name, icon, rows) => {
    if (sprak.categories.some(c => c.id === id)) return;
    const words = rows.trim().split('\n').map(r => { const [sv, en, pt] = r.split('=').map(s => s.trim()); return { sv, en, pt }; })
      .filter(w => { const k = w.sv.split('/').map(key); if (k.some(x => have.has(x))) return false; k.forEach(x => have.add(x)); return true; });
    sprak.categories.push({ id, name, icon, langs: ['sv', 'en', 'pt'], words });
  };

  cat('pt9-vaxter', 'Växter, blommor och träd', '🌷', `
    tulpan = tulip = tulipa
    ros = rose = rosa
    solros = sunflower = girassol
    lilja = lily = lírio
    orkidé = orchid = orquídea
    viol = violet = violeta
    prästkrage = daisy = margarida
    vallmo = poppy = papoula
    lavendel = lavender = lavanda/alfazema
    jasmin = jasmine = jasmim
    nejlika = carnation = cravo
    hortensia = hydrangea = hortênsia
    björk = birch = bétula
    gran = spruce = abeto
    tall = pine = pinheiro
    ek = oak = carvalho
    lönn = maple = bordo
    pil = willow = salgueiro
    korkek = cork oak = sobreiro
    eukalyptus = eucalyptus = eucalipto
    kaktus = cactus = cato/cacto
    mossa = moss = musgo
    ormbunke = fern = feto/samambaia
    bambu = bamboo = bambu
  `);

  cat('pt9-djur', 'Fåglar, insekter och havsdjur', '🦜', `
    örn = eagle = águia
    uggla = owl = coruja
    svala = swallow = andorinha
    stork = stork = cegonha
    flamingo = flamingo = flamingo
    papegoja = parrot = papagaio
    kolibri = hummingbird = beija-flor/colibri
    pelikan = pelican = pelicano
    trast = thrush = tordo
    sparv = sparrow = pardal
    skata = magpie = pega
    fjäril = butterfly = borboleta
    skalbagge = beetle = escaravelho/besouro
    trollslända = dragonfly = libélula
    geting = wasp = vespa
    gräshoppa = grasshopper = gafanhoto
    nyckelpiga = ladybird = joaninha
    myra = ant = formiga
    bläckfisk = octopus = polvo
    manet = jellyfish = alforreca/água-viva
    sjöhäst = seahorse = cavalo-marinho
    sjöstjärna = starfish = estrela-do-mar
    hummer = lobster = lavagante/lagosta
    delfin = dolphin = golfinho
    späckhugger = killer whale = orca
  `);

  cat('pt9-vader', 'Väderfenomen och årstider', '⛈️', `
    åska = thunder = trovão
    blixt = lightning = relâmpago
    dimma = fog = nevoeiro/neblina
    hagel = hail = granizo
    snöstorm = snowstorm = tempestade de neve
    regnbåge = rainbow = arco-íris
    storm = storm = tempestade
    orkan = hurricane = furacão
    tornado = tornado = tornado
    torka = drought = seca
    översvämning = flood = inundação/enchente
    frost = frost = geada
    dagg = dew = orvalho
    vindby = gust = rajada
    värmebölja = heatwave = onda de calor
    solstånd = solstice = solstício
    barometer = barometer = barómetro/barômetro
    vårdagjämning = spring equinox = equinócio da primavera
    höstlöv = autumn leaves = folhas de outono
    islykta = icicle = sincelo/pingente de gelo
    molntäcke = cloud cover = cobertura de nuvens
  `);

  cat('pt9-landskap', 'Landskap, geografi och städer', '🏞️', `
    dal = valley = vale
    slätt = plain = planície
    platå = plateau = planalto
    kanjon = canyon = desfiladeiro/cânion
    glaciär = glacier = glaciar/geleira
    vulkan = volcano = vulcão
    ö = island = ilha
    halvö = peninsula = península
    arkipelag = archipelago = arquipélago
    kust = coast = costa
    klippa = cliff = falésia/penhasco
    grotta = cave = gruta/caverna
    öken = desert = deserto
    oas = oasis = oásis
    träsk = swamp = pântano
    delta = delta = delta
    vattenfall = waterfall = cascata/cachoeira
    sund = strait = estreito
    huvudstad = capital city = capital
    förort = suburb = subúrbio
    centrum = city centre = centro da cidade
    torg = square = praça
    hamnstad = port city = cidade portuária
    by = village = aldeia/vila
  `);

  cat('pt9-mat', 'Bakning, kött, fisk, ost och desserter', '🥐', `
    jäst = yeast = fermento
    vetemjöl = wheat flour = farinha de trigo
    bakpulver = baking powder = fermento em pó
    smördeg = puff pastry = massa folhada
    kex = biscuit = bolacha/biscoito
    muffins = muffin = queque/muffin
    pannkaka = pancake = panqueca
    våffla = waffle = waffle
    pudding = pudding = pudim
    glass = ice cream = gelado/sorvete
    chokladkaka = chocolate cake = bolo de chocolate
    ostkaka = cheesecake = cheesecake
    kalvkött = veal = vitela
    fläskkött = pork = carne de porco
    lammkött = lamb = borrego/cordeiro
    biff = steak = bife
    korv = sausage = salsicha/linguiça
    skinka = ham = fiambre/presunto
    bacon = bacon = bacon/toucinho
    torsk = cod = bacalhau
    sardin = sardine = sardinha
    lax = salmon = salmão
    tonfisk = tuna = atum
    räkor = shrimp/prawns = camarões
    musslor = mussels = mexilhões
    getost = goat cheese = queijo de cabra
    brieost = brie = queijo brie
    mjukost = cream cheese = queijo creme
  `);

  cat('pt9-kryddor', 'Kryddor, drycker och vin', '🍷', `
    kanel = cinnamon = canela
    kardemumma = cardamom = cardamomo
    saffran = saffron = açafrão
    muskot = nutmeg = noz-moscada
    ingefära = ginger = gengibre
    vanilj = vanilla = baunilha
    oregano = oregano = orégão/orégano
    timjan = thyme = tomilho
    rosmarin = rosemary = alecrim
    basilika = basil = manjericão
    mynta = mint = hortelã
    paprikapulver = paprika = colorau/páprica
    gurkmeja = turmeric = açafrão-da-terra/cúrcuma
    chili = chili = piri-piri/pimenta
    lagerblad = bay leaf = louro
    persilja = parsley = salsa
    koriander = coriander = coentros
    rödvin = red wine = vinho tinto
    vitt vin = white wine = vinho branco
    rosévin = rosé wine = vinho rosé
    portvin = port wine = vinho do Porto
    mousserande vin = sparkling wine = espumante
    öl = beer = cerveja
    te = tea = chá
    apelsinjuice = orange juice = sumo de laranja/suco de laranja
    läsk = soft drink = refrigerante
  `);

  cat('pt9-koket', 'Kök och redskap', '🍳', `
    stekpanna = frying pan = frigideira
    kastrull = saucepan = panela/tacho
    ugn = oven = forno
    spis = stove = fogão
    micro = microwave = micro-ondas
    kyl = fridge = frigorífico/geladeira
    frys = freezer = congelador/freezer
    visp = whisk = batedor de ovos/fouet
    slev = ladle = concha
    spatel = spatula = espátula
    skärbräda = cutting board = tábua de cortar
    kniv = knife = faca
    rivjärn = grater = ralador
    durkslag = colander = escorredor/coador
    mortel = mortar = almofariz/pilão
    bakplåt = baking tray = tabuleiro de forno/assadeira
    kavel = rolling pin = rolo da massa/rolo de macarrão
    mugg = mug = caneca
    tallrik = plate = prato
    bestick = cutlery = talheres
    skål = bowl = tigela/malga
    diskmaskin = dishwasher = máquina de lavar loiça/lava-louças
    köksfläkt = extractor hood = exaustor/coifa
    brödrost = toaster = torradeira
  `);

  cat('pt9-resor', 'Semester och camping', '⛺', `
    tält = tent = tenda
    sovsäck = sleeping bag = saco-cama/saco de dormir
    ryggsäck = backpack = mochila
    husvagn = caravan = caravana/trailer
    husbil = motorhome = autocaravana/motorhome
    campingplats = campsite = parque de campismo/camping
    lägereld = campfire = fogueira
    stormkök = camping stove = fogareiro
    ficklampa = flashlight = lanterna
    vandringsstig = hiking trail = trilho/trilha
    karta = map = mapa
    kompass = compass = bússola
    solkräm = sunscreen = protetor solar/bloqueador solar
    parasoll = parasol = guarda-sol
    badhandduk = beach towel = toalha de praia
    snorkel = snorkel = tubo de snorkel/snorkel
    souvenir = souvenir = lembrança/souvenir
    turistinformation = tourist office = posto de turismo/central de turismo
    reseguide = travel guide = guia de viagem
    pass = passport = passaporte
    visum = visa = visto
    bagage = luggage = bagagem
    semesterbostad = holiday rental = alojamento local/casa de temporada
    guidad tur = guided tour = visita guiada
  `);

  cat('pt9-transport', 'Transport, flyg och hamn', '✈️', `
    flygplats = airport = aeroporto
    landningsbana = runway = pista
    flygbolag = airline = companhia aérea
    gate = gate = porta de embarque
    incheckning = check-in = check-in
    handbagage = carry-on = bagagem de mão
    försening = delay = atraso
    mellanlandning = layover = escala
    pilot = pilot = piloto
    helikopter = helicopter = helicóptero
    hamn = harbour = porto
    kaj = quay = cais
    färja = ferry = ferry/balsa
    kryssningsfartyg = cruise ship = cruzeiro/navio de cruzeiro
    fyr = lighthouse = farol
    ankare = anchor = âncora
    segelbåt = sailboat = veleiro
    last = cargo = carga
    container = container = contentor/contêiner
    godståg = freight train = comboio de mercadorias/trem de carga
    lastbil = truck = camião/caminhão
    motorväg = motorway = autoestrada/rodovia
    tunnelbana = metro = metro/metrô
    spårvagn = tram = elétrico/bonde
  `);

  cat('pt9-hem', 'Hem, möbler och byggnader', '🛋️', `
    soffa = sofa = sofá
    fåtölj = armchair = poltrona
    bokhylla = bookcase = estante
    byrå = chest of drawers = cómoda/cômoda
    garderob = wardrobe = guarda-roupa
    sängbord = bedside table = mesa de cabeceira
    matbord = dining table = mesa de jantar
    matta = rug = tapete
    gardin = curtain = cortina
    lampa = lamp = candeeiro/abajur
    spegel = mirror = espelho
    kudde = pillow = almofada
    täcke = duvet = edredão/edredom
    balkong = balcony = varanda/sacada
    trappa = stairs = escadas
    vind = attic = sótão
    källare = cellar = cave/porão
    skyskrapa = skyscraper = arranha-céus
    kyrka = church = igreja
    slott = castle = castelo
    palats = palace = palácio
    bro = bridge = ponte
    torn = tower = torre
    stadshus = town hall = câmara municipal/prefeitura
  `);

  cat('pt9-klader', 'Kläder, skor och mode', '👗', `
    kjol = skirt = saia
    klänning = dress = vestido
    kostym = suit = fato/terno
    skjorta = shirt = camisa
    tröja = sweater = camisola/suéter
    jacka = jacket = casaco/jaqueta
    kappa = coat = sobretudo
    byxor = trousers = calças
    shorts = shorts = calções/bermuda
    kalsonger = underpants = cuecas/cueca
    strumpor = socks = meias
    handskar = gloves = luvas
    halsduk = scarf = cachecol
    mössa = hat/beanie = gorro
    slips = tie = gravata
    bälte = belt = cinto
    stövlar = boots = botas
    sandaler = sandals = sandálias
    sneakers = sneakers = ténis/tênis
    högklackat = high heels = saltos altos
    tofflor = slippers = pantufas/chinelos
    mode = fashion = moda
    designer = designer = estilista/designer
  `);

  cat('pt9-hobby', 'Hobbyer, pyssel och spel', '🎲', `
    stickning = knitting = tricô/tricot
    virkning = crochet = croché/crochê
    broderi = embroidery = bordado
    sömnad = sewing = costura
    målning = painting = pintura
    keramik = pottery = cerâmica
    snickeri = carpentry = carpintaria/marcenaria
    fotografering = photography = fotografia
    fiske = fishing = pesca
    trädgårdsarbete = gardening = jardinagem
    pussel = puzzle = quebra-cabeça/puzzle
    schack = chess = xadrez
    kortspel = card game = jogo de cartas
    brädspel = board game = jogo de tabuleiro
    tärning = dice = dado
    dam = checkers = damas
    samla = to collect = colecionar
    frimärke = stamp = selo
    modelltåg = model train = comboio em miniatura/trenzinho
    drake = kite = papagaio de papel/pipa
    datorspel = computer game = jogo de computador
    pyssla = to craft = fazer artesanato
  `);

  cat('pt9-sport', 'Sport: simning, tennis, cykel och vinter', '🎾', `
    simning = swimming = natação
    simglasögon = swimming goggles = óculos de natação
    badmössa = swim cap = touca de natação
    bassäng = swimming pool = piscina
    crawl = front crawl = crawl
    ryggsim = backstroke = costas
    bröstsim = breaststroke = bruços
    dykning = diving = mergulho
    surfing = surfing = surf
    tennis = tennis = ténis/tênis
    racket = racket = raquete
    nät = net = rede
    serve = serve = serviço/saque
    bana = court = campo/quadra
    cykling = cycling = ciclismo
    cykelhjälm = bicycle helmet = capacete de bicicleta
    landsvägscykel = road bike = bicicleta de estrada
    skidor = skis = esquis
    snowboard = snowboard = snowboard
    skridskor = ice skates = patins de gelo
    ishockey = ice hockey = hóquei no gelo
    slalom = slalom = slalom
    pulka = sled = trenó
    skidbacke = ski slope = pista de esqui
  `);

  cat('pt9-musik', 'Musikinstrument och konst', '🎻', `
    fiol = violin = violino
    cello = cello = violoncelo
    kontrabas = double bass = contrabaixo
    flöjt = flute = flauta
    klarinett = clarinet = clarinete
    trumpet = trumpet = trompete
    trombon = trombone = trombone
    saxofon = saxophone = saxofone
    piano = piano = piano
    orgel = organ = órgão
    gitarr = guitar = guitarra/violão
    harpa = harp = harpa
    dragspel = accordion = acordeão
    trumma = drum = tambor/bateria
    munspel = harmonica = gaita de beiços/gaita
    orkester = orchestra = orquestra
    dirigent = conductor = maestro
    pensel = paintbrush = pincel
    staffli = easel = cavalete
    skulptur = sculpture = escultura
    tavla = painting = quadro
    konstgalleri = art gallery = galeria de arte
    akvarell = watercolour = aguarela/aquarela
    porträtt = portrait = retrato
  `);

  cat('pt9-teknik', 'Teknik, elektronik och energi', '🔌', `
    laddare = charger = carregador
    kabel = cable = cabo
    batteri = battery = bateria/pilha
    högtalare = speaker = altifalante/alto-falante
    hörlurar = headphones = auscultadores/fones de ouvido
    skärm = screen = ecrã/tela
    tangentbord = keyboard = teclado
    skrivare = printer = impressora
    router = router = router/roteador
    kamera = camera = câmara/câmera
    drönare = drone = drone
    robot = robot = robô
    sensor = sensor = sensor
    mikrochip = microchip = microchip
    elektricitet = electricity = eletricidade
    ström = current = corrente
    spänning = voltage = tensão
    eluttag = socket = tomada
    solcell = solar cell = célula solar
    vindkraft = wind power = energia eólica
    vattenkraft = hydropower = energia hídrica/energia hidrelétrica
    kärnkraft = nuclear power = energia nuclear
    förnybar energi = renewable energy = energia renovável
    elbil = electric car = carro elétrico
  `);

  cat('pt9-vetenskap', 'Vetenskap, laboratorium och kemi', '🔬', `
    laboratorium = laboratory = laboratório
    mikroskop = microscope = microscópio
    provrör = test tube = tubo de ensaio
    bägare = beaker = gobelé/béquer
    experiment = experiment = experiência/experimento
    hypotes = hypothesis = hipótese
    forskare = researcher = investigador/pesquisador
    atom = atom = átomo
    molekyl = molecule = molécula
    grundämne = element = elemento químico
    syre = oxygen = oxigénio/oxigênio
    väte = hydrogen = hidrogénio/hidrogênio
    kol = carbon = carbono
    syra = acid = ácido
    bas = base = base
    salt = salt = sal
    reaktion = reaction = reação
    blandning = mixture = mistura
    lösning = solution = solução
    gen = gene = gene
    cell = cell = célula
    bakterie = bacterium = bactéria
    virus = virus = vírus
    evolution = evolution = evolução
  `);

  cat('pt9-rymden', 'Rymden och fysik', '🚀', `
    stjärna = star = estrela
    galax = galaxy = galáxia
    komet = comet = cometa
    asteroid = asteroid = asteroide
    satellit = satellite = satélite
    raket = rocket = foguetão/foguete
    astronaut = astronaut = astronauta
    rymdstation = space station = estação espacial
    teleskop = telescope = telescópio
    svart hål = black hole = buraco negro
    universum = universe = universo
    solförmörkelse = solar eclipse = eclipse solar
    månförmörkelse = lunar eclipse = eclipse lunar
    omloppsbana = orbit = órbita
    gravitation = gravity = gravidade
    kraft = force = força
    energi = energy = energia
    hastighet = speed = velocidade
    massa = mass = massa
    ljus = light = luz
    ljud = sound = som
    magnet = magnet = íman/ímã
    vakuum = vacuum = vácuo
    tyngdlöshet = weightlessness = ausência de peso
  `);

  cat('pt9-jordbruk', 'Jordbruk och lantbruk', '🚜', `
    bonde = farmer = agricultor/fazendeiro
    gård = farm = quinta/fazenda
    åker = field = campo/lavoura
    traktor = tractor = trator
    skörd = harvest = colheita
    plog = plough = arado
    så = to sow = semear
    vete = wheat = trigo
    korn = barley = cevada
    havre = oats = aveia
    råg = rye = centeio
    majs = corn = milho
    ladugård = barn = celeiro
    stall = stable = estábulo
    hö = hay = feno
    gödsel = manure = estrume/esterco
    bevattning = irrigation = rega/irrigação
    vingård = vineyard = vinha
    olivlund = olive grove = olival
    fruktodling = orchard = pomar
    drivhus = greenhouse = estufa
    boskap = livestock = gado
    får = sheep = ovelha
    mjölkko = dairy cow = vaca leiteira
    höna = hen = galinha
  `);
})();
